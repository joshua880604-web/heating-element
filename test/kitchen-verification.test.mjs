import test from 'node:test';
import assert from 'node:assert/strict';
import { kitchenVerification } from '../src/kitchen-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each kitchen duty case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(kitchenVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of kitchenVerification) {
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

test('kitchen tools reject malformed values and out-of-range measurements', () => {
  for (const key of ['fryerTrace', 'wetWellLevel', 'rinseWindow', 'steamerMakeup']) {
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

test('fryer timing includes the initial fall and uses the measured return crossing', () => {
  const r = run('fryerTrace');
  assert.deepEqual([r.drop, r.reheating, r.margin], [29, 150, -10]);
  close(r.rate, 9.6);
  assert.equal(run('fryerTrace', { next: 190.001 }).margin, 0.001);
  assert.match(run('fryerTrace', { next: 190 }).message, /No reserve/);
  for (const bad of [{ low: 170 }, { ready: 175.001 }, { bottom: 190 }]) {
    assert.throws(() => run('fryerTrace', bad), RangeError);
  }
});

test('wet well projection starts at latest reading and stops at the refill mark', () => {
  const r = run('wetWellLevel');
  assert.deepEqual([r.rate, r.head, r.remaining, r.margin], [0.2, 9, 45, -5]);
  assert.match(run('wetWellLevel', { next: 45 }).message, /coincides/);
  assert.equal(run('wetWellLevel', { last: 35 }).remaining, undefined);
  assert.match(run('wetWellLevel', { last: 34 }).message, /Already/);
  for (const last of [50, 50.001]) assert.throws(() => run('wetWellLevel', { last }), RangeError);
});

test('rinse cycle average can conceal an energy deficit during consecutive racks', () => {
  const r = run('rinseWindow');
  close(r.energy, 313.5);
  close(r.average, 5.225);
  close(r.required, 313.5 / 45);
  close(r.balance, -43.5);
  const full = run('rinseWindow', { blocked: 0, power: 5.225 });
  close(full.required, full.average);
  assert.match(full.message, /No energy reserve/);
  assert.throws(() => run('rinseWindow', { blocked: 60 }), RangeError);
});

test('steam duty replaces evaporated and drained water but only vaporizes the former', () => {
  const r = run('steamerMakeup');
  close(r.boiling, 4.78638539266);
  close(r.steam, 4.039524471206);
  close(r.steam * 2256.4 + (r.steam + 1) * 334.4, 10800);
  close(run('steamerMakeup', { drain: 0 }).steam, 4.16859657249);
  close(run('steamerMakeup', { inlet: 100 }).steam, r.boiling);
  const exact = run('steamerMakeup', { power: 4.18, drain: 45 });
  assert.equal(exact.available, 0);
  assert.match(exact.message, /No sustained steam/);
  assert.equal(run('steamerMakeup', { power: 4.18, drain: 45.001 }).steam, 0);
  assert.ok(run('steamerMakeup', { power: 4.18, drain: 44.999 }).steam > 0);
});
