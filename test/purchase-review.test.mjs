import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { purchaseChecks } from '../public/purchase-checks.js';
import { purchaseCases } from '../src/purchase-cases.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { productReferences } from '../src/product-references.mjs';
import { products } from '../src/catalog.mjs';

function run(key, overrides = {}) {
  const tool = purchaseChecks[key];
  const values = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...values, ...overrides });
}

test('each buyer question and acceptance record belongs to a distinct product', () => {
  const questions = new Set();
  const records = new Set();
  for (const [id, {question, answer, record}] of purchaseReview) {
    const product = products.find(p => p.id === id);
    assert.ok(product, id);
    assert.ok(answer && record[1] && !product.questions.some(([q]) => q === question));
    questions.add(question);
    records.add(record[0]);
  }
  assert.equal(purchaseReview.size, 137);
  assert.equal(questions.size, purchaseReview.size);
  assert.equal(records.size, purchaseReview.size);
});

test('each buyer example has one matching calculator and product destination', () => {
  assert.equal(purchaseCases.length, 5);
  for (const [key, tool] of Object.entries(purchaseChecks)) {
    const matches = purchaseCases.filter(([, section]) => section[2].sizingTool === key);
    assert.equal(matches.length, 1);
    const [[id, section]] = matches;
    assert.equal(tool.product, id);
    assert.ok(purchaseReview.has(id) && productReferences.get(id).includes(section));
    assert.equal(sizingGroups[key], 'purchaseChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', 'NaN', '1e2', '0.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('batch heating includes rack energy only for the cold start', () => {
  const { parts, extra, hot, cold } = run('ovenBatch');
  assert.deepEqual([parts, extra, hot, cold], [3600, 1800, 10, 15]);
  assert.equal(run('ovenBatch', {rack:0}).cold, hot);
  assert.equal(run('ovenBatch', {net:12}).cold, 7.5);
});

test('Class 1 loop sums absolute limits and distinguishes an exact boundary from a deficit', () => {
  const { probe, total, margin } = run('kLoopAllowance');
  assert.deepEqual([probe, total, margin], [2.4, 3.2, -0.2]);
  for (const temperature of [-40, 0, 375]) {
    assert.equal(run('kLoopAllowance', {temperature, limit:2.3}).margin, 0);
  }
  assert.equal(run('kLoopAllowance', {temperature:375.001, limit:2.3}).margin, -0.000004);
  assert.equal(run('kLoopAllowance', {temperature:1000}).probe, 4);
  assert.throws(() => run('kLoopAllowance', {temperature:1000.001}), RangeError);
});

test('loaded filter lower estimate is nonnegative even with a stopped fan', () => {
  const { lower, margin, change } = run('fanFlowReserve');
  assert.deepEqual([lower, margin, change], [490, -10, -15]);
  assert.equal(run('fanFlowReserve', {loaded:0}).lower, 0);
  assert.equal(run('fanFlowReserve', {loaded:520.001, error:20.001}).margin, 0);
  assert.equal(run('fanFlowReserve', {loaded:540}).margin, 20);
});

test('twice the air mass flow halves steady rise at fixed stage power', () => {
  const {step, target} = run('ductPowerStep');
  assert.ok(Math.abs(step - 14.92537313432836) < 1e-10);
  assert.ok(Math.abs(target - 1.608) < 1e-10);
  assert.equal(run('ductPowerStep', {flow:1200}).step, step / 2);
});

test('extending exposure raises incident energy on both paths at the same ratio', () => {
  const {middle, side, ratio} = run('irExposure');
  assert.deepEqual([middle, side, ratio], [48, 30, 62.5]);
  const slower = run('irExposure', {time:9.6});
  assert.deepEqual([slower.middle, slower.side, slower.ratio], [76.8, 48, 62.5]);
  assert.equal(run('irExposure', {edge:0}).ratio, 0);
});
