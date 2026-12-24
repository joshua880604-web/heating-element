import test from 'node:test';
import assert from 'node:assert/strict';
import { waterVerification } from '../src/water-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each water duty case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(waterVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of waterVerification) {
    const product = products.find(p => p.id === id);
    const references = [product.entrySelection, ...productReferences.get(id)].filter(Boolean);
    assert.equal(references.filter(s => s[2]?.anchor === section[2].anchor).length, 1);
    assert.ok(section[1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(id));
    const forms = references.filter(s => s[2]?.sizingTool);
    assert.equal(forms.length, 1);
    const { anchor, sizingTool } = forms[0][2];
    assert.equal(sizingTools[sizingTool].product, id);
    assert.ok(section[2].sizingTool || section[2].links.some(([, href]) => href === '#' + anchor));
  }
});

test('new tools reject malformed values and out-of-range measurements', () => {
  for (const key of ['boilerRefill', 'tanklessDemand', 'scaleDrop', 'dispenserDraws']) {
    for (const [name,,, min, max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, actual + ' vs ' + expected);
}

test('boiler refill budget excludes time without heat and separates working mass from draw mass', () => {
  const result = run('boilerRefill');
  close(result.start, 26.125);
  close(result.recovery, 418);
  close(result.margin, -148);
  close(result.required, 1254 / 270);
  assert.match(run('boilerRefill', { interval: 448 }).message, /No time reserve/);
  close(run('boilerRefill', { interval: 447.999 }).margin, -0.001);
  close(run('boilerRefill', { tank: 4 }).recovery, result.recovery);
  for (const bad of [{ tank: 3.999 }, { delay: 300 }, { target: 15 }]) {
    assert.throws(() => run('boilerRefill', bad), RangeError);
  }
});

test('tankless start threshold and peak heat demand give separate decisions', () => {
  const result = run('tanklessDemand');
  close(result.flow, 8);
  close(result.required, 19.50666666667);
  close(result.capacity, 7.38209159262);
  assert.match(result.message, /42.2967 °C/);
  close(run('tanklessDemand', { inlet: 20 }).required, 13.93333333333);
  assert.match(run('tanklessDemand', { first: 0.999, second: 0 }).message, /Below start/);
  assert.match(run('tanklessDemand', { first: 0.7, second: 0.3 }).message, /Within/);
  assert.match(run('tanklessDemand', { first: 6, second: 0, power: 14.63 }).message, /no reserve/);
  assert.throws(() => run('tanklessDemand', { target: 9 }), RangeError);
});

test('scale change reverses with measurement order and vanishes for equal thickness', () => {
  const result = run('scaleDrop');
  close(result.drop, 250 * Math.log(1.1));
  close(result.comparison, 250 * Math.log(1.2));
  close(result.change, 21.7528442474);
  close(run('scaleDrop', { scale: 1, later: 0.5 }).change, -result.change);
  close(run('scaleDrop', { later: 0 }).change, -result.drop);
  close(run('scaleDrop', { later: 0.5 }).change, 0);
  close(run('scaleDrop', { conductivity: 2 }).change, result.change / 2);
});

test('dispenser refills before reheating and stops at target', () => {
  const result = run('dispenserDraws');
  close(result.recovery, 135.85);
  close(result.second, 79.2673444976);
  close(result.third, 74.251270933);
  close(run('dispenserDraws', { seconds: 0 }).third, 69.765625);
  close(run('dispenserDraws', { seconds: 0, draw: 2 }).second, 20);
  close(run('dispenserDraws', { seconds: 135.85 }).third, 85);
  close(run('dispenserDraws', { seconds: 1000 }).second, 85);
  assert.throws(() => run('dispenserDraws', { draw: 2.001 }), RangeError);
  assert.throws(() => run('dispenserDraws', { inlet: 85 }), RangeError);
});
