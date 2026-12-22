import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { controllerChecks } from '../public/controller-checks.js';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { products } from '../src/catalog.mjs';

function run(key, overrides = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...overrides });
}

test('controller checks each have a single sourced section and the right inquiry destination', () => {
  assert.equal(new Set(Object.values(controllerChecks).map(t => t.product)).size, 4);
  for (const [key, tool] of Object.entries(controllerChecks)) {
    const product = products.find(p => p.id === tool.product);
    const sections = [product.entrySelection, ...productReferences.get(tool.product)];
    const hits = sections.filter(s => s?.[2]?.sizingTool === key);
    assert.equal(hits.length, 1);
    assert.ok(hits[0][1].some(v => Array.isArray(v) && v[1].startsWith('https://')));
    assert.ok(purchaseReview.has(product.id));
    assert.equal(sizingGroups[key], 'controllerChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', 'NaN', '1e3', '1.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('PID timing detects pulse suppression on both sides and exact thresholds', () => {
  const a = run('pidPulse');
  assert.deepEqual([a.on, a.off, a.cycles, a.shortOn, a.shortOff], [0.3, 9.7, 360, true, false]);
  const b = run('pidPulse', { demand: 97 });
  assert.deepEqual([b.on, b.off, b.shortOn, b.shortOff], [9.7, 0.3, false, true]);
  const c = run('pidPulse', { period: 20 });
  assert.deepEqual([c.on, c.cycles, c.shortOn], [0.6, 180, false]);
  assert.equal(run('pidPulse', { period: 2 }).on, 0.06);
  assert.equal(run('pidPulse', { demand: 5 }).shortOn, false);
  assert.equal(run('pidPulse', { demand: 4.999 }).shortOn, true);
  assert.equal(run('pidPulse', { demand: 95 }).shortOff, false);
  assert.equal(run('pidPulse', { demand: 95.001 }).shortOff, true);
  const both = run('pidPulse', { period: 0.9, demand: 50 });
  assert.ok(both.shortOn && both.shortOff);
});

test('steady PID states do not request switching and legacy tuning examples still agree', () => {
  for (const demand of [0, 100]) {
    const v = run('pidPulse', { demand });
    assert.equal(v.cycles, 0);
    assert.ok(!v.shortOn && !v.shortOff);
    assert.equal(v.on + v.off, 10);
  }
  assert.equal(run('pidPulse', { period: 0.001, demand: 0.001 }).on, 1e-8);
  assert.equal(run('pidBand').equivalent, 2.5);
  assert.equal(run('pidPeak').percent, 15);
});

test('runner current comparison removes the line change before assessing a missing path', () => {
  const { expected, delta, percent } = run('runnerCurrent');
  assert.equal(expected, 4 * 228 / 80);
  assert.equal(delta, -228 / 80);
  assert.equal(percent, -25);
  assert.equal(run('runnerCurrent', { actualA: 11.4 }).delta, 0);
  assert.equal(run('runnerCurrent', { actualA: 0 }).percent, -100);
  assert.equal(run('runnerCurrent', { actualA: 14.25 }).percent, 25);
  assert.equal(run('runnerCurrent', { baseV: 0.3, baseA: 0.1, actualV: 0.9, actualA: 0.3 }).percent, 0);
  assert.equal(run('runnerZones').total.toFixed(2), '20.87');
});

test('trace circuit includes every branch and extra once with no rounding at the limit', () => {
  const { total, margin, message } = run('traceLength');
  assert.equal(total, 350);
  assert.equal(margin, -20);
  assert.match(message, /106\.68 m/);
  assert.equal(run('traceLength', { limit: 540 }).margin, 190);
  assert.equal(run('traceLength', { limit: 380 }).margin, 30);
  assert.equal(run('traceLength', { extras: 0 }).margin, 5);
  assert.equal(run('traceLength', { extras: 5 }).margin, 0);
  assert.equal(run('traceLength', { extras: 5.001 }).margin, -0.001);
  assert.equal(run('traceLength', { main: 329.7, branches: 0.1, extras: 0.2 }).margin, 0);
});

test('terminal path loss scales as current squared and converts millivolts to volts', () => {
  const { milliohms, watts } = run('terminalLoss');
  assert.equal(milliohms, 0.4);
  assert.equal(watts, 0.64);
  assert.equal(run('terminalLoss', { drop: 1 }).watts, 0.16);
  assert.equal(run('terminalLoss', { load: 20 }).watts, 0.16);
  assert.equal(run('terminalLoss', { load: 0 }).watts, 0);
  assert.match(run('terminalLoss', { drop: 0 }).message, /resolution/);
  assert.equal(run('terminalLoss', { load: 10 }).watts, 10 * 0.004);
});
