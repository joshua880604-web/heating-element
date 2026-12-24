import test from 'node:test';
import assert from 'node:assert/strict';
import { vaporVerification } from '../src/vapor-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each steam and distillation case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(vaporVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of vaporVerification) {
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

test('steam tools reject malformed values and out-of-range measurements', () => {
  for (const key of ['generatorDuty', 'humidifierLoad', 'steamPressureBasis', 'stillResidue']) {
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

test('generator duty uses full enthalpy rise and keeps heat and mass margins distinct', () => {
  const r = run('generatorDuty');
  close(r.rise, 2661.99);
  close(r.output, 216000 / 2661.99);
  close(r.required, 62.852541666667);
  close(r.margin, r.output - 85);
  close(run('generatorDuty', { feed: 335.01 }).output, 89.593469631547);
  assert.match(run('generatorDuty', { feed: 100, outlet: 2500, demand: 90 }).message, /No reserve/);
  assert.throws(() => run('generatorDuty', { feed: 100, outlet: 100 }), RangeError);
});

test('humidifier load converts grams to kilograms and assigns line loss only to generation', () => {
  const r = run('humidifierLoad');
  close(r.base, 9.6);
  close(r.delivered, 10.2);
  close(r.generated, 11.4);
  close(run('humidifierLoad', { entering: 8, loss: 0, uptake: 0 }).generated, 0);
  close(run('humidifierLoad', { entering: 7.999, loss: 0, uptake: 0 }).generated, 0.0024);
  assert.throws(() => run('humidifierLoad', { entering: 8.001 }), RangeError);
});

test('IAPWS-IF97 table 36 temperatures in kelvin at 0.1, 1 and 10 MPa absolute', () => {
  for (const [absolute, kelvin] of [[100, 372.755919], [1000, 453.035632], [10000, 584.149488]]) {
    const r = run('steamPressureBasis', { gauge: absolute - 100 });
    assert.equal(r.absolute, absolute);
    assert.ok(Math.abs(r.temperature + 273.15 - kelvin) <= 0.0000005);
  }
});

test('vented readings add local pressure once and reject values outside the table range', () => {
  const r = run('steamPressureBasis');
  assert.match(r.message, /120.21 °C/);
  assert.match(run('steamPressureBasis', { ambient: 90 }).message, /118.60 °C/);
  close(run('steamPressureBasis', { ambient: 90, gauge: 110 }).temperature, r.temperature);
  assert.equal(run('steamPressureBasis', { gauge: -99.388 }).absolute, 0.612);
  assert.ok(Math.abs(run('steamPressureBasis', { gauge: 21964 }).temperature - 373.946) < 1e-7);
  for (const gauge of [-100, -99.389, 21964.001]) {
    assert.throws(() => run('steamPressureBasis', { gauge }), RangeError);
  }
});

test('distiller keeps both observed and projected residual masses and rejects dry endpoints', () => {
  const r = run('stillResidue');
  assert.deepEqual([r.remaining, r.finalMass, r.finalReserve, r.limit], [0.8, 0.7, -0.3, 2.9]);
  close(r.finalFactor, 4 / 0.7);
  assert.equal(run('stillResidue', { coast: 0 }).finalFactor, r.factor);
  assert.equal(run('stillResidue', { removed: 2.9 }).finalReserve, 0);
  assert.equal(run('stillResidue', { removed: 2.901 }).finalReserve, -0.001);
  assert.throws(() => run('stillResidue', { coast: 0.8 }), RangeError);
  assert.match(run('stillResidue', { minimum: 4 }).message, /lacks the required reserve/);
});
