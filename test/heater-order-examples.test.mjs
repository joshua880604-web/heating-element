import test from 'node:test';
import assert from 'node:assert/strict';
import { heaterOrderExamples } from '../src/heater-order-examples.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function cases(id) {
  const {tool, presets} = heaterOrderExamples.get(id);
  return presets.map(([, values]) => evaluateSizing(sizingTools[tool], values));
}

test('catalog examples use complete, distinct input sets on their own product', () => {
  assert.equal(heaterOrderExamples.size, 4);
  for (const [id, {tool, presets, table}] of heaterOrderExamples) {
    const {product, fields} = sizingTools[tool];
    assert.equal(product, id);
    assert.ok(table.every(row => row.length === table[0].length));
    assert.equal(presets.length, 2);
    for (const [, values] of presets) {
      assert.deepEqual(Object.keys(values).sort(), fields.map(([key]) => key).sort());
    }
    const [a, b] = cases(id);
    assert.notEqual(a.message, b.message);
  }
});

test('a deeper bore measurement changes the tightest fit from +20 to −10 micrometers', () => {
  const [entry, full] = cases('cartridge-heaters');
  assert.deepEqual([entry.minimum, full.minimum, entry.maximum, full.maximum], [0.02,-0.01,0.08,0.08]);
  assert.match(full.message, /Interference/);
});

test('check 800 W against bare sheath area in square centimeters, excluding both cold ends', () => {
  const id = 'tubular-heaters';
  const {table, caseText} = heaterOrderExamples.get(id);
  const needed = 800 / (Math.PI * 1.2 * 3) * 10;
  assert.ok(caseText.includes(needed.toFixed(2) + ' mm'));
  for (const [index, result] of cases(id).entries()) {
    const cold = [40,60][index];
    const length = 800 - 2 * cold;
    const density = 800 / (Math.PI * 1.2 * length / 10);
    assert.deepEqual(table[index+1], [cold+' mm', length+' mm', density.toFixed(2)+' W/cm²']);
    assert.ok(Math.abs(result.margin - (length-needed)) < 1e-9);
    assert.equal(result.margin < 0, density > 3);
    if (result.margin < 0) assert.ok(caseText.includes((-result.margin).toFixed(2) + ' mm'));
  }
});

test('inches per turn convert to millimeters and deposits reduce both sides of each gap', () => {
  const id = 'finned-tubular-heaters';
  const {table} = heaterOrderExamples.get(id);
  for (const [index, result] of cases(id).entries()) {
    const turns = 4 + index;
    const pitch = 25.4 / turns;
    const gap = pitch - 0.5 - 2 * 0.7;
    assert.ok(Math.abs(result.gap - gap) < 1e-10);
    assert.deepEqual(table[index+1], [turns+' turns/in', ...[pitch, pitch-0.5, gap].map(x => x.toFixed(2)+' mm')]);
  }
});

test('batch energy, losses and displayed warm-up times agree in kWh', () => {
  const id = 'immersion-heaters';
  const {table, caseText} = heaterOrderExamples.get(id);
  const stored = (120 * 4180 + 20000) * (70-20) / 3.6e6;
  assert.ok(caseText.includes((stored + 0.6).toFixed(2) + ' kW'));
  for (const [index, result] of cases(id).entries()) {
    const power = [6, 9][index];
    const minutes = 60 * stored / (power - 0.6);
    assert.ok(Math.abs(result.energy - 26080) < 1e-10);
    assert.match(result.message, /26,080 kJ/);
    assert.ok(Math.abs(result.required - (stored+0.6)) < 1e-10);
    assert.ok(Math.abs(result.duration - minutes) < 1e-10);
    assert.equal(table[index+1][0], power+' kW');
    assert.equal(table[index+1][2], minutes.toFixed(1)+' min');
    assert.equal(result.duration <= 60, power === 9);
  }
});
