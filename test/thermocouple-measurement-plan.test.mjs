import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function check(key, overrides = {}) {
  const tool = sizingTools[key];
  return evaluateSizing(tool, { ...Object.fromEntries(tool.fields.map(([name,,value]) => [name, value])), ...overrides });
}

test('fixed probe interface drawing stays scoped to the probe with the original pitch table', () => {
  const pitch = id => productReferences.get(id).find(([, , options]) => options?.anchor === 'pipe-thread-pitch')[2];
  const probe = pitch('threaded-thermocouple');
  assert.match(probe.drawing.alt, /cable entry.*process connection/);
  assert.deepEqual(probe.table.slice(1, 5), [['1/8','27','28'], ['1/4','18','19'], ['3/8','18','19'], ['1/2','14','14']]);
  for (const id of ['threaded-rtd-probes', 'threaded-thermowells', 'screw-plug-immersion']) {
    assert.deepEqual(pitch(id).table, probe.table);
    assert.equal(pitch(id).drawing, undefined);
  }
});

test('manual round includes both handling and settling for each measuring position', () => {
  const round = check('selectorRound');
  assert.equal(round.seconds, 36);
  assert.equal(round.margin, -6);
  assert.equal(check('selectorRound', {points: 5}).margin, 0);
  assert.equal(check('selectorRound', {wait: 0}).margin, 18);
  assert.equal(check('selectorRound', {handling: 0.1, wait: 0.2, limit: 1.8}).margin, 0);
  assert.equal(check('selectorRound', {limit: 35.999}).margin, -0.001);
  for (const invalid of [{points: 1.5}, {points: 0}, {wait: -1}, {handling: 0}, {limit: 0}]) {
    assert.throws(() => check('selectorRound', invalid), RangeError);
  }
});

test('overhead changes revisit interval but not the first-to-last measurement span', () => {
  const plan = check('scanTiming');
  assert.equal(plan.revisit, 200);
  assert.equal(plan.skew, 140);
  assert.equal(plan.revisitMargin, 0);
  assert.equal(plan.skewMargin, -40);
  assert.equal(check('scanSkew', {interval: 20, rate: 4}).apparent, 0.56);
  assert.equal(check('scanTiming', {channels: 9}).revisit, 220);
  assert.equal(check('scanTiming', {slot: 14}).skew, 98);
  assert.equal(check('scanTiming', {channels: 6}).skewMargin, 0);
  assert.equal(check('scanTiming', {overhead: 0}).skew, plan.skew);
  assert.equal(check('scanTiming', {overhead: 0}).revisit, 160);
  assert.equal(check('scanTiming', {skewLimit: 0}).skewMargin, -140);
  const small = check('scanTiming', {channels: 3, slot: 0.001, overhead: 0.01, revisitLimit: 0.013, skewLimit: 0.002});
  assert.equal(small.revisitMargin, 0);
  assert.equal(small.skewMargin, 0);
  for (const invalid of [{channels: 2.5}, {channels: 1}, {slot: 0}, {overhead: -1}, {skewLimit: -1}, {slot: 0.0001}]) {
    assert.throws(() => check('scanTiming', invalid), RangeError);
  }
});

test('logger example table agrees with the tool and counts individual values, including the stop when scheduled', () => {
  const rows = products.find(p => p.id === 'thermocouple-data-loggers').entrySelection[2].table.slice(1);
  assert.deepEqual(sizingTools.loggerMemory.channelOptions, [4, 8, 12, 16]);
  assert.equal(rows.length, 4);
  for (const [i, channels] of sizingTools.loggerMemory.channelOptions.entries()) {
    const result = check('loggerMemory', {channels});
    assert.equal(result.before, 5760 * channels);
    assert.equal(result.inclusive, 5761 * channels);
    assert.deepEqual(rows[i], [channels + ' channels', result.before.toLocaleString('en-US'), result.inclusive.toLocaleString('en-US')]);
  }
  const offGrid = check('loggerMemory', {channels: 12, hours: 0.001, interval: 1});
  assert.equal(offGrid.before, 48);
  assert.equal(offGrid.inclusive, 48);
  assert.match(offGrid.note, /0.6 s before.*add 12/);
});
