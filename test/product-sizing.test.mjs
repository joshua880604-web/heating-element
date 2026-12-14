import test from 'node:test';
import assert from 'node:assert/strict';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

function check(key, changes = {}) {
  const tool = sizingTools[key];
  const inputs = Object.fromEntries(tool.fields.map(([field, , value]) => [field, value]));
  return evaluateSizing(tool, { ...inputs, ...changes });
}

test('the two-wire example includes both conductors and counts contacts once', () => {
  const result = check('pt1000');
  assert.equal(result.loop, 1.1);
  assert.ok(Math.abs(result.budget - 0.96982015625) < 1e-10);
  assert.ok(Math.abs(result.maxLength - 8.6982015625) < 1e-10);
  assert.match(check('pt1000', { length: 8.698 }).message, /within/);
  assert.match(check('pt1000', { length: 8.699 }).message, /exceeds/);
});

test('wiring allowance follows the nominal Pt1000 curve at both ends of the supported interval', () => {
  const resistance = t => 1000 * (1 + 0.0039083 * t - 0.0000005775 * t * t);
  for (const temperature of [0, 100, 849.75]) {
    const { budget } = check('pt1000', { temperature });
    assert.ok(Math.abs(budget - (resistance(temperature + 0.25) - resistance(temperature))) < 1e-10);
  }
  assert.throws(() => check('pt1000', { temperature: 849.751 }), /850/);
  assert.throws(() => check('pt1000', { temperature: -1 }), RangeError);
});

test('no positive length remains when connection resistance consumes the budget', () => {
  const result = check('pt1000', { contacts: 1 });
  assert.equal(result.maxLength, 0);
  assert.match(result.message, /Connections alone/);
  assert.throws(() => check('pt1000', { rate: 0 }), RangeError);
});

test('rectangular heater applies the outside border before internal exclusions', () => {
  const result = check('pad');
  assert.equal(result.area, 71);
  assert.equal(result.density, 18 / 71);
  assert.match(result.message, /1.636 W\/in²/);
  assert.equal(check('pad', { border: 0 }).density, 0.2);
  assert.equal(check('pad', { border: 0, excluded: 0 }).area, 96);
});

test('reject a collapsed rectangle or empty footprint, including decimal edges', () => {
  for (const data of [{ border: 40 }, { border: 61 }, { excluded: 7700 }, { excluded: 7701 },
    { width: 20.1, length: 10.2, border: 5, excluded: 2.02 }]) {
    assert.throws(() => check('pad', data), RangeError);
  }
});

test('both tools reject invalid values and unsupported precision', () => {
  for (const value of ['', ' ', undefined, Infinity, -2, '1.0001', '1e4', NaN]) {
    for (const key of ['pt1000', 'pad']) assert.throws(() => check(key, { length: value }), RangeError);
  }
});

test('fan pressure compares the clean and loaded cases independently at the same flow', () => {
  const { start, end } = check('fanPressure');
  assert.equal(start.total, 250);
  assert.equal(start.margin, 70);
  assert.equal(end.total, 350);
  assert.equal(end.margin, -30);
  assert.match(check('fanPressure', { available: 350 }).message, /zero margin/);
  assert.equal(check('fanPressure', { heater: 0, other: 0 }).end.total, 140);
});

test('fan margin at a decimal boundary and invalid pressure data', () => {
  const result = check('fanPressure', { available: 70.3, heater: 0.1, other: 0.2, clean: 70, loaded: 70.001 });
  assert.equal(result.start.margin, 0);
  assert.equal(result.end.margin, -0.001);
  for (const data of [{ clean: 141 }, { flow: 0 }, { available: -1 }, { loaded: '' }]) {
    assert.throws(() => check('fanPressure', data), RangeError);
  }
});

test('linear conditioner signal options map the negative endpoint, midpoint and full scale', () => {
  for (const [temperature, current, voltage, indicated] of [[-50, 4, 0, 0], [150, 12, 5, 200], [350, 20, 10, 400]]) {
    const r = check('conditioner', { temperature });
    assert.equal(r.current, current);
    assert.equal(r.voltage, voltage);
    assert.equal(r.indicated, indicated);
    assert.equal(r.offset, 50);
  }
});

test('a matching midpoint cannot validate an unequal span', () => {
  const mismatch = check('conditioner', { plcLow: 0, plcHigh: 300 });
  assert.equal(mismatch.offset, 0);
  assert.match(mismatch.message, /endpoints differ/);
  assert.match(check('conditioner', { plcLow: -50, plcHigh: 350 }).message, /endpoints match/);
});

test('reject reversed, empty, impossible and out-of-span inputs', () => {
  for (const data of [{ high: -50 }, { plcHigh: -1 }, { temperature: 351 }, { low: -274 }, { low: '' }, { temperature: -51 }]) {
    assert.throws(() => check('conditioner', data), RangeError);
  }
});

test('rim dimensions allow only 10 mm of movement toward the rack', () => {
  const { margin, message } = check('tankDepth');
  assert.equal(margin, -107.4);
  assert.match(message, /No vertical fit/);
  assert.equal(check('tankDepth', { gap: 30 }).margin, -117.4);
  assert.match(check('tankDepth', { cover: 35 }).message, /245 to 255 mm/);
});

test('a single possible depth has no tolerance allowance', () => {
  assert.match(check('tankDepth', { obstruction: 527.4 }).message, /No tolerance margin/);
  assert.equal(check('tankDepth', { obstruction: 527.399 }).margin, -0.001);
  assert.equal(check('tankDepth', { obstruction: 527.401 }).margin, 0.001);
  assert.throws(() => check('tankDepth', { cover: 0 }), RangeError);
});

test('mixed inlet duty equals the sum of both stream loads', () => {
  const { inlet, power } = check('mixedWater');
  assert.equal(inlet, 48);
  assert.ok(Math.abs(power - (15 * 6 + 3 * 42) * 4.18 / 60) < 1e-10);
  assert.equal(check('mixedWater', { makeupFlow: 0 }).inlet, 54);
  assert.equal(check('mixedWater', { returnFlow: 0 }).inlet, 18);
});

test('mixed inlet distinguishes zero heat, cooling and no flow', () => {
  assert.equal(check('mixedWater', { target: 48 }).power, 0);
  assert.equal(check('mixedWater', { returnFlow: 0.1, makeupFlow: 0.2, returnTemp: 40.1, makeupTemp: 10.1, target: 20.1 }).power, 0);
  assert.throws(() => check('mixedWater', { target: 47.999 }), /cooling/);
  assert.throws(() => check('mixedWater', { returnFlow: 0, makeupFlow: 0 }), /positive/);
  assert.throws(() => check('mixedWater', { returnFlow: -0.001 }), RangeError);
});

test('gas flow uses absolute pressures and kelvin temperatures', () => {
  assert.ok(Math.abs(check('gasVolume').actual - 37.484500275) < 1e-8);
  assert.equal(check('gasVolume', { inletTemp: 0, inletPressure: 101.325 }).actual, 100);
  assert.ok(Math.abs(check('gasVolume', { refTemp: -73.15, inletTemp: 126.85, refPressure: 100, inletPressure: 400 }).actual - 50) < 1e-10);
});

test('gas conversion rejects zero flow and nonpositive absolute pressure', () => {
  for (const key of ['flow', 'inletPressure', 'refPressure']) {
    assert.throws(() => check('gasVolume', { [key]: 0 }), RangeError);
    assert.throws(() => check('gasVolume', { [key]: -1 }), RangeError);
  }
});
