import test from 'node:test';
import assert from 'node:assert/strict';
import { instrumentExamples } from '../src/instrument-selection.mjs';
import { products } from '../src/catalog.mjs';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

const run = (key, overrides) => {
  const tool = sizingTools[key];
  const values = Object.fromEntries(tool.fields.map(([name,,v]) => [name,v]));
  return evaluateSizing(tool, {...values,...overrides});
};

const checkpoints = {
  pyrometerTarget: [{spot:75, margin:2.5}, {spot:85, margin:-2.5}],
  dtBand: [{point:50, error:0.5, margin:0}, {point:60, error:0.52, margin:-0.02}],
  panelDepth: [{depth:94, margin:3}, {depth:96.5, margin:-1.5}],
  referenceDecision: [
    {corrected:100, error:0.2, margin:0, accepted:true},
    {corrected:100, error:0.21, margin:-0.01, accepted:false},
  ],
  remoteFit: [
    {leadMargin:48, stemMargin:9.6, fits:true},
    {leadMargin:-102, stemMargin:9.6, fits:false},
  ],
  gasCapillaryFit: [
    {total:20.2, lengthMargin:-0.2, radiusMargin:-2, fits:false},
    {total:19.7, lengthMargin:0.3, radiusMargin:5, fits:true},
  ],
};

test('six distinct instrument decisions reproduce both published examples on their own pages', () => {
  const items = calculatorDirectory().flatMap(g => g.items);
  assert.equal(instrumentExamples.size,6);
  const examples = [...instrumentExamples.values()];
  assert.equal(new Set(examples.map(e => e.title)).size,6);
  assert.deepEqual(examples.map(e=>e.tool).sort(), Object.keys(checkpoints).sort());
  for (const [id,e] of instrumentExamples) {
    const spec = sizingTools[e.tool];
    assert.equal(spec.product,id);
    const path = products.find(p=>p.id===id).path;
    assert.equal(items.filter(x=>x.name===spec.title && x.path.startsWith(path+'#')).length,1);
    assert.match(e.source[1],/^https:\/\//);
    assert.equal(e.table.length,3);
    assert.ok(e.table.every(r=>r.length===3 && r.every(Boolean)));
    assert.equal(e.presets.length,2);
    e.presets.forEach(([,v],i) => {
      assert.deepEqual(Object.keys(v).sort(),spec.fields.map(([name])=>name).sort());
      const actual = evaluateSizing(spec,v);
      for (const [field,value] of Object.entries(checkpoints[e.tool][i])) {
        assert.equal(actual[field],value,e.tool+' '+field);
      }
    });
  }
});

test('optical chart diameter takes precedence and preserves a half-micron overhang', () => {
  const check = v => run('pyrometerTarget',{distance:900,ratio:12,target:95,offset:5,...v});
  assert.equal(check({chart:85}).margin,0);
  assert.equal(check({chart:85.001}).margin,-0.0005);
  assert.equal(check({chart:0}).margin,5);
  assert.throws(()=>check({chart:-1}),RangeError);
});

test('DT error uses the larger magnitude even on a negative-only range', () => {
  assert.equal(run('dtBand',{low:-200,high:-20}).error,0.8);
  assert.equal(run('dtBand',{low:-50.001,high:-40}).margin,-0.000002);
  assert.equal(run('dtBand',{low:0,high:0}).error,0.4);
  assert.equal(run('dtBand',{high:600}).error,1.6);
  assert.match(run('dtBand',{high:200}).message,/2 or 4/);
  assert.match(run('dtBand',{high:200.001}).message,/4 only/);
  assert.throws(()=>run('dtBand',{low:50.001}),RangeError);
});

test('signed correction is added once and inclusive guard bands retain equality', () => {
  const check = v => run('referenceDecision',{reference:99.96,reading:100.2,tolerance:0.25,uncertainty:0.05,...v});
  assert.equal(check({correction:0}).margin,-0.04);
  assert.equal(check({reference:100.04,correction:-0.04}).accepted,true);
  assert.equal(check({reference:100,reading:99.8}).error,-0.2);
  assert.equal(check({reference:100,reading:99.799}).accepted,false);
  assert.equal(check({reading:99.96,uncertainty:0.251}).accepted,false);
  assert.throws(()=>check({reference:-273.15,correction:-0.001}),RangeError);
});

test('connection length and usable insertion can fail independently', () => {
  const equal = {route:3048,required:609.6};
  assert.equal(run('remoteFit',equal).fits,true);
  assert.equal(run('remoteFit',{...equal,required:609.601}).fits,false);
  assert.equal(run('remoteFit',{...equal,loop:0.001}).leadMargin,-0.001);
  assert.equal(run('remoteFit',{...equal,lead:10.001}).leadMargin,0.3048);
  assert.equal(run('remoteFit',{...equal,stem:23.999}).stemMargin,-0.0254);
});

test('capillary check allows exact contact with both limits but rejects either shortfall', () => {
  const equal = {run:19.4,radius:30};
  assert.equal(run('gasCapillaryFit',equal).fits,true);
  assert.equal(run('gasCapillaryFit',{...equal,run:19.401}).fits,false);
  assert.equal(run('gasCapillaryFit',{...equal,radius:29.999}).fits,false);
  assert.equal(run('gasCapillaryFit',{run:25,extra:0,maximum:40,minimum:20,radius:25}).fits,true);
});
