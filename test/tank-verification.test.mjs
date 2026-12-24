import test from 'node:test';
import assert from 'node:assert/strict';
import { tankVerification } from '../src/tank-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each tank heater case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(tankVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of tankVerification) {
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

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} differs from ${expected}`);
}

test('new tools reject malformed values and out-of-range measurements', () => {
  for (const key of ['oilBatch', 'hydraulicDraw', 'drumCover', 'bayonetGap']) {
    for (const [name,,, min, max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

test('oil warm-up checks available power separately from energized sheath load', () => {
  const batch = run('oilBatch');
  near(batch.total, 18500 / 3600);
  near(batch.demand, 20300 / 3600);
  near(batch.percent, (20300 / 21600) * 100);
  assert.equal(batch.loading, 2);
  const slow = run('oilBatch', { minutes: 120 });
  near(slow.total, batch.total / 2);
  assert.equal(slow.loading, batch.loading);
  assert.match(run('oilBatch', { rated: 5 }).message, /exceeds/);
  assert.doesNotMatch(run('oilBatch', { volume: 60, density: 1, cp: 2, steel: 0, rise: 30, loss: 0, rated: 1 }).message, /exceeds/);
});

test('net reservoir change is cap end supply minus rod side return', () => {
  const { litres, drop, remaining, margin } = run('hydraulicDraw');
  const cap = Math.PI * 50 ** 2;
  const annulus = Math.PI * (50 ** 2 - 25 ** 2);
  near(litres, (cap - annulus) * 2000 / 1e6);
  near(drop, 15.707963267948966);
  near(remaining, 40 - drop);
  near(margin, 15 - drop);
  assert.equal(run('hydraulicDraw', { stroke: 0, cover: 25 }).margin, 0);
  assert.match(run('hydraulicDraw', { cover: 5 }).message, /Exposed/);
});

test('mount extremes constrain opposite sides of a drum heater', () => {
  const safe = { level: 265, variation: 2 };
  const { margin, lowerMargin } = run('drumCover', safe);
  assert.deepEqual([margin, lowerMargin], [4.1, 0]);
  assert.equal(run('drumCover', { ...safe, sludge: 14 }).lowerMargin, -6);
  const raised = run('drumCover', { ...safe, sludge: 14, lift: 26 });
  assert.deepEqual([raised.margin, raised.lowerMargin], [-1.9, 0]);
  assert.throws(() => run('drumCover', { variation: 20.001 }), /Downward/);
});

test('bayonet fit combines limiting tolerances and signed relative movement', () => {
  const { cold, hot, margin } = run('bayonetGap');
  assert.deepEqual([cold, hot, margin], [1, -2, -3]);
  assert.equal(run('bayonetGap', { reach: 892 }).margin, 0);
  assert.equal(run('bayonetGap', { reach: 892.001 }).margin, -0.001);
  assert.equal(run('bayonetGap', { growth: -3 }).hot, 4);
  assert.match(run('bayonetGap', { growth: 1 }).message, /tip contact/);
  assert.throws(() => run('bayonetGap', { minus: 900 }), /positive/);
});
