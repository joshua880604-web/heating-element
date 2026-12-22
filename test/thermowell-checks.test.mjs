import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { thermowellChecks } from '../public/thermowell-checks.js';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { productReferences } from '../src/product-references.mjs';
import { products } from '../src/catalog.mjs';

function run(key, overrides = {}) {
  const tool = sizingTools[key];
  const values = Object.fromEntries(tool.fields.map(([name,,value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...values, ...overrides });
}

test('thermowell cases link to their own product and only accept bounded decimal inputs', () => {
  const items = calculatorDirectory().flatMap(group => group.items);
  assert.deepEqual(Object.values(thermowellChecks).map(tool => tool.product).sort(),
    ['sanitary-thermowells', 'thermowells', 'threaded-thermowells']);
  for (const [key, tool] of Object.entries(thermowellChecks)) {
    assert.equal(sizingTools[key], tool);
    assert.equal(sizingGroups[key], 'thermowellChecks');
    const sections = productReferences.get(tool.product).filter(([, , opts]) => opts?.sizingTool === key);
    assert.equal(sections.length, 1);
    const path = products.find(p => p.id === tool.product).path + '#' + sections[0][2].anchor;
    assert.deepEqual(items.filter(item => item.path === path), [{ path, name: tool.title }]);
    for (const [name,,, min, max] of tool.fields) {
      for (const raw of ['', 'NaN', '2e1', '2.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, {[name]:raw}), RangeError);
      }
    }
  }
});

test('flow uses actual m³/h, full circular area and unrounded velocities', () => {
  const { original, revised, change } = run('wellFlowCases');
  assert.ok(Math.abs(original - 2.122065907892) < 1e-10);
  assert.ok(Math.abs(revised - 3.315727981081) < 1e-10);
  assert.ok(Math.abs(change - 56.25) < 1e-10);
  assert.equal(run('wellFlowCases', {flowB:15, idB:50}).change, 0);
  assert.equal(run('wellFlowCases', {flowB:0}).change, -100);
  const idle = run('wellFlowCases', {flowA:0});
  assert.equal(idle.change, null);
  assert.doesNotMatch(idle.message, /NaN|Infinity|%/);
  assert.throws(() => run('wellFlowCases', {idA:0}), RangeError);
});

test('threaded bore extremes separate tolerance overlap, exact contact and guaranteed interference', () => {
  const fit = overrides => run('threadedBoreFit', overrides);
  assert.deepEqual([fit().min, fit().max], [0.5, 0.7]);
  const mixed = fit({minProbe:6.5, maxProbe:6.6});
  assert.deepEqual([mixed.min, mixed.max], [-0.05, 0.15]);
  assert.match(mixed.message, /Interference is possible/);
  assert.match(fit({maxProbe:6.55}).message, /Zero clearance/);
  assert.equal(fit({maxProbe:6.551}).min, -0.001);
  assert.match(fit({minProbe:6.651, maxProbe:6.75}).message, /throughout the range/);
  for (const input of [{minBore:6.651}, {minProbe:6.051}]) assert.throws(() => fit(input), RangeError);
});

test('branch checks use full diameter difference and include equality in both cited limits', () => {
  const check = overrides => run('sanitaryBranch', overrides);
  const {difference, first, second} = check();
  assert.deepEqual([difference, first, second], [12, -3, 9]);
  assert.equal(check({depth:12}).first, 0);
  assert.equal(check({depth:24}).second, 0);
  assert.equal(check({depth:24.001}).second, -0.001);
  assert.equal(check({depth:0}).first, 12);
  assert.equal(check({branch:10.001, depth:0.002}).second, 0);
  for (const stem of [22, 22.001]) assert.throws(() => check({stem}), RangeError);
});

test('existing radial projection and gasket limits retain signed sub-millimetre differences', () => {
  assert.equal(run('wellProjection', {reach:290.001}).clearance, -0.001);
  assert.equal(run('wellProjection', {reach:39.999}).projection, -0.001);
  assert.equal(run('sanitaryReach', {reach:75.999}).reserve, -0.001);
  assert.equal(run('sanitaryReach', {reach:76.001}).reserve, 0.001);
});
