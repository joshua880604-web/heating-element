import test from 'node:test';
import assert from 'node:assert/strict';
import { guides, products } from '../src/catalog.mjs';
import { guideTool } from '../src/guide-tools.mjs';
import { ntcPairs, fahrenheit, heaterCurrents, activeLengthChange } from '../public/guide-comparisons.js';

test('NTC chart contains only the two shared columns and common temperatures', () => {
  assert.equal(ntcPairs.length, 21);
  assert.deepEqual(ntcPairs[0], [-40, 335670, 239800]);
  assert.deepEqual(ntcPairs.at(-1), [150, 180, 240]);
  assert.deepEqual(ntcPairs.filter(([,a,b]) => a === b), [[25, 10000, 10000]]);
  assert.deepEqual(ntcPairs.find(([c]) => c === 50), [50,3600,3890]);
  assert.equal(fahrenheit(-40), -40);
  assert.equal(fahrenheit(50), 122);
  for (const [i, [c,a,b]] of ntcPairs.entries()) {
    if (i) {
      const [prev,x,y] = ntcPairs[i-1];
      assert.ok(c > prev && a < x && b < y);
    }
    assert.ok((a - b) * (25 - c) >= 0);
  }
  const chart = guideTool('ntcChart');
  assert.equal(chart.match(/<tr>/g).length, 22);
  assert.match(chart, /3,600.*3,890/);
  assert.match(chart, /belimo\.com/);
});

test('balanced electrical loads agree on three-branch and three-line power', () => {
  for (const [kw,v] of [[18,480],[15,480],[1.5,208],[0.06,24],[36,400]]) {
    for (const connection of ['delta','wye']) {
      const {line, branch, branchVolts} = heaterCurrents(kw, v, connection);
      assert.ok(Math.abs(branch * branchVolts * 3 - kw*1000) < 1e-9);
      assert.ok(Math.abs(line * v * Math.sqrt(3) - kw*1000) < 1e-9);
      if (connection === 'wye') assert.equal(line,branch);
      else assert.equal(branchVolts,v);
    }
  }
  const delta = heaterCurrents(18,480,'delta');
  assert.equal(delta.line.toFixed(2), '21.65');
  assert.equal(delta.branch.toFixed(2), '12.50');
  assert.equal(heaterCurrents(18,480,'wye').branchVolts.toFixed(2), '277.13');
  assert.equal(heaterCurrents(18, 480, 'unbalanced'), null);
});

test('equal power and diameter at a shorter length raise the surface load', () => {
  const density = mm => 500 / (Math.PI * 1.2 * mm / 10);
  assert.equal(density(100).toFixed(2), '13.26');
  assert.equal(density(80).toFixed(2), '16.58');
  assert.equal(activeLengthChange(100,80), 25);
  assert.equal(activeLengthChange(80,80), 0);
  assert.ok(Math.abs(activeLengthChange(80,100) + 20) < 1e-10);
  for (const bad of [0, -1, NaN, Infinity, '1']) {
    assert.equal(activeLengthChange(100,bad),null);
    assert.equal(activeLengthChange(bad,100),null);
    assert.equal(heaterCurrents(18,bad,'delta'),null);
    assert.equal(heaterCurrents(bad,480,'wye'),null);
  }
});

test('general heater and power-control inquiries stay neutral while specific routes use existing products', () => {
  const routes = guides.filter(g => g.engineeringReview);
  assert.equal(routes.length, 2);
  for (const guide of routes) {
    assert.equal(guide.quoteProduct, undefined);
    assert.ok(guide.sections.some(s => s[2]?.anchor === guide.inlineQuote.after));
    for (const [,id] of guide.inlineQuote.routes) {
      if (id) assert.ok(products.some(p => p.id === id));
    }
  }
  assert.deepEqual(routes.find(g => g.slug === 'solid-state-relay-heater-guide').inlineQuote.routes.map(([,id])=>id),
    ['solid-state-relays','scr-power-controllers',undefined]);
});
