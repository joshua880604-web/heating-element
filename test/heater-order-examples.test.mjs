import test from 'node:test';
import assert from 'node:assert/strict';
import { heaterOrderExamples } from '../src/heater-order-examples.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function cases(id) {
  const {tool, presets} = heaterOrderExamples.get(id);
  return presets.map(([, values]) => evaluateSizing(sizingTools[tool], values));
}

test('catalog examples use complete, distinct input sets on their own product', () => {
  assert.equal(heaterOrderExamples.size, 8);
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

test('parallel branches keep the 12 V supply at 1.5 A but change the surface load', () => {
  const id = 'flexible-heaters';
  const {table, presets} = heaterOrderExamples.get(id);
  for (const [i, result] of cases(id).entries()) {
    const [ra, rb] = [[16,16], [12,24]][i];
    const wa = 12**2 / ra, wb = 12**2 / rb;
    assert.equal(12/ra + 12/rb, 1.5);
    assert.equal(wa + wb, 18);
    assert.deepEqual(presets[i][1], {a:48, b:24, wa, wb});
    assert.equal(result.loadA, wa / 48);
    assert.equal(result.loadB, wb / 24);
    assert.equal(result.mean, 0.25);
    assert.deepEqual(table[i+1], [ra+' Ω / '+rb+' Ω', wa+' W / '+wb+' W', result.loadA+' / '+result.loadB]);
  }
});

test('pad acceptance uses the local peak and high-side allowance', () => {
  const id = 'silicone-rubber-heaters';
  const {table} = heaterOrderExamples.get(id);
  for (const [i, result] of cases(id).entries()) {
    const peak = [76,81][i];
    assert.equal(result.rise, peak-70);
    assert.equal(result.upper, peak+2);
    assert.equal(result.margin, 80-(peak+2));
    assert.deepEqual(table[i+1].slice(1), [peak+' °C', result.upper+' °C', (result.margin < 0 ? '−' : '+')+Math.abs(result.margin)+' °C']);
  }
});

test('the slot chamfer removes 0.4 mm from the flat land, split across two edges', () => {
  const id = 'polyimide-heaters';
  const {table} = heaterOrderExamples.get(id);
  for (const [i, result] of cases(id).entries()) {
    const width = [11000,10600][i];
    const gap = (width-10100)/2-150;
    assert.equal(result.across, gap/1000);
    assert.equal(result.along, 0.8);
    assert.equal(result.across >= 0.2, width >= 10800);
    assert.deepEqual(table[i+1], [width/1000+' × 42 mm',result.across.toFixed(2)+' mm','0.80 mm']);
  }
});

test('use opposite body and circumference extremes for drum end gaps', () => {
  const id = 'silicone-drum-heaters';
  const {table} = heaterOrderExamples.get(id);
  for (const [i, result] of cases(id).entries()) {
    const body = [1740,1840][i];
    const gaps = [1790,1810].flatMap(c => [body-5,body+5].map(l=>c-l));
    assert.equal(result.least, Math.min(...gaps));
    assert.equal(result.most, Math.max(...gaps));
    assert.equal(table[i+1][2].replaceAll('−','-'), result.least+' to '+result.most+' mm');
    assert.match(result.message, i ? /overlap up to 55 mm/ : /Within the stated/);
  }
});

test('closure boundaries include exact limits and detect overlap, zero gap and excess reach', () => {
  const {presets,tool} = heaterOrderExamples.get('silicone-drum-heaters');
  const calc = patch => evaluateSizing(sizingTools[tool], {...presets[0][1], ...patch});
  assert.match(calc({minGap:45,maxGap:75}).message, /Within the stated/);
  assert.match(calc({minGap:45.001}).message, /Insufficient gap/);
  assert.match(calc({maxGap:74.999}).message, /exceeds closure reach/);
  assert.match(calc({body:1785}).message, /Insufficient gap/);
  assert.match(calc({body:1785.001,large:1910}).message, /overlap up to 0.001 mm.*exceeds closure reach/);
  for (const patch of [{body:5},{small:1811},{maxGap:39},{tolerance:-1},{small:0},{body:1750.0001}]) {
    assert.throws(()=>calc(patch),RangeError);
  }
});
