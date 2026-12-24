import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { orderFields } from '../src/order-checks.mjs';
import { productEmail, reviewFor } from '../src/product-inquiry.mjs';
import { quoteProductCatalog, quoteFamilies, quoteFamilyFor } from '../src/quote-products.mjs';

test('each product email includes the exact page and its editable engineering prompts', () => {
  const recipient = 'sales+rfq@example.invalid';
  const origin = 'https://heatthermo.com';
  const drafts = new Set();
  for (const product of products) {
    const link = productEmail(product, recipient, origin);
    const url = new URL(link);
    assert.equal(url.protocol, 'mailto:');
    assert.equal(decodeURIComponent(url.pathname), recipient);
    assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
    assert.equal(url.searchParams.get('subject'), 'RFQ - ' + product.name);
    const lines = url.searchParams.get('body').split('\r\n\r\n');
    assert.equal(lines[1], origin + product.path);
    assert.deepEqual(lines.slice(5), orderFields(product));
    assert.ok(link.length < 2000, product.id);
    drafts.add(link);
  }
  assert.equal(drafts.size, products.length);
});

test('the picker, checklist and review guidance agree on product scope', () => {
  const catalog = quoteProductCatalog(products.map(p => ({ ...p, specs: orderFields(p) })), new Map());
  const byFamily = new Map();
  for (const [i, product] of products.entries()) {
    const { id, family, specs } = catalog[i];
    assert.equal(id, product.id);
    assert.equal(family, quoteFamilyFor(product).id);
    assert.deepEqual(specs.split(' · '), orderFields(product), id);
    const review = reviewFor(product);
    assert.ok(review.trim() && !review.includes('undefined'), id);
    byFamily.set(family, review);
  }
  assert.deepEqual(new Set(byFamily.keys()), new Set(quoteFamilies.map(f => f.id)));
  assert.equal(new Set(byFamily.values()).size, byFamily.size);
});
