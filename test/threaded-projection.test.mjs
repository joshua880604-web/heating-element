import test from 'node:test';
import assert from 'node:assert/strict';
import { projection, nominalTipWindow } from '../public/threaded-projection.js';

const example = { tip: 90, wall: 26.4, tipTol: 0.4, wallTol: 0.3, low: 63, high: 65 };
test('the published example misses the required minimum despite an in-range nominal tip', () => {
  assert.deepEqual(projection(example), { nominal: 63.6, minimum: 62.9, maximum: 64.3, short: 0.1, excess: 0 });
});
test('check both extremes including exact contact with the limits', () => {
  const result = projection({ ...example, low: 62.9, high: 64.3 });
  assert.equal(result.short, 0);
  assert.equal(result.excess, 0);
  const narrow = projection({ ...example, high: 64.299 });
  assert.equal(narrow.short, 0.1);
  assert.equal(narrow.excess, 0.001);
});
test('support recessed and flush positions', () => {
  const data = { tip: 20, wall: 20.5, tipTol: '.2', wallTol: '0.300', low: -1, high: 0 };
  assert.deepEqual(projection(data), { nominal: -0.5, minimum: -1, maximum: 0, short: 0, excess: 0 });
});
test('reject invalid dimensions, missing tolerances and reversed limits', () => {
  for (const changes of [{ tip: 0 }, { tipTol: -1 }, { wall: -1 }, { wallTol: '' }, { wallTol: 27 },
    { tipTol: 91 }, { low: 66 }, { high: NaN }, { tip: 1.2345 }, { high: 1000001 }]) {
    assert.throws(() => projection({ ...example, ...changes }), RangeError);
  }
});

test('reverse projection checks both endpoints and infeasible tolerance spreads', () => {
  const { min, max } = nominalTipWindow(example);
  assert.deepEqual([min, max], [90.1, 90.7]);
  assert.equal(projection({ ...example, tip: min }).minimum, 63);
  assert.equal(projection({ ...example, tip: max }).maximum, 65);
  assert.equal(nominalTipWindow({ ...example, low: 63.5, high: 64.5 }), null);
  assert.deepEqual(nominalTipWindow({ ...example, high: 64.4 }), { min: 90.1, max: 90.1 });
});
