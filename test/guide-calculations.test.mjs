import assert from 'node:assert/strict';
import test from 'node:test';
import { compareRtdLeads, heaterOhms, waterLoad } from '../public/guide-calculations.js';
import { guides } from '../src/catalog.mjs';

function close(value, expected, precision = 1e-9) {
  assert.ok(Math.abs(value - expected) <= precision, `${value} vs ${expected}`);
}

const part = { voltage: 240, watts: 1000 };
test('cold reading is a signed difference from the rating, with no automatic pass/fail', () => {
  const cold = heaterOhms({ ...part, measured: 55 });
  close(cold.pair, 57.6);
  close(cold.difference, -2.6);
  close(cold.percent, -4.513888888889);
  close(heaterOhms({ ...part, measured: 60 }).percent, 4.166666666667);
  assert.equal(heaterOhms(part).percent, undefined);
  assert.equal(heaterOhms({ ...part, measured: 0 }).percent, -100);
});

test('balanced bank compares a meter reading against the terminal pair, not a branch', () => {
  const bank = { voltage: 400, watts: 12000, measured: 27 };
  const star = heaterOhms({ ...bank, connection: 'star' });
  const delta = heaterOhms({ ...bank, connection: 'delta' });
  close(star.branch, (400 / Math.sqrt(3)) ** 2 / 4000);
  close(delta.branch, 40);
  close(star.pair, 2 * star.branch);
  close(delta.pair, 1 / (1 / 40 + 1 / 80));
  for (const reading of [star, delta]) close(reading.percent, 1.25);
});

test('invalid readings, topology, zero ratings and overflow cannot produce a heater estimate', () => {
  for (const change of [{ measured: -1 }, { measured: NaN }, { watts: 0 }, { voltage: 0 },
    { connection: 'unknown' }, { voltage: 1e200 }, { voltage: 1e-200 }]) {
    assert.throws(() => heaterOhms({ ...part, ...change }), RangeError);
  }
});

test('two-wire comparison at ice point uses the IEC curve for both resistance scales', () => {
  const { pt100, pt1000 } = compareRtdLeads({ temperature: 0, loop: 2, budget: 0.50 });
  assert.equal(pt100.resistance, 102);
  assert.equal(pt1000.resistance, 1002);
  close(pt100.error, 5.12118973785);
  close(pt1000.error, 0.51177014361);
  close(pt100.maxLoop, 0.1954005625);
  close(pt1000.maxLoop, 1.954005625);
  for (const sensor of [pt100, pt1000]) assert.equal(sensor.within, false);
});

test('allowance comparison uses the unrounded loop limit, including equality', () => {
  for (const [loop, within] of [[1.954, true], [1.954005625, true], [1.954006, false]]) {
    const result = compareRtdLeads({ temperature: 0, loop, budget: 0.5 });
    assert.equal(result.pt1000.within, within);
    assert.equal(result.pt100.within, false);
  }
});

test('negative temperatures use the fourth-order term and upper limits are never extrapolated', () => {
  const cold = compareRtdLeads({ temperature: -100, loop: 1 });
  close(cold.pt100.resistance, 61.25584);
  close(cold.pt1000.resistance, 603.5584);
  for (const temperature of [-200, 0, 100, 850]) {
    const zero = compareRtdLeads({ temperature, loop: 0 });
    for (const reading of Object.values(zero)) {
      assert.equal(reading.error, 0);
      assert.equal(reading.within, undefined);
    }
  }
  const high = compareRtdLeads({ temperature: 849, loop: 1 });
  assert.equal(high.pt100.overrange, true);
  assert.ok(high.pt1000.indicated > 849 && high.pt1000.indicated < 850);
  for (const change of [{ temperature: 850 }, { temperature: -201 }, { loop: -1 },
    { budget: 0 }, { budget: NaN }, { temperature: 849, budget: 2 }]) {
    assert.throws(() => compareRtdLeads({ temperature: 0, loop: 2, ...change }), RangeError);
  }
});

const batch = { mode: 'power', volume: 100, start: 20, target: 60, amount: 60 };
test('water-only baseline, average loss, and vessel heat capacity are counted separately', () => {
  const ideal = waterLoad(batch);
  close(ideal.waterKj, 16744);
  close(ideal.power, 4.65111111111);
  const withLoss = waterLoad({ ...batch, loss: 0.6 });
  close(withLoss.power, 5.25111111111);
  const tank = waterLoad({ ...batch, loss: 0.6, capacity: 10 });
  close(tank.tankKj, 400);
  close(tank.ideal, ideal.power);
  close(tank.power, 5.36222222222);
  close(waterLoad({ ...batch, mode: 'time', amount: tank.power, capacity: 10, loss: 0.6 }).minutes, 60);
});

test('three delivered powers reproduce the guide and the original illustrated tank case', () => {
  for (const [amount, loss, capacity, time] of [
    [3, 0, 0, '93.02'], [3, 0.6, 0, '116.28'], [5, 0.6, 0, '63.42'],
    [6, 0, 0, '46.51'], [6, 0.6, 0, '51.68'], [6, 0.6, 10, '52.91'],
  ]) {
    const load = waterLoad({ ...batch, mode: 'time', amount, capacity, loss });
    assert.equal(load.minutes.toFixed(2), time);
    close(load.netKw, amount - loss);
  }
});

test('US gallons and Fahrenheit give the same energy and time as metric inputs', () => {
  for (const mode of ['power', 'time']) {
    const inputs = { ...batch, mode, capacity: 10, loss: 0.6 };
    const metric = waterLoad(inputs);
    const us = waterLoad({ ...inputs, volume: 26.417205235815, gallons: true, start: 68, target: 140, fahrenheit: true });
    for (const key of Object.keys(metric)) close(us[key], metric[key]);
  }
});

test('reject nonphysical batch inputs or a heat input that cannot overcome losses', () => {
  for (const change of [{ mode: 'time', amount: 1, loss: 1 }, { mode: 'time', amount: 0.5, loss: 1 },
    { loss: -1 }, { capacity: -2 }, { volume: Infinity }, { volume: 0 }, { target: 100 }, { start: -1 },
    { start: 60 }, { target: 212, fahrenheit: true, start: 32 }, { amount: 0 }, { volume: 1e308 }]) {
    assert.throws(() => waterLoad({ ...batch, ...change }), RangeError);
  }
});

test('each guide keeps its own task, example, supporting sources and product for RFQs', () => {
  for (const [slug, calculator, product, evidence, examples] of [
    ['heating-element-resistance', 'heater-resistance', 'tubular-heaters', 'watlow.com', ['57.6 Ω', '−4.51%', '26.67 Ω']],
    ['pt100-vs-pt1000', 'rtd-comparison', 'rtd', 'ti.com', ['+5.121 °C', '+0.512 °C', '1.954 Ω']],
    ['immersion-heater-sizing', 'water-heating', 'immersion-heaters', 'chromalox.com', ['63.42 min', '51.68 min', '52.91 min']],
  ]) {
    const guide = guides.find(item => item.slug === slug);
    assert.equal(guide.calculator, calculator);
    assert.equal(guide.quoteProduct, product);
    const text = JSON.stringify(guide.sections);
    for (const fragment of [evidence, ...examples]) assert.ok(text.includes(fragment), fragment);
  }
});
