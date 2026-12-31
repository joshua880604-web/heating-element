import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { sensorChecks } from '../public/sensor-checks.js';
import { sensorCases } from '../src/sensor-cases.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { products } from '../src/catalog.mjs';

function run(key, changes = {}) {
  const tool = sensorChecks[key];
  const base = Object.fromEntries(tool.fields.map(([key,, value]) => [key, String(value)]));
  return evaluateSizing(tool, { ...base, ...changes });
}

test('each instrument case has one directory link, matching destination and bounded inputs', () => {
  const items = calculatorDirectory().flatMap(group => group.items);
  assert.equal(sensorCases.length, 6);
  for (const [id, section] of sensorCases) {
    assert.ok(purchaseReview.has(id) && productReferences.get(id).includes(section));
  }
  // These calculators live on existing reference tables and the calibration decision.
  const references = [
    ['silicon-carbide-thermocouple-protection-tubes', 'sic-protection-tube-grade-and-test-conditions'],
    ['silicon-nitride-thermocouple-protection-tubes', 'silicon-nitride-tube-minimum-bore-fit'],
    ['quartz-thermocouple-protection-tubes', 'quartz-tube-softening-and-service-conditions'],
    ['ds18b20-sensors', 'ds18b20-ic-specifications'],
    ['duct-temperature-sensors', 'duct-sensor-catalog-lengths'],
    ['bimetal-thermometers', 'wika-bimetal-dial-range-and-error'],
    ['industrial-digital-thermometers', 'digital-thermometer-resolution-and-accuracy'],
    ['remote-reading-digital-thermometers', 'remote-digital-thermometer-length-codes'],
    ['gas-actuated-thermometers', 'wika-f73-capillary-bend'],
  ].map(([id, anchor]) => [id, productReferences.get(id).find(s => s[2].anchor === anchor)]);
  for (const id of ['reference-thermometers', 'high-temperature']) {
    references.push([id, products.find(p => p.id === id).entrySelection]);
  }
  const sections = [...sensorCases, ...references];
  assert.deepEqual(sections.map(([, section]) => section[2].sizingTool).sort(), Object.keys(sensorChecks).sort());
  for (const [id, section] of sections) {
    const {sizingTool: key, anchor} = section[2];
    const tool = sensorChecks[key];
    const path = products.find(product => product.id === id).path + '#' + anchor;
    assert.deepEqual(items.filter(item => item.path === path), [{path, name:tool.title}]);
    assert.equal(tool.product, id);
    assert.equal(sizingTools[key], tool);
    assert.equal(sizingGroups[key], 'sensorChecks');
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', 'NaN', '2e1', '2.0001', min - 1, max + 1]) {
        if (invalid === '' && tool.optional?.includes(name)) {
          assert.equal(run(key, {[name]:invalid}).timeMargin, null);
          continue;
        }
        assert.throws(() => run(key, {[name]:invalid}), RangeError);
      }
    }
  }
});

test('threaded head sweep retains the clearance allowance at exact contact', () => {
  assert.equal(run('fittingSweep').margin, -5);
  assert.equal(run('fittingSweep', {radius:38}).margin, 2);
  assert.equal(run('fittingSweep', {radius:40.001, space:42.001}).margin, 0);
  const page = products.find(p => p.id === 'threaded-thermocouple');
  assert.equal(page.questions.filter(([q]) => q.includes('M12 connector')).length, 1);
});

test('furnace error change preserves direction and includes zero at either endpoint', () => {
  const {shift, low, high} = run('furnaceShift');
  assert.deepEqual([shift, low, high], [3, 1, 5]);
  for (const latest of [3, -1]) assert.match(run('furnaceShift', {latest}).message, /Zero change is possible/);
  const negative = run('furnaceShift', {initial:0.1, latest:-1.901});
  assert.equal(negative.high, -0.001);
  assert.match(negative.message, /excludes zero/);
});

test('Pt100 simulator uses the nonlinear curve and rejects values beyond both endpoints', () => {
  const {expected, error} = run('pt100Substitution');
  assert.ok(Math.abs(expected - 200) < 1e-10 && Math.abs(error - 0.3) < 1e-10);
  assert.ok(Math.abs(run('pt100Substitution', {ohms:60.256}).expected + 100) < 0.002);
  assert.match(run('pt100Substitution', {ohms:100, display:0}).message, /expected ≈ 0 °C/);
  for (const ohms of [18.520, 390.482]) assert.throws(() => run('pt100Substitution', {ohms}), RangeError);
  for (const ohms of [18.521, 390.481]) assert.ok(Number.isFinite(run('pt100Substitution', {ohms}).expected));
});

test('Pt1000 parallel path uses megohms and rejects results below the reference curve', () => {
  const {nominal, apparent, indicated} = run('pt1000Shunt');
  assert.ok(Math.abs(nominal - 1385.055) < 1e-9);
  assert.ok(Math.abs(apparent - 1383.13927603) < 1e-8);
  assert.ok(Math.abs(indicated - 99.494944) < 1e-6);
  assert.equal(run('pt1000Shunt', {temperature:0, leak:0.001}).apparent, 500);
  assert.throws(() => run('pt1000Shunt', {temperature:-200}), /below the nominal/);
  assert.ok(run('pt1000Shunt', {temperature:-100}).indicated < -100);
  assert.ok(run('pt1000Shunt', {temperature:850}).indicated < 850);
});

test('equivalent PID percentage conserves band width after span changes', () => {
  const {band, copied, equivalent} = run('pidBand');
  assert.deepEqual([band, copied, equivalent], [20, 40, 2.5]);
  assert.equal(run('pidBand', {replacement:200}).equivalent, 10);
  assert.equal(run('pidBand', {replacement:400}).equivalent, 5);
  assert.throws(() => run('pidBand', {replacement:0}), RangeError);
});

test('coincident full scale can hide a 50 degree offset at 4 mA', () => {
  const {tx, plc, error} = run('receiverScale');
  assert.deepEqual([tx, plc, error], [50, 75, 25]);
  assert.equal(run('receiverScale', {current:4}).error, 50);
  assert.equal(run('receiverScale', {current:20}).error, 0);
  assert.equal(run('receiverScale', {current:8, plcLow:-100}).error, -37.5);
  assert.equal(run('receiverScale', {current:5.032, plcLow:-50}).error, 0);
  for (const changes of [{txHigh:-50}, {plcHigh:-1}, {current:3.999}, {current:20.001}]) {
    assert.throws(() => run('receiverScale', changes), RangeError);
  }
});
