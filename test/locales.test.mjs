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
    assert.equal(tags.match(/rel="alternate"/g).length,locales.length+2);
    const versions = Object.fromEntries([...tags.matchAll(/hreflang="(.*?)" href="https:\/\/heatthermo.com(.*?)"/g)].map(m=>m.slice(1)));
    assert.deepEqual(Object.keys(versions),['en','de','es','pt-BR','ru','uk','zh-CN','x-default']);
    assert.equal(versions[loc.lang],path);
    assert.equal(versions['x-default'],versions.en);
    if (quoteProduct) assert.equal(lookup.get(quoteProduct).path,versions.en);
    for(const alternate of Object.values(versions)) assert.equal(intl.alternates(alternate),tags);
  });
  assert.equal(seen.size,(entries.length+4)*locales.length);
  assert.equal(intl.alternates('/guides/'),'');
});

test('Localized examples share numeric results',()=>{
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
      assert.ok(Number.isFinite(answer) && !formatted.includes(lang === 'zh-CN' ? ',' : '.'));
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

test('fixed A/B cases and their calculator presets agree across all catalog languages', async () => {
  // Independent results for the published scenarios. Thermocouple values in mV
  // use the tabulated reference points to the nearest microvolt.
  const expected = {
    'cartridge-heaters':[500/(Math.PI*1.2*8),500/(Math.PI*1.2*10)],
    'tubular-heaters':[1200/(Math.PI*0.8*60),1200/(Math.PI*0.8*50)],
    'immersion-heaters':[20900/3600,20900/2700],
    'band-heaters':[900/((10*Math.PI-1.5)*5),900/((10*Math.PI-1.5)*6)],
    'mica-band-heaters':[450/((6.5*Math.PI-1.2)*4),450/((6.5*Math.PI-2)*4)],
    'finned-tubular-heaters':[4.5225,6.03], 'duct-heaters':[12.06,15.075],
    'circulation-heaters':[12.54,18.81], 'flexible-heaters':[120/135,1],
    'strip-heaters':[350/80,350/105], 'cast-in-aluminum-heaters':[1.08,1.35],
    'coil-heaters':[400/230,500/230], 'ptc-ceramic-heaters':[0.12,0.15],
    thermocouples:[1.5,-1], 'type-k':[19.644,20.644], 'type-j':[3.992,5.269],
    'type-t':[0.3,-0.2], 'type-n':[2,0], 'type-s':[1.2,-0.5],
    'threaded-thermocouple':[80,65], 'mineral-insulated':[187,180],
    rtd:[138.5055,100], 'pt1000-sensors':[1097.3465625,1385.055],
    thermowells:[65,85], 'pid-temperature-controllers':[-2.5,2],
    'solid-state-relays':[3000/230,4500/230],
  };
  const headings = new Set();
  const covered = new Set();
  await intl.publish(async (path,title,description,html,{loc,quoteProduct:id}) => {
    if (!id) return;
    const key = html.match(/data-local-tool="([^"]+)"/)[1];
    const question = html.match(/<h2 id="case-title">([^<]+)<\/h2>/)[1];
    assert.ok(question.endsWith(loc.lang === 'zh-CN' ? '？' : '?') && !headings.has(question),path);
    headings.add(question);
    const presets = [...html.matchAll(/data-example="([^"]+)"/g)].map(m=>m[1].split(' ').map(readDecimal));
    assert.equal(presets.length,2);
    assert.equal(presets[0].filter((v,i)=>v!==presets[1][i]).length,1);
    for (const [i,input] of presets.entries()) {
      const {answer,formatted} = localizedResult(key,input,loc.lang);
      const tolerance = ['J','K'].includes(key) ? 0.0005 : 1e-9;
      assert.ok(Math.abs(expected[id][i]-answer)<tolerance, path + ' ' + answer);
      assert.ok(html.includes('<td>≈ '+formatted+' '+model(key,loc.i).unit+'</td>'));
    }
    const links = [...html.split('class="locale-related"')[1].matchAll(/class="card-link" href="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(links).size,3);
    assert.ok(links.every(link=>link!==path && link.startsWith(loc.catalog)));
    covered.add(loc.lang + '/' + id);
  });
  assert.equal(covered.size,Object.keys(expected).length*locales.length);
});

test('flat heater: exactly excluded area cannot produce an artificial watt density', () => {
  for (const {lang} of locales) {
    for (const excluded of [1.414,1.415]) {
      assert.throws(()=>localizedResult('flat',[120,10.1,14,excluded],lang), RangeError);
    }
    assert.equal(localizedResult('flat',[120,10.1,14,1.413],lang).answer,120000);
    assert.equal(localizedResult('flat',[1,0.001,0.001,0],lang).answer,1e8);
  }
});

test('Russian and Ukrainian editions each cover exactly the same core product IDs', async () => {
  const ids = entries.map(([id])=>id).sort();
  const inventory = {ru:[],uk:[]};
  const catalogPages = new Set();
  await intl.publish(async (path,title,description,html,{loc,quoteProduct:id})=>{
    if (!Object.hasOwn(inventory,loc.lang)) return;
    assert.match(path,new RegExp('^/'+loc.lang+'/[a-z0-9/-]*$'));
    assert.match(title,/\p{Script=Cyrillic}/u);
    assert.match(description,/\p{Script=Cyrillic}/u);
    assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/);
    if (!id) {
      catalogPages.add(path);
      return;
    }
    inventory[loc.lang].push(id);
    assert.ok(path.startsWith(loc.catalog));
    assert.ok(html.includes(loc.ask+'?product='+id));
    assert.match(html,/id="case-title">[^<]*\p{Script=Cyrillic}/u);
    assert.match(html,/data-local-tool=/);
    assert.ok(html.includes(loc.t.fieldCheck));
    assert.doesNotMatch(html,loc.lang==='uk' ? /[ЁёЪъЫыЭэ]/ : /[ІіЇїЄєҐґ]/);
  });
  assert.equal(ids.length,26);
  assert.deepEqual(inventory.ru.sort(),ids);
  assert.deepEqual(inventory.uk.sort(),ids);
  assert.equal(catalogPages.size,8);
});

test('all localized checklists share their fields with the correct quote option and mail draft', async () => {
  const briefs = new Map();
  const lists = new Set();
  const forms = [];
  await intl.publish(async (path, title, description, html, {loc,quoteProduct:id}) => {
    if (path === loc.ask) {
      forms.push({loc,html});
      return;
    }
    if (!id) return;
    const key = loc.lang + '/' + id;
    const list = html.match(/<ul data-order-fields>(.*?)<\/ul>/)[1];
    const fields = [...list.matchAll(/<li>(.*?)<\/li>/g)].map(m => m[1]);
    assert.equal(new Set(fields).size, 5, key);
    assert.ok(!lists.has(list), key);
    lists.add(list);
    const mail = html.match(/data-checklist-mail href="([^"]+)"/)[1];
    assert.ok(mail.length <= 2000, key);
    const draft = new URL(mail);
    const lines = draft.searchParams.get('body').split('\r\n');
    assert.ok(draft.searchParams.get('subject').includes(lines[0]));
    assert.equal(lines[1], loc.t.quantity + ':');
    assert.equal(lines[2], loc.t.country + ':');
    assert.equal(lines.at(-1), root + path);
    const inputs = lines.slice(3,-1).map(line => line.replace(/:$/, ''));
    assert.deepEqual(inputs.slice(0,5), fields);
    assert.equal(inputs.length, 7);
    briefs.set(key, inputs);
  });
  assert.equal(briefs.size, entries.length * locales.length);
  assert.equal(forms.length, locales.length);
  for (const {loc,html} of forms) {
    assert.match(html, /data-product-brief hidden disabled/);
    const options = [...html.matchAll(/<option value="([^"]+)" data-specs="([^"]+)"/g)];
    assert.equal(options.length, 26);
    for (const [,id,spec] of options) {
      const key = loc.lang + '/' + id;
      assert.deepEqual(spec.split(' · '), briefs.get(key), key);
      briefs.delete(key);
    }
  }
  assert.equal(briefs.size, 0);
});

test('local engineering answers and sources are readable without executing the calculator', async () => {
  const answers = new Set();
  const cases = new Map();
  await intl.publish(async (path, title, description, html, {loc,quoteProduct:id}) => {
    if (!id) return;
    assert.ok(html.includes('href="#case-title"'), path);
    const section = html.match(/<section class="use-case local-case"[^>]*>([\s\S]*?)<\/section>/)[1];
    const answer = section.match(/<p class="case-answer">([^<]+)<\/p>/)[1];
    assert.ok(!answers.has(answer) && section.indexOf(answer) < section.indexOf('A / B'), path);
    answers.add(answer);
    const [,url,topic] = section.match(/<p class="case-source"><a href="(https:\/\/[^"]+)">([^<]+)<\/a>/);
    assert.notEqual(new URL(url).hostname, 'heatthermo.com');
    if (id === 'type-k') assert.ok(topic.endsWith('BIPM · § 5.2, § 5.8'));
    if (id === 'type-t') assert.ok(topic.endsWith('BIPM · § 5.8'));
    const entry = cases.get(id) || {url, labels: new Map()};
    assert.equal(url, entry.url, path);
    assert.ok(!entry.labels.has(loc.lang));
    entry.labels.set(loc.lang, topic);
    cases.set(id, entry);
  });
  assert.equal(answers.size, entries.length * locales.length);
  assert.equal(cases.size, 26);
  for (const entry of cases.values()) assert.equal(entry.labels.size, locales.length);
});

test('localized directory cards open the same product, calculator and engineering RFQ', async () => {
  const directories = [], paths = new Map();
  await intl.publish(async (path, title, description, html, {loc, quoteProduct}) => {
    if (quoteProduct) paths.set(loc.lang + '/' + quoteProduct, path);
    if ([loc.home, loc.catalog, loc.tools].includes(path)) directories.push({loc, path, html});
  });
  assert.equal(directories.length, locales.length * 3);
  for (const {loc, path, html} of directories) {
    const ids = [...html.matchAll(/data-route-product="([^"]+)"/g)].map(m => m[1]);
    const count = path === loc.home ? 9 : entries.length;
    assert.equal(new Set(ids).size, count);
    assert.equal(ids.length, count);
    assert.equal(html.includes('data-directory-search'), path !== loc.home);
    for (const id of ids) {
      const target = paths.get(loc.lang + '/' + id);
      assert.ok(target);
      if (path === loc.tools) {
        assert.ok(html.includes('data-route-product="' + id + '" data-open-tool href="' + target + '#calc"'));
        assert.equal(html.match(/class="tool-inputs"/g).length, count);
      } else {
        const card = html.split('data-route-product="' + id + '"')[1].split('</article>')[0];
        assert.ok(card.includes('href="' + target + '#calc" data-open-tool'));
        assert.ok(card.includes('href="' + loc.ask + '?product=' + id + '#engineering-rfq"'));
      }
    }
  }
});

test('Simplified Chinese covers the shared catalog, selection cases and both inquiry modes', async () => {
  const ids = new Set(entries.map(([id]) => id));
  const pages = new Set();
  await intl.publish(async (path,title,description,html,{loc,quoteProduct:id}) => {
    if (loc.lang !== 'zh-CN') return;
    pages.add(path);
    assert.ok(path.startsWith('/zh-cn/'));
    assert.match(intl.languages(path), /lang="zh-CN" aria-current="true">简体中文/);
    for (const text of [title,description,loc.t.requestDetails,loc.t.replyTime]) {
      assert.match(text,/\p{Script=Han}/u);
    }
    assert.equal(html.includes('如果最低价是您唯一的采购标准'),path === loc.ask);
    if (path === loc.ask) {
      assert.match(html,/快速询价/);
      assert.match(html,/工程询价/);
    }
    if (!id) return;
    assert.ok(ids.delete(id));
    assert.match(html,/现场核对/);
    assert.match(html,/将结果带入询价单/);
    const key = html.match(/data-local-tool="([^"]+)"/)[1];
    const tool = model(key,loc.i);
    for (const text of [tool.title,tool.note,...tool.fields.map(f => f.label)]) {
      assert.match(text,/\p{Script=Han}/u);
    }
    if (key === 'air') assert.ok(tool.formula.includes('1.005'));
    if (key === 'batch') assert.ok(tool.formula.includes('4.18'));
  });
  assert.equal(ids.size,0);
  assert.equal(pages.size,30);
  for (const path of ['/zh-cn/', '/zh-cn/products/', '/zh-cn/calculators/', '/zh-cn/request-a-quote/']) {
    assert.ok(pages.has(path));
  }
});
