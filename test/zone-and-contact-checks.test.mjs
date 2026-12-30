import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';
import { products } from '../src/catalog.mjs';
import { calculationFor } from '../public/inquiry.js';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { existsSync } from 'node:fs';

function defaults(key) {
  return Object.fromEntries(sizingTools[key].fields.map(([name,,v]) => [name, v]));
}
function check(key, overrides = {}) {
  return evaluateSizing(sizingTools[key], {...defaults(key), ...overrides});
}

test('zone current is per switched load at rated voltage and full-on watts add', () => {
  const {ampsA, ampsB, total} = check('unequalZones');
  assert.equal(ampsA, 600 / 230);
  assert.equal(ampsB, 450 / 230);
  assert.equal(total, 1050);
  const partial = check('unequalZones', {countA: 3, powerA: 0.1, voltage: 1.2, powerB: 0.7});
  assert.equal(partial.ampsA, 0.25);
  assert.equal(partial.total, 1);
  for (const invalid of [{countA:1.5}, {countB:0.8}, {voltage:0}, {powerA:-5}, {powerB:0}]) {
    assert.throws(() => check('unequalZones', invalid), RangeError);
  }
});

test('signed transition clearance uses the start of the joint and the same axis', () => {
  const clearance = patch => check('transitionLocation', patch).clearance;
  assert.equal(clearance({}),20);
  assert.equal(clearance({insertion:185}),-5);
  assert.equal(clearance({length:0.3, insertion:0.1, hot:0.2}),0);
  assert.equal(clearance({length:0.3, insertion:0.101, hot:0.2}),-0.001);
  assert.equal(clearance({hot:0}),80);
  assert.throws(() => clearance({insertion:241}), RangeError);
});

test('mounting spread is order independent and accepts subzero temperatures', () => {
  assert.equal(check('remountSpread').spread,0.6);
  const spread = (run1,run2,run3) => check('remountSpread',{run1,run2,run3}).spread;
  assert.equal(spread(-1.01,-1.009,-1.01),0.001);
  assert.equal(spread(0,-0.5,1),1.5);
  assert.equal(spread(-0.5,1,0),1.5);
  assert.equal(spread(100,100,100),0);
  assert.throws(() => spread(-274,1,1),RangeError);
});

test('pad must fit the entire land and hit the strip for both tolerance extremes', () => {
  const bounds = patch => {
    const {low,high,fits} = check('patchPlacement',patch);
    return fits ? [low,high] : [];
  };
  assert.deepEqual(bounds({}),[]);
  assert.deepEqual(bounds({land:26}),[6,6]);
  assert.deepEqual(bounds({land:25.999}),[]);
  assert.deepEqual(bounds({land:30}),[6,10]);
  assert.deepEqual(bounds({land:30,placement:0.5,junction:1}),[7.5,9.5]);
  assert.deepEqual(bounds({land:30,placement:0.5,junction:2.5}),[9,9]);
  assert.deepEqual(bounds({land:30,placement:0.5,junction:2.501}),[]);
  assert.deepEqual(bounds({land:30,placement:1,start:0,end:30}),[1,9]);
  assert.deepEqual(bounds({land:20,pad:20.001}),[]);
  assert.deepEqual(bounds({land:0.3,pad:0.1,offset:0,start:0.2,end:0.3}),[0.2,0.2]);
  for(const change of [{offset:21}, {start:18}, {end:25}, {offset:0,junction:0.01}, {offset:20,junction:0.01}]) {
    assert.throws(() => bounds(change),RangeError);
  }
});

test('the four drawing, calculator and RFQ destinations agree', () => {
  const links = calculatorDirectory().flatMap(g => g.items);
  for(const key of ['unequalZones','transitionLocation','remountSpread','patchPlacement']) {
    const tool = sizingTools[key];
    const page = products.find(p => p.id === tool.product);
    const {drawing, sizingTool, anchor} = page.comparison[2];
    assert.equal(sizingTool,key);
    assert.equal(links.find(x=>x.name===tool.title).path, page.path+'#'+anchor);
    assert.ok(existsSync(new URL('../public'+drawing.src,import.meta.url)));
    const {message,note} = check(key);
    const quote = calculationFor('?product='+page.id, '#'+new URLSearchParams({estimate: message+' '+note}),page.id);
    assert.equal(quote(page.id),message+' '+note);
    assert.equal(quote('other'),'');
    for(const [name] of tool.fields) {
      for(const bad of ['', '1.0001', 'Infinity', 'NaN']) assert.throws(()=>check(key,{[name]:bad}),RangeError);
    }
  }
});
