import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { insertChecks } from '../public/insert-checks.js';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-10, a + ' vs ' + b);
}

test('each cartridge check is published once with sources and its own inquiry product', () => {
  assert.equal(new Set(Object.values(insertChecks).map(t => t.product)).size, 4);
  for (const [key, tool] of Object.entries(insertChecks)) {
    const p = products.find(p => p.id === tool.product);
    const hits = [p.entrySelection, ...productReferences.get(p.id)].filter(s => s?.[2]?.sizingTool === key);
    assert.equal(hits.length, 1);
    assert.ok(hits[0][1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(p.id));
    assert.equal(sizingGroups[key], 'insertChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', '1e3', 'NaN', '0.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('each component has its own thermal limit even after shutdown', () => {
  const result = run('terminationPeaks');
  assert.deepEqual([result.sheathMargin, result.spliceMargin, result.leadMargin, result.smallest], [45, -8, 31, -8]);
  assert.equal(run('terminationPeaks', { splice: 200.001 }).smallest, -0.001);
  assert.match(run('terminationPeaks', { splice: 200 }).message, /At limit/);
  assert.match(run('terminationPeaks', { splice: 199.999 }).message, /Below/);
});

test('low density uses lateral area in cm² and unrounded power to test the limit', () => {
  const { required, available, capacity } = run('activeLengthNeeded');
  close(required, 300 / Math.PI);
  assert.equal(available, 80);
  close(capacity, Math.PI * 40);
  assert.match(run('activeLengthNeeded').message, /96 mm rounded up/);
  assert.match(run('activeLengthNeeded', { watts: 125.663 }).message, /Within/);
  assert.match(run('activeLengthNeeded', { watts: 125.664 }).message, /Exceeds/);
  assert.throws(() => run('activeLengthNeeded', { inactive: 100 }), /Inactive/);
  assert.throws(() => run('activeLengthNeeded', { inactive: 101 }), /Inactive/);
});

test('withdrawal stacks only the extra grip reach beyond the projection', () => {
  assert.equal(run('withdrawalSpace').required, 170);
  assert.equal(run('withdrawalSpace').margin, -10);
  assert.equal(run('withdrawalSpace', { space: 170.001 }).margin, 0.001);
  assert.match(run('withdrawalSpace', { space: 0.3, depth: 0.1, projection: 0.2, grip: 0, release: 0 }).message, /No spare/);
});

test('junction setback reverses endpoints and respects inclusive zone limits', () => {
  const { near, far, shallow, deep } = run('junctionWindow');
  assert.deepEqual([near, far, shallow, deep], [96.15, 97.5, 0.35, 0]);
  assert.match(run('junctionWindow', { start: near, end: far }).message, /Inside/);
  assert.match(run('junctionWindow', { start: far }).message, /Partial/);
  assert.match(run('junctionWindow', { start: 97.501 }).message, /Outside/);
  assert.match(run('junctionWindow', { start: 96, end: 96.149 }).message, /Outside/);
  assert.equal(run('junctionWindow', { end: 97.499 }).deep, 0.001);
  assert.equal(run('junctionWindow', { depthMin: 100, backMax: 25.4 / 8 }).near, 96.825);
  for (const values of [{ depthMin: 102 }, { backMin: 4 }, { start: 99 }, { backMax: 100 }]) {
    assert.throws(() => run('junctionWindow', values), RangeError);
  }
});
