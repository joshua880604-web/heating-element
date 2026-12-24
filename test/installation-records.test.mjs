import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { productModelRecords } from '../src/product-order-records.mjs';

const catalog = new Map(products.map(product => [product.id, product]));
function records(id) {
  return productModelRecords(catalog.get(id), catalog);
}

test('each configuration has usable inspection records without duplicate labels', () => {
  for (const { id } of products) {
    const rows = records(id);
    assert.ok(rows.length >= 2, id);
    assert.equal(new Set(rows.map(([key]) => key)).size, rows.length, id);
    assert.ok(rows.every(([name, instruction]) => name.trim() && instruction.trim()), id);
  }
});

test('surface and rolling contact records do not inherit insertion checks', () => {
  for (const id of ['surface-mount-thermocouple', 'surface-mount-rtd-probes', 'washer-thermocouples']) {
    assert.equal(records(id)[0][0], 'Contact footprint');
    assert.doesNotMatch(records(id).flat().join(' '), /insertion length/i);
  }
  assert.equal(records('roller-surface-thermocouples')[1][0], 'Contact wheel limits');
  assert.match(records('thermocouples')[0][1], /insertion length/i);
});

test('approval checks follow the installed boundary and duty of the selected heater', () => {
  assert.equal(records('tankless-water-heater-elements')[0][0], 'Water circuit drawing');
  assert.equal(records('bayonet-tank-heaters')[0][0], 'Pocket and insert section');
  assert.equal(records('chemical-immersion-heaters')[0][0], 'Wetted material schedule');
  assert.equal(records('coffee-machine-heating-elements')[1][0], 'Recovery record');
  assert.equal(records('immersion-heaters')[0][0], 'Wetted assembly drawing');
  assert.ok(records('screw-plug-immersion').length > 2);
});
