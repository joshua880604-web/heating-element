import test from 'node:test';
import assert from 'node:assert/strict';
import { infraredVerification } from '../src/infrared-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools, sizingGroups } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each infrared case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(infraredVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of infraredVerification) {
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
  for (const key of ['quartzMap', 'carbonAbsorption', 'halogenStart']) {
    assert.equal(sizingGroups[key], 'infraredChecks');
    for (const [name,,,min,max] of sizingTools[key].fields) {
      for (const bad of [min - 0.001, max + 1, '', 'NaN', '1e2', '0.0001']) {
        assert.throws(() => run(key, { [name]: bad }), RangeError);
      }
    }
  }
});

test('quartz maps compare both measured extremes and do not extrapolate from distance', () => {
  const { marginA, marginB } = run('quartzMap');
  assert.deepEqual([marginA, marginB], [-2, 0.5]);
  const at = run('quartzMap', { a: 500, highA: 10, lowB: 5.999 });
  assert.deepEqual([at.marginA, at.marginB], [0, -0.001]);
  assert.match(at.message, /500 mm is at limit/);
  assert.equal(run('quartzMap', { a: 1000 }).marginA, marginA);
  for (const change of [{ min: 11 }, { lowA: 13 }, { highB: 6 }, { min: 0, max: 0 }]) {
    assert.throws(() => run('quartzMap', change), RangeError);
  }
});

test('carbon web energy reflects both transmitted and reflected fractions', () => {
  const { percent, seconds, absorbedFlux, energy } = run('carbonAbsorption');
  assert.deepEqual([percent, seconds, absorbedFlux], [65, 12, 5.2]);
  assert.ok(Math.abs(energy - 62.4) < 1e-12);
  assert.ok(Math.abs(run('carbonAbsorption', { transmitted: 35 }).energy - 43.2) < 1e-12);
  assert.equal(run('carbonAbsorption', { reflected: 0, transmitted: 0 }).energy, 96);
  assert.equal(run('carbonAbsorption', { reflected: 33.333, transmitted: 66.667 }).energy, 0);
  assert.throws(() => run('carbonAbsorption', { reflected: 33.334, transmitted: 66.667 }), /cannot exceed/);
  assert.equal(run('carbonAbsorption', { speed: 6 }).energy, energy / 2);
});

test('last halogen group includes the current of the already hot lamps', () => {
  const { running, simultaneous, staged } = run('halogenStart');
  assert.deepEqual([running, simultaneous], [25, 210]);
  assert.ok(Math.abs(staged - (70 + 4000 / 240)) < 1e-12);
  assert.equal(run('halogenStart', { batch: 6 }).staged, simultaneous);
  assert.equal(run('halogenStart', { count: 1, batch: 1 }).staged, 35);
  for (const change of [{ count: 2.5 }, { batch: 1.5 }, { batch: 7 }, { cold: 0 }]) {
    assert.throws(() => run('halogenStart', change), RangeError);
  }
});

test('ceramic bank speed match preserves energy per metre but changes dwell time', () => {
  const { initial, proposed } = run('lineInput');
  assert.deepEqual([initial, proposed], [120, 72]);
  assert.equal(run('lineInput', { power: 10 }).proposed, initial);
  const dwell = (length, speed) => length / speed * 60;
  assert.deepEqual([dwell(1.5, 3), dwell(1.5, 5), dwell(1, 5), dwell(2.5, 5)], [30, 18, 12, 30]);
});
