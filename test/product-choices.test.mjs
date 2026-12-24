import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { productChoices, choiceFor } from '../src/product-choices.mjs';

const catalog = new Map(products.map(product => [product.id, product]));

test('each product has a distinct buying question and a different, valid destination', () => {
  assert.deepEqual(new Set(productChoices.keys()), new Set(catalog.keys()));
  const prompts = new Set();
  for (const product of products) {
    const { target, question } = choiceFor(product, catalog);
    assert.match(question, /\?/, product.id);
    assert.ok(!prompts.has(question), product.id);
    prompts.add(question);
    assert.notEqual(target.path, product.path);
    if (Array.isArray(product.intro)) {
      for (const item of product.intro.filter(Array.isArray)) {
        assert.notEqual(item[1].split('#')[0], target.path, product.id);
      }
    }
  }
});

test('related product cards have distinct destinations and cover the catalog', () => {
  const linked = new Set(products.filter(p => catalog.has(p.parent)).map(p => p.id));
  for (const { id, related } of products) {
    assert.equal(related.length, new Set(related).size, id);
    for (const other of related) {
      assert.notEqual(other, id);
      assert.ok(catalog.has(other), other);
      linked.add(other);
    }
  }
  assert.deepEqual(linked, new Set(catalog.keys()));
});

test('direct buyers to the appropriate equipment or complementary instrument', () => {
  for (const [from, to] of [
    ['ceramic-cartridge-heaters', 'pellet-stove-igniters'],
    ['solid-state-relays', 'scr-power-controllers'],
    ['dry-block-calibrators', 'reference-thermometers'],
  ]) {
    assert.equal(choiceFor(catalog.get(from), catalog).target.id, to);
  }
});
