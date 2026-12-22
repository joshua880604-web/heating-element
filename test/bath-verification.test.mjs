import test from 'node:test';
import assert from 'node:assert/strict';
import { bathVerification } from '../src/bath-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each immersion case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(bathVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of bathVerification) {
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
  for (const key of ['titaniumLoad', 'ibcWithdrawal']) {
    for (const [name,,, min, max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

test('rack removal can cross the cutoff without exposing the heater', () => {
  const wet = run('rackLevel', { cover: 55, loss: 4 });
  assert.deepEqual([wet.drop, wet.cover, wet.margin], [35, 20, -5.4]);
  assert.match(wet.message, /Below cutoff by 5.4 mm/);
  for (const margin of [-0.001, 0, 0.001]) {
    const result = run('rackLevel', { cover: (60.4 + margin).toFixed(3), loss: 4 });
    assert.equal(result.margin, margin);
    if (!margin) assert.match(result.message, /At cutoff/);
  }
  assert.throws(() => run('rackLevel', { cutoff: 0 }), RangeError);
});

test('titanium load uses active cylindrical area and exact square-inch conversion', () => {
  const rated = run('titaniumLoad');
  near(rated.area, Math.PI * 2 * 240);
  near(rated.density, 1.989436788648692);
  near(rated.imperial, 12.8350503856459);
  near(run('titaniumLoad', { length: 1800 }).density / rated.density, 4 / 3);
  near(run('titaniumLoad', { length: 1800, watts: 2250 }).density, rated.density);
});

test('plating bath standing loss runs for the full cycle', () => {
  const fast = run('rackDuty', { cycle: 5 });
  near(fast.cycleEnergy, 0.3);
  near(fast.average, 3.6);
  near(fast.recovery, 4);
  near(run('rackDuty').cycleEnergy, 2.8 / 6);
  near(run('rackDuty', { loss: 0 }).cycleEnergy, 480 / 3600);
});

test('IBC accounts for residual drainage once and rejects impossible withdrawal', () => {
  const stop = run('ibcWithdrawal');
  assert.deepEqual([stop.removed, stop.remaining, stop.margin], [15, 525, 5]);
  assert.equal(run('ibcWithdrawal', { delay: 20 }).margin, -3);
  assert.equal(run('ibcWithdrawal', { delay: 17 }).margin, 0);
  assert.equal(run('ibcWithdrawal', { delay: 17.001 }).margin, -0.001);
  assert.equal(run('ibcWithdrawal', { flow: 0 }).remaining, 537);
  assert.equal(run('ibcWithdrawal', { delay: 0, extra: 0, atStop: 515 }).margin, -5);
  assert.equal(run('ibcWithdrawal', { atStop: 15 }).remaining, 0);
  assert.throws(() => run('ibcWithdrawal', { atStop: 14.999 }), /exceeds/);
});
