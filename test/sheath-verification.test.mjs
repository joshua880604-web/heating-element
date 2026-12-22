import test from 'node:test';
import assert from 'node:assert/strict';
import { sheathVerification } from '../src/sheath-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each chemical service case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(sheathVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of sheathVerification) {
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
  for (const key of ['bathStartup', 'quartzRack', 'chlorideBalance', 'linedBore']) {
    for (const [name,,, min, max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

test('startup losses remain a power term as the time changes', () => {
  const hour = run('bathStartup');
  near(hour.mass, 460);
  near(hour.liquid, 46920 / 3600);
  near(hour.vessel, 0.75);
  near(hour.total, 49620 / 3600 + 2);
  near(run('bathStartup', { minutes: 45 }).total, 49620 / 2700 + 2);
  near(run('bathStartup', { hardware: 0, loss: 0 }).total, hour.liquid);
});

test('quartz clearance distinguishes drawing shortfall from physical contact', () => {
  const gap = run('quartzRack');
  assert.deepEqual([gap.nearest, gap.margin], [15, -5]);
  assert.equal(run('quartzRack', { swing: 12 }).margin, 7);
  assert.equal(run('quartzRack', { gap: 50 }).margin, 0);
  assert.match(run('quartzRack', { gap: 30 }).message, /contact/);
  assert.equal(run('quartzRack', { gap: 29.999 }).nearest, -0.001);
});

test('a parallel offset reduces the radial margin by the full offset', () => {
  assert.equal(run('linedBore').diameter, 94);
  for (const [offset, expected] of [[0, 1], [0.8, 0.2], [1, 0], [1.2, -0.2], [0.999, 0.001]]) {
    const centered = { part: 92, offset };
    assert.equal(run('linedBore', centered).margin, expected);
    assert.equal(run('linedBore', { ...centered, bore: 94, lining: 0 }).margin, expected);
  }
  assert.match(run('linedBore', { part: 92, offset: 1 }).message, /Contact/);
});

test('retained chloride mass is conserved before any refill', () => {
  const water = run('chlorideBalance');
  assert.deepEqual([water.grams, water.factor, water.concentration], [60, 1.25, 150]);
  assert.equal(run('chlorideBalance', { final: 500 }).concentration, 120);
  assert.equal(run('chlorideBalance', { chloride: 0 }).concentration, 0);
  assert.throws(() => run('chlorideBalance', { final: 500.001 }), /exceed/);
});
