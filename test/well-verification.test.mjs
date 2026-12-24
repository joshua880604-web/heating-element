import test from 'node:test';
import assert from 'node:assert/strict';
import { wellVerification } from '../src/well-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each washer and bath case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(wellVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of wellVerification) {
    const product = products.find(p => p.id === id);
    const references = [product.entrySelection, ...productReferences.get(id)].filter(Boolean);
    assert.equal(references.filter(s => s[2]?.anchor === section[2].anchor).length, 1);
    assert.ok(section[1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(id));
    const forms = references.filter(s => s[2]?.sizingTool && (section[2].sizingTool
      ? s[2].sizingTool === section[2].sizingTool
      : section[2].links.some(([, href]) => href === '#' + s[2].anchor)));
    assert.equal(forms.length, 1);
    const { anchor, sizingTool } = forms[0][2];
    assert.equal(sizingTools[sizingTool].product, id);
    assert.ok(section[2].sizingTool || section[2].links.some(([, href]) => href === '#' + anchor));
  }
});

test('washer and bath tools reject malformed values and out-of-range measurements', () => {
  for (const key of ['partsBasket', 'washerWindow', 'bathPositions', 'curingRecovery']) {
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

test('parts and carriers have independent heat loads for repeated passes', () => {
  const r = run('partsBasket');
  assert.deepEqual([r.partHeat, r.rackHeat, r.balance], [800, 200, -100]);
  close(r.load, 10 / 3);
  assert.equal(run('partsBasket', { rackRise: 10 }).balance, 50);
  assert.equal(run('partsBasket', { rack: 0 }).rackHeat, 0);
  assert.equal(run('partsBasket', { rackRise: 0 }).balance, 100);
  assert.match(run('partsBasket', { rackRise: 20 }).message, /No reserve/);
});

test('a colder washing machine fill consumes more than the available heating interval', () => {
  const cold = run('washerWindow');
  const warm = run('washerWindow', { start: 20 });
  close(cold.energy, 1755.6);
  close(cold.required, 1755.6 / 108);
  close(warm.margin * 60, 64);
  close((cold.required - warm.required) * 60, 250.8 / 1.8);
  assert.match(run('washerWindow', { power: 2.09, minutes: 14 }).message, /No time reserve/);
  for (const start of [50, 55]) assert.throws(() => run('washerWindow', { start }), RangeError);
});

test('bath range uses simultaneous means and preserves signed offsets', () => {
  const r = run('bathPositions');
  assert.deepEqual([r.first, r.second, r.reference, r.near, r.far], [0.36, 0.4, 0.02, 0.08, -0.32]);
  const changed = run('bathPositions', { a2: 39.699 });
  assert.deepEqual([changed.second, changed.far, changed.reference], [0.401, 0.001, -0.301]);
  assert.equal(run('bathPositions', { b1: 40, c1: 40 }).first, 0);
});

test('curing tank time uses only heat remaining after holding loss', () => {
  const r = run('curingRecovery');
  close(r.duration * 60, 2090);
  close(run('curingRecovery', { available: 2 }).duration * 60, 1567.5);
  close(run('curingRecovery', { available: 0.401 }).duration, 41800);
  assert.match(run('curingRecovery', { available: 2.49, minutes: 20 }).message, /No time reserve/);
  for (const available of [0, 0.399, 0.4]) {
    const result = run('curingRecovery', { available });
    assert.equal(result.duration, null);
    assert.match(result.message, /No heat remains/);
  }
});
