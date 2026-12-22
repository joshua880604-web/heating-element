import test from 'node:test';
import assert from 'node:assert/strict';
import { flowVerification } from '../src/flow-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

test('each circulation case has a source, a single matching calculator and a buyer record', () => {
  assert.equal(new Set(flowVerification.map(([id]) => id)).size, 4);
  for (const [id, section] of flowVerification) {
    const product = products.find(p => p.id === id);
    const references = [product.entrySelection, ...productReferences.get(id)].filter(Boolean);
    assert.equal(references.filter(s => s[2]?.anchor === section[2].anchor).length, 1);
    assert.ok(section[1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(id));
    const forms = references.filter(s => s[2]?.sizingTool);
    assert.equal(forms.length, 1);
    const { anchor, sizingTool } = forms[0][2];
    assert.equal(sizingTools[sizingTool].product, id);
    assert.ok(section[2].links.some(([, href]) => href === '#' + anchor));
  }
});

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} differs from ${expected}`);
}

test('reduced flow produces a larger rise at the same useful power', () => {
  const design = run('usefulFlowHeat');
  const reduced = run('usefulFlowHeat', { flow: 600, outlet: 37 });
  near(design.capacityRate, 0.836);
  near(reduced.capacityRate, 4.18 / 6);
  near(reduced.fluid, 8.36);
  near(reduced.difference, design.difference);
  assert.match(design.message, /0.836 kW/);
});

test('a shorter compressed air shot can require twice the peak at equal energy', () => {
  const slow = run('airPulse');
  const fast = run('airPulse', { flow: 1200, on: 5 });
  for (const shot of [slow, fast]) {
    near(shot.energy, 6.03);
    near(shot.average, 0.1005);
    near(shot.volume, 100);
    assert.match(shot.message, /100 reference L.*6.03 kJ/);
  }
  near(fast.peak, 1.206);
  near(fast.peak, 2 * slow.peak);
});

test('the first oil heating step is checked at actual branch flow', () => {
  for (const [flow, rise] of [[30, 5], [10, 15]]) {
    const result = run('oilDuty', { flow, rise });
    near(result.power, 4.25);
    near(result.risePerKW * result.power, rise);
    assert.match(result.message, /K per useful kW/);
  }
});

test('water makeup closure and warmer return reduce load independently', () => {
  const fill = run('mixedWater');
  near(fill.returnDuty, 6.27);
  near(fill.makeupDuty, 8.778);
  near(fill.power, 15.048);
  assert.match(fill.message, /6.27 kW.*8.778 kW/);
  const closed = run('mixedWater', { makeupFlow: 0 });
  near(closed.power, 6.27);
  near(closed.makeupDuty, 0);
  assert.equal(run('mixedWater', { makeupFlow: 0, makeupTemp: 75 }).makeupDuty, 0);
  near(run('mixedWater', { makeupFlow: 0, returnTemp: 58 }).power, 2.09);
});

test('hotter inlet offsets demand without converting the signed term to a positive load', () => {
  const neutral = run('mixedWater', { returnTemp: 68.4 });
  assert.equal(neutral.power, 0);
  near(neutral.returnDuty, -8.778);
  near(neutral.returnDuty + neutral.makeupDuty, 0);
  assert.throws(() => run('mixedWater', { returnTemp: 68.401 }), /cooling/);
  const warm = run('mixedWater', { makeupTemp: 70 });
  near(warm.makeupDuty, -2.09);
  near(warm.power, 4.18);
});
