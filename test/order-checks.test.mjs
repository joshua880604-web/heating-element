import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { orderChecks, orderFields } from '../src/order-checks.mjs';
import { quoteProductCatalog } from '../src/quote-products.mjs';
import { prioritizeDecision, productSectionWithAnchor } from '../src/product-decisions.mjs';
import { productReferences } from '../src/product-references.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

test('each product has its own order decision tied to its opening engineering question', () => {
  const checks = new Set();
  const records = new Set();
  assert.equal(orderChecks.size, products.length);
  for (const product of products) {
    const { lead, entry } = prioritizeDecision(
      product.id,
      productSectionWithAnchor(product.entrySelection, 'start-selection'),
      productSectionWithAnchor(product.selection, 'selection-checklist'),
      productReferences.get(product.id) ?? [],
    );
    const { anchor, check, record } = orderChecks.get(product.id);
    assert.equal(anchor, (lead ?? entry)[2].anchor, product.id);
    assert.ok(check.trim() && !checks.has(check), product.id);
    assert.ok(record.trim() && !records.has(record), product.id);
    checks.add(check);
    records.add(record);
    assert.ok(!product.specs.includes(record));
  }
});

test('the English RFQ retains original fields and adds only the selected product record', () => {
  const catalog = quoteProductCatalog(products.map(p => ({...p, specs: orderFields(p)})), new Map());
  for (const [i, product] of products.entries()) {
    assert.equal(catalog[i].id, product.id);
    assert.equal(catalog[i].specs, [...product.specs, orderChecks.get(product.id).record].join(' · '));
  }
});

test('order comparisons preserve tolerances, heating duty, area weighting and sensor limits', () => {
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
  const fit = evaluateSizing(sizingTools.boreFit, {boreMin: 6, boreMax: 6.03, bodyMin: 5.97, bodyMax: 6.01});
  close(fit.minimum, -0.01);
  close(fit.maximum, 0.06);
  const oil = evaluateSizing(sizingTools.oilBatch, {
    volume: 200, density: 0.85, cp: 2, steel: 60, rise: 50, minutes: 60, loss: 0.5, rated: 6, area: 3000,
  });
  close(oil.demand, (17000 + 1500) / 3600 + 0.5);
  close(oil.loading, 2);
  const pad = evaluateSizing(sizingTools.padZones, {a: 45, b: 26, wa: 9, wb: 9});
  close(pad.mean, 18 / 71);
  close(pad.wattsA + pad.wattsB, 18);
  close(pad.wattsA / 45, pad.wattsB / 26);
  const sensor = evaluateSizing(sizingTools.kResponse, {step: 100, band: 2, tau: 4, time: 10});
  close(sensor.required, 15.6480920217);
  close(sensor.residual, 8.2084998624);
  const cable = evaluateSizing(sizingTools.pt1000, {temperature: 25, error: 0.25, rate: 50, contacts: 0.1, length: 10});
  close(cable.loop, 1.1);
  close(cable.maxLength, 8.6982015625);
  const leakage = evaluateSizing(sizingTools.pt1000Shunt, {temperature: 100, leak: 1});
  close(1 / leakage.apparent, 1 / 1385.055 + 1 / 1000000);
  close(leakage.error, -0.5050560695);
});
