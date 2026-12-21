import test from 'node:test';
import assert from 'node:assert/strict';
import { diagnosticCases } from '../src/diagnostic-cases.mjs';
import { productTools, calculatorDirectory } from '../src/calculator-directory.mjs';
import { products } from '../src/catalog.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

const check = (key, changes={}) => {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,,value])=>[name,value]));
  return evaluateSizing(tool,{...defaults,...changes});
};
const close = (actual,expected) => assert.ok(Math.abs(actual-expected)<1e-9,actual+' vs '+expected);

test('all diagnostic pages lead to a calculator and each new example has a dedicated product', () => {
  const tools = productTools(calculatorDirectory());
  assert.equal(diagnosticCases.length,30);
  for (const {id,tool} of diagnosticCases) {
    const page = products.find(p=>p.id===id);
    const links = tools.get(page.path);
    assert.ok(links.length,id);
    if (tool) assert.ok(links.some(x=>x.anchor==='service-review' && x.name===sizingTools[tool].title),id);
  }
});

test('selector settling starts at the previous display and preserves direction', () => {
  close(check('selectorSettling').reading,110.826822658929);
  close(check('selectorSettling',{initial:100,final:180,elapsed:2}).remaining,-80/Math.E);
  close(check('selectorSettling',{elapsed:0}).reading,180);
  close(check('selectorSettling',{elapsed:86400,tau:0.001}).reading,100);
  assert.throws(()=>check('selectorSettling',{tau:0}),RangeError);
});

test('vacuum tube difference uses the reference pressure as denominator', () => {
  const result=check('gaugeComparison');
  assert.equal(result.difference,40);
  assert.equal(result.relative,8);
  close(check('gaugeComparison',{indicated:0.001,reference:0.003}).relative,-200/3);
  assert.throws(()=>check('gaugeComparison',{reference:0}),RangeError);
});

test('flow balance uses kg/h, mean heat capacity in kJ and metered kW', () => {
  const result=check('usefulFlowHeat');
  close(result.fluid,8.36);
  close(result.difference,0.64);
  assert.equal(check('usefulFlowHeat',{inlet:35}).fluid,0);
  assert.match(check('usefulFlowHeat',{power:8}).message,/time alignment/);
  assert.throws(()=>check('usefulFlowHeat',{outlet:24.999}),RangeError);
});

test('probe response interpolates heating and cooling edges and accepts exact sample times', () => {
  const result=check('probeStep');
  close(result.target,70.56);
  close(result.seconds,9.024);
  close(check('probeStep',{initial:100,final:20,v1:52,v2:47}).seconds,9.024);
  assert.equal(check('probeStep',{v1:70.56}).seconds,8);
  assert.equal(check('probeStep',{v2:70.56}).seconds,10);
  for(const input of [{final:20},{t2:8},{v1:72},{v2:69},{v1:73,v2:68},{v2:68}]) {
    assert.throws(()=>check('probeStep',input),RangeError);
  }
});

test('multiplexer first and last samples are separated by N minus one intervals', () => {
  const result=check('scanSkew');
  assert.equal(result.skew,175);
  assert.equal(result.apparent,0.7);
  assert.equal(check('scanSkew',{rate:-4}).apparent,-0.7);
  assert.equal(check('scanSkew',{channels:2,interval:0.001}).skew,0.001);
  for(const channels of [1,2.5]) assert.throws(()=>check('scanSkew',{channels}),RangeError);
});

test('thermocouple noise uses the full peak-to-peak span and positive slope magnitude', () => {
  const result=check('noiseSpan');
  assert.equal(result.span,30);
  assert.equal(result.variation,0.75);
  assert.equal(check('noiseSpan',{low:0.1,high:0.101}).span,0.001);
  assert.equal(check('noiseSpan',{high:-12}).variation,0);
  for(const input of [{slope:0},{low:20}]) assert.throws(()=>check('noiseSpan',input),RangeError);
});
