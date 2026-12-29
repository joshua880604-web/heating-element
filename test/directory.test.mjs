import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesWords, searchWords } from '../public/directory.js';
import { cardRoutes, featuredProducts } from '../src/directory.mjs';
import { entries } from '../src/locales/products.mjs';

const matches = (label, input) => matchesWords(searchWords(label), searchWords(input));

test('directory search recognizes sensor codes without matching longer models', () => {
  for (const input of ['PT100', 'Pt 100', 'pt-100']) {
    assert.ok(matches('RTD Pt100-Widerstandsthermometer', input));
    assert.ok(!matches('Pt1000 temperature sensors', input));
  }
  assert.ok(matches('type-k Thermoelement', 'type K'));
  assert.ok(!matches('type-j Kabel', 'type K'));
  assert.ok(matches('solid-state-relays Твердотільні реле', 'SSR'));
  assert.ok(matches('Densidad de potencia (W/cm²)', 'w/cm2'));
  assert.ok(matches('Termorresistências', 'termorresistencia'));
  assert.ok(matches('Außenmaß', 'aussenmass'));
  assert.ok(!matches('ї', 'і'));
  assert.ok(!matches('й', 'и'));
  assert.ok(matches('Kanalheizer', ''));
});

test('featured product IDs are unique and available in localized catalogs', () => {
  const localized = new Set(entries.map(([id]) => id));
  assert.equal(new Set(featuredProducts).size, 9);
  assert.equal(featuredProducts.length, 9);
  for (const id of featuredProducts) assert.ok(localized.has(id), id);
});

test('a card without a matched tool keeps the buyer on the product checklist', () => {
  const html = cardRoutes({id:'x', path:'/x/', name:'A & B'}, 'en', '/request-a-quote/');
  assert.match(html, /href="\/x\/#rfq-checklist"/);
  assert.match(html, /href="\/request-a-quote\/\?product=x#engineering-rfq"/);
  assert.match(html, /A &amp; B/);
  assert.doesNotMatch(html, /data-open-tool/);
});

test('Chinese product searches accept model codes directly next to Han characters', () => {
  assert.ok(matches('K 型热电偶', 'Ｋ型热电偶'));
  assert.ok(!matches('J 型热电偶', 'K型热电偶'));
  assert.ok(!matches('示值偏差 · K T 型热电偶', 'K 型热电偶'));
  assert.ok(matches('Pt100 铂电阻温度传感器', 'PT100铂电阻'));
  assert.ok(!matches('Pt1000 铂电阻传感器', 'Pt100铂电阻'));
  assert.ok(matches('加热器用固态继电器（SSR）', '固态继电器SSR'));
});
