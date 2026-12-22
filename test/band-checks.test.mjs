import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { bandChecks } from '../public/band-checks.js';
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

test('each band check is published once with sources and its own inquiry product', () => {
  assert.equal(new Set(Object.values(bandChecks).map(t => t.product)).size, 4);
  for (const [key, tool] of Object.entries(bandChecks)) {
    const p = products.find(p => p.id === tool.product);
    const hits = [p.entrySelection, ...productReferences.get(p.id)].filter(s => s?.[2]?.sizingTool === key);
    assert.equal(hits.length, 1);
    assert.ok(hits[0][1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(p.id));
    assert.equal(sizingGroups[key], 'bandChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', '1e3', 'NaN', '0.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('resistance imbalance reverses the power split between circuit models', () => {
  const { parallelA, parallelB, seriesA, seriesB } = run('micaHalfPower');
  close(parallelA, 500);
  close(parallelB, 450);
  close(seriesA + seriesB, 240 ** 2 / 243.2);
  close(seriesA / seriesB, parallelB / parallelA);
  const matched = run('micaHalfPower', { b: 115.2 });
  close(matched.parallelA + matched.parallelB, 1000);
  close(matched.seriesA + matched.seriesB, 250);
  close(run('micaTaper').change, -0.4 * Math.PI);
  close(run('bandArc').area, (Math.PI * 100 - 14) * 0.4);
});

test('the ceramic trial includes blower energy and normalizes by accepted product', () => {
  const { rateA, rateB, change } = run('ceramicEnergy');
  close(rateA, 0.062);
  close(rateB, 0.070);
  close(change, 400 / 31);
  assert.equal(run('ceramicEnergy', { heatA: 0.1, fanA: 0.2, massA: 1, heatB: 0.6, fanB: 0, massB: 2 }).change, 0);
  assert.equal(run('ceramicEnergy', { heatB: 0, fanB: 0 }).change, -100);
  assert.throws(() => run('ceramicEnergy', { heatA: 0, fanA: 0 }), RangeError);
  assert.equal(run('ceramicGuard').margin, -2);
});

test('ceramic energy comparison detects a one-unit cross-product difference at high meter readings', () => {
  const result = run('ceramicEnergy', {
    heatA: 999999.999, fanA: 0, massA: 1000000,
    heatB: 999999.998, fanB: 0, massB: 999999.999,
  });
  assert.ok(result.change < 0);
  assert.ok(Math.abs(result.change + 100 / (999999999 ** 2)) < 1e-29);
});

test('nozzle seat reserves placement error at both ends with exact decimal contact', () => {
  const { usable, margin } = run('nozzleSeat');
  assert.equal(usable, 25.6);
  assert.equal(margin, -0.3);
  const wide = run('nozzleSeat', { land: 28 });
  assert.deepEqual([wide.first, wide.last, wide.margin], [0.8, 1.5, 0.7]);
  const exact = run('nozzleSeat', { land: 27.3 });
  assert.deepEqual([exact.first, exact.last, exact.margin], [0.8, 0.8, 0]);
  assert.equal(run('nozzleSeat', { land: 27.299 }).margin, -0.001);
  assert.equal(run('nozzleSeat', { shift: 0 }).margin, 0.1);
  assert.throws(() => run('nozzleSeat', { land: 1.4 }), RangeError);
});

test('common offset is possible exactly when the two permitted subtraction intervals overlap', () => {
  const { a, b, best, possible } = run('bandOffset');
  assert.deepEqual([a, b, best, possible], [30, 7, 11.5, false]);
  assert.ok(run('bandOffset', { limit: 11.5 }).possible);
  assert.ok(!run('bandOffset', { limit: 11.499 }).possible);
  const reversed = run('bandOffset', { bandA: 150, barrelA: 180, bandB: 173, barrelB: 180 });
  assert.deepEqual([reversed.a, reversed.b, reversed.best], [-30, -7, 11.5]);
  assert.equal(run('bandOffset', { barrelA: 173.001 }).best, 0.0005);
  assert.ok(run('bandOffset', { barrelA: 173, limit: 0 }).possible);
});
