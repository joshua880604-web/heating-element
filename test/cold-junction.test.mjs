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
