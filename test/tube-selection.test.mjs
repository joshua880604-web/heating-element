import test from 'node:test';
import assert from 'node:assert/strict';
import { tubeExamples } from '../src/tube-selection.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';
import { products } from '../src/catalog.mjs';
import { calculatorDirectory } from '../src/calculator-directory.mjs';

const expected = {
  tubeBottom: [{margin: 2}, {margin: -1}],
  sicEnvelope: [{lengthMargin: -50, sideMargin: 1}, {lengthMargin: 100, sideMargin: -2}],
  nitridePassage: [
    {minimum: 14, clearance: -1, margin: -1.5},
    {minimum: 14, clearance: 0.5, margin: 0},
  ],
  quartzDuty: [{steadyMargin: 20, peakMargin: 100}, {steadyMargin: -40, peakMargin: 100}],
};

test('protection tube selection examples load eight complete input sets on four existing product pages', () => {
  const directory = calculatorDirectory().flatMap(group => group.items);
  assert.deepEqual([...tubeExamples.values()].map(e => e.tool).sort(), Object.keys(expected).sort());
  for (const [id, example] of tubeExamples) {
    const tool = sizingTools[example.tool];
    const path = products.find(p => p.id === id).path;
    assert.equal(tool.product, id);
    assert.equal(directory.filter(i => i.name === tool.title && i.path.startsWith(path + '#')).length, 1);
    assert.equal(example.presets.length, 2);
    assert.match(example.source[1], /^https:\/\//);
    for (const [index, [, values]] of example.presets.entries()) {
      assert.deepEqual(Object.keys(values).sort(), tool.fields.map(([name]) => name).sort());
      const result = evaluateSizing(tool, values);
      for (const [key, value] of Object.entries(expected[example.tool][index])) {
        assert.equal(result[key], value, example.tool + ' ' + key);
      }
    }
  }
});

test('ceramic tip clearance uses the seat datum and retains one micron of interference', () => {
  const gap = insert => evaluateSizing(sizingTools.tubeBottom, {reach: 499, base: 9, insert}).margin;
  assert.equal(gap(488), 2);
  assert.equal(gap(490), 0);
  assert.equal(gap(490.001), -0.001);
});

test('SiC port reserve is radial and independent of stock length', () => {
  const check = opening => evaluateSizing(sizingTools.sicEnvelope,
    {required: 1100, limit: 1100, opening, od: 28, radial: 1});
  assert.equal(check(30).lengthMargin, 0);
  assert.equal(check(30).sideMargin, 0);
  assert.equal(check(29.999).sideMargin, -0.0005);
  assert.equal(check(30.001).sideMargin, 0.0005);
});

test('nitride bore interference and a missed diametral allowance are distinct', () => {
  const check = (insert, minus = 2) => evaluateSizing(sizingTools.nitridePassage,
    {bore: 16, minus, insert, gap: 0.5});
  assert.equal(check(13.501).clearance, 0.499);
  assert.equal(check(13.501).margin, -0.001);
  assert.equal(check(15, 0.5).margin, 0);
  assert.equal(check(14.001).clearance, -0.001);
  assert.throws(() => check(12, 16), /positive bore/);
});

test('quartz holds and peaks are compared independently and ordered consistently', () => {
  const check = (hold, peak, short = 1300) => evaluateSizing(sizingTools.quartzDuty,
    {hold, peak, continuous: 1160, short});
  assert.equal(check(1160, 1300).steadyMargin, 0);
  assert.equal(check(1160, 1300).peakMargin, 0);
  assert.equal(check(1160.001, 1200).steadyMargin, -0.001);
  assert.equal(check(1100, 1300.001).peakMargin, -0.001);
  assert.throws(() => check(1100, 1099), /sustained/);
  assert.throws(() => check(1100, 1100, 1159), /same material/);
});
