import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { products } from '../src/catalog.mjs';

const map = readFileSync(new URL('../docs/keyword-map.md', import.meta.url), 'utf8');
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

test('each English product has one primary phrase and a distinct introduction', () => {
  const rows = [...map.matchAll(/^\| \[([^\]]+)\]\(https:\/\/heatthermo\.com([^)]+)\) \| ([^|]+) \|/gm)];
  const owners = new Map();
  const intros = new Set();
  for (const { path, intro } of products) {
    const matches = rows.filter(row => row[1] === path);
    assert.equal(matches.length, 1, path);
    const [, , url, phrase] = matches[0];
    assert.equal(url, path);
    const key = normalize(phrase);
    assert.ok(key && !owners.has(key), `${key} on ${path} and ${owners.get(key)}`);
    owners.set(key, path);
    const copy = Array.isArray(intro) ? intro.map(part => Array.isArray(part) ? part[0] : part).join('') : intro;
    const text = normalize(copy);
    assert.ok(text && !intros.has(text), path);
    intros.add(text);
  }
});

test('product introduction links point directly to distinct existing alternatives', () => {
  const paths = new Set(products.map(product => product.path));
  for (const { path, intro } of products) {
    if (!Array.isArray(intro)) continue;
    const destinations = new Set();
    for (const part of intro) {
      if (typeof part === 'string') continue;
      const [label, target] = part;
      assert.ok(label.trim() && paths.has(target), `${path} → ${target}`);
      assert.notEqual(target, path);
      assert.ok(!destinations.has(target), path);
      destinations.add(target);
    }
  }
});
