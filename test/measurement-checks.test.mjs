import test from 'node:test';
import assert from 'node:assert/strict';
import { iecTolerance, calibrationCheck } from '../public/measurement-checks.js';

test('base-metal fixed limits, percentage terms and low-temperature classes', () => {
  for (const type of ['K', 'N', 'E', 'J']) {
    assert.equal(iecTolerance(type, 1, 375), 1.5);
    assert.equal(iecTolerance(type, 1, 500), 2);
    assert.equal(iecTolerance(type, 2, 500), 3.75);
    assert.equal(iecTolerance(type, 2, -40), 2.5);
  }
  assert.equal(iecTolerance('T', 1, 125), 0.5);
  assert.equal(iecTolerance('T', 3, -100), 1.5);
  assert.equal(iecTolerance('K', 3, -100), 2.5);
  assert.equal(iecTolerance('E', 3, -200), 3);
  assert.equal(iecTolerance('N', 3, 40), 2.5);
});

test('R and S use the additive rule above 1100 °C, B has no class 1', () => {
  for (const type of ['R', 'S']) {
    assert.equal(iecTolerance(type, 1, 1100), 1);
    assert.equal(iecTolerance(type, 1, 1400), 1.9);
    assert.equal(iecTolerance(type, 1, 1600), 2.5);
    assert.equal(iecTolerance(type, 2, 600), 1.5);
    assert.equal(iecTolerance(type, 2, 1600), 4);
  }
  assert.equal(iecTolerance('B', 2, 600), 1.5);
  assert.equal(iecTolerance('B', 3, 800), 4);
  assert.equal(iecTolerance('B', 3, 1700), 8.5);
  assert.throws(() => iecTolerance('B', 1, 800), RangeError);
});

test('class intervals are inclusive and cannot be extrapolated', () => {
  const pairs = {
    K: [1000, 1200, 40], N: [1000, 1200, 40], E: [800, 900, 40],
    T: [350, 350, 40], J: [750, 750], R: [1600, 1600], S: [1600, 1600], B: [null, 1700, 1700],
  };
  for (const [type, maxima] of Object.entries(pairs)) {
    maxima.forEach((max, i) => {
      if (max === null) return;
      const min = type === 'B' ? 600 : ['R', 'S'].includes(type) ? 0 : i === 2 ? -200 : -40;
      for (const t of [min, max]) assert.ok(iecTolerance(type, i + 1, t) > 0);
      for (const t of [min - 0.001, max + 0.001]) assert.throws(() => iecTolerance(type, i + 1, t), RangeError);
    });
  }
  for (const args of [['J', 3, 0], ['S', 3, 600], ['C', 1, 20], ['K', 1, NaN], ['K', 1.2, 0]]) {
    assert.throws(() => iecTolerance(...args), RangeError);
  }
});

test('calibration uses the measured reference, signed correction and inclusive guard band', () => {
  assert.deepEqual(calibrationCheck(500.2, 501.9, 2, 0.4), { error: 1.7, correction: -1.7, margin: -0.1 });
  assert.deepEqual(calibrationCheck(-10.1, -10.3, 0.3, 0.1), { error: -0.2, correction: 0.2, margin: 0 });
  assert.equal(calibrationCheck(0, 0.201, 0.3, 0.1).margin, -0.001);
  assert.equal(calibrationCheck(0, 0, 0.1, 0.2).margin, -0.1);
  for (const args of [[0, 1, 0, 0], [0, 0, 1, -1], [0, 0.0001, 1, 0], [NaN, 0, 1, 0]]) {
    assert.throws(() => calibrationCheck(...args), RangeError);
  }
});
