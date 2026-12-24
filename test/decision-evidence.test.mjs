import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { prioritizeDecision, productSectionWithAnchor } from '../src/product-decisions.mjs';
import { decisionEvidence } from '../src/decision-evidence.mjs';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

test('each evidence note belongs to one distinct opening question', () => {
  const questions = new Set();
  const unused = new Set(decisionEvidence.keys());
  const examples = new Set();
  for (const product of products) {
    const { lead, entry } = prioritizeDecision(product.id,
      productSectionWithAnchor(product.entrySelection, 'start-selection'),
      productSectionWithAnchor(product.selection, 'selection-checklist'), productReferences.get(product.id) ?? []);
    const [question, , { anchor }] = lead ?? entry;
    assert.ok(!questions.has(question), question);
    questions.add(question);
    const parts = decisionEvidence.get(anchor);
    if (!parts) continue;
    assert.ok(unused.delete(anchor), anchor);
    assert.ok(!examples.has(parts[0]), anchor);
    examples.add(parts[0]);
    const sources = parts.filter(Array.isArray);
    assert.ok(sources.length, anchor);
    for (const [label, href] of sources) {
      assert.ok(label.trim(), anchor);
      assert.equal(new URL(href).protocol, 'https:');
    }
  }
  assert.deepEqual([...unused], []);
});

function result(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name, , value]) => [name, value]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

function verify(anchor, value, digits, suffix) {
  const text = decisionEvidence.get(anchor)[0];
  const displayed = value.toFixed(digits) + suffix;
  assert.ok(text.includes(displayed), anchor + ' should contain ' + displayed);
}

test('drawing limits, heat balances and electrical examples agree with the sizing tools', () => {
  verify('oven-element-heated-length', (2400 / 2000 - 1) * 100, 0, '%');
  verify('radiator-hot-clearance', result('radiatorGrowth', { divider: 605 }).gap, 2, ' mm');
  verify('cast-in-heater-tooling-mass', result('castingWarmup', { minutes: 30 }).total, 2, ' kW');
  verify('threaded-head-clearance', 42 - 2, 0, ' mm');
  verify('autoclave-feedthrough-reach', -1000 * result('autoclaveRoute').internal, 0, ' mm');
  verify('threaded-rtd-sensitive-zone', -result('rtdProjection').margin, 0, ' mm');
  verify('defrost-heater-batch-order', 24 + 4 / 2, 0, ' left');
  const margin = result('conduitArc', { active: 300 }).margin;
  verify('conduit-bend-coverage', margin, 2, ' mm');
  verify('conduit-bend-coverage', margin / 2, 2, ' mm');
  assert.equal(result('radiantSightline', { source: 4.6 }).gap, 0);
  verify('process-gas-reference-flow', 100 / result('gasVolume').actual, 2, ' times');
  verify('panel-thermometer-depth', result('panelDepth', { plug: 8 }).margin, 0, ' mm');
  verify('exhaust-channel-comparison', result('exhaustTrend', { center: 505 }).delta, 0, ' K');
  verify('runoff-timing', result('drainTiming', { last: 15 }).overlap, 0, ' minutes');
  verify('seal-pulse-energy', result('sealPulse', { cycle: 2 }).average, 0, ' W');
  verify('heat-gun-air-rise', result('gunFlow', { flow: 400 }).rise, 0, ' K');
  verify('hot-zone-support-travel', result('vacuumTravel', { forward: 4 }).margin, 1, ' mm');
  verify('lining-junction-projection', result('furnaceLining').before - result('furnaceLining').after, 0, ' mm');
  verify('fan-sweep-clearance', result('fanEnvelope', { shift: 1.1 }).gap, 1, ' mm');
  verify('dryer-branch-power', result('dryerBranches').second / 240, 2, ' A');
  verify('soleplate-channel-web', result('soleplateWeb', { channel: 3 }).web, 1, ' mm');
  verify('retort-sample-time', -result('retortTime').residual, 1, ' °C');
  const { gap, depth } = result('bathLevel');
  verify('immersion-thermocouple-level-window', (10 - gap) - (depth - 30), 0, ' mm');
  verify('armor-travel-coverage', result('armorSweep', { length: 420 }).exit, 0, ' mm');
  const { total, current } = result('runnerZones');
  verify('runner-card-loading', total, 2, ' A');
  verify('runner-card-loading', Number(current.toFixed(2)) * 6, 2, ' A');
});

test('preserve reference junction and vacuum units at small differences', () => {
  const [typeK, typeT] = [4.096, 4.279]; // NIST ITS-90 tables at 100 °C relative to 0 °C
  verify('handheld-probe-meter-match', typeT - typeK, 3, ' mV');
  const gasLoad = result('vacuumRise', { start: 2, end: 3.5 }).throughput;
  assert.ok(Math.abs(gasLoad - 20 * 1.5e-8 / 600) < 1e-20);
  assert.ok(decisionEvidence.get('uhv-pressure-rise')[0].includes('5 × 10⁻¹⁰ mbar·L/s'));
});
