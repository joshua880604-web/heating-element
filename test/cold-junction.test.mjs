import test from 'node:test';
import assert from 'node:assert/strict';
import { junctionError } from '../public/cold-junction.js';
import { referenceMillivolts as emf, thermocoupleRangesC } from '../public/thermocouple-reference.js';

test('NIST Monograph 175 table points in mV, rounded to a microvolt', () => {
  for (const [type, points] of Object.entries({
    K: [[-200, -5.891], [0, 0], [25, 1], [40, 1.612], [100, 4.096], [1000, 41.276], [1372, 54.886]],
    J: [[-210, -8.095], [0, 0], [25, 1.277], [100, 5.269], [760, 42.919], [1000, 57.953], [1200, 69.553]],
  })) {
    for (const [temperature, mv] of points) {
      assert.equal(Number(emf(type, temperature).toFixed(3)), mv, type + temperature);
    }
  }
});

test('Type K copper splice examples match the guide', () => {
  for (const [transition, raw, display] of [
    [20, 3.2981105, 104.89], [25, 3.095988, 100], [30, 2.8929555, 95.10], [40, 2.484438, 85.25],
  ]) {
    const result = junctionError('K', raw, transition, 25);
    assert.ok(Math.abs(result.tip - 100) < 0.0001);
    assert.equal(Number(result.display.toFixed(2)), display);
    assert.ok(Math.abs(result.error - (display - 100)) < 0.005);
  }
});

test('J input with ice-point reference and negative raw signals', () => {
  const ice = junctionError('J', 3.992, 25, 0);
  assert.ok(Math.abs(ice.tip - 100) < 0.01);
  assert.ok(Math.abs(ice.display - 76.38) < 0.005);
  assert.ok(Math.abs(junctionError('J', -1.277, 25, 25).tip) < 0.01);
});

test('matched junctions cancel at range boundaries, curve joins and intermediate points', () => {
  for (const [type, [min, max]] of Object.entries(thermocoupleRangesC)) {
    for (const tip of [min, -100, 0, 100, 760, 761, max]) {
      for (const ref of [-10, 0, 25, 75]) {
        const result = junctionError(type, emf(type, tip) - emf(type, ref), ref, ref);
        assert.equal(result.error, 0);
        assert.ok(Math.abs(result.tip - tip) < 0.0001);
      }
    }
  }
});

test('reject unsupported types, invalid references and either signal outside its curve', () => {
  for (const args of [['T', 1, 25, 25], ['J', NaN, 0, 0], ['K', 0, -271, 0],
    ['J', 0, 0, 1201], ['K', 54, 40, 0], ['K', 54, 0, 40], ['J', -10, 0, 0]]) {
    assert.throws(() => junctionError(...args), RangeError);
  }
});

test('missing and double compensation use the actual junction independently of the instrument sensor', () => {
  const raw = emf('K', 100) - emf('K', 25);
  const { missing, tip, doubled, correctedMv, correction } = junctionError('K', raw, 25, 25);
  assert.deepEqual([raw, correctedMv, correctedMv + correction].map(v => v.toFixed(6)), ['3.095988', '4.096230', '5.096473']);
  assert.deepEqual([missing, tip, doubled].map(v => v.toFixed(2)), ['75.89', '100.00', '124.32']);
  const wrongSensor = junctionError('K', raw, 25, 40);
  assert.equal(wrongSensor.doubled, doubled);
  assert.equal(wrongSensor.missing, missing);
  assert.notEqual(wrongSensor.display, tip);
});

test('a hypothetical fault outside either curve leaves the valid tip intact', () => {
  for (const [type, [min, max]] of Object.entries(thermocoupleRangesC)) {
    const low = junctionError(type, emf(type, min) - emf(type, 25), 25, 25);
    const high = junctionError(type, emf(type, max) - emf(type, 25), 25, 25);
    assert.ok(Number.isNaN(low.missing) && Number.isNaN(high.doubled));
    assert.ok(Math.abs(low.tip - min) < 1e-9);
    assert.ok(Math.abs(high.tip - max) < 1e-9);
    const ice = junctionError(type, -1, 0, 0);
    assert.equal(ice.missing, ice.tip);
    assert.equal(ice.doubled, ice.tip);
    const belowZero = junctionError(type, 1, -10, -10);
    assert.ok(belowZero.missing > belowZero.tip && belowZero.tip > belowZero.doubled);
  }
});

test('Type J guide preserves enough raw voltage digits to reproduce the 100 °C point', () => {
  const raw = emf('J', 100) - emf('J', 25);
  assert.equal(raw.toFixed(6), '3.991628');
  const result = junctionError('J', Number(raw.toFixed(6)), 25, 25);
  assert.equal(result.correction.toFixed(6), '1.277288');
  assert.equal(result.correctedMv.toFixed(6), '5.268916');
  assert.equal(result.tip.toFixed(2), '100.00');
  assert.equal(junctionError('J', Number(raw.toFixed(3)), 25, 25).tip.toFixed(2), '100.01');
});
