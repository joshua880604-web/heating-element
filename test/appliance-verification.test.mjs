import test from 'node:test';
import assert from 'node:assert/strict';
import { applianceVerification } from '../src/appliance-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each appliance case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(applianceVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of applianceVerification) {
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

test('appliance tools reject malformed values and out-of-range measurements', () => {
  for (const key of ['coffeeRecovery', 'kettleStages', 'steamRate', 'spaWarmup']) {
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

test('brew recovery counts only the flush through the coffee boiler and actual heating time', () => {
  const result = run('coffeeRecovery');
  close(result.energy, 30514);
  close(result.recovery, 30.514);
  close(result.required, 30514 / 30);
  close(run('coffeeRecovery', { flush: 0 }).recovery, 18.3084);
  close(run('coffeeRecovery', { seconds: 24 }).required, 30514 / 24);
  assert.equal(run('coffeeRecovery', { seconds: 0 }).required, null);
  for (const inlet of [93, 98]) assert.throws(() => run('coffeeRecovery', { inlet }), RangeError);
});

test('kettle stage losses affect ramp time and evaporation independently', () => {
  const result = run('kettleStages');
  close(result.duration, 190 / 3);
  close(result.capacity, 15120 / 2257);
  for (const available of [0, 0.6]) {
    assert.equal(run('kettleStages', { available }).duration, null);
    assert.equal(run('kettleStages', { available }).capacity, 0);
  }
  close(run('kettleStages', { boilLoss: 6 }).duration, result.duration);
  close(run('kettleStages', { warmLoss: 6 }).capacity, result.capacity);
});

test('burst output has a one-minute energy ceiling independent of continuous target', () => {
  const result = run('steamRate');
  close(result.average, 25);
  close(result.limit, 41.676313961565185);
  close(run('steamRate', { active: 45 }).average, 37.5);
  close(run('steamRate', { net: 0 }).limit, 0);
  close(run('steamRate', { burst: 20 }).limit, 60);
  close(run('steamRate', { active: 0 }).average, 0);
});

test('spa bulk temperature depends on duty while heater-on rise depends on branch flow', () => {
  const result = run('spaWarmup');
  close(result.net, 2);
  close(result.hours, 20900 / 7200);
  close(result.pass, 4 / 4.18);
  close(run('spaWarmup', { minutes: 60 }).hours, 20900 / 10800);
  close(run('spaWarmup', { flow: 120 }).pass, result.pass / 2);
  assert.equal(run('spaWarmup', { minutes: 0 }).pass, null);
  assert.equal(run('spaWarmup', { loss: 4 }).hours, null);
  assert.equal(run('spaWarmup', { minutes: 18, power: 1.1, loss: 0.33 }).hours, null);
  assert.throws(() => run('spaWarmup', { flow: 0.001 }), RangeError);
});
