import assert from 'node:assert/strict';
import test from 'node:test';
import { products } from '../src/catalog.mjs';
import { parameterExamples } from '../src/parameter-examples.mjs';
import { alternatives, comparisonTable } from '../src/parameter-comparison.mjs';
import { benchmark } from '../src/catalog-benchmarks.mjs';
import { entries } from '../src/locales/products.mjs';
import { locales } from '../src/locales/labels.mjs';
import { exampleTable } from '../src/locales/comparison.mjs';
import { model } from '../src/locales/engineering.mjs';
import { localizedResult } from '../public/local-tools.js';
import { sizingTools } from '../public/product-sizing.js';

test('drawing scenarios identify one existing product each and distinguish assumptions from ratings', () => {
  const ids = new Set(products.map(product => product.id));
  const titles = new Set();
  for (const [id,[title,copy,{table}]] of parameterExamples) {
    assert.ok(ids.delete(id),id);
    assert.ok(copy && !titles.has(title));
    titles.add(title);
    assert.match(table[0][1],/Illustrative/);
    assert.equal(table.length,4);
    assert.ok(table.slice(1).every(row=>row.length===2 && /\d/.test(row[1])),id);
  }
  assert.equal(titles.size,44);
});

test('single variable examples include fixed conditions and both calculated outcomes', () => {
  for (const key of Object.keys(alternatives)) {
    const {fixed,table} = comparisonTable(key);
    assert.equal(fixed.split(' · ').length, sizingTools[key].fields.length - 1);
    assert.notEqual(table[1][0],table[2][0]);
    assert.notEqual(table[1][1],table[2][1]);
    assert.doesNotMatch(JSON.stringify(table),/NaN|undefined|Infinity/);
  }
  assert.match(comparisonTable('junctionPitch').table[2][1],/225 mm/);
  assert.match(comparisonTable('retortTime').table[2][1],/0.8 °C/);
  assert.match(comparisonTable('sealPulse').table[2][1],/120 W/);
  assert.match(comparisonTable('gunFlow').table[2][1],/145 °C/);
  assert.match(comparisonTable('curingRecovery').table[2][1],/2.49 kW/);
});

test('each localized B column changes one input and reproduces the correct output', () => {
  for (const [id,key,values] of entries) for (const loc of locales) {
    const tool = model(key,loc.i);
    const markup = exampleTable({id,key,values,tool},loc);
    const pairs = [...markup.matchAll(/<td>(.*?)<\/td><td>(.*?)<\/td>/g)].map(m=>m.slice(1));
    const result = pairs.pop();
    assert.equal(pairs.filter(([a,b])=>a!==b).length,1,id);
    for (const i of [0,1]) {
      const x = pairs.map(pair=>Number(pair[i].replace(',','.')));
      if (!i) assert.deepEqual(x,values);
      assert.equal(result[i], '≈ ' + localizedResult(key,x,loc.lang).formatted + ' ' + tool.unit);
    }
    assert.notEqual(...result);
  }
});

test('decimal ties round consistently in every language without truncating raw values', () => {
  for (const {lang} of locales) {
    assert.equal(localizedResult('pt100',[100],lang).formatted,lang === 'zh-CN' ? '138.506' : '138,506');
    const air = localizedResult('air',[450,1.2,30],lang);
    assert.equal(air.formatted,lang === 'zh-CN' ? '4.523' : '4,523');
    assert.ok(Math.abs(air.answer-4.5225)<1e-12);
    assert.match(localizedResult('energy',[0.1,0.1],lang).formatted,/E-7/);
  }
});

test('model benchmarks identify their external sources and preserve applicable units', () => {
  for (const lang of ['en','de','es','pt-BR','ru','uk','zh-CN']) {
    const sources = entries.map(([id])=>benchmark(id,lang)).filter(Boolean);
    assert.equal(sources.length,6);
    for (const [title,copy,{tableNote,table}] of sources) {
      assert.ok(title && tableNote.includes('HeatThermo'));
      assert.match(copy[2][1],/^https:\/\//);
      assert.doesNotMatch(JSON.stringify(table),/undefined|NaN/);
    }
    assert.equal(benchmark('immersion-heaters',lang)[2].table[2][1].replaceAll(',','.'),
      '1.01 / 2.33 / 3.57 / 6.98 W/cm²');
  }
});
