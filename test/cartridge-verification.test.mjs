import test from 'node:test';
import assert from 'node:assert/strict';
import { cartridgeVerification } from '../src/cartridge-verification.mjs';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function check(key, values) {
  return evaluateSizing(sizingTools[key], values);
}

test('each cartridge service case links to its own existing calculator and a primary source', () => {
  assert.equal(new Set(cartridgeVerification.map(([id]) => id)).size, 5);
  for (const [id, section] of cartridgeVerification) {
    const product = products.find(p => p.id === id);
    const references = [product.entrySelection, ...productReferences.get(id)].filter(Boolean);
    assert.equal(references.filter(s => s[2]?.anchor === section[2].anchor).length, 1);
    assert.ok(section[1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(id));
    const calculators = references.filter(s => s[2]?.sizingTool);
    assert.equal(calculators.length, 1);
    const { anchor, sizingTool } = calculators[0][2];
    assert.equal(sizingTools[sizingTool].product, id);
    assert.ok(section[2].links.some(([, href]) => href === '#' + anchor));
  }
});

test('a clear lead exit does not prevent interference at the ceramic end stop', () => {
  const { exit, reserve } = check('leadTransition', { housing: 32, transition: 38, straight: 12, radius: 10, route: 55 });
  assert.deepEqual([exit, reserve], [6, -5]);
  const hotGap = 80.08 * (1 + 12e-6 * 80) - 80 * (1 + 7.5e-6 * 300);
  assert.equal(hotGap.toFixed(3), '-0.023');
});

test('the finished bore check rounds the maximum heater OD outward', () => {
  const maxOD = 0.124 * 25.4;
  const minBore = 3.18 - 2 * 0.018;
  assert.equal((minBore - maxOD).toFixed(4), '-0.0056');
  const { tight, loose } = check('microBore', {
    small: 3.048, large: Math.ceil(maxOD * 1000) / 1000, low: 3.144, high: 3.176,
  });
  assert.deepEqual([tight, loose], [-0.006, 0.128]);
  assert.ok(tight <= minBore - maxOD);
});

test('current limiting changes the loaded DC voltage and preserves the power balance', () => {
  const input = { voltage: 24, watts: 120, supply: 20, loop: 0.2 };
  const { amps, delivered, loss } = check('dcLoss', input);
  assert.deepEqual([amps, delivered, loss], [4, 76.8, 3.2]);
  assert.equal(delivered + loss, input.supply * amps);
  assert.equal(check('dcLoss', { ...input, supply: 24 }).delivered.toFixed(1), '110.6');
});

test('a partially failed zone must be summed separately from a healthy one', () => {
  const input = { zones: 1, count: 2, voltage: 120, power: 240 };
  const healthy = check('cartridgeZones', input);
  const remaining = check('cartridgeZones', { ...input, count: 1 });
  assert.match(healthy.message, /One zone with 2 cartridges draws/);
  assert.match(remaining.message, /One zone with 1 cartridge draws/);
  assert.deepEqual([healthy.amps, remaining.amps], [4, 2]);
  assert.equal(healthy.watts + remaining.watts, 720);
  assert.equal(remaining.watts / healthy.watts, 0.5);
  assert.equal((healthy.watts + remaining.watts) / (2 * healthy.watts), 0.75);
});

test('use the lowest local surface through shutdown even with a submerged tip', () => {
  const input = { depth: 180, cold: 65, level: 45 + 3 + 8 + 4, cover: 10 };
  const { submerged, margin } = check('wetLength', input);
  assert.deepEqual([submerged, margin], [120, -5]);
  assert.equal(check('wetLength', { ...input, level: 40 + 15 }).margin, 0);
  assert.equal(check('wetLength', { ...input, level: 55.001 }).margin, -0.001);
});
