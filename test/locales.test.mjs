import assert from 'node:assert/strict';
import test from 'node:test';
import { products } from '../src/catalog.mjs';
import { entries } from '../src/locales/products.mjs';
import { locales } from '../src/locales/labels.mjs';
import { model } from '../src/locales/engineering.mjs';
import { international } from '../src/locales/pages.mjs';
import { localizedResult, readDecimal } from '../public/local-tools.js';

const lookup = new Map(products.map(p=>[p.id,p]));
const root = 'https://heatthermo.com';
const intl = international({lookup,origin:root,homeImage:'/assets/industrial-heating.webp',whatsApp:'https://wa.me/',email:'test@example.invalid',escape:String,btn:()=>'',icon:()=>'',photo:()=>true,photoToneStyle:()=>''});

test('localized pages use distinct paths, one catalog ID and reciprocal hreflang',async()=>{
  const seen = new Set(), titles = new Set();
  await intl.publish(async (path,title,description,html,{loc,quoteProduct})=>{
    assert.ok(!seen.has(path) && !titles.has(title));
    seen.add(path);
    titles.add(title);
    assert.ok(description && !html.includes('undefined'));
    assert.equal(html.match(/<h1>/g).length,1);
    const tags = intl.alternates(path);
    assert.equal(tags.match(/rel="alternate"/g).length,5);
    const versions = Object.fromEntries([...tags.matchAll(/hreflang="(.*?)" href="https:\/\/heatthermo.com(.*?)"/g)].map(m=>m.slice(1)));
    assert.deepEqual(Object.keys(versions),['en','de','es','pt-BR','x-default']);
    assert.equal(versions[loc.lang],path);
    assert.equal(versions['x-default'],versions.en);
    if (quoteProduct) assert.equal(lookup.get(quoteProduct).path,versions.en);
    for(const alternate of Object.values(versions)) assert.equal(intl.alternates(alternate),tags);
  });
  assert.equal(seen.size,(entries.length+4)*locales.length);
  assert.equal(intl.alternates('/guides/'),'');
});

test('German, Spanish and Brazilian Portuguese examples share numeric results',()=>{
  for (const [,key,values] of entries) {
    const answers = locales.map(({lang,i})=>{
      const spec = model(key,i);
      assert.equal(spec.fields.length,values.length);
      const parsed = values.map((value,j)=>{
        const field = spec.fields[j];
        assert.ok(field.label && value>=field.min && value<=field.max);
        return readDecimal(value.toLocaleString(lang,{useGrouping:false}));
      });
      const {answer,formatted} = localizedResult(key,parsed,lang);
      assert.ok(Number.isFinite(answer) && !formatted.includes('.'));
      return answer;
    });
    assert.equal(new Set(answers).size,1);
  }
});

test('localized numeric input rejects ambiguous notation and mixed separators',()=>{
  assert.equal(readDecimal(' -12,5 '),-12.5);
  assert.equal(readDecimal('0.125'),0.125);
  for (const bad of ['','1e2','1.000,00','2,500.00','1 000','1,2345','NaN']) assert.throws(()=>readDecimal(bad),RangeError);
});

test('localized sizing formulas match independent reference points',()=>{
  const examples = {
    surface:[[500,12,80],500/(Math.PI*1.2*8)],band:[[450,65,40,12],450/((6.5*Math.PI-1.2)*4)],
    flat:[[120,150,100,15],120/135],air:[[3600,1,10],10.05],flow:[[12,1,4.18,15],12.54],
    batch:[[100,20,70,60],20900/3600],mass:[[12,0.9,150,25],1.08],electric:[[230,460],2],
    energy:[[300,24],0.12],pt100:[[100],138.5055],pt1000:[[0],1000],
    error:[[-40,-39.7],0.3],drift:[[800.8,800,803.3,800.5],2],reach:[[120,35,5],80],
    well:[[180,45,200],65],peak:[[180,187.5,5],-2.5],
  };
  for(const [key,[values,target]] of Object.entries(examples)) {
    assert.ok(Math.abs(localizedResult(key,values,'de').answer-target)<1e-9,key);
  }
  assert.equal(localizedResult('K',[100,0],'de').formatted,'4,096');
  assert.equal(localizedResult('J',[100,25],'pt-BR').formatted,'3,992');
  assert.equal(localizedResult('J',[25,100],'es').formatted,'-3,992');
  for(const [key,values] of [['K',[1373,0]],['pt100',[851]],['flat',[120,100,100,100]],['band',[100,10,50,40]],['batch',[1,50,30,60]],['electric',[0,100]]]) {
    assert.throws(()=>localizedResult(key,values,'es'),RangeError);
  }
});
