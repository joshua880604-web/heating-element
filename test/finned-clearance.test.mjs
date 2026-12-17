import test from 'node:test';
import assert from 'node:assert/strict';
import { finClearance, edgeGaps } from '../public/finned-clearance.js';

test('a larger fin can block insertion even with unchanged mounting centers', () => {
  assert.deepEqual(finClearance(48, 36, 86), { gap: 12, span: 84, remaining: 2 });
  assert.deepEqual(finClearance(48, 40, 86), { gap: 8, span: 88, remaining: -2 });
});

test('report inter-leg contact and opening clearance independently to 0.001 mm', () => {
  assert.deepEqual(finClearance('12.1', '12.1', '24.2'), { gap: 0, span: 24.2, remaining: 0 });
  assert.deepEqual(finClearance('12.1', '12.101', '24.202'), { gap: -0.001, span: 24.201, remaining: 0.001 });
  assert.deepEqual(finClearance(12.2, 12.1, 24.3), { gap: 0.1, span: 24.3, remaining: 0 });
});

test('reject missing, nonpositive, overprecise and out-of-range dimensions', () => {
  for (const value of ['', ' ', '1e6', '2 mm', 0, -2, Infinity, NaN, 1.0001, 1000001]) {
    assert.throws(() => finClearance(value, 36, 86), RangeError);
    assert.throws(() => finClearance(48, value, 86), RangeError);
    assert.throws(() => finClearance(48, 36, value), RangeError);
  }
});

test('an offset can cause interference despite positive total width reserve', () => {
  assert.deepEqual(edgeGaps(2, 0.8), { near: 0.2, far: 1.8 });
  assert.deepEqual(edgeGaps(2, 1), { near: 0, far: 2 });
  assert.deepEqual(edgeGaps(0.001, 0), { near: 0.0005, far: 0.0005 });
  assert.equal(edgeGaps(2, 1.001).near, -0.001);
  assert.throws(() => edgeGaps(2, ''), RangeError);
  assert.throws(() => edgeGaps(2, -1), RangeError);
});
