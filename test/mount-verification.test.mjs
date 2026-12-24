import test from 'node:test';
import assert from 'node:assert/strict';
import { mountVerification } from '../src/mount-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each immersion interface case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(mountVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of mountVerification) {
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
  for (const key of ['flangePull', 'plugSeat', 'clampPassage', 'thermostatCycle']) {
    for (const [name,,, min, max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

test('flange projection budget accounts for handling space even with the head removed', () => {
  const { headBudget, required, margin } = run('flangePull');
  assert.deepEqual([headBudget, required, margin], [200, 1550, -50]);
  assert.equal(run('flangePull', { head: 190 }).margin, 10);
  assert.equal(run('flangePull', { head: 200 }).margin, 0);
  assert.match(run('flangePull', { space: 1299.999, head: 0 }).message, /alone exceed/);
});

test('plug drawing shifts retain both seating extremes', () => {
  const { minShift, maxShift } = run('plugSeat');
  assert.deepEqual([minShift, maxShift], [-2, -1]);
  const revised = run('plugSeat', { start: 23.5, end: 26.5 });
  assert.deepEqual([revised.wallMargin, revised.tipMargin], [0.5, 0.5]);
  const zero = run('plugSeat', { out: 5, into: 5 });
  assert.deepEqual([zero.minShift, zero.maxShift], [0, 0]);
  assert.match(run('plugSeat', { out: 5, into: 5.001 }).message, /No common shift/);
});

test('clamp passage uses the limiting bore and halves the diametral difference', () => {
  const { bore, gap, margin } = run('clampPassage');
  assert.deepEqual([bore, gap, margin], [33, 0.5, -0.5]);
  assert.equal(run('clampPassage', { seal: 34 }).margin, 0);
  assert.equal(run('clampPassage', { ferrule: 31.999 }).gap, -0.0005);
  assert.match(run('clampPassage', { nozzle: 32 }).message, /Contact/);
  assert.match(run('clampPassage', { nozzle: 33 }).message, /gasket, nozzle/);
});

test('thermostat differential and the process swing include distinct events', () => {
  const { differential, overshoot, undershoot, span, lowMargin, highMargin } = run('thermostatCycle');
  assert.deepEqual([differential, overshoot, undershoot, span, lowMargin, highMargin], [4, 2.5, 0.5, 7, 0.5, -0.5]);
  const tight = run('thermostatCycle', { peak: 62, trough: 58, high: 62, low: 58.001 });
  assert.deepEqual([tight.span, tight.highMargin, tight.lowMargin], [4, 0, -0.001]);
  for (const bad of [{on: 62}, {peak: 61.999}, {trough: 58.001}, {low: 64}]) {
    assert.throws(() => run('thermostatCycle', bad), RangeError);
  }
});
