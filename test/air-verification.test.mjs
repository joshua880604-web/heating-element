import test from 'node:test';
import assert from 'node:assert/strict';
import { airVerification } from '../src/air-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools, sizingGroups } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each air heater case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(airVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of airVerification) {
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
  for (const key of ['ahuMix', 'ptcStart']) {
    assert.equal(sizingGroups[key], 'airChecks');
    for (const [name,,,min,max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

test('mixed air accounts for outdoor mass fraction and actual enabled stages', () => {
  for (const [outdoor, recirc, inlet, duty, outlet] of [[0.3, 0.7, 16, 14.07, 28], [0.6, 0.4, 7, 23.115, 19]]) {
    const { mixed, demand, discharge } = run('ahuMix', { outdoor, recirc });
    assert.equal(mixed, inlet);
    assert.equal(demand, duty);
    assert.ok(Math.abs(discharge - outlet) < 1e-12);
  }
  assert.throws(() => run('ahuMix', { outdoor: 0, recirc: 0 }), RangeError);
  assert.equal(run('ahuMix', { outdoor: 0, target: 15 }).demand, 0);
  assert.equal(run('ahuMix', { recirc: 0, enabled: 0 }).discharge, -5);
  assert.equal(run('ahuMix', { target: 16 }).demand, 0);
});

test('DC fan and core current margins stay independent down to a milliamp', () => {
  const { start, run: steady, startMargin, runMargin } = run('ptcStart');
  assert.deepEqual([start, steady, startMargin, runMargin], [15.5, 7, -1.5, 3]);
  assert.equal(run('ptcStart', { fanPeak: 1 }).startMargin, 1);
  assert.equal(run('ptcStart', { cold: 0.1, fanPeak: 0.2, pulse: 0.3 }).startMargin, 0);
  assert.equal(run('ptcStart', { continuous: 6.999 }).runMargin, -0.001);
});

test('inline example checks flange stack separately from elbow allowances', () => {
  assert.equal(run('inlineSpace').gap, -8);
  assert.equal(run('inlineSpace', { opening: 808 }).gap, 0);
  assert.deepEqual([900 - 609.6, 700 - 609.6, 900 - 1219.2].map(n => n.toFixed(1)), ['290.4', '90.4', '-319.2']);
});

test('open-coil example uses only active length for the equal-resistance comparison', () => {
  const { helix, length } = run('coilPath');
  assert.equal((length - helix).toFixed(3), '0.060');
  for (const [d, metres, area, load] of [[1, '1.41725', '44.52', '2.70'], [0.8, '0.90704', '22.80', '5.26']]) {
    const active = helix * d ** 2;
    const surface = 10 * Math.PI * d * active;
    assert.deepEqual([active.toFixed(5), surface.toFixed(2), (120 / surface).toFixed(2)], [metres, area, load]);
  }
});
