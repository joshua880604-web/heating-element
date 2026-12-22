import test from 'node:test';
import assert from 'node:assert/strict';
import { stripVerification } from '../src/strip-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools, sizingGroups } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each strip case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(stripVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of stripVerification) {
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
  assert.equal(sizingGroups.finnedStripProfile, 'fieldChecks');
});

test('mica slots include two semicircles and exclude no material twice', () => {
  const voids = (2 * (20 * 10 + Math.PI * 5 ** 2)).toFixed(2);
  assert.equal(voids, '557.08');
  const slot = run('micaFace', { voids });
  assert.equal(slot.area.toFixed(2), '54.43');
  assert.equal(slot.load.toFixed(3), '5.512');
  assert.equal(run('micaFace', { voids: 600 }).area, 54);
  assert.throws(() => run('micaFace', { voids: 6000 }), RangeError);
});

test('a sliding bolt can run out of travel even with positive total slot clearance', () => {
  const travel = (500 * (17 * 300 - 12 * 120)) / 1e6;
  assert.equal(run('stripSlot', { travel }).margin, 0.17);
  const { available, margin } = run('stripSlot', { travel, offset: 0.35 });
  assert.deepEqual([available, margin], [1.65, -0.18]);
});

test('finned strip bank width constrains quantity separately from the hot-row rating', () => {
  const { count } = run('finBank');
  assert.equal(count, 4);
  assert.equal(count * 350, 1400);
  assert.equal(count * 14 * 20, 1120);
  assert.equal(run('finBank', { width: 291.999 }).count, 3);
  assert.equal(run('finBank', { width: 292 }).count, 4);
});

test('an area-weighted mean above the minimum can hide a low section', () => {
  const { mean, flow, margin, lowest, message } = run('finnedStripProfile');
  assert.ok(Math.abs(mean - 3.24) < 1e-12);
  assert.ok(Math.abs(flow - 699.84) < 1e-10);
  assert.deepEqual([lowest, margin], [2.1, -0.9]);
  assert.match(message, /Below minimum in left/);
  assert.equal(run('finnedStripProfile', { middleArea: 120 }).mean, 3);
});

test('profile handles multiple low sections, zero flow and exact thresholds', () => {
  const profile = values => run('finnedStripProfile', values);
  assert.match(profile({ right: 2.999 }).message, /left, right/);
  assert.match(profile({ left: 3 }).message, /no reserve/);
  assert.equal(profile({ left: 3.001 }).margin, 0.001);
  const stopped = profile({ left: 0, middle: 0, right: 0 });
  assert.deepEqual([stopped.flow, stopped.mean, stopped.margin], [0, 0, -3]);
  for (const [key,,,min,max] of sizingTools.finnedStripProfile.fields) {
    for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
      assert.throws(() => profile({ [key]: bad }), RangeError);
    }
  }
});
