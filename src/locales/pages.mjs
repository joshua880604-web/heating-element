import { cardRoutes, directorySearch, featuredProducts } from '../directory.mjs';
import { ru } from './ru.mjs';
import { zh } from './zh.mjs';
import { uk } from './uk.mjs';
import { quoteFamilyFor } from '../quote-products.mjs';
import { productInquiry, prompts, reviewScope } from './inquiry.mjs';
import { inquiryFields } from '../inquiry.mjs';
import { caseReference } from './case-references.mjs';
import { selectionCases } from './selection-cases.mjs';
import { comparisonValues, exampleTable, sourceTable } from './comparison.mjs';
import { entries } from './products.mjs';
import { locales } from './labels.mjs';
import { model } from './engineering.mjs';
import { localizedResult } from '../../public/local-tools.js';

const names = { en:'English', de:'Deutsch', es:'Español', 'pt-BR':'Português (BR)', ru:'Русский', uk:'Українська', 'zh-CN':'简体中文' };
const slug = text => text.toLowerCase().replaceAll('ß','ss').replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').normalize('NFD')
  .replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// Link to local alternatives and compatible components by application, not catalog order.
const relatedProducts = {
  'cartridge-heaters': ['strip-heaters','coil-heaters','type-k'],
  'tubular-heaters': ['immersion-heaters','finned-tubular-heaters','duct-heaters'],
  'immersion-heaters': ['circulation-heaters','tubular-heaters','rtd'],
  'band-heaters': ['mica-band-heaters','cast-in-aluminum-heaters','coil-heaters'],
  'mica-band-heaters': ['band-heaters','coil-heaters','type-j'],
  'finned-tubular-heaters': ['duct-heaters','tubular-heaters','ptc-ceramic-heaters'],
  'duct-heaters': ['finned-tubular-heaters','ptc-ceramic-heaters','pid-temperature-controllers'],
  'circulation-heaters': ['immersion-heaters','thermowells','rtd'],
  'flexible-heaters': ['strip-heaters','rtd','pt1000-sensors'],
  'strip-heaters': ['flexible-heaters','cartridge-heaters','cast-in-aluminum-heaters'],
  'cast-in-aluminum-heaters': ['band-heaters','strip-heaters','cartridge-heaters'],
  'coil-heaters': ['band-heaters','cartridge-heaters','type-j'],
  'ptc-ceramic-heaters': ['duct-heaters','flexible-heaters','pt1000-sensors'],
  thermocouples: ['type-k','type-j','mineral-insulated'],
  'type-k': ['type-n','type-j','mineral-insulated'],
  'type-j': ['type-k','thermocouples','coil-heaters'],
  'type-t': ['rtd','pt1000-sensors','mineral-insulated'],
  'type-n': ['type-k','type-s','mineral-insulated'],
  'type-s': ['type-n','thermocouples','pid-temperature-controllers'],
  'threaded-thermocouple': ['thermowells','mineral-insulated','type-k'],
  'mineral-insulated': ['threaded-thermocouple','type-k','type-n'],
  rtd: ['pt1000-sensors','thermowells','type-t'],
  'pt1000-sensors': ['rtd','type-t','pid-temperature-controllers'],
  thermowells: ['rtd','threaded-thermocouple','circulation-heaters'],
  'pid-temperature-controllers': ['solid-state-relays','type-k','rtd'],
  'solid-state-relays': ['pid-temperature-controllers','cartridge-heaters','duct-heaters'],
};
const families = ['heaters','probes','controls'];

export function international({ lookup, origin, escape:e, btn, icon, photo, photoToneStyle, homeImage, email, whatsApp }) {
  const byPath = new Map();
  const editions = locales.map(loc => {
    const {i,t,catalog} = loc;
    const localized = {ru, uk, 'zh-CN':zh}[loc.lang];
    const items = entries.map(([id,key,values,...translations]) => {
      const product = lookup.get(id);
      if (!product || !photo(product)) throw new Error('Missing product or photo ' + id);
      const copy = localized?.[id];
      if (localized && !copy) throw new Error('Missing ' + loc.lang + ' product ' + id);
      const [name,intro,review,spec] = copy ? [copy.name,copy.intro,copy.review,copy.spec] : translations[i].split('|');
      const route = copy ? copy.slug : slug(name);
      const scenario = copy ? copy.scenario : selectionCases[id][i];
      if (![name,intro,review,spec,route].every(Boolean) || !/^[a-z0-9-]+$/.test(route) || !scenario?.every(Boolean) || scenario.length !== 4) {
        throw new Error('Incomplete product page ' + loc.lang + '/' + id);
      }
      const group = product.path.startsWith('/heating-elements/') ? 'heaters'
        : product.path.startsWith('/thermocouples/') ? 'probes' : 'controls';
      const tool = model(key,i);
      if (tool.fields.length !== values.length) throw new Error('Incomplete translation ' + id);
      const path = catalog + route + '/';
      const {fields, inputs, mail} = productInquiry(loc, name, spec, path, email, origin);
      return {id,key,values,name,intro,review,fields,inputs,mail,group,product,tool,scenario,path, image:'/assets/'+product.image+'.webp'};
    });
    return {...loc, items};
  });
  function register(en, get) {
    const versions = {en};
    for (const loc of editions) versions[loc.lang] = get(loc);
    for (const [lang,path] of Object.entries(versions)) {
      if (!path || byPath.has(path)) throw new Error('Invalid language path ' + path);
      byPath.set(path, { lang,versions });
    }
  }
  register('/', l=>l.home);
  register('/products/', l=>l.catalog);
  register('/calculators/', l=>l.tools);
  register('/request-a-quote/', l=>l.ask);
  for (const [id] of entries) register(lookup.get(id).path,l=>l.items.find(p=>p.id===id).path);

  function alternates(path) {
    if (!origin || !byPath.has(path)) return '';
    const {versions} = byPath.get(path);
    return Object.entries({...versions,'x-default':versions.en}).map(([lang,route]) =>
      `<link rel="alternate" hreflang="${lang}" href="${e(origin+route)}">`).join('\n');
  }

  function languages(path) {
    const {lang,versions} = byPath.get(path) || byPath.get('/products/');
    const label = editions.find(l=>l.lang===lang)?.t.language || (byPath.has(path) ? 'Language' : 'Product catalogs');
    return `<nav class="languages" aria-label="${label}"${versions.en==='/request-a-quote/' && byPath.has(path) ? ' data-local-products="'+entries.map(([id])=>id).join(' ')+'"' : ''}><div class="container">${icon('globe')}<span>${label}</span>${Object.entries(versions).map(([code,url]) =>
      code===lang ? `<strong lang="${code}" aria-current="true">${names[code]}</strong>` :
      `<a lang="${code}" href="${url}">${names[code]}</a>`).join('')}</div></nav>`;
  }

  async function publish(page) {
    for (const loc of editions) {
      const {lang,t,home,catalog,tools,ask,items} = loc;
      const inquiry = inquiryFields(lang);
      const prompt = prompts[lang];
      const rfq = item => ask+'?product='+item.id;
      const localPage = (path,title,description,body,options={}) =>
        page(path,title,description,body,{...options,loc});
      const cards = (list, routes = false) => `<div class="product-grid">${list.map(p=>`<article class="product-card"${routes ? ' data-directory-item="' + e(p.id + ' ' + p.tool.title) + '"' : ''}>
        <a class="card-link" href="${p.path}"><div class="card-image"${photoToneStyle(p.product)}><img src="${p.image}" alt="" loading="lazy" width="512" height="512"></div>
        <div class="card-body"><p class="card-category">${t[p.group]}</p><h3>${e(p.name)}</h3><p>${e(p.intro)}</p><span class="card-action">${t.detail} ${icon('arrow')}</span></div></a>${routes ? cardRoutes(p, lang, ask, {name:p.tool.title + ' · ' + p.name, path:p.path+'#calc'}) : ''}
      </article>`).join('')}</div>`;
      const crumb = item => `<nav class="breadcrumb"><ol><li><a href="${home}">${t.home}</a></li><li><a href="${catalog}">${t.catalog}</a></li><li aria-current="page">${e(item.name)}</li></ol></nav>`;
      const heading = (title,desc)=>`<section class="page-intro"><div class="container"><p class="eyebrow">${t.tagline}</p><h1>${e(title)}</h1><p class="intro-copy">${e(desc)}</p></div></section>`;
      const featured = featuredProducts
        .map(id=>items.find(item=>item.id===id));
      await localPage(home,t.homeTitle,t.intro,`
        <section class="hero"><div class="container hero-inner"><p class="eyebrow hero-eyebrow">${t.tagline}</p>
        <h1>${t.hero}<br><span>${t.highlight}</span></h1><p class="hero-copy">${t.intro}</p>
        <div class="actions">${btn(t.ask,ask)}${btn(t.browse,catalog,'outline')}</div></div>
        <img class="hero-image" width="2172" height="724" fetchpriority="high" alt="${t.tagline}" src="${homeImage}"></section>
        <section class="section catalog-section"><div class="container"><h2>${t.featured}</h2>${cards(featured,true)}
        <div class="actions">${btn(t.browse,catalog)}${btn(t.tools,tools,'secondary')}</div></div></section>`,{image:homeImage,items:featured});
      const jumps = `<div class="container locale-jumps">${families.map(group=>`<a href="#${group}">${t[group]}</a>`).join('')}</div>`;
      await localPage(catalog,t.productsTitle,t.productsIntro,heading(t.productsTitle,t.productsIntro)+
        `<div class="container directory-bar">${directorySearch(lang,false,icon)}</div>`+jumps+
        families.map(group=>`<section class="section locale-group" id="${group}" data-directory-group><div class="container"><h2>${t[group]}</h2>${cards(items.filter(p=>p.group===group),true)}</div></section>`).join(''),
        {type:'CollectionPage',trail:[[t.catalog,catalog]],items});
      await localPage(tools,t.toolsTitle,t.toolsIntro,heading(t.toolsTitle,t.toolsIntro)+
        `<div class="container directory-bar">${directorySearch(lang,true,icon)}</div>`+jumps+
        families.map(group=>`<section class="section locale-group" id="${group}" data-directory-group><div class="container"><h2>${t[group]}</h2><div class="resource-grid">${items.filter(p=>p.group===group).map(p=>
          `<a class="spec-card locale-tool" data-directory-item="${p.id}" data-route-product="${p.id}" data-open-tool href="${p.path}#calc">
            <p class="card-category">${p.tool.title} · ${p.tool.unit}</p><h3>${e(p.name)} ${icon('arrow')}</h3>
            <p class="tool-inputs">${p.tool.fields.map(f=>e(f.label+' ('+f.u+')')).join(' · ')}</p>
          </a>`).join('')}</div></div></section>`).join(''),
        {type:'CollectionPage',trail:[[t.tools,tools]],items:items.map(p=>({name:p.tool.title+' · '+p.name,path:p.path+'#calc'}))});
      for (const item of items) {
        const {id,key,name,values,group,product,tool,path,intro,review,fields,mail,image} = item;
        const nf = n => n.toLocaleString(lang,{useGrouping:false,maximumFractionDigits:3});
        const result = localizedResult(key,values,lang).formatted+' '+tool.unit;
        const [question, answer, interpretation, check] = item.scenario;
        const reference = caseReference(id, loc.i);
        const second = comparisonValues(item);
        const related = relatedProducts[id].map(key => items.find(p => p.id === key));
        const pageTitle = name.length > 41 ? name : name + ' – ' + t.spec;
        await localPage(path,pageTitle,intro,`
          <section class="detail-hero"><div class="container">${crumb(item)}<div class="detail-grid"><div>
            <p class="eyebrow">${t[group]}</p><h1>${e(name)}</h1><p class="intro-copy">${e(intro)}</p>
            <div class="actions product-inquiries">
              ${btn(inquiry.quick,rfq(item)+'#quick-inquiry','primary','external')}
              ${btn(inquiry.technical,rfq(item)+'#engineering-rfq','secondary','ruler')}
            </div>
            <p class="inquiry-route" data-nosnippet>${e(prompt.route)}</p>
            <nav class="product-jumps" aria-label="${e(name)}"><a href="#rfq-checklist">${t.request}</a><a href="#calc">${t.example}</a><a href="#case-title">${t.caseLink}</a></nav></div>
            <figure class="detail-image"${photoToneStyle(product)}><img src="${image}" alt="${e(name)}" width="512" height="512"></figure></div></div></section>
          <section class="section"><div class="container"><div class="spec-grid">
            <article class="spec-card"><h2>${t.spec}</h2><p>${e(review)}</p>
              <p>${e(reviewScope(quoteFamilyFor(product).id, loc.i))}</p>
              <a class="card-action" href="${product.path}" hreflang="en">${t.full} ${icon('arrow')}</a></article>
            <article class="spec-card" id="rfq-checklist" data-order-card data-copied="${e(prompt.copied)}" data-manual="${e(prompt.manual)}">
              <h2>${t.request}</h2>
              <ul data-order-fields>${fields.map(field=>`<li>${e(field)}</li>`).join('')}</ul>
              <p class="form-hint">${t.docs}</p>
              <div class="actions">${btn(inquiry.technical,rfq(item)+'#engineering-rfq')}
                <button type="button" class="button button-secondary" data-copy-order hidden>${e(prompt.copy)}</button>
              </div>
              <p class="order-email" data-nosnippet><a data-checklist-mail href="${e(mail)}">${e(prompt.mail)}</a> ${e(prompt.attach)}</p>
              <p class="form-hint" data-order-status role="status"></p>
            </article>
          </div>
          <section id="calc" class="spec-card local-calc"><div><p class="eyebrow">${t.example}</p><h2>${tool.title}</h2>
            <p class="local-formula">${e(tool.formula)}</p><p>A ≈ <strong>${result}</strong></p>${exampleTable(item,loc,second)}<p>${e(tool.note)}</p></div>
            <form hidden data-local-tool="${key}" data-sample="${e(prompt.sample)}" data-unit="${tool.unit}" data-title="${e(tool.title)}" data-invalid="${t.invalid}">
              <div class="local-examples">${[values, second].map((inputs, index) =>
                `<button type="button" class="button button-secondary" data-example="${inputs.map(nf).join(' ')}">${t.loadExample.replace('{id}',index ? 'B' : 'A')}</button>`
              ).join('')}</div>
              <div class="form-grid">${tool.fields.map(({label,symbol,u,min,max},n)=>`<label>${e(label)} · ${symbol} (${u})<input name="v${n}" inputmode="${min<0?'text':'decimal'}" data-low="${min}" data-high="${max}" value="${nf(values[n])}" required maxlength="18"><small>${max === 1e6 ? '≥ '+nf(min) : nf(min)+' – '+nf(max)} ${u}</small></label>`).join('')}</div>
              <p class="form-hint">${t.help}</p><button class="button button-primary">${t.calc}</button>
              <output class="calculator-result" aria-live="polite"></output><a class="button button-secondary calculator-quote" href="${rfq(item)}" hidden>${t.use} ${icon('arrow')}</a>
            </form></section>
          <section class="use-case local-case" aria-labelledby="case-title">
            <h2 id="case-title">${e(question)}</h2>
            <p class="case-answer">${e(answer)}</p>
            <p><strong>${t.example} A / B</strong> · ${e(interpretation)}</p>
            <p><strong>${t.fieldCheck}</strong> · ${e(check)}</p>
            <p class="case-source"><a href="${e(reference.url)}">${e(reference.topic)} · ${e(reference.name)}</a></p>
          </section>
          ${sourceTable(id,lang)}
          <section class="locale-related"><h2>${t.related}</h2>${cards(related)}</section></div></section>`,
          {image,quoteProduct:id,type:'ItemPage',trail:[[t.catalog,catalog],[name,path]]});
      }
      await localPage(ask,t.ask,t.rfqIntro,heading(t.ask,t.inquiryIntro)+`
        <section class="section inquiry-section"><div class="container quote-grid">
          ${inquiry.choices}
          <div class="quote-fit" data-nosnippet><strong>${e(t.quoteFit)}</strong></div>
          <form id="inquiry-form" class="spec-card" hidden data-local-rfq data-email="${e(email)}" data-whatsapp="${whatsApp}">
            ${inquiry.required}
            <div class="form-grid">
              <label class="full">${t.product} *<select name="product" required><option value="">${t.chooseProduct}</option><option value="other">${t.other}</option>${items.map(p=>`<option value="${p.id}" data-specs="${e(p.inputs.join(' · '))}">${e(p.name)}</option>`).join('')}</select></label>
              ${inquiry.estimate}
              <p class="full form-hint" data-brief-excluded hidden>${e(prompt.excluded)}</p>
              <fieldset class="full product-brief" data-product-brief hidden disabled>
                <legend class="sr-only">${e(prompt.brief)}</legend>
                <details class="quote-details"><summary>${e(prompt.brief)} <span data-brief-name></span></summary>
                  <p class="form-hint">${e(prompt.hint)}</p>
                  <div class="form-grid" data-brief-fields></div>
                </details>
              </fieldset>
              <label class="full"><span data-quick-label="${inquiry.message} *">${t.requirements} *</span><textarea name="requirements" aria-describedby="requirements-help" rows="7" required maxlength="6000"></textarea></label>
              <p class="full form-hint" data-engineering id="requirements-help">${e(prompt.help)}</p>
              <label><span>${t.name}<span data-engineering> *</span></span><input autocomplete="name" name="name" maxlength="150" required></label>
              <label>${t.email} *<input autocomplete="email" name="email" maxlength="150" type="email" required></label>
              ${inquiry.engineering}
              <fieldset class="full inquiry-extra" data-engineering><div class="form-grid">
                <label>${t.company}<input autocomplete="organization" name="company" maxlength="150"></label>
                <label>${t.country}<input autocomplete="country-name" name="country" maxlength="150"></label>
                <label>${t.quantity}<input name="quantity" inputmode="numeric" maxlength="20"></label>
              </div></fieldset>
              ${inquiry.files}
            </div>
            <div class="actions"><button class="button button-primary" value="email">${t.mail}</button><button class="button button-secondary" value="save">${t.download}</button><button class="button button-secondary" value="whatsapp">WhatsApp</button></div>
            <p role="status"></p></form>
          <aside class="spec-card"><h2>${t.contact}</h2><p>${t.docs}</p><div class="sales-contacts"><a href="mailto:${e(email)}">${e(email)}</a><a href="${whatsApp}">WhatsApp</a></div></aside>
        </div></section>`,{type:'ContactPage',trail:[[t.ask,ask]]});
    }
  }
  return { alternates, languages, publish, locales };
}
