import { tubeExamples } from './tube-selection.mjs';
import { instrumentExamples } from './instrument-selection.mjs';
import { sensorExamples } from './sensor-selection.mjs';
import { ntcExamples } from './ntc-selection.mjs';
import { rtdExamples } from './rtd-selection.mjs';
import { serviceExamples } from './thermocouple-service.mjs';
import { installationExamples } from './thermocouple-installation.mjs';
import { thermocoupleOrderExamples } from './thermocouple-order-examples.mjs';
import { heaterOrderExamples } from './heater-order-examples.mjs';
import { cardRoutes, directorySearch, featuredProducts } from './directory.mjs';
import { productEmail, reviewFor } from './product-inquiry.mjs';
import { inquiryFields } from './inquiry.mjs';
import { serviceReviews, servicePrompt } from './service-reviews.mjs';
import { choiceFor } from './product-choices.mjs';
import { orderChecks, orderFields } from './order-checks.mjs';
import { sourceForAnswer } from './answer-sources.mjs';
import { decisionEvidence } from './decision-evidence.mjs';
import { guideTool } from './guide-tools.mjs';
import { escape, referenceTable, referenceText } from './reference-table.mjs';
import { international } from './locales/pages.mjs';
import { calculatorDirectory, productTools } from './calculator-directory.mjs';
import { stageSelection } from './heater-duty.mjs';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applicationPhotoExamples, applications, groups, guides, heaterAmpsCalculatorPath, products, thermocoupleCalculatorPath } from './catalog.mjs';
import { contentFingerprinter, sitemapDates } from './sitemap.mjs';
import { glossary } from './glossary.mjs';
import { purchaseReview } from './purchase-review.mjs';
import { prioritizeDecision, productSectionWithAnchor } from './product-decisions.mjs';
import { productModelRecords } from './product-order-records.mjs';
import { productReferences, pt100ReferenceChart, pt100ResistanceChart, typeKMillivoltChart, typeKReferenceChart } from './product-references.mjs';
import { catalogPageSize, catalogPagePath, catalogPagination, catalogResultCount } from '../public/catalog.js';
import { workedCases } from './worked-cases.mjs';
import { comparisonTable } from './parameter-comparison.mjs';
import { sizingGroups, sizingTools } from '../public/product-sizing.js';
import { replacementChecklists } from './replacement-review.mjs';
import { quoteCategories, quoteFamilies, quoteProductCatalog } from './quote-products.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const staticRoot = resolve(root, 'public');
const dist = resolve(root, 'dist');
const homeImage = '/assets/industrial-heating.webp';
const symbols = await readFile(new URL('symbols.svg', import.meta.url), 'utf8');
const brand = process.env.SITE_NAME?.trim() || 'Lichengda';
const companyName = 'Xiamen Lichengda Precision Manufacturing Co., Ltd.';
const chineseCompanyName = '厦门利诚达精密制造有限公司';
const companyCity = 'Xiamen';
const companyCountry = 'China';
const email = process.env.RFQ_EMAIL?.trim() || 'stella@lichengdaheating.com';
const whatsAppNumber = '+86 18606007249';
const origin = process.env.SITE_URL?.trim() ? new URL(process.env.SITE_URL).origin : '';
const analyticsOrigin = 'https://heatthermo.com';
const analyticsId = 'G-LHJM04DXQH';
if (!/^[\w.!#$%&'*+/=?^_\x60{|}~-]+@[\w.-]+\.[a-z]{2,}$/i.test(email)) throw new Error('Set RFQ_EMAIL to a valid email address.');
if (origin && !/^https?:\/\//.test(origin)) throw new Error('Set SITE_URL to an HTTP(S) origin.');
const inquiryEmail = `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent('Industrial Heating Product Inquiry')}`;
const whatsApp = `https://wa.me/${whatsAppNumber.replace(/\D/g, '')}`;

const lookup = new Map(products.map(product => [product.id, product]));
const guideLookup = new Map(guides.map(guide => [guide.slug, guide]));
const termLookup = new Map(glossary.map(term => [term.id, term]));
const productsTrail = [['Products', '/products/']];
const heatingTrail = [...productsTrail, ['Heating Elements', '/heating-elements/']];
const applicationsTrail = [['Applications', '/applications/']];
const guidesTrail = [['Guides', '/guides/']];
const calculatorsPath = '/calculators/';
const calculatorsTrail = [['Calculators', calculatorsPath]];
const glossaryTrail = [['Glossary', '/glossary/']];
const aboutTrail = [['About Us', '/about-us/']];
const quoteTrail = [['Request a Quote', '/request-a-quote/']];
const sensorRfqChecklistAnchor = 'sensor-rfq-checklist';
const capacityAnchor = 'production-capacity';
const capacityPath = aboutTrail[0][1] + '#' + capacityAnchor;
const capacityColumns = ['Sample lead time', 'Bulk lead time', 'Monthly capacity', 'MOQ'];
const productionCapacity = [
  ['Cartridge Heaters', '3–5 days', '7–12 days', '40,000 pcs', '5 pcs'],
  ['Tubular Heaters', '3–5 days', '7–15 days', '25,000 pcs', '5 pcs'],
  ['Immersion Heaters', '5–7 days', '10–15 days', '5,000 pcs', '1 pc'],
  ['Band Heaters', '3–5 days', '7–12 days', '10,000 pcs', '2 pcs'],
  ['Flexible Heaters', '5–7 days', '10–15 days', '15,000 pcs', '5 pcs'],
  ['Ceramic Heaters', '5–7 days', '10–15 days', '8,000 pcs', '5 pcs'],
  ['Thermocouples & RTDs', '3–5 days', '7–12 days', '20,000 pcs', '5 pcs'],
  ['Custom Heating Elements', '5–10 days', '10–20 days', 'Project-based', '1 pc'],
];
const productCapacityCategories = new Map([
  ['cartridge-heaters', 'Cartridge Heaters'],
  ['miniature-cartridge-heaters', 'Cartridge Heaters'],
  ['tubular-heaters', 'Tubular Heaters'],
  ['finned-tubular-heaters', 'Tubular Heaters'],
  ['evaporator-defrost-heaters', 'Tubular Heaters'],
  ['immersion-heaters', 'Immersion Heaters'],
  ['oil-immersion-heaters', 'Immersion Heaters'],
  ['over-the-side-immersion', 'Immersion Heaters'],
  ['band-heaters', 'Band Heaters'],
  ['flexible-heaters', 'Flexible Heaters'],
  ['aluminum-foil-heaters', 'Flexible Heaters'],
  ['silicone-rubber-heaters', 'Flexible Heaters'],
  ['polyimide-heaters', 'Flexible Heaters'],
  ['thermocouples', 'Thermocouples & RTDs'],
  ['compression-fitting-thermocouples', 'Thermocouples & RTDs'],
  ['spring-loaded-thermocouple', 'Thermocouples & RTDs'],
  ['mineral-insulated', 'Thermocouples & RTDs'],
  ['type-k', 'Thermocouples & RTDs'],
  ['type-j', 'Thermocouples & RTDs'],
  ['type-t', 'Thermocouples & RTDs'],
  ['rtd', 'Thermocouples & RTDs'],
  ['threaded-rtd-probes', 'Thermocouples & RTDs'],
  ['pt1000-sensors', 'Thermocouples & RTDs'],
]);
const pageDescriptions = new Map();
const pageHashes = new Map();
const fingerprint = contentFingerprinter(staticRoot);
const revisionArgs = process.argv.slice(2);
const recording = revisionArgs[0] === '--record-lastmod';
const nav = [
  ['/', 'Home', navPath => navPath === '/'],
  ['/products/', 'Products', navPath => /^\/(products|heating-elements|thermocouples|temperature-sensors|temperature-controls)\//.test(navPath)],
  ['/applications/', 'Applications', navPath => navPath === '/applications/'],
  ['/guides/', 'Guides', navPath => navPath.startsWith('/guides/')],
  [calculatorsPath, 'Calculators', navPath => navPath.startsWith(calculatorsPath)],
  ['/about-us/', 'About Us', navPath => navPath === '/about-us/'],
];

const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const btn = (text, href, style = 'primary', iconName = 'arrow') => `<a class="button button-${style}" href="${escape(href)}">${escape(text)}${iconName ? icon(iconName) : ''}</a>`;
const sectionHead = (label, title, copy = '', id = '') => `<div class="section-heading"${id ? ` id="${escape(id)}"` : ''}><div><p class="eyebrow">${escape(label)}</p><h2>${escape(title)}</h2></div>${copy ? `<p>${escape(copy)}</p>` : ''}</div>`;
const quoteLink = (id = '') => `/request-a-quote/${id ? '?product=' + encodeURIComponent(id) : ''}`;
const photo = product => product.image && existsSync(resolve(staticRoot, 'assets', product.image + '.webp'));
const photoBackground = [238, 237, 240]; // Matches the catalog backdrop in styles.css.
const photoTones = [
  {
    id: 'cool',
    source: [231, 234, 237],
    images: ['finned-tubular-heaters', 'immersion-heaters', 'type-j', 'mineral-insulated', 'high-temperature',
      'rtd', 'sensor-accessories', 'screw-plug-immersion', 'over-the-side-immersion', 'circulation-heaters',
      'finned-strip-heaters', 'coil-heaters', 'infrared-heaters', 'ptc-ceramic-heaters', 'open-coil-heaters',
      'heating-cables', 'duct-heaters', 'crankcase-heaters'],
  },
  {
    id: 'warm',
    source: [234, 231, 235],
    images: ['oil-immersion-heaters', 'cartridge-heaters-with-thermocouple', 'type-n', 'type-r', 'type-b',
      'thermowells', 'polyimide-heaters', 'silicone-rubber-heaters', 'quartz-infrared-heating-elements',
      'ceramic-infrared-heating-elements', 'fine-wire-thermocouples', 'type-c', 'thermostatic-immersion-heaters',
      'capillary-thermostats', 'halogen-infrared-heating-elements'],
  },
  {
    id: 'neutral',
    source: [235, 235, 237],
    images: ['spring-loaded-thermocouple', 'surface-mount-thermocouple', 'flanged-thermocouple', 'defrost-heaters',
      'dual-element-thermocouples', 'connection-head-thermocouples'],
  },
  {
    id: 'soft-gray',
    source: [234, 233, 238],
    images: ['thermocouple-extension-wire', 'mica-band-heaters', 'ceramic-band-heaters',
      'industrial-oven-heating-elements', 'thermocouple-connectors', 'tri-clamp-immersion-heaters',
      'sauna-heating-elements', 'ceramic-thermocouple-protection-tubes',
      'high-density-cartridge-heaters', 'steam-table-heating-elements', 'silicone-drum-heaters',
      'pt1000-sensors', 'high-temperature-lead-wire', 'magnetic-thermocouples',
      '3d-printer-cartridge-heaters', 'cast-in-aluminum-heaters', 'pellet-stove-igniters',
      'carbon-fiber-infrared-heating-elements', 'deep-fryer-heating-elements', 'needle-thermocouples',
      'pid-temperature-controllers', 'commercial-dishwasher-heating-elements',
      'ds18b20-sensors', 'solid-state-relays', 'rtd-temperature-transmitters',
      'water-boiler-heating-elements', 'titanium-immersion-heaters', 'drum-immersion-heaters',
      'type-k-exhaust-gas-thermocouples', 'food-steamer-heating-elements', 'split-sheath-cartridge-heaters',
      'ntc-thermistor-probes', 'thermocouple-temperature-transmitters', 'threaded-rtd-probes',
      'mica-strip-heaters', 'washing-machine-heating-elements', 'flanged-rtd-probes', 'waterproof-thermocouples',
      'ceramic-strip-heaters', 'bimetal-thermometers', 'surface-mount-rtd-probes', 'electric-grill-heating-elements',
      'bearing-rtd-probes', 'right-angle-cartridge-heaters', 'cast-iron-plate-heaters',
      'nozzle-band-heaters', 'bimetal-temperature-switches', 'thermocouple-terminal-blocks',
      'kiln-thermocouples', 'sanitary-rtd-probes', 'aluminum-foil-heaters',
      'extruder-barrel-heaters', 'bolt-on-thermocouples', 'autoclave-heating-elements',
      'ceramic-cartridge-heaters', 'silicon-carbide-heating-elements', 'mosi2-heating-elements',
      'band-heaters-with-thermocouples', 'spring-loaded-rtd-probes', 'thermocouple-connection-heads',
      'coil-immersion-heaters', 'dual-element-rtd-probes', 'radiator-heating-elements',
      'finned-cartridge-heaters', 'distiller-heating-elements', 'autoclave-thermocouples',
      'explosion-proof-thermocouples', 'thermocouple-feedthroughs', 'heater-control-panels',
      'ibc-immersion-heaters', 'melt-bolt-thermocouples', 'square-cartridge-heaters'],
  },
  {
    id: 'light-cool-gray',
    source: [230, 229, 235],
    images: ['enclosure-heaters', 'ceramic-power-terminal-blocks', 'pipe-clamp-thermocouples',
      'compression-fitting-thermocouples', 'threaded-thermowells', 'flanged-thermowells',
      'dc-cartridge-heaters', 'electric-smoker-heating-elements', 'stainless-steel-immersion-heaters',
      'shielded-thermocouple-wire', 'kiln-heating-elements', 'fast-response-thermocouples'],
  },
  {
    id: 'blue-gray',
    source: [225, 227, 231],
    images: ['type-t', 'type-s', 'type-e', 'self-regulating-heating-cables', 'compressed-air-heaters',
      'constant-wattage-heating-cables', 'handheld-thermocouple-probes',
      'silicon-carbide-thermocouple-protection-tubes', 'plating-tank-heaters',
      'immersion-thermocouples', 'incoloy-tubular-heating-elements', 'multipair-thermocouple-extension-cable',
      'chemical-immersion-heaters', 'high-temperature-cartridge-heaters', 'flexible-tubular-heaters'],
  },
  {
    id: 'cool-gray',
    source: [221, 219, 228],
    images: ['infrared-heating-panels', 'inline-oil-heaters', 'heated-hoses',
      'thermocouple-data-loggers', 'handheld-thermocouple-readers', 'scr-power-controllers',
      'type-j-thermocouple-wire', 'soldering-iron-heating-elements', 'ceramic-heating-element-insulators',
      'industrial-inline-water-heaters', 'inconel-thermocouples', 'low-density-cartridge-heaters'],
  },
  {
    id: 'lavender-gray',
    source: [216, 214, 224],
    images: ['wireless-thermocouple-systems', 'diesel-fuel-tank-heaters', 'thin-film-rtd-elements',
      'metal-jacketed-drum-heaters', 'temperature-limit-controllers', 'roller-surface-thermocouples',
      'industrial-convection-heaters', 'dry-block-calibrators', 'handheld-infrared-pyrometers',
      'pvc-conduit-heaters', 'copper-immersion-heaters', 'sanitary-thermowells'],
  },
  {
    id: 'muted-lavender',
    source: [212, 210, 223],
    images: ['nichrome-heating-elements', 'controlled-heating-tapes', 'tankless-water-heater-elements',
      'thermocouple-calibrators', 'thermocouple-vacuum-gauge-tubes', 'rtd-connectors',
      'coffee-machine-heating-elements', 'temperature-calibration-baths', 'rtd-calibrators',
      'multipoint-thermocouples', 'silicon-nitride-thermocouple-protection-tubes', 'industrial-unit-heaters',
      'heat-trace-controllers', 'thermocouple-welders', 'hot-runner-temperature-controllers',
      'brew-kettle-heating-elements', 'ceramic-fiber-heaters', 'quartz-immersion-heaters',
      'miniature-rtd-probes', 'industrial-digital-thermometers', 'micro-thermocouples',
      'duct-temperature-sensors', 'industrial-radiant-heaters', 'vacuum-chamber-heaters',
      'type-k-thermocouple-wire', 'type-t-thermocouple-wire', 'type-n-thermocouple-wire',
      'inline-duct-heaters', 'finned-ceramic-strip-heaters', 'stainless-steel-tubular-heaters',
      'cartridge-heaters-with-controllers', 'type-s-thermocouple-compensating-wire', 'ring-heaters',
      'immersion-cartridge-heaters', 'type-e-thermocouple-wire', 'ptfe-flanged-immersion-heaters'],
  },
  {
    id: 'slate-gray',
    source: [200, 198, 211],
    images: ['armored-thermocouples', 'drum-base-heaters', 'type-c-thermocouple-wire',
      'pcb-thermocouple-connectors', 'cast-barrel-extrusion-heaters', 'thermostatic-silicone-pad-heaters',
      'thermocouple-selector-switches', 'ceramic-plate-heaters', 'thermocouple-signal-conditioners',
      'bayonet-tank-heaters', 'mineral-insulated-thermocouple-cables', 'composite-repair-heating-blankets',
      'thermocouple-multiplexers', 'dc-immersion-heaters', 'fan-assisted-inline-duct-heaters',
      'uhv-loop-thermocouple-feedthroughs', 'high-temperature-thermocouple-connectors', 'ptc-air-heating-elements'],
  },
];
const photoToneByImage = new Map(photoTones.flatMap(({ id, images }) => images.map(image => [image, id])));

function photoToneStyle(product) {
  const id = photoToneByImage.get(product.image);
  return id ? ` style="--photo-tone: url(#photo-tone-${id})"` : '';
}

function photoToneFilter({ id, source }) {
  // Map a narrow range around the source backdrop to the common background.
  // Keep darker tones, and roll the correction back to white at the highlights.
  const darkEnd = 175;
  const channels = ['R', 'G', 'B'].map((name, channel) => {
    const bottom = source[channel] - 5;
    const top = source[channel] + 5;
    const target = photoBackground[channel];
    const values = Array.from({ length: 33 }, (_, index) => {
      const value = index * 255 / 32;
      const lowerTransition = Math.min(1, Math.max(0, (value - darkEnd) / (bottom - darkEnd)));
      const upperTransition = Math.max(0, (value - top) / (255 - top));
      const mapped = Math.min(value, darkEnd) + lowerTransition * (target - darkEnd) + upperTransition * (255 - target);
      return (mapped / 255).toFixed(4);
    });
    return `<feFunc${name} type="table" tableValues="${values.join(' ')}"/>`;
  });
  return `<filter id="photo-tone-${id}" color-interpolation-filters="sRGB"><feComponentTransfer>${channels.join('')}</feComponentTransfer></filter>`;
}

const photoFilters = `<svg class="photo-filters" aria-hidden="true"><defs>${photoTones.map(photoToneFilter).join('')}</defs></svg>`;

function photoFigure({ image, width, height, alt, caption, href }) {
  return `<figure>
    <img src="/assets/${image}.webp" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${escape(alt)}">${caption ? `
    <figcaption>${href ? `<a href="${escape(href)}">${escape(caption)}</a>` : escape(caption)}</figcaption>` : ''}
  </figure>`;
}

function brandMark(loc) {
  return `<a class="brand" href="${loc?.home || '/'}" aria-label="${escape(brand)} ${loc?.t.home || 'home'}"><img src="/assets/mark.svg" width="38" height="38" alt=""><span>${escape(brand.toUpperCase())}<small>INDUSTRIAL HEATING</small></span></a>`;
}

function salesContacts(contactEmail = inquiryEmail) {
  return `<address class="sales-contacts">
    <a href="${escape(contactEmail)}" aria-label="Email sales at ${escape(email)}">${escape(email)}</a>
    <a href="${whatsApp}">WhatsApp ${escape(whatsAppNumber)} ${icon('external')}</a>
  </address>`;
}

const intl = international({ lookup, origin, escape, btn, icon, photo, photoToneStyle, homeImage, email, whatsApp });

function searchMetadata({ loc, path, title, description, trail, type, article, image, photos, items, terms, faq }) {
  if (!origin) return '';

  const url = origin + path;
  const organizationId = origin + '/#organization';
  const websiteId = origin + '/#website';
  const webPage = {
    '@type': type,
    '@id': url + '#webpage',
    url,
    name: title,
    description,
    inLanguage: loc?.lang || 'en',
    isPartOf: { '@id': websiteId },
    ...(trail.length ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: origin + image } } : {}),
    ...(photos.length ? { image: photos.map(photo => ({
      '@type': 'ImageObject',
      contentUrl: `${origin}/assets/${photo.image}.webp`,
      caption: photo.caption,
      description: photo.alt,
    })) } : {}),
  };
  const graph = [webPage, {
    '@type': 'Organization',
    '@id': organizationId,
    name: brand,
    alternateName: companyName,
    legalName: chineseCompanyName,
    url: origin + '/',
    logo: { '@type': 'ImageObject', url: origin + '/assets/mark.svg' },
    email,
    description: 'Made-to-spec industrial thermocouples, RTD sensors and electric heating elements for OEM equipment and process applications.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: companyCity,
      addressCountry: companyCountry,
    },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', email, url: origin + '/request-a-quote/' },
      { '@type': 'ContactPoint', contactType: 'WhatsApp sales', telephone: whatsAppNumber, url: whatsApp },
    ],
  }, {
    '@type': 'WebSite',
    '@id': websiteId,
    url: origin + '/',
    name: brand,
    inLanguage: ['en', ...intl.locales.map(l => l.lang)],
    publisher: { '@id': organizationId },
  }];

  if (path === '/' || type === 'AboutPage' || type === 'ContactPage') {
    webPage.about = { '@id': organizationId };
  }
  if (type === 'AboutPage') webPage.mainEntity = { '@id': organizationId };
  if (trail.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [[loc?.t.home || 'Home', loc?.home || '/'], ...trail].map(([name, href], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: origin + (href || path),
      })),
    });
  }
  if (article) {
    const articleId = url + '#article';
    if (faq.length) webPage.hasPart = { '@id': articleId };
    else webPage.mainEntity = { '@id': articleId };
    graph.push({
      '@type': 'Article',
      '@id': articleId,
      url,
      headline: title,
      description,
      inLanguage: 'en',
      articleSection: article.section,
      isPartOf: { '@id': origin + '/guides/#webpage' },
      mainEntityOfPage: { '@id': url + '#webpage' },
      author: { '@id': organizationId },
      publisher: { '@id': organizationId },
      ...(article.download ? { hasPart: {
        '@type': 'MediaObject',
        name: article.download[0],
        contentUrl: origin + article.download[1],
        encodingFormat: 'application/pdf',
      } } : {}),
    });
    for (const { chart, anchor, download } of article.datasets) {
      const dataUrl = url + '#' + anchor + '-dataset';
      const [source, sourceUrl] = chart.citation;
      graph.push({
        '@type': 'Dataset',
        '@id': dataUrl,
        url: dataUrl,
        name: chart.name,
        description: chart.description,
        inLanguage: 'en',
        creator: { '@id': organizationId },
        isPartOf: { '@id': articleId },
        citation: { '@type': 'CreativeWork', name: source, ...(sourceUrl ? { url: sourceUrl } : {}) },
        variableMeasured: chart.columns.map(([name, unitText]) => ({ '@type': 'PropertyValue', name, unitText })),
        ...(download ? { distribution: {
          '@type': 'DataDownload',
          contentUrl: origin + download[1],
          encodingFormat: 'application/pdf',
        } } : {}),
      });
    }
  }
  if (items.length) {
    webPage.mainEntity = { '@id': url + '#items' };
    graph.push({
      '@type': 'ItemList',
      '@id': url + '#items',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        name: item.name,
        position: index + 1,
        url: origin + item.path,
      })),
    });
  }
  if (terms.length) {
    const termsId = url + '#terms';
    webPage.mainEntity = { '@id': termsId };
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': termsId,
      name: title,
      hasDefinedTerm: terms.map(term => ({
        '@type': 'DefinedTerm',
        '@id': url + '#' + term.id,
        name: term.name,
        url: url + '#' + term.id,
        description: term.definition,
        inDefinedTermSet: { '@id': termsId },
      })),
    });
  }
  if (faq.length) {
    webPage['@type'] = [type, 'FAQPage'];
    webPage.mainEntity = faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    }));
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    .replaceAll('<', '\\u003c');
  return `<link rel="canonical" href="${escape(url)}">
<meta property="og:type" content="${article ? 'article' : 'website'}">
<meta property="og:site_name" content="${escape(brand)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${escape(url)}">
<meta property="og:image" content="${escape(origin + (image || homeImage))}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json}</script>`;
}

const analyticsTag = origin === analyticsOrigin ? `<script>
if (location.origin === '${analyticsOrigin}') {
  const referrer = document.referrer ? new URL(document.referrer) : null;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', '${analyticsId}', {
    page_location: location.origin + location.pathname,
    page_referrer: referrer ? referrer.origin + (referrer.origin === location.origin ? referrer.pathname : '/') : '',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=${analyticsId}';
  document.head.append(tag);
}
</script>` : '';

// Keep the calculator dependency on each section for revision tracking.
// A page with several calculators only needs one module tag.
const sizingScript = '<script type="module" src="/product-sizing.js"></script>';

function layout({ loc, path, title, description, body, trail, type, article, image, photos, items, terms, faq, quoteProduct }) {
  const t = loc?.t;
  const selected = lookup.get(quoteProduct);
  const localMail = loc?.items.find(item => item.path === path)?.mail;
  const contactEmail = !loc && selected?.path === path
    ? productEmail(selected, email, origin) : localMail || inquiryEmail;
  const localNav = loc && ['home','catalog','tools'].map(k => [loc[k], t[k], p => p === loc[k] || (k === 'catalog' && p.startsWith(loc.catalog))]);
  const navigation = (localNav || nav).map(([href, name, active]) => `<a href="${href}"${active(path) ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  const quoteHref = loc ? loc.ask + (quoteProduct ? '?product=' + quoteProduct : '') : quoteLink(quoteProduct);
  const logo = brandMark(loc);
  return `<!doctype html>
<html lang="${loc?.lang || 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${loc?.lang === 'zh-CN' ? '<meta name="googlebot" content="noindex">\n' : ''}<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#131a20">
<title>${escape(title)} | ${escape(brand)}</title>
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${intl.alternates(path)}
${searchMetadata({ loc, path, title, description, trail, type, article, image, photos, items, terms, faq })}
${path === '/' || path === loc?.home ? `<link rel="preload" as="image" href="${homeImage}">` : ''}
${analyticsTag}
<script type="module" src="/site.js"></script>
${body.includes(sizingScript) ? sizingScript : ''}
${loc && (path === loc.ask || quoteProduct) ? '<script type="module" src="/local-page.js"></script>' : ''}
</head>
<body>
<a class="skip-link" href="#main">${t?.skip || 'Skip to content'}</a>
${symbols}
${photoFilters}
${intl.languages(path)}
<header class="site-header">
  <div class="container header-inner">
    ${logo}
    <button class="icon-button menu-toggle" type="button" aria-expanded="false" aria-controls="header-nav" aria-label="${t?.menu || 'Open menu'}">${icon('menu')}</button>
    <nav class="site-nav" id="header-nav" aria-label="${t?.menu || 'Main navigation'}">${navigation}</nav>
    <div class="header-actions">${loc ? btn(t.ask,quoteHref,'primary','external') : `<a class="icon-button search-link" href="/products/?search=1" aria-label="Search products">${icon('search')}</a>${btn('Request a Quote', quoteHref, 'primary', 'external')}`}</div>
  </div>
</header>
<div class="quote-notice" data-nosnippet>
  <div class="container">
    ${icon('clock')}
    <p>${t?.requestDetails || 'Please email your detailed requirements and any drawings to'} <a href="${escape(contactEmail)}">${escape(email)}</a>${loc?.lang === 'zh-CN' ? '。' : '.'} <strong>${t?.replyTime || 'Our team will provide a full response within 24 hours.'}</strong></p>
  </div>
</div>
<main id="main">${body.replaceAll(sizingScript, '')}</main>
<footer class="site-footer">
  <div class="container footer-grid">
    <div>${logo}<p>${escape(companyName)}<br><span lang="zh-CN">${escape(chineseCompanyName)}</span></p></div>
    ${loc ? `<nav aria-label="${t.catalog}"><strong>${t.catalog}</strong>${['heaters','probes','controls'].map(key=>`<a href="${loc.catalog}#${key}">${t[key]}</a>`).join('')}</nav>
    <nav aria-label="${t.menu}"><strong>${t.menu}</strong><a href="${loc.tools}">${t.tools}</a><a href="${quoteHref}">${t.ask}</a><a href="/products/" hreflang="en">${t.all}</a></nav>
    <div class="footer-contact"><strong>${t.contact}</strong><address class="sales-contacts"><a href="${escape(localMail || 'mailto:' + email)}">${escape(email)}</a><a href="${whatsApp}">WhatsApp ${whatsAppNumber}</a></address></div>` : `
    <nav aria-label="Product families"><strong>Products</strong><a href="/thermocouples/">Industrial Thermocouples</a><a href="/heating-elements/tubular-heaters/">Tubular Heaters</a><a href="/heating-elements/">Heating Elements</a></nav>
    <nav aria-label="Footer navigation"><strong>Explore</strong><a href="/applications/">Applications</a><a href="/guides/">Guides</a><a href="${calculatorsPath}">Calculators</a><a href="/glossary/">Glossary</a><a href="/about-us/">About Us</a><a href="${escape(quoteHref)}">Request a Quote</a></nav>
    <div class="footer-contact"><strong>Contact Sales</strong>${salesContacts(contactEmail)}</div>`}
  </div>
  <div class="container footer-bottom"><small>© ${new Date().getUTCFullYear()} ${escape(brand)}</small><small>${t?.tagline || 'Made to specification'}</small></div>
</footer>
<button class="icon-button back-to-top" type="button" aria-label="${t?.top || 'Back to top'}" hidden>${icon('arrow')}</button>
</body>
</html>`;
}

async function page(path, title, description, body, {
  loc, trail = [], type = 'WebPage', article, image, photos = [], items = [], terms = [], faq = [], quoteProduct,
} = {}) {
  pageDescriptions.set(path, description);
  if (origin || recording) pageHashes.set(path, fingerprint(body));
  const destination = resolve(dist, '.' + path, 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, layout({ loc, path, title, description, body, trail, type, article, image, photos, items, terms, faq, quoteProduct }));
}

function crumb(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${items.map(([name, href], index) => `<li>${index === items.length - 1 ? `<span aria-current="page">${escape(name)}</span>` : `<a href="${escape(href)}">${escape(name)}</a>`}</li>`).join('')}</ol></nav>`;
}

function pageIntro(kicker, title, copy, trail) {
  return `<section class="page-intro"><div class="container">${crumb(trail)}<p class="eyebrow">${escape(kicker)}</p><h1>${escape(title)}</h1><p class="intro-copy">${escape(copy)}</p></div></section>`;
}

const calculatorGroups = calculatorDirectory();
const toolsByProduct = productTools(calculatorGroups);
const byPath = new Map(products.map(p => [p.path, p]));

function card(product, routes = false) {
  const first = toolsByProduct.get(product.path)[0];
  const calculator = first ? {name:first.name, path:product.path+'#'+first.anchor}
    : product.id === 'thermocouples' ? {name:'Thermocouple calculator', path:thermocoupleCalculatorPath}
    : null;
  const visual = photo(product) ? `<div class="card-image"${photoToneStyle(product)}><img src="/assets/${product.image}.webp" width="512" height="512" loading="lazy" alt=""></div>` : '';
  return `<article class="product-card" data-group="${product.group}"${routes ? ' data-directory-item="'+escape(product.id)+'"' : ''}>
    <a href="${product.path}" class="card-link">
      ${visual}
      <div class="card-body"><p class="card-category">${groups[product.group]}</p><h3>${escape(product.name)}</h3><p>${escape(product.text)}</p><span class="card-action">View product ${icon('arrow')}</span></div>
    </a>${routes ? cardRoutes(product, 'en', quoteLink(), calculator) : ''}
  </article>`;
}

function related(ids) {
  return `<ul class="link-list">${ids.map(id => lookup.get(id)).filter(Boolean).map(product => `<li><a href="${product.path}">${escape(product.name)} ${icon('arrow')}</a></li>`).join('')}</ul>`;
}

function selectionGuides(references) {
  return `<ul class="link-list">${references.map(reference => {
    const [slug, anchor, label] = Array.isArray(reference) ? reference : [reference];
    const guide = guideLookup.get(slug);
    const path = `/guides/${guide.slug}/${anchor ? `#${anchor}` : ''}`;
    return `<li><a href="${escape(path)}">${escape(label ?? guide.name)} ${icon('arrow')}</a></li>`;
  }).join('')}</ul>`;
}

function productContents(sections) {
  return `<details class="guide-contents product-contents">
    <summary>On this page</summary>
    <nav aria-label="Product page sections"><ul>
      ${sections.map(([title, anchor]) => `<li><a href="#${escape(anchor)}">${escape(title)}</a></li>`).join('')}
    </ul></nav>
  </details>`;
}

function enclosureDewPointCheck() {
  return `<section class="spec-card product-selection" id="enclosure-dew-point-check" aria-labelledby="enclosure-dew-point-heading">
    <h2 id="enclosure-dew-point-heading">Check Cabinet Dew Point</h2>
    <p>Compare the measured surface temperature with the dew point of nearby air. Check normal operation and shutdown separately. Heater wattage requires a separate heat-loss calculation.</p>
    <form class="engineering-calculator" data-enclosure-dew-point aria-labelledby="enclosure-dew-point-heading">
      <fieldset disabled>
        <div class="form-grid">
          <label>Temperature units<select name="units"><option value="c">Celsius (°C)</option><option value="f">Fahrenheit (°F)</option></select></label>
          <label><span>Air temperature near surface (<span data-enclosure-unit>°C</span>)</span><input name="air" type="number" inputmode="decimal" min="0" max="50" step="any" value="20" required></label>
          <label>Relative humidity near surface (%)<input name="humidity" type="number" inputmode="decimal" min="1" max="100" step="any" value="70" required></label>
          <label><span>Measured surface temperature (<span data-enclosure-unit>°C</span>)</span><input name="surface" type="number" inputmode="decimal" min="0" max="80" step="any" value="12" required></label>
        </div>
        <div class="form-actions"><button class="button button-primary" type="submit">Calculate</button></div>
      </fieldset>
      <output class="calculator-result" aria-live="polite" aria-atomic="true">Example: 20 °C air at 70% relative humidity gives a dew point of about 14.4 °C. A 12 °C surface is about 2.4 °C below it.</output>
      <a class="button button-secondary calculator-quote" data-enclosure-quote href="${quoteLink('enclosure-heaters')}" hidden>Use in RFQ ${icon('arrow')}</a>
      <p class="form-hint">Include cabinet dimensions, construction, ventilation, voltage and equipment heat during operation and shutdown in the inquiry.</p>
      <noscript><p class="form-hint">The example and formula remain available without JavaScript. Use them for a manual check and include your measured conditions in the inquiry.</p></noscript>
    </form>
    <details class="quote-details">
      <summary>Formula, source and calculation limits</summary>
      <p>Based on the liquid-water equations used by the <a href="https://www.weather.gov/epz/wxcalc_rh">US National Weather Service El Paso dew-point calculator</a>: e = 6.112 × exp[17.67T / (T + 243.5)] × RH / 100; Td = 243.5 × ln(e / 6.112) / [17.67 − ln(e / 6.112)]. T and Td are in °C, RH is a percentage and e is in hPa.</p>
      <p>This check accepts air temperatures of 0–50 °C (32–122 °F), surface temperatures of 0–80 °C (32–176 °F) and 1–100% RH. These are calculation input limits, not heater ratings. A subzero dew point or a surface at freezing requires a separate frost-point review. Allow for measurement uncertainty, temperature gradients and changing conditions; an above-dew-point result is not a guarantee against condensation elsewhere or later.</p>
    </details>
    <script type="module" src="/enclosure-dew-point.js"></script>
  </section>`;
}

function factoryPhotoLink() {
  const photos = [
    ['lichengda-workshop', 960, 720, 'Workshop equipment and workstations'],
    ['lichengda-cable-assembly', 960, 720, 'Cable assembly at the workbench'],
    ['lichengda-probe-crating', 720, 960, 'Packing long temperature probes in a wooden crate'],
  ];
  return `<a class="factory-photo-link" href="/about-us/#workshop-heading" aria-label="View factory photos: workshop, assembly and packing">
    <span class="factory-photo-thumbnails">${photos.map(([image, width, height, alt]) => `<img src="/assets/${image}.webp" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${escape(alt)}">`).join('')}</span>
    <span class="factory-photo-copy"><strong>Factory photos</strong><small>View gallery</small></span>
    ${icon('arrow')}
  </a>`;
}

function referenceLookup(chart, anchor) {
  const id = anchor + '-dataset';
  const [minimum, maximum] = chart.range;
  const columns = chart.columns.map(([name, unit]) => `${name} (${unit})`);
  const groups = [];
  for (let first = minimum; first <= maximum;) {
    const last = Math.min(maximum, Math.floor(first / 200) * 200 + 199);
    const label = `${first} to ${last} °C`;
    const readings = Array.from({ length: last - first + 1 }, (_, offset) => {
      const temperature = first + offset;
      return [temperature, chart.valueAt(temperature)];
    });
    groups.push(`<details name="${escape(id)}"${first === 0 ? ' open' : ''}>
      <summary>${label}</summary>
      ${referenceTable([columns, ...readings], `${chart.name}, ${label}`, true)}
    </details>`);
    first = last + 1;
  }
  const source = chart.citation.length === 2 ? referenceText(chart.citation) : escape(chart.citation[0]);
  return `<section class="reference-lookup" id="${escape(id)}">
    <h3>${escape(chart.name)}</h3>
    <p>${escape(chart.description)}</p>
    <p>Based on ${source}.</p>
    ${groups.join('\n')}
  </section>`;
}

function finClearanceForm() {
  return `<form class="engineering-calculator spec-card form-actions" data-fin-clearance aria-label="Two-leg fin clearance calculator" hidden>
    <fieldset>
      <legend><strong>Check your dimensions</strong> · Replace the example values below.</legend>
      <div class="form-grid">
        <label>Leg center spacing (mm)<input name="spacing" type="number" inputmode="decimal" min="0.001" step="0.001" value="48" required></label>
        <label>Fin outside diameter (mm)<input name="diameter" type="number" inputmode="decimal" min="0.001" step="0.001" value="36" required></label>
        <label>Clear opening width (mm)<input name="opening" type="number" inputmode="decimal" min="0.001" step="0.001" value="86" required></label>
        <label>Maximum sideways offset (mm)<input name="offset" type="number" inputmode="decimal" min="0" step="0.001" value="0.8" required></label>
        <label>Required gap at each side (mm)<input name="clearance" type="number" inputmode="decimal" min="0" step="0.001" value="0.5" required></label>
        <div class="form-actions sizing-actions"><button class="button button-primary" type="submit">Check clearance</button>
          <button class="restore-example" type="reset">Restore example inputs</button></div>
      </div>
    </fieldset>
    <output class="calculator-result" aria-live="polite" aria-atomic="true"></output>
    <p class="sizing-note" hidden></p>
    <a class="button button-secondary calculator-quote" href="${quoteLink('finned-tubular-heaters')}" hidden>Use in RFQ ${icon('arrow')}</a>
  </form>
  <script type="module" src="/finned-clearance.js"></script>`;
}

function projectionForm() {
  const fields = [
    ['tip', 'Reference to tip (I)', 90, 0.001],
    ['tipTol', 'Tip length tolerance (±)', 0.4, 0],
    ['wall', 'Reference to inner wall (B)', 26.4, 0],
    ['wallTol', 'Wall stack tolerance (±)', 0.3, 0],
    ['low', 'Minimum required projection', 63],
    ['high', 'Maximum allowed projection', 65],
  ];
  return `<div id="threaded-probe-projection-check" class="spec-card form-actions">
    <h3 id="projection-heading">Will the tip stay within the required range?</h3>
    <p>Measure I and B from the same installed face. For symmetric tolerances, add both ± allowances and subtract that sum from I − B for the minimum. Add it to I − B for the maximum. Zero projection is flush with the inner wall. A negative value means the tip is recessed.</p>
    <form class="engineering-calculator" data-projection-check aria-labelledby="projection-heading" hidden>
      <fieldset>
        <legend>Replace the example values with your dimensions in millimeters.</legend>
        <div class="form-grid">
          ${fields.map(([name, label, value, min]) => `<label>${label} (mm)<input name="${name}" type="number" inputmode="${min === undefined ? 'text' : 'decimal'}" min="${min ?? -1000000}" max="1000000" step="0.001" value="${value}" required></label>`).join('')}
        </div>
        <div class="form-actions"><button class="button button-primary" type="submit">Check projection</button></div>
      </fieldset>
      <output class="calculator-result" aria-live="polite" aria-atomic="true"></output>
      <a class="button button-secondary calculator-quote" href="${quoteLink('threaded-thermocouple')}" hidden>Use in RFQ ${icon('arrow')}</a>
    </form>
    <p class="form-hint">This checks axial tip position only. Confirm thread engagement, the sensing junction location, thermal movement, pressure rating and obstruction clearance on the assembly drawing.</p>
    <script type="module" src="/threaded-projection.js"></script>
  </div>`;
}

const orderExamples = new Map([...heaterOrderExamples, ...thermocoupleOrderExamples, ...installationExamples, ...serviceExamples, ...rtdExamples, ...ntcExamples, ...sensorExamples, ...instrumentExamples, ...tubeExamples]);
const exampleLabel = id => heaterOrderExamples.has(id) ? 'Catalog example' : 'Selection example';

function orderExampleSection(id, example) {
  const { title, intro, table, caseText, next, source, tool, presets } = example;
  return `<section class="product-selection" id="order-example">
    <p class="eyebrow">${exampleLabel(id)}</p>
    <h2>${escape(title)}</h2>
    <p>${escape(intro)}</p>
    ${referenceTable(table, title, true)}
    <p>${escape(caseText)}</p>
    <p class="decision-example">${escape(next)}</p>
    <p class="form-hint">Confirm dimensions and ratings on the order drawing.</p>
    ${tool ? `<div class="actions" data-order-tool="${escape(tool)}" hidden>
      <span class="form-hint">Replace calculator inputs</span>
      ${presets.map(([label, values]) => `<button type="button" class="button button-secondary" data-order-values="${escape(JSON.stringify(values))}">Load example · ${escape(label)}</button>`).join('')}
    </div>` : ''}
    <p class="decision-evidence">Method reference · ${referenceText(source)}</p>
  </section>`;
}

function sizingForm(key) {
  const tool = sizingTools[key];
  const comparison = comparisonTable(key);
  const exampleLink = orderExamples.get(tool.product)?.tool === key
    ? `<p class="decision-evidence"><a href="#order-example">Back to the ${exampleLabel(tool.product).toLowerCase()}</a></p>` : '';
  const example = comparison ? `<details class="sizing-example">
    <summary>Compare two cases · ${escape(comparison.table[0][0])}</summary>
    <p><strong>Held constant</strong> · ${escape(comparison.fixed)}</p>
    ${referenceTable(comparison.table, tool.title + ' — two fixed examples')}
    ${comparison.notes.map(note => `<p>${escape(note)}</p>`).join('')}
  </details>
  ` : '';
  return `${example}<form class="engineering-calculator spec-card form-actions" data-sizing="${key}" data-sizing-group="${sizingGroups[key]}" aria-label="${escape(tool.title)}" hidden>
    <fieldset>
      <legend><strong>${escape(tool.title)}</strong> · Replace the example values below.</legend>${tool.channelOptions ? `
      <div class="logger-channels" role="group" aria-label="Recalculate with another channel count">
        <span>Change channels only</span>${tool.channelOptions.map(n => `<button type="button" class="button button-secondary" data-logger-channels="${n}" aria-label="Check storage for ${n} channels">${n} ch</button>`).join('')}
      </div>` : ''}
      <div class="form-grid">${tool.conditions ? `
        <label>Drawing condition (separate dimensions for each)<select name="condition">${tool.conditions.map(label => `<option>${escape(label)}</option>`).join('')}</select></label>` : ''}
        ${tool.fields.map(([name, label, value, min, max]) => `<label>${escape(label)}<input name="${name}" type="number" inputmode="${min < 0 ? 'text' : 'decimal'}" min="${min}" max="${max}" step="0.001" value="${value}"${tool.optional?.includes(name) ? '' : ' required'}></label>`).join('')}
        <div class="form-actions${comparison ? ' sizing-actions' : ''}"><button class="button button-primary" type="submit">${escape(tool.button)}</button>${comparison ? `
          <button class="restore-example" type="reset">Restore example inputs</button>` : ''}</div>
      </div>
    </fieldset>
    <output class="calculator-result" aria-live="polite" aria-atomic="true"></output>
    ${comparison ? '<p class="sizing-note" hidden></p>\n    ' : ''}<a class="button button-secondary calculator-quote" href="${quoteLink(tool.product)}" hidden>Use in RFQ ${icon('arrow')}</a>
  ${exampleLink}</form>
  ${sizingScript}`;
}

function workedExample({ title, text, sources = [] }) {
  return `<div class="decision-example worked-example">
    <strong>${escape(title)}</strong>
    <p>${escape(text)}</p>
    ${sources.length ? `<p>${sources.map(referenceText).join(' · ')}</p>` : ''}
  </div>`;
}

function referenceSection([title, copy, { kicker, answer, quickAnswer, decisionExample, referenceHeading, referenceDetail, table, tableNote, selectionCase, diagram, drawing, anchor, aliases = [], links, download, chart, chartLink, finClearanceCheck, projectionCheck, sizingTool, sizingAfter, tool } = {}], className = '', answerSource, example) {
  const evidence = className === 'product-selection' && decisionEvidence.get(anchor);
  const paragraph = Array.isArray(copy) ? copy.map(referenceText).join('') : escape(copy);
  const label = quickAnswer ? '<span class="guide-answer-label">Quick Answer</span>' : '';
  return `<section${className ? ` class="${className}"` : ''}${anchor ? ` id="${escape(anchor)}"` : ''}>${aliases.map(alias => `<span id="${escape(alias)}" aria-hidden="true"></span>`).join('')}${kicker ? `<p class="eyebrow">${escape(kicker)}</p>` : ''}<h2>${escape(title)}</h2>${answer ? `<p class="reference-answer">${label}${escape(answer)}</p>` : ''}${answerSource ? `
    <p class="decision-evidence">${answerSource.map(referenceText).join('')}</p>` : ''}${decisionExample ? `
    <p class="decision-example">${escape(decisionExample)}</p>` : ''}${referenceHeading ? `
    <h3>${escape(referenceHeading)}</h3>` : ''}${referenceDetail ? `
    <p>${escape(referenceDetail)}</p>` : ''}<p>${paragraph}</p>
    ${evidence ? `<p class="decision-evidence">${evidence.map(referenceText).join('')}</p>
    ` : ''}${tool ? guideTool(tool) : ''}${sizingTool && !sizingAfter ? sizingForm(sizingTool) : ''}${drawing ? `<figure class="reference-diagram reference-drawing">
      <img src="${escape(drawing.src)}" width="${drawing.width}" height="${drawing.height}" loading="lazy" decoding="async" alt="${escape(drawing.alt)}">
      <figcaption>${escape(drawing.caption)} <a href="${escape(drawing.src)}">View full-size drawing</a>${drawing.download ? ` · <a href="${escape(drawing.download[1])}" download>${escape(drawing.download[0])}</a>` : ''}</figcaption>
    </figure>
    ` : ''}${finClearanceCheck ? finClearanceForm() : projectionCheck ? projectionForm() : ''}${table ? referenceTable(table, title) : ''}${chartLink ? `
    <div class="actions" id="${escape(anchor)}-dataset">${btn(chartLink[0], chartLink[1], 'secondary')}</div>` : ''}${selectionCase ? `
    <p>${escape(selectionCase)}</p>` : ''}${tableNote ? `
    <p class="reference-note">${escape(tableNote)}</p>` : ''}
    ${sizingTool && sizingAfter ? sizingForm(sizingTool) : ''}${example ? workedExample(example) : ''}${diagram ? `<figure class="reference-diagram">
      <pre aria-hidden="true">${escape(diagram[1].join('\n'))}</pre>
      <figcaption>${escape(diagram[0])}</figcaption>
    </figure>` : ''}${links ? `
    <ul class="link-list">${links.map(link => `<li>${referenceText(link)}</li>`).join('')}</ul>` : ''}${chart ? referenceLookup(chart, anchor) : ''}${download ? `
    <div class="actions"><a class="button button-secondary" href="${escape(download[1])}" download>${escape(download[0])}</a></div>` : ''}
  </section>`;
}

function questionsSection(title, questions, anchor) {
  return `<section class="use-case"${anchor ? ` id="${escape(anchor)}"` : ''}><h2>${escape(title)}</h2><dl class="ordering-questions">${questions.map(([question, answer]) =>
    `<dt>${escape(question)}</dt><dd>${escape(answer)}</dd>`).join('')}</dl></section>`;
}

function orderingQuestions(questions) {
  if (questions.length < 5) return questionsSection('Ordering Questions', questions, 'ordering-questions');
  return `<section class="use-case" id="ordering-questions"><h2>Ordering Questions</h2>
    ${questions.map(([question, answer]) => `<details class="order-question">
      <summary>${escape(question)}</summary><p>${escape(answer)}</p>
    </details>`).join('')}
  </section>`;
}

function filters() {
  return `<div class="catalog-tools" hidden>
    <div class="filters" role="group" aria-label="Filter product families">
      <button type="button" data-filter="all" aria-pressed="true">${icon('grid')} All Products</button>
      ${Object.entries(groups).map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="false">${label}</button>`).join('')}
    </div>
    <label class="catalog-search">${icon('search')}<span class="sr-only">Search products</span><input type="search" id="product-search" placeholder="Search products"></label>
  </div>`;
}

function catalogOrder(items) {
  return [...items.filter(photo), ...items.filter(item => !photo(item))];
}

function catalog(items, routes = false) {
  return `<div><div class="product-grid">${catalogOrder(items).map(product=>card(product, routes)).join('')}</div></div>`;
}

function capabilities() {
  const entries = [['temp', 'Temperature Sensing', 'Thermocouples & RTDs'], ['heat', 'Industrial Heating', 'Tubular & specialty elements'], ['ruler', 'Made to Specification', 'Geometry, material & connections'], ['globe', 'OEM & Export Inquiries', 'For equipment builders & distributors']];
  return `<div class="capabilities"><div class="container capabilities-inner">${entries.map(([id, title, copy]) => `<div class="capability"><span class="capability-icon">${icon(id)}</span><div><strong>${escape(title)}</strong><span>${escape(copy)}</span></div></div>`).join('')}</div></div>`;
}

function callout(title, copy, label = 'Request a Quote', href = quoteLink()) {
  return `<section class="callout"><div class="container callout-inner"><div><h2>${escape(title)}</h2><p>${escape(copy)}</p></div>${btn(label, href, 'primary', 'external')}</div></section>`;
}

function applicationsGrid() {
  return `<div class="application-grid">${applications.map(app => `<article class="application" id="${app.id}">
    <span class="tile-icon">${icon(app.icon)}</span><h3><a href="/applications/#${app.id}">${escape(app.name)}</a></h3><p>${escape(app.description)}</p>
    ${related(app.ids)}
  </article>`).join('')}</div>`;
}

function applicationSceneCard(app, index) {
  return `<article class="application" id="${app.id}">
    <figure class="application-scene">
      <img src="${escape(app.scene.src)}" alt="${escape(app.scene.alt)}" width="960" height="540" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
      <figcaption><span>Illustration</span> ${escape(app.scene.caption)}</figcaption>
    </figure>
    <div class="application-content">
      <h2>${escape(app.name)}</h2>
      <p>${escape(app.description)}</p>
      <p><strong>For your RFQ</strong> ${escape(app.specification)}</p>
      <div class="application-links">
        <div><h3>Related Products</h3>${related(app.ids)}</div>
        <div><h3>Selection Guides</h3>${selectionGuides(app.guides)}</div>
      </div>
    </div>
  </article>`;
}

const homeProducts = catalogOrder(featuredProducts.map(id => lookup.get(id)));

const home = `
<section class="hero">
  <div class="container hero-inner">
    <p class="eyebrow hero-eyebrow">Industrial heating &amp; temperature sensing</p>
    <h1>Industrial Heat.<br><span>Built to Spec.</span></h1>
    <p class="hero-copy">Custom <a href="/thermocouples/">industrial thermocouples</a>, <a href="/heating-elements/tubular-heaters/">tubular heaters</a> and heating elements for OEM equipment and process applications.</p>
    <div class="actions">${btn('Request a Quote', quoteLink(), 'primary', '')}${btn('Explore Products', '#products', 'outline')}</div>
  </div>
  <img class="hero-image" src="${homeImage}" width="2172" height="724" fetchpriority="high" alt="Industrial thermocouples, tubular and immersion heaters, cartridge heaters, flexible pads and temperature controllers">
</section>
${capabilities()}
<section class="section catalog-section" id="products"><div class="container">
  ${sectionHead('Product catalog', 'Explore Our Products', 'Start with the product family, then specify the dimensions, materials and electrical requirements for your equipment.')}
  ${catalog(homeProducts, true)}
  <div class="catalog-footer">
    ${btn('View All Products', '/products/', 'secondary')}
    <a class="capacity-link" href="${capacityPath}">Production Capacity &amp; Lead Times</a>
  </div>
  ${questionsSection('Made-to-Spec Heating and Sensing', [
    ['What products does Lichengda make to specification?', 'The catalog covers industrial thermocouples and RTD assemblies for measuring temperature, plus tubular, immersion, cartridge, band and specialty heaters for transferring heat. Configurations are reviewed against the application and drawing.'],
    ['How do I request an OEM or replacement part?', 'Share the part function, dimensions, operating conditions and quantity. For a heater, provide voltage and power if known. For a sensor, provide its type and instrument input. An existing drawing, part number or label photo can help identify a replacement.'],
  ])}
</div></section>
<section class="section"><div class="container">
  ${sectionHead('Applications', 'Find Parts by Application', 'Choose a starting point based on the process or equipment you are designing or sourcing for.')}
  ${applicationsGrid()}
</div></section>
${callout('Have a drawing or a part to replace?', 'Share the operating conditions, required dimensions and order quantity so the configuration can be reviewed.')}
`;

await rm(dist, { recursive: true, force: true });
await cp(staticRoot, dist, { recursive: true });
await page('/', 'Custom Thermocouples & Industrial Heating Elements', 'Lichengda supplies made-to-spec industrial thermocouples, tubular heaters and heating elements for OEM equipment. Review configurations and request a quote.', home,
  { image: homeImage, items: homeProducts });

const orderedCatalog = catalogOrder(products);
const catalogCards = orderedCatalog.map(product => ({
  group: product.group,
  search: [product.name, product.text, ...product.options, product.use].join(' ').toLowerCase(),
  html: card(product, true),
}));
const catalogSearch = JSON.stringify(catalogCards);
const catalogSearchVersion = createHash('sha256').update(catalogSearch).digest('hex').slice(0, 12);
const catalogSearchPath = `/assets/catalog-search.${catalogSearchVersion}.json`;
await writeFile(resolve(dist, '.' + catalogSearchPath), catalogSearch);

const catalogPageCount = Math.ceil(orderedCatalog.length / catalogPageSize);
const catalogTitle = 'Industrial Heaters, Sensors & Temperature Controls';
const catalogHeading = 'Industrial Heating, Sensing & Controls';
const catalogDescription = 'Find industrial temperature sensors, tubular and immersion heaters, specialty elements and temperature controls. Compare configurations and RFQ requirements.';
const catalogHelp = questionsSection('How to Use the Product Catalog', [
  ['Which product group should I start with?', 'Choose Temperature Sensors for probes, thermowells and connectors, Tubular & Immersion for formed elements and liquid heaters, Specialty Heaters for cartridges, bands, strips, cables and flexible elements, or Temperature Controls for controllers, relays and transmitters.'],
  ['How can I narrow down a product when I only have a drawing?', 'Look for the device function and the mounting interface first. A threaded probe points to a sensor family, a cylindrical bore can indicate a cartridge heater, and a heated loop through a tank port suggests an immersion configuration. Include uncertain details in the RFQ.'],
]);
for (let number = 1; number <= catalogPageCount; number += 1) {
  const offset = (number - 1) * catalogPageSize;
  const items = orderedCatalog.slice(offset, offset + catalogPageSize);
  const cards = catalogCards.slice(offset, offset + catalogPageSize);
  const suffix = number === 1 ? '' : ` – Page ${number}`;
  const trail = number === 1 ? productsTrail : [...productsTrail, [`Page ${number}`]];
  const description = number === 1 ? catalogDescription : `Browse page ${number} of the Lichengda product catalog for industrial heaters, sensors and temperature controls. Find specifications and request a quote.`;
  const intro = number === 1 ? 'Search temperature sensors, tubular and immersion heaters, specialty elements and temperature controls. Open a product family for installation details and selection guides.' : 'Open a product for specifications, selection guides and inquiry details.';
  await page(catalogPagePath(number), catalogTitle + suffix, description, `
${pageIntro('Product catalog', catalogHeading + suffix, intro, trail)}
<section class="section catalog-section catalog-page"><div class="container">
  <div id="catalog-results" data-catalog data-search-index="${catalogSearchPath}">
    ${filters()}
    <p class="catalog-count" id="result-status" role="status" tabindex="-1">${catalogResultCount(number, orderedCatalog.length)}</p>
    <div class="product-grid">${cards.map(item => item.html).join('')}</div>
    <div class="empty-state" hidden><h3>No matching products</h3><p>Try a different keyword or clear the filters.</p><button type="button" class="button button-primary" data-reset>Show all products</button></div>
    <div data-pagination>${catalogPagination(number, catalogPageCount, catalogPagePath)}</div>
  </div>
  ${number === 1 ? catalogHelp : ''}
</div></section>
${callout('Need a custom configuration?', 'Share your application, dimensions and requirements to prepare a quote request.')}
`, { trail, type: 'CollectionPage', items });
}

const heatingProducts = products.filter(product => product.group === 'tubular' || product.group === 'specialty');
const heatingSelection = [
  'Choose an Element by Medium and Mount',
  'Start with the material being heated and the space available. Lichengda reviews custom heating element inquiries against the operating conditions and equipment drawing.',
  { links: [['Compare warm-up and production loads', '#heating-stage-load']], table: [
    ['Heating method', 'Product family', 'Include in your inquiry'],
    ['Moving air through a duct or chamber', ['Finned tubular heaters', lookup.get('finned-tubular-heaters').path], 'Minimum airflow, inlet and target temperatures, and the space across the air path.'],
    ['Direct contact with liquid in a tank', ['Immersion heaters', lookup.get('immersion-heaters').path], 'Fluid chemistry, minimum liquid level, operating pressure and the available tank opening.'],
    ['Contact through a bore in tooling', ['Cartridge heaters', lookup.get('cartridge-heaters').path], 'Bore diameter and tolerance, usable depth, heated zone and lead exit.'],
    ['Contact around a barrel or nozzle', ['Band heaters', lookup.get('band-heaters').path], 'Outside diameter, usable width, interruptions in the contact surface and terminal clearance.'],
    ['Radiation to a surface', ['Infrared heating elements', lookup.get('infrared-heaters').path], 'Target material, stand-off distance, exposed area and production speed or dwell time.'],
    ['Heat along a pipe or vessel wall', ['Heat trace cables', lookup.get('heating-cables').path], 'Pipe size and length, insulation, minimum ambient temperature and target maintenance temperature.'],
  ] },
];

await page('/heating-elements/', 'Industrial Heating Elements & Custom Electric Heaters', 'Compare custom industrial heating elements by medium and mount. Find tubular, immersion, cartridge, band and infrared heaters for OEM equipment.', `
${pageIntro('Industrial heating', 'Industrial Heating Elements', 'Find made-to-spec electric heating elements for air, liquids, tooling and equipment surfaces. Compare heater types by how the heat reaches the load and where the element mounts.', heatingTrail)}
<section class="section catalog-section catalog-page"><div class="container">
  ${referenceSection(heatingSelection, 'heating-selection')}
  ${directorySearch('en',false,icon)}
  ${catalog(heatingProducts, true)}
  ${referenceSection(stageSelection, "heating-selection")}
  ${questionsSection('Selecting an Electric Heating Element', [
    ['What should I send to replace an industrial heating element?', 'Include the existing part number or a photo of its markings, measured dimensions, voltage and wattage. Add the process medium and working temperature, plus the connector or lead layout. Show any changes to the original mounting or operating conditions on the drawing.'],
    ['What determines whether a custom heating element can be used?', 'Voltage and power are only part of the specification. Confirm the heated length, sheath or insulation, available heat transfer, duty cycle, mounting and termination. Share the minimum and maximum operating conditions when evaluating a design.'],
  ])}
</div></section>
${callout('Specify a custom heating element', 'Include voltage, wattage, operating conditions and a drawing or dimensions.')}
`, { trail: heatingTrail, type: 'CollectionPage', items: catalogOrder(heatingProducts) });

function calculatorLinks(product) {
  const items = toolsByProduct.get(product.path);
  if (!items.length) return '';
  return `<nav class="quick-check" aria-label="Product calculators">
    <span>${items.length === 1 ? 'Calculator' : 'Calculators'}</span>
    <ul>${items.map(({name,anchor}) => `<li><a href="#${escape(anchor)}">${escape(name)}</a></li>`).join('')}</ul>
  </nav>`;
}

for (const product of products) {
  const review = purchaseReview.get(product.id);
  const orderQuestions = review ? [...product.questions, [review.question, review.answer]] : product.questions;
  const trail = [...(heatingProducts.includes(product) ? heatingTrail : productsTrail)];
  const productTrail = [[product.name]];
  for (let parent = lookup.get(product.parent); parent; parent = lookup.get(parent.parent)) {
    productTrail.unshift([parent.name, parent.path]);
  }
  trail.push(...productTrail);
  const children = products.filter(item => item.parent === product.id);
  const relatedProducts = [...new Set([...children, ...product.related.map(id => lookup.get(id))])];
  // Quote-only details use ItemPage. Product snippets require published offer or review data.
  const listing = children.length
    ? { type: 'CollectionPage', items: catalogOrder(relatedProducts) }
    : { type: 'ItemPage' };
  const image = photo(product) ? `/assets/${product.image}.webp` : undefined;
  const imageAlt = product.imageAlt || `${product.name} configuration illustration`;
  const imageCaption = product.imageCaption ?? 'Illustrative configuration';
  const { lead, entry: entrySelectionReference, selection: selectionReference, references: technicalReferences } = prioritizeDecision(
    product.id,
    productSectionWithAnchor(product.entrySelection, 'start-selection'),
    productSectionWithAnchor(product.selection, 'selection-checklist'),
    productReferences.get(product.id) ?? [],
  );
  const opening = lead ?? entrySelectionReference;
  const answerSource = sourceForAnswer(product.id, opening);
  const example = workedCases.get(product.id);
  if (example && example.anchor !== opening[2].anchor) throw new Error('Review worked example for ' + product.id);
  const orderExample = orderExamples.get(product.id);
  const order = orderChecks.get(product.id);
  const choice = choiceFor(product, lookup);
  if (!order || order.anchor !== opening[2].anchor) throw new Error(`Review order check for ${product.id}`);
  const capacity = productionCapacity.find(([category]) => category === productCapacityCategories.get(product.id));
  const comparisonReference = productSectionWithAnchor(product.comparison, 'fit-comparison');
  const comparison = comparisonReference ? referenceSection(comparisonReference, 'product-selection') : '';
  const applicationDetails = product.applicationDetails;
  const sectionLink = section => [section[0], section[2].anchor];
  const contents = [
    sectionLink(opening),
    ...(product.comparisonBeforeSpecs && comparisonReference ? [sectionLink(comparisonReference)] : []),
    ['Specifications and Ordering', 'specifications'],
    ...(orderExample ? [[orderExample.title, 'order-example']] : []),
    ...(applicationDetails ? [['Typical Applications', 'typical-applications']] : []),
    ...(product.selectionBeforeReferences && selectionReference ? [sectionLink(selectionReference)] : []),
    ...(product.dewPointCheck ? [['Check Cabinet Dew Point', 'enclosure-dew-point-check']] : []),
    ...technicalReferences.filter(reference => reference[2]?.anchor).map(sectionLink),
    ['Model and Verification Records', 'model-verification'],
    ...(!product.comparisonBeforeSpecs && comparisonReference ? [sectionLink(comparisonReference)] : []),
    ...(!product.selectionBeforeReferences && selectionReference ? [sectionLink(selectionReference)] : []),
    ...(product.variants ? [[product.variants.title, 'product-variants-heading']] : []),
    ...(capacity ? [['Typical Production & Ordering', 'production-and-ordering']] : []),
    ...(!applicationDetails ? [['Typical Applications', 'typical-applications']] : []),
    ...(product.photographs?.length ? [['Product Photos', 'product-photos-heading']] : []),
    ['Ordering Questions', 'ordering-questions'],
    ['Selection Guides', 'selection-guides'],
    [children.length ? 'Configurations & Related Products' : 'Related Products', 'related-products'],
  ];
  const applicationScenarios = applicationDetails ? `
    <div class="product-application-details">
      <dl class="ordering-questions">${applicationDetails.scenarios.map(([scenario, copy]) =>
        `<dt>${escape(scenario)}</dt><dd>${copy.map(referenceText).join('')}</dd>`).join('')}</dl>
      ${applicationDetails.photograph ? photoFigure(applicationDetails.photograph) : ''}
    </div>` : '';
  const typicalApplications = `<section class="use-case" id="typical-applications"><h2>Typical Applications</h2><p>${escape(product.use)}</p>${applicationScenarios}</section>`;
  const usesSensorChecklist = product.path.startsWith(lookup.get('thermocouples').path)
    || (product.path.startsWith(lookup.get('rtd').path) && product.id !== 'rtd-connectors');
  await page(product.path, product.title, product.description, `
<section class="detail-hero"><div class="container">
  ${crumb(trail)}
  <div class="detail-grid${image ? '' : ' text-only'}"><div>
    <p class="eyebrow">${groups[product.group]}</p>
    <h1>${escape(product.heading ?? product.name)}</h1><p class="intro-copy">${Array.isArray(product.intro) ? product.intro.map(referenceText).join('') : escape(product.intro)}</p>
    <div class="actions product-inquiries">
      ${btn('Quick inquiry', quoteLink(product.id) + '#quick-inquiry', 'primary', 'external')}
      ${btn('Engineering RFQ', quoteLink(product.id) + '#engineering-rfq', 'secondary', '')}
    </div>
    <p class="inquiry-route" data-nosnippet>Use Quick inquiry for a part number or photo. Choose Engineering RFQ for a drawing or sizing review.</p>
    <nav class="product-jumps" aria-label="Product shortcuts">
      <a href="#${escape(order.anchor)}">Selection</a>
      <a href="#specifications">Specifications</a>${orderExample ? `\n      <a href="#order-example">${exampleLabel(product.id)}</a>` : ''}
      <a href="#rfq-checklist">RFQ checklist</a>
    </nav>${calculatorLinks(product)}
  </div>${image ? `<figure class="detail-image"${photoToneStyle(product)}><img src="${image}" alt="${escape(imageAlt)}" width="512" height="512">${imageCaption ? `<figcaption>${escape(imageCaption)}</figcaption>` : ''}</figure>` : ''}</div>
  ${productContents(contents)}
  ${factoryPhotoLink()}
</div></section>
<section class="section detail-section"><div class="container">
  ${referenceSection(opening, 'product-selection', answerSource, example)}
  ${product.comparisonBeforeSpecs ? comparison : ''}
  ${sectionHead('', 'Specifications and Ordering', order.check, 'specifications')}
  <div class="spec-grid">
    <article class="spec-card"><h3>Configuration Options</h3>
      <ul>${product.options.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
      <div class="product-choice">
        <p>${escape(choice.question)}</p>
        <a href="${escape(choice.target.path)}">${escape(choice.target.name)} ${icon('arrow')}</a>
      </div>
    </article>
    <article class="spec-card" id="rfq-checklist" data-order-card><h3>Include in Your RFQ</h3>
      <ul data-order-fields>${orderFields(product).map(item => `<li>${escape(item)}</li>`).join('')}</ul>
      <p class="form-hint">Include quantity and destination. For a replacement, attach the label and an installed view. Leave unknowns blank.</p>
      <div class="actions">
        ${btn('Engineering RFQ', quoteLink(product.id) + '#engineering-rfq', 'primary')}
        <button type="button" class="button button-secondary" data-copy-order hidden>Copy RFQ checklist</button>
      </div>
      <p class="order-email" data-nosnippet><a href="${escape(productEmail(product, email, origin))}">Open this checklist in email</a> and attach your drawing or photos before sending.</p>
      <p class="form-hint" data-order-status role="status"></p>${usesSensorChecklist ? `
      <ul class="link-list"><li><a href="${escape(`${quoteLink(product.id)}#${sensorRfqChecklistAnchor}`)}">View the sensor RFQ checklist ${icon('arrow')}</a></li></ul>` : ''}</article>
  </div>${orderExample ? '\n  ' + orderExampleSection(product.id, orderExample) : ''}
  ${applicationDetails ? typicalApplications : ''}
  ${product.selectionBeforeReferences && selectionReference ? referenceSection(selectionReference, 'product-selection') : ''}${product.dewPointCheck ? enclosureDewPointCheck() : ''}${technicalReferences.map(reference => `${referenceSection(reference, 'product-selection')}\n  `).join('')}${referenceSection([
    'Model and Verification Records',
    'Match the drawing and ratings to the same order code and revision.',
    {
      anchor: 'model-verification',
      table: [['Record', 'What to check'], ...productModelRecords(product, lookup), ...(review ? [review.record] : [])],
    },
  ], 'product-selection')}
  ${product.comparisonBeforeSpecs ? '' : comparison}
  ${!product.selectionBeforeReferences && selectionReference ? referenceSection(selectionReference, 'product-selection') : ''}
  ${product.variants ? `<section class="product-photos product-variants" aria-labelledby="product-variants-heading">
    <h2 id="product-variants-heading">${escape(product.variants.title)}</h2>
    <div class="product-photos-grid">${product.variants.photos.map(photoFigure).join('')}</div>
  </section>` : ''}
  ${capacity ? `${referenceSection([
    'Typical Production & Ordering',
    `${capacity[0] === 'Thermocouples & RTDs'
      ? 'These typical figures cover standard thermocouple and RTD configurations, with monthly capacity shared across both.'
      : `These figures are typical for standard configurations in the ${capacity[0]} family.`} We confirm timing after reviewing specifications, materials and order quantity.`,
    {
      anchor: 'production-and-ordering',
      table: [['Order detail', 'Typical family figure'], ...capacityColumns.map((label, index) => [label, capacity[index + 1]])],
      links: [['View production capacity across product families', capacityPath]],
    },
  ], 'product-selection')}\n  ` : ''}${applicationDetails ? '' : typicalApplications}
  ${product.photographs?.length ? `<section class="product-photos" aria-labelledby="product-photos-heading">
    <h2 id="product-photos-heading">Product Photos</h2>
    <div class="product-photos-grid">${product.photographs.map(photoFigure).join('')}</div>
  </section>` : ''}
  <div class="detail-support">
    ${orderingQuestions(orderQuestions)}
    <section class="use-case" id="selection-guides"><h2>Selection Guides</h2>${selectionGuides(product.guides)}</section>
  </div>
</div></section>
<section class="section related-section" id="related-products"><div class="container">
  ${sectionHead('Product catalog', children.length ? 'Configurations & Related Products' : 'Related Products')}
  ${catalog(relatedProducts)}
</div></section>
${callout(product.inquiryHeading ?? 'Request this configuration', reviewFor(product), 'Engineering RFQ', quoteLink(product.id) + '#engineering-rfq')}
`, { trail, ...listing, image, quoteProduct: product.id });
}

await page('/applications/', 'Industrial Heating Applications for OEM Equipment', 'Find heating elements and sensors for injection molding, extrusion, industrial ovens, process tanks and packaging equipment. Compare inputs for each RFQ.', `
${pageIntro('Industries', 'Industrial Heating & Sensing Applications', 'Find suitable heating elements and temperature sensors for plastics machinery, process air, liquid heating and packaging. Start with the equipment and heat transfer conditions.', applicationsTrail)}
<section class="section"><div class="container">
  <div class="application-grid application-grid-scenes">${applications.map(applicationSceneCard).join('')}</div>
  <section class="workshop factory-examples" aria-labelledby="factory-examples-heading">
    <h2 id="factory-examples-heading">Heaters and Sensors From Our Workshop</h2>
    <div class="workshop-gallery">
      ${applicationPhotoExamples.map(([id, photo]) => photoFigure({ ...photo, href: lookup.get(id).path + '#product-photos-heading' })).join('')}
    </div>
  </section>
  ${questionsSection('When the Equipment Requires Both Heat and Measurement', [
    ['Should the heater and temperature sensor be specified together?', 'For a heated machine or process vessel, identify the heating zone, measurement point and control input before selecting parts. Send a layout showing both locations, intended temperature and duty cycle so the heater and probe can be evaluated in the same equipment.'],
  ])}
</div></section>
${callout('Working on an OEM project?', 'Share the equipment and operating conditions to start your custom inquiry.')}
`, { trail: applicationsTrail, type: 'CollectionPage', image: applications[0].scene.src, items: applications.map(app => ({ name: app.name, path: `/applications/#${app.id}` })) });

const guideCalculators = {
  tolerance: {
    title: 'Thermocouple tolerance calculator',
    instructions: 'Choose the ordered IEC 60584-1 class. For a channel check, enter error bounds as magnitudes in °C at the same operating point. Enter zero only for a known zero contribution, such as an absent extension pair. If a bound is unknown, use the conductor check alone.',
    example: ['Load 500 °C oven example', { sensorType: 'K', grade: '1', point: 500, scope: 'included', target: 3, extension: 0.6, instrument: 0.5, cjc: '' }],
    quoteHint: 'Attach the specified class, full operating interval and required calibration points.',
    fields: `
      <label>Thermocouple type<select name="sensorType">${['K','J','T','E','N','R','S','B'].map(t => `<option value="${t}">Type ${t}</option>`).join('')}</select></label>
      <label>IEC class<select name="grade"><option value="1">Class 1</option><option value="2">Class 2</option><option value="3">Class 3</option></select></label>
      <label>Measuring junction (°C)<input name="point" type="number" step="0.001" value="500" required></label>
      <label>Check<select name="scope">
        <option value="conductor">Conductor only</option>
        <option value="included">Channel · input includes CJC</option>
        <option value="separate">Channel · separate CJC</option>
      </select></label>
      <label hidden>Channel limit ± (°C)<input name="target" type="number" min="0.001" step="0.001" required disabled></label>
      <label hidden>Extension pair ± (°C)<input name="extension" type="number" min="0" step="0.001" required disabled></label>
      <label hidden>Instrument input ± (°C)<input name="instrument" type="number" min="0" step="0.001" required disabled></label>
      <label hidden>Cold junction compensation ± (°C)<input name="cjc" type="number" min="0" step="0.001" required disabled></label>
      <span class="form-hint full">CJC means cold junction compensation. Check the input specification to avoid counting it twice.</span>`,
  },
  'sensor-choice': {
    title: 'RTD vs thermocouple selection check',
    instructions: 'Compare a wire-wound Pt100 Class A with a Type K Class 1 thermocouple. The check subtracts the initial sensor tolerance at one operating point from your total error allowance. The peak only checks the class interval.',
    example: ['Load 120 °C tank example', { channel: 'both', point: 120, peak: 150, budget: 0.5, response: 10 }],
    quoteHint: 'Add the input card model, lead arrangement and mounting drawing. Specify the minimum temperature and conditions for the response test.',
    fields: `
      <label class="full">Supported input<select name="channel">
        <option value="other">Unknown or other signal</option><option value="both">Pt100 and Type K</option>
        <option value="pt100">Pt100 only</option><option value="k">Type K only</option>
      </select></label>
      <label>Operating point (°C)<input name="point" type="number" min="-273.15" max="10000" step="0.001" required></label>
      <label>Peak temperature (°C)<input name="peak" type="number" min="-273.15" max="10000" step="0.001" required></label>
      <label>Installed error limit ± (°C)<input name="budget" type="number" min="0.001" max="10000" step="0.001" required></label>
      <label>Target t90 (s, optional)<input name="response" type="number" min="0.001" step="0.001"></label>`,
  },
  deviation: {
    title: 'Calibration deviation and guard band calculator',
    instructions: 'Enter the corrected reference and indication at one stable point in °C. For a simulated input, use the equivalent reference temperature. The default values illustrate the Type K dry-block check. Use |deviation| + U ≤ tolerance only when that rule is agreed.',
    example: ['Load Pt100 example', { setup: 'temperature-calibration-baths', reference: 100, indicated: 100.4, tolerance: 0.5, uncertainty: 0.15 }],
    quoteHint: 'Include the instrument model, test range, reference, uncertainty coverage factor and agreed decision rule.',
    fields: `
      <label class="full">Test setup<select name="setup">
        <option value="dry-block-calibrators">Probe or channel in a dry block</option>
        <option value="temperature-calibration-baths">Probe or channel in a bath</option>
        <option value="thermocouple-calibrators">Simulated thermocouple input</option>
        <option value="rtd-calibrators">Simulated RTD input</option>
      </select></label>
      <label>Reference (°C)<input name="reference" type="number" min="-273.15" max="10000" step="0.001" value="500.2" required></label>
      <label>Indication (°C)<input name="indicated" type="number" min="-273.15" max="10000" step="0.001" value="501.9" required></label>
      <label>Symmetric tolerance ± (°C)<input name="tolerance" type="number" min="0.001" max="10000" step="0.001" value="2" required></label>
      <label>Expanded uncertainty U (°C)<input name="uncertainty" type="number" min="0" max="10000" step="0.001" value="0.4" required></label>`,
  },
  cjc: {
    title: 'Cold junction compensation error calculator',
    instructions: 'Enter signed raw millivolts before compensation. Use the measured temperature of the two copper transitions and the temperature the instrument uses for compensation. The default example has a 40 °C splice and a 25 °C instrument. For a fixed ice-point reference, set the instrument to 0 °C (32 °F) here.',
    example: ['Load 25 °C terminal example', { thermocoupleType: 'K', temperatureUnit: 'c', rawMv: 3.095988, terminal: 25, sensor: 25 }],
    quoteHint: 'Include the wire type, splice locations, instrument model and compensation mode with the result.',
    fields: `
      <label>Thermocouple type<select name="thermocoupleType"><option value="K">Type K</option><option value="J">Type J</option></select></label>
      <label>Temperature units<select name="temperatureUnit"><option value="c">Celsius (°C)</option><option value="f">Fahrenheit (°F)</option></select></label>
      <label class="full">Raw signal (mV)<input name="rawMv" type="number" step="any" value="2.484438" required></label>
      <label>Actual transition temperature<input name="terminal" type="number" step="any" value="40" required></label>
      <label>Instrument reference temperature<input name="sensor" type="number" step="any" value="25" required></label>`,
  },
  thermocouple: {
    title: 'Convert Millivolts and Temperature',
    instructions: 'Choose Type K or J and a conversion direction. Enter the temperature where the thermocouple wires meet the measuring circuit as the reference junction. Use 0 °C for a voltage already referenced to 0 °C.',
    quoteHint: 'Add the insertion length, sheath, mounting and instrument input to the conversion details before sending your inquiry.',
    fields: `
      <label>Thermocouple type<select name="thermocoupleType"><option value="K">Type K</option><option value="J">Type J</option></select></label>
      <label>Convert<select name="mode"><option value="voltage">Temperature to millivolts</option><option value="temperature">Millivolts to temperature</option></select></label>
      <label class="full">Temperature units<select name="temperatureUnit"><option value="c">Celsius (°C)</option><option value="f">Fahrenheit (°F)</option></select></label>
      <label><span data-amount-label>Sensing tip temperature (°C)</span><input name="amount" type="number" inputmode="decimal" step="any" required></label>
      <label><span data-reference-label>Reference junction temperature (°C)</span><input name="referenceTemperature" type="number" inputmode="decimal" step="any" value="0" required></label>`,
  },
  'heater-amps': {
    title: 'Calculate Heater Line Current',
    instructions: 'Enter the rated RMS supply voltage and total watts or kilowatts energized together. For three-phase heating, enter the voltage between two lines. The calculation assumes a resistive load and balanced phases.',
    quoteHint: 'Add the wiring drawing, watts per stage, mounting dimensions and operating conditions. If supply wiring is part of the inquiry, include the cable run, installation method and temperature at the terminals.',
    fields: `
      <label>AC supply<select name="phase"><option value="three">Balanced three-phase</option><option value="single">Single-phase</option></select></label>
      <label><span data-voltage-label>Line-to-line supply voltage (V RMS)</span><input name="voltage" type="number" inputmode="decimal" min="0" step="any" required></label>
      <label>Total heater power<input name="power" type="number" inputmode="decimal" min="0" step="any" required></label>
      <label>Power units<select name="powerUnit"><option value="kw">Kilowatts (kW)</option><option value="w">Watts (W)</option></select></label>`,
  },
  'heater-resistance': {
    title: 'Heating Element Resistance Calculator',
    instructions: 'Use rated volts (RMS for AC) and power for the same circuit. For a balanced three-phase bank, use line-to-line voltage and total bank power. Have qualified personnel isolate the heater and verify absence of voltage before measuring resistance.',
    quoteHint: 'Include the tested terminals, wiring drawing, cold limits and any separate insulation test record.',
    example: ['Load 240 V example', { connection: 'single', voltage: 240, power: 1000, powerUnit: 'w', measured: 55, testTemperature: 20 }],
    fields: `
      <label class="full">Circuit under test<select name="connection"><option value="single">One resistive circuit</option><option value="star">Balanced three-phase star (Y)</option><option value="delta">Balanced three-phase delta (Δ)</option></select></label>
      <label><span data-voltage-label>Rated circuit voltage (V)</span><input name="voltage" type="number" min="0" step="any" required></label>
      <label><span data-power-label>Rated circuit power</span><input name="power" type="number" min="0" step="any" required></label>
      <label class="full">Power units (converts the value above)<select name="powerUnit"><option value="w">Watts (W)</option><option value="kw">Kilowatts (kW)</option></select></label>
      <label><span data-measured-label>Measured circuit Ω (optional)</span><input name="measured" type="number" min="0" step="any"></label>
      <label>Test temperature (°C, optional)<input name="testTemperature" type="number" min="-273.15" step="any"></label>`,
  },
  'rtd-comparison': {
    title: 'Pt100 vs Pt1000 two-wire error calculator',
    instructions: 'Enter the total uncompensated resistance of both leads and contacts at service temperature. Compare the two nominal IEC 60751 curves at one operating point. Leave the allowance blank to see the errors alone.',
    quoteHint: 'Include the input model, wiring mode, cable length, temperature range and total permitted error.',
    example: ['Load 2 Ω example', { temperature: 0, loop: 2, budget: 0.5 }],
    fields: `
      <label>Element temperature (°C)<input name="temperature" type="number" min="-200" max="850" step="any" required></label>
      <label>Two leads combined (Ω)<input name="loop" type="number" min="0" step="any" required></label>
      <label class="full">Allowed error from leads alone (°C, optional)<input name="budget" type="number" min="0" step="any"></label>`,
  },
  'watt-density': {
    title: 'Tubular Heater Watt Density Calculator',
    example: ['Load 1,000 W example', { lengthUnit: 'mm', power: 1000, diameter: 10, length: 400 }],
    instructions: 'Enter the power and dimensions of one round tubular element. Measure the active heated span along the tube centerline, excluding cold ends. Switching units converts both entered lengths.',
    quoteHint: 'Add the working medium, minimum flow or liquid level, sheath temperature limit and installed tube drawing to the estimate before sending.',
    fields: `
      <label>Length units<select name="lengthUnit"><option value="mm">Millimeters (mm)</option><option value="in">Inches (in)</option></select></label>
      <label>Element power (W)<input name="power" type="number" inputmode="decimal" min="0" step="any" required></label>
      <label>Sheath outside diameter<input name="diameter" type="number" inputmode="decimal" min="0" step="any" required></label>
      <label>Active heated length<input name="length" type="number" inputmode="decimal" min="0" step="any" required></label>`,
  },
  'water-heating': {
    title: 'Water Heating Power and Time Calculator',
    instructions: 'Use the working fill of a batch tank with liquid water at atmospheric pressure. Leave both optional fields blank for the ideal water-only result. Enter delivered power for a time estimate. Changing units converts values already entered.',
    example: ['Load 100 L example', { mode: 'power', volume: 100, volumeUnit: 'l', temperatureUnit: 'c', start: 20, target: 60, amount: 60, loss: 0.6, capacity: '' }],
    quoteHint: 'Use in RFQ carries over this estimate. Add the liquid composition, lowest operating liquid level, mounting drawing, available voltage and phase before sending your inquiry.',
    fields: `
      <label class="full">Calculate<select name="mode"><option value="power">Required heat-up power</option><option value="time">Heat-up time</option></select></label>
      <label>Water volume<input name="volume" type="number" inputmode="decimal" min="0" step="any" required></label>
      <label>Volume units<select name="volumeUnit"><option value="l">Liters (L)</option><option value="gal">US gallons (gal)</option></select></label>
      <label class="full">Temperature units<select name="temperatureUnit"><option value="c">Celsius (°C)</option><option value="f">Fahrenheit (°F)</option></select></label>
      <label>Starting water temperature<input name="start" type="number" inputmode="decimal" step="any" required></label>
      <label>Target water temperature<input name="target" type="number" inputmode="decimal" step="any" required></label>
      <label class="full"><span data-amount-label>Allowed heat-up time (minutes)</span><input name="amount" type="number" inputmode="decimal" min="0" step="any" required></label>
      <label>Average heat loss (kW, optional)<input name="loss" type="number" min="0" step="any" placeholder="0"></label>
      <label>Tank heat capacity (kJ/°C, optional)<input name="capacity" type="number" min="0" step="any" placeholder="0"></label>`,
  },
};

function guideCalculator(kind, quoteProduct) {
  const { title, instructions, fields, quoteHint, example } = guideCalculators[kind];
  return `<section class="spec-card" id="${kind}-calculator" aria-labelledby="${kind}-calculator-title">
    <h2 id="${kind}-calculator-title">${escape(title)}</h2><p>${escape(instructions)}</p>
    <form class="engineering-calculator" data-calculator="${kind}" aria-labelledby="${kind}-calculator-title">
      <fieldset disabled>
        <div class="form-grid">${fields}</div>
        <div class="form-actions${example ? ' quote-actions' : ''}"><button class="button button-primary" type="submit">Calculate</button>${example ? `
          <button class="button button-secondary" type="button" data-example="${escape(JSON.stringify(example[1]))}">${escape(example[0])}</button>` : ''}</div>
      </fieldset>
      <output class="calculator-result" aria-live="polite" aria-atomic="true"></output>
      <a class="button button-secondary calculator-quote" data-calculator-quote href="${escape(quoteLink(quoteProduct))}" hidden>Use in RFQ ${icon('arrow')}</a>${quoteHint ? `
      <p class="form-hint" data-calculator-quote-hint hidden>${escape(quoteHint)}</p>` : ''}
      <noscript><p class="form-hint">Use the formula and worked example below to calculate manually.</p></noscript>
    </form>
  </section>
  <script type="module" src="/calculators.js"></script>`;
}

const calculatorPages = [
  {
    path: thermocoupleCalculatorPath, kind: 'thermocouple', quoteProduct: 'thermocouples',
    name: 'Thermocouple Calculator', title: 'Thermocouple Calculator | Type K & J mV to Temperature',
    description: 'Convert Type K and Type J thermocouple millivolts to temperature or temperature to mV using NIST ITS-90 curves and an adjustable reference junction.',
    related: ['type-k', 'type-j', 'thermocouple-temperature-transmitters'],
    guides: [
      ['cold-junction-compensation', 'cjc-calculator', 'Estimate error from a misplaced reference sensor'],
      [typeKReferenceChart.slug, '', 'Look up the Type K millivolt chart'],
      ['type-k-vs-type-j-thermocouple', 'type-k-type-j-comparison', 'Compare Type K and Type J'],
      ['temperature-sensor-calibration', 'verify-a-transmitter-or-controller-input', 'Verify a thermocouple input'],
    ],
    sections: [
      ['How Reference Junction Temperature Changes the Output', [
        'The ', ['NIST ITS-90 reference functions', 'https://doi.org/10.6028/NIST.MONO.175'],
        ' tabulate voltage relative to 0 °C. For temperature to voltage, subtract the reference-junction voltage from the sensing-tip voltage. For voltage to temperature, add the reference-junction voltage to the measured millivolts and look up the resulting value on the selected curve. See ',
        ['cold-junction compensation', '/glossary/#cold-junction-compensation'], ' for the role of the instrument connection.',
      ], {
        table: [
          ['Type and sensing tip', '0 °C reference junction', '25 °C reference junction'],
          ['Type K at 100 °C', '4.096 mV', '3.096 mV'],
          ['Type J at 100 °C', '5.269 mV', '3.992 mV'],
        ],
      }],
      ['Check the Reference Function and Probe Limits', 'The reference functions cover −270 to 1,372 °C for Type K and −210 to 1,200 °C for Type J. Use the assembled probe specification to confirm its working temperature, tolerance and installation limits. The displayed precision is for reference conversion.'],
    ],
  },
  {
    path: heaterAmpsCalculatorPath, kind: 'heater-amps', quoteProduct: 'tubular-heaters',
    name: 'Single- and Three-Phase Heater Amps Calculator', title: '3 Phase Heater Amps Calculator | Single & Three Phase',
    breadcrumb: 'Heater Amps Calculator',
    description: 'Calculate the nominal line current of a single-phase or balanced three-phase electric heater from its rated AC supply voltage and total power in W or kW.',
    related: ['tubular-heaters', 'cartridge-heaters', 'immersion-heaters'],
    guides: [
      ['heating-element-resistance', 'heater-resistance-calculator', 'Calculate heating element resistance'],
      ['heating-element-watt-density', 'watt-density-calculator', 'Calculate tubular heater watt density'],
    ],
    sections: [
      ['How to Calculate Heater Amps From Watts', 'For a resistive single-phase heater, divide total power in watts by the voltage across the load. For a balanced resistive three-phase heater, divide total power in watts by √3 times the line-to-line voltage. Use 1,000 W per kilowatt.', {
        table: [
          ['AC load', 'Rated supply', 'Total power', 'Nominal line current'],
          ['Single-phase', '240 V', '3 kW', '12.50 A'],
          ['Balanced three-phase', '480 V line-to-line', '24 kW', '28.87 A per line'],
          ['Balanced three-phase', '400 V line-to-line', '18 kW', '25.98 A per line'],
        ],
      }],
      ['Match the Calculation to the Heater Wiring', 'Use the nameplate power of the stages energized together. For a balanced three-phase bank, the result is the current in each supply line. Use the wiring drawing and the rated voltage and power of each individual element to check branch current and resistance. Review the actual equipment ratings and installation requirements for circuit design.'],
      ['How Many Amps Does a 12 kW, 380 V Three-Phase Heater Draw?', 'A balanced 12 kW resistive heater on a 380 V line-to-line supply draws about 18.23 A in each supply line at full power (12,000 ÷ (√3 × 380)). A heater rated 12 kW at 220 V single-phase draws about 54.55 A at its rated supply. Confirm the nameplate voltage, phase and which stages can run together before sizing the supply wiring.', {
        anchor: 'heater-current-12kw-380v',
        table: [
          ['Supply wiring check', 'Information to confirm'],
          ['Cable and terminals', 'Identify the conductor material, insulation rating and permitted temperature and conductor size at each termination. Verify the installed current-carrying capacity for the continuous or intermittent duty.'],
          ['Routing and temperature', 'State how the cable is installed, such as in conduit or on a tray. Include the ambient temperature along the route and the number of loaded conductors grouped together. Apply the relevant correction factors.'],
          ['Voltage drop', 'Give the one-way cable run and the allowable voltage drop at the heater terminals. Evaluate the drop under the specified load and cable conditions.'],
          ['Circuit protection', 'Coordinate the protective device with the equipment ratings, wiring capacity and applicable electrical code. Use the heater wiring diagram and the installation conditions for the final selection.'],
        ],
        links: [['Calculate current for your heater supply', '#heater-amps-calculator']],
      }],
    ],
  },
];

const heaterCalculatorGuides = [
  ['immersion-heater-sizing', 'water-heating-calculator', 'Water heat-up power or time'],
  ['heating-element-watt-density', 'watt-density-calculator', 'Tubular heater watt density'],
  ['heating-element-resistance', 'heater-resistance-calculator', 'Heating element resistance'],
];
const calculatorIndex = [
  ...calculatorPages,
  { path: '/guides/thermocouple-accuracy/#tolerance-calculator', name: 'Thermocouple Tolerance', description: 'Check IEC class limits for eight thermocouple types at a specified temperature.' },
  { path: '/guides/temperature-sensor-calibration/#deviation-calculator', name: 'Calibration Deviation', description: 'Compare a sensor reading with a reference and apply an example uncertainty guard band.' },
  { path: '/guides/cold-junction-compensation/#cjc-calculator', name: 'Cold Junction Compensation Error', description: 'Compare actual and sensed terminal temperatures for Type K and J inputs.' },
  ...heaterCalculatorGuides.map(([slug, anchor, name]) => ({
    path: `/guides/${slug}/#${anchor}`, name, description: guideLookup.get(slug).description,
  })),
];
const sensorReferenceCharts = [
  { name: 'Type K Thermocouple Millivolt Chart', path: typeKMillivoltChart, description: typeKReferenceChart.description },
  { name: 'Pt100 Resistance Chart', path: pt100ResistanceChart, description: pt100ReferenceChart.description },
];

function calculatorGrid(items, heading = 'h3', searchable = false) {
  return `<div class="resource-grid"${searchable ? ' data-directory-group' : ''}>${items.map(({ path, name, description }) => `<article class="resource-card"${searchable ? ' data-directory-item' : ''}><a href="${escape(path)}"${searchable ? ' data-open-tool' : ''}><${heading}>${escape(name)}</${heading}><p>${escape(description)}</p><span class="card-action">Open calculator ${icon('arrow')}</span></a></article>`).join('')}</div>`;
}

await page(calculatorsPath, 'Heater, Thermocouple, RTD & NTC Calculators', 'Calculate heater current, watt density and tank recovery. Convert Pt100 and NTC readings or check thermocouple accuracy, probe fit and control loads.', `
${pageIntro('Engineering tools', 'Engineering Calculators', 'Start with a common calculation or find a tool by equipment type. Each application calculator opens beside its worked example and assumptions.', calculatorsTrail)}
<div class="section"><div class="container guide-library">
  ${directorySearch('en',true,icon)}
  <section class="spec-card tool-directory" data-directory-group aria-labelledby="application-calculators">
    <h2 id="application-calculators">Calculators by application</h2>
    ${calculatorGroups.map(({ name, items }) => `<details data-directory-group>
      <summary>${escape(name)} <span>(${items.length})</span></summary>
      <ul class="link-list">${items.map(item => {
        const product = byPath.get(item.path.split('#')[0]);
        return `<li data-directory-item="${escape(product?.name || '')}"><a href="${escape(item.path)}" data-open-tool${product ? ' data-route-product="'+product.id+'"' : ''}>${escape(item.name)} ${icon('arrow')}</a></li>`;
      }).join('')}</ul>
    </details>`).join('')}
  </section>
  ${calculatorGrid(calculatorIndex, 'h2', true)}
  <section class="spec-card" data-directory-group aria-labelledby="reference-charts">
    <h2 id="reference-charts">Sensor Reference Charts</h2>
    <ul class="link-list">
      ${sensorReferenceCharts.map(({ name, path }) => `<li data-directory-item><a href="${escape(path)}">${escape(name)} ${icon('arrow')}</a></li>`).join('\n      ')}
    </ul>
  </section>
</div></div>
`, { trail: calculatorsTrail, type: 'CollectionPage', items: [...calculatorGroups.flatMap(group => group.items), ...calculatorIndex] });

for (const tool of calculatorPages) {
  const trail = [...calculatorsTrail, [tool.breadcrumb ?? tool.name]];
  await page(tool.path, tool.title, tool.description, `
${pageIntro('Engineering calculator', tool.name, tool.description, trail)}
<section class="section"><div class="container guide-grid">
  <article class="prose">
    ${guideCalculator(tool.kind, tool.quoteProduct)}
    ${tool.sections.map(section => referenceSection(section)).join('')}
  </article>
  <aside class="spec-card">
    <h2>Related Products</h2>${related(tool.related)}
    <h2 class="read-next">Selection Guides</h2>${selectionGuides(tool.guides)}
  </aside>
</div></section>
`, { trail, quoteProduct: tool.quoteProduct });
}

const guideGroups = [
  ['Temperature Measurement', guides.filter(guide => guide.group === 'sensing')],
  ['Electric Heating', guides.filter(guide => guide.group === 'heating')],
];
const guideTasks = [
  ['Test or Wire a Sensor', [
    ['how-to-test-a-thermocouple', 'thermocouple-test-setup', 'Test a thermocouple with a multimeter'],
    ['thermocouple-wire-color-code', 'thermocouple-wire-colors', 'Look up thermocouple wire colors'],
    ['pt100-wiring-diagram', 'pt100-element-ends', 'Find 2-, 3- and 4-wire Pt100 diagrams'],
    ['ntc-thermistor-guide', 'test-ntc-thermistor', 'Check an NTC thermistor probe'],
  ]],
  ['Choose a Sensor or Heater', [
    ['thermocouple-types', 'thermocouple-types-chart', 'Compare thermocouple types'],
    ['thermocouple-vs-rtd', 'thermocouple-rtd-selection-examples', 'Choose between a thermocouple and an RTD'],
    ['thermowell-selection-guide', 'thermowell-insertion', 'Measure thermowell insertion length'],
    ['choose-a-heating-element', 'start-with-heat-transfer', 'Match a heating element to the application'],
  ]],
  ['Calculate Heater Requirements', heaterCalculatorGuides],
];
await page('/guides/', 'Thermocouple, RTD & Heating Element Guides', 'Find thermocouple testing steps, Pt100 wiring diagrams, thermowell selection and calculators for immersion heater sizing and watt density.', `
${pageIntro('Engineering guides', 'Heating & Temperature Sensor Guides', 'Test a thermocouple, find wiring diagrams, compare sensors, and calculate heat-up power and heater watt density.', guidesTrail)}
<div class="section"><div class="container guide-library">
  <section class="guide-tasks" aria-labelledby="guide-tasks-title">
    <h2 id="guide-tasks-title">Find a Guide by Task</h2>
    <div class="resource-grid">${guideTasks.map(([heading, references]) =>
      `<section class="spec-card"><h3>${escape(heading)}</h3>${selectionGuides(references)}</section>`).join('')}</div>
  </section>
  <section><h2>Engineering Calculators</h2>
    ${calculatorGrid(calculatorPages)}
    <div class="actions">${btn('Browse all calculators', calculatorsPath, 'secondary')}</div>
  </section>
  ${guideGroups.map(([heading, entries]) => `<section><h2>${heading}</h2><div class="resource-grid">
    ${entries.map(guide => `<article class="resource-card"><a href="/guides/${guide.slug}/"><h3>${escape(guide.name)}</h3><p>${escape(guide.description)}</p><span class="card-action">Read the guide ${icon('arrow')}</span></a></article>`).join('')}
  </div></section>`).join('')}
  ${btn('Browse the Glossary', '/glossary/', 'secondary')}
</div></div>
`, { trail: guidesTrail, type: 'CollectionPage', items: [
  { path: calculatorsPath, name: 'Engineering Calculators' },
  ...calculatorPages,
  ...guideGroups.flatMap(([, entries]) => entries.map(guide => ({ name: guide.name, path: `/guides/${guide.slug}/` }))),
] });
for (const guide of guides) {
  const trail = [...guidesTrail, [guide.name]];
  const description = guide.pageDescription ?? guide.description;
  const reviewLink = id => quoteLink(id) + (guide.engineeringReview ? '#engineering-rfq' : '');
  const terms = (guide.terms || []).map(id => termLookup.get(id));
  const contents = [];
  const datasets = [];
  if (guide.calculator) contents.push([guideCalculators[guide.calculator].title, `${guide.calculator}-calculator`]);
  const sections = guide.sections.map(([title, copy, options = {}]) => {
    const anchor = options.anchor ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    contents.push([title, anchor]);
    if (options.chart) datasets.push({ chart: options.chart, anchor, download: options.download });
    const content = referenceSection([title, copy, { ...options, anchor }]);
    if (!guide.inlineQuote || anchor !== guide.inlineQuote.after) return content;
    const routes = guide.inlineQuote.routes ?? [['Request a Quote', guide.quoteProduct]];
    const actions = routes.map(([label, id], index) =>
      btn(label, reviewLink(id), index === 0 ? 'primary' : 'secondary', 'external')).join('');
    return content + `
    <section class="use-case">
      <h2>${escape(guide.inlineQuote.title)}</h2>
      <p>${escape(guide.inlineQuote.text)}</p>
      <div class="actions">${actions}</div>
    </section>`;
  }).join('');
  const faqTitle = 'Frequently Asked Questions';
  const faq = guide.faq?.length ? questionsSection(faqTitle, guide.faq, 'faq') : '';
  if (faq) contents.push([faqTitle, 'faq']);
  const checklist = guide.rfqChecklist;
  if (checklist) contents.push([checklist[0], checklist[2].anchor]);
  const [guideSection] = guideGroups.find(([, entries]) => entries.includes(guide));
  await page(`/guides/${guide.slug}/`, guide.pageTitle ?? guide.name, description, `
${pageIntro('Selection guide', guide.heading ?? guide.name, description, trail)}
<section class="section"><div class="container guide-grid">
  <article class="prose">
    <p class="guide-byline">By <a href="/about-us/">${escape(brand)}</a></p>
    <section class="use-case guide-answer">
      <span class="guide-answer-label">Quick Answer</span>
      <h2>${escape(guide.answer[0])}</h2>
      <p>${escape(guide.answer[1])}</p>
    </section>${guide.quickLinks?.length ? `
    <nav aria-label="Guide task shortcuts"><ul class="link-list">${guide.quickLinks.map(([label, href]) => `<li><a href="${escape(href)}">${escape(label)} ${icon('arrow')}</a></li>`).join('')}</ul></nav>` : ''}
    <details class="guide-contents">
      <summary>On this page</summary>
      <nav aria-label="Guide sections"><ul>
        ${contents.map(([label, anchor]) => `<li><a href="#${escape(anchor)}">${escape(label)}</a></li>`).join('')}
      </ul></nav>
    </details>
    ${guide.calculator ? guideCalculator(guide.calculator, guide.quoteProduct) : ''}
    ${sections}${faq}${checklist ? referenceSection(checklist) : ''}${sections.includes('data-guide-check=') ? '<script type="module" src="/guide-checks.js"></script>' : ''}
  </article>
  <aside class="spec-card">
    <h2>Related Products</h2>${related(guide.related)}
    <h2 class="read-next">Read Next</h2>${selectionGuides(guide.readNext)}
    ${terms.length ? `<h2 class="read-next">Glossary Terms</h2><ul class="link-list">
      ${terms.map(term => `<li><a href="/glossary/#${term.id}">${escape(term.name)} ${icon('arrow')}</a></li>`).join('')}
    </ul>` : ''}
    <a class="glossary-link" href="/glossary/">Browse the glossary ${icon('arrow')}</a>
  </aside>
</div></section>
${callout('Have a specification to review?', 'Share your equipment, operating conditions and dimensions in a custom RFQ.', guide.engineeringReview ? 'Request an engineering review' : 'Request a Quote', reviewLink(guide.quoteProduct))}
`, {
  trail,
  article: { section: guideSection, download: checklist?.[2].download, datasets },
  faq: guide.faq,
  quoteProduct: guide.quoteProduct,
});
}

const alphabet = Object.entries(Object.groupBy(glossary, term => term.name[0]));
await page('/glossary/', 'Industrial Heating & Thermocouple Glossary', 'Look up terms for thermocouples, Pt100 and Pt1000 RTDs, IEC temperature sensor standards, thermowells, and immersion heater sizing.', `
${pageIntro('Engineering resources', 'Industrial Heating & Thermocouple Glossary', 'Look up terms used in heater drawings, thermocouple specifications and temperature measurement. Each definition links to a related product or guide.', glossaryTrail)}
<section class="section catalog-section"><div class="container" data-glossary>
  <div class="glossary-tools" role="search" hidden>
    <label for="glossary-search">Search terms</label>
    <input id="glossary-search" type="search" placeholder="e.g. Pt100, sheath, watt density">
    <p id="glossary-status" role="status"></p>
  </div>
  <nav class="glossary-alphabet" aria-label="Glossary letters">${alphabet.map(([letter]) =>
    `<a href="#terms-${letter.toLowerCase()}">${letter}</a>`).join('')}</nav>
  ${alphabet.map(([letter, entries]) => `<section class="glossary-group" id="terms-${letter.toLowerCase()}">
    <h2>${letter}</h2>
    <dl class="glossary-grid">${entries.map(term => `<div class="glossary-term" id="${term.id}">
      <dt>${escape(term.name)}</dt>
      <dd><p>${escape(term.definition)}</p><a class="glossary-link" href="${escape(term.related[1])}">${escape(term.related[0])} ${icon('arrow')}</a></dd>
    </div>`).join('')}</dl>
  </section>`).join('')}
  <p class="empty-state" data-glossary-empty hidden>No matching terms. Try a shorter search or clear the field.</p>
</div></section>
${callout('Compare products and specifications', 'Use the engineering guides to compare sensor types, heater families and watt density.', 'Read the Guides', '/guides/')}
`, { trail: glossaryTrail, type: 'CollectionPage', terms: glossary });

const factoryExterior = {
  image: 'lichengda-factory', width: 2172, height: 724,
  alt: 'Exterior of the Lichengda factory buildings and main entrance',
  caption: 'Lichengda factory exterior',
};
const receptionPhoto = {
  image: 'lichengda-reception', width: 1400, height: 788,
  alt: 'Lichengda reception wall with the company logo and name in Chinese and English',
  caption: 'Lichengda reception',
};
const factoryPhoto = `/assets/${factoryExterior.image}.webp`;
const businessLicense = '/assets/lichengda-business-license-redacted.webp';
const workshopPhotos = [
  {
    image: 'lichengda-workshop', width: 960, height: 720,
    alt: 'Lichengda workshop with a cable reel feeding a machine beside an operator',
    caption: 'Workshop equipment and workstations',
  },
  {
    image: 'lichengda-cable-assembly', width: 960, height: 720,
    alt: 'Operator using hand tools to assemble braided leads at a workbench',
    caption: 'Cable assembly at the workbench',
  },
  {
    image: 'lichengda-sensor-packaging', width: 960, height: 720,
    alt: 'Temperature probe assemblies with coiled leads in individual bags',
    caption: 'Individually packed temperature probes',
  },
  {
    image: 'lichengda-lead-assembly-fixture', width: 720, height: 960,
    alt: 'Hands handling short green leads beside an assembly fixture on the Lichengda workshop bench',
    caption: 'Preparing leads at an assembly fixture',
  },
  {
    image: 'lichengda-assembly-workbench', width: 1000, height: 750,
    alt: 'An operator at a Lichengda workbench with parts trays and bagged cable assemblies',
    caption: 'Parts and bagged lead assemblies at the workbench',
  },
  {
    image: 'lichengda-probe-crating', width: 720, height: 960,
    alt: 'An operator placing long wrapped temperature probes in a wooden crate',
    caption: 'Packing long probe assemblies into a wooden crate',
  },
  {
    image: 'lichengda-wire-reels', width: 810, height: 1080,
    alt: 'Reels of wire arranged on the floor of the Lichengda workshop',
    caption: 'Wire reels on the production floor',
  },
  {
    image: 'compact-band-heater-bank-photo', width: 1000, height: 562,
    alt: 'Cylindrical metal band heater assemblies grouped on a green work surface',
    caption: 'Band heater assemblies on the workbench',
  },
  {
    image: 'lichengda-ceramic-probe-bench', width: 810, height: 1080,
    alt: 'White ceramic temperature probes stacked on a bench with terminal ends facing forward',
    caption: 'Ceramic probe assemblies on the workbench',
  },
];
await page('/about-us/', 'About Lichengda | Custom Industrial Heating from Xiamen', 'See Lichengda’s Xiamen factory and typical production capacity, sample and bulk lead times, and minimum order quantities for industrial heaters and sensors.', `
${pageIntro(`${companyCity}, ${companyCountry}`, 'About Lichengda', 'Xiamen Lichengda Precision Manufacturing Co., Ltd. supplies industrial thermocouples, temperature sensors and heating elements made to specification.', aboutTrail)}
<div class="section"><div class="container">
  <figure class="about-photo">
    <img src="${factoryPhoto}" width="${factoryExterior.width}" height="${factoryExterior.height}" alt="${escape(factoryExterior.alt)}">
    <figcaption>${escape(factoryExterior.caption)}</figcaption>
  </figure>
  <div class="guide-grid">
    <div class="prose">
      <section>
        <h2>What We Supply</h2>
        <p>Lichengda works with OEM and industrial equipment inquiries for parts that heat a process or measure its temperature. Heating configurations include tubular and immersion elements, cartridge and band heaters, and specialty elements. Temperature sensing configurations include thermocouples and Pt100 RTDs.</p>
        ${related(['thermocouples', 'tubular-heaters', 'immersion-heaters', 'rtd'])}
      </section>
      <section>
        <h2>From Drawing to Quotation</h2>
        <p>Start with a drawing, part dimensions or a photo of an existing component. Add the working medium, temperature, mounting and required quantity. Include voltage and wattage for heaters, and the sensor type, junction and instrument input for temperature probes.</p>
        <p class="capacity-jump"><a class="capacity-link" href="${capacityPath}">Check lead times and minimum order quantities</a></p>
      </section>
      <div class="about-photo about-reception" id="reception">
        ${photoFigure(receptionPhoto)}
      </div>
    </div>
    <aside class="spec-card">
      <h2>Company &amp; Sales</h2>
      <p>${escape(companyName)}<br><span lang="zh-CN">${escape(chineseCompanyName)}</span></p>
      ${salesContacts()}
      <div class="actions">${btn('Request a Quote', quoteLink(), 'primary', 'external')}</div>
      <section class="business-license" id="business-license" aria-labelledby="business-license-heading">
        <h3 id="business-license-heading">Business License</h3>
        <figure>
          <img src="${businessLicense}" width="976" height="692" loading="lazy" decoding="async" alt="Redacted business license showing Lichengda’s registered Chinese company name, company type and establishment date">
          <figcaption><a href="${businessLicense}">View redacted copy at full size</a></figcaption>
        </figure>
      </section>
    </aside>
  </div>
  <section class="production-capacity" id="${capacityAnchor}" aria-labelledby="production-capacity-heading">
    <div class="section-heading">
      <h2 id="production-capacity-heading">Production Capacity &amp; Lead Times</h2>
      <p id="production-capacity-scope">Typical production figures for standard configurations.</p>
    </div>
    <div class="reference-table capacity-table">
      <table role="table" aria-labelledby="production-capacity-heading" aria-describedby="production-capacity-scope production-capacity-note">
        <thead role="rowgroup"><tr role="row">
          <th scope="col" role="columnheader">Product category</th>
          ${capacityColumns.map(column => `<th scope="col" role="columnheader">${escape(column)}</th>`).join('')}
        </tr></thead>
        <tbody role="rowgroup">${productionCapacity.map(([category, ...values]) => `<tr role="row">
          <th scope="row" role="rowheader">${escape(category)}</th>
          ${values.map((value, index) => `<td role="cell"><span class="capacity-cell-label" aria-hidden="true">${escape(capacityColumns[index])}</span> ${escape(value)}</td>`).join('')}
        </tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="capacity-note" id="production-capacity-note">Lead times are estimates. We confirm timing after reviewing your specifications, material availability and order quantity.</p>
  </section>
  <section class="workshop" aria-labelledby="workshop-heading">
    <h2 id="workshop-heading">Inside the Workshop</h2>
    <div class="workshop-gallery">
      ${workshopPhotos.map(photoFigure).join('')}
    </div>
  </section>
  ${questionsSection('Working with Lichengda', [
    ['Can Lichengda review an existing heater or sensor drawing?', 'Yes. Send the drawing or part reference, the actual operating conditions and the quantity. Include notes on any differences from the existing design, such as a new mount, a different electrical supply or a change in the process medium.'],
    ['How can I check whether an approval covers my part?', 'Ask for the legal manufacturer, production site, file number and exact model designation. Match them to the current record in the issuing body’s directory. A business license identifies a company. If a UL Recognized Component is required, also review the conditions of acceptability for your installation. Recognition of a component does not establish a Listing for the complete machine.'],
    ['How do I keep a repeat order consistent with the approved sample?', 'Identify the sample, drawing revision and inspection report on the purchase order. Mark critical dimensions, materials and test limits. If a lead, sheath or termination changes, specify which tests must be repeated and who must approve the deviation in writing before the next batch is released.'],
  ])}
</div></div>
`, { trail: aboutTrail, type: 'AboutPage', image: factoryPhoto, photos: [factoryExterior, receptionPhoto, ...workshopPhotos] });

const replacementChecklistByProduct = new Map(replacementChecklists.flatMap(checklist => checklist.products.map(id => [id, checklist.id])));
const quoteCatalog = quoteProductCatalog(products.map(product => ({
  ...product, specs: orderFields(product),
})), replacementChecklistByProduct);
const servicePrompts = Object.fromEntries(serviceReviews.map(review =>
  [review.id, servicePrompt(review, lookup.get(review.id).name)]));
const productOptions = quoteCategories.filter(category => category.id !== 'other').map(category => `<optgroup label="${escape(category.name)}">${quoteFamilies.filter(type => type.category === category.id).map(type => `<option value="family:${type.id}">${escape(type.name)}</option>`).join('')}</optgroup>`).join('');

const inquiry = inquiryFields('en');
await page('/request-a-quote/', 'Request a Quote for Custom Thermocouples or Heaters', 'Share an RFQ for a custom industrial sensor, heating element or temperature controller by WhatsApp or email. Include operating conditions and any drawings.', `
${pageIntro('Made to specification', 'Request a Quote', 'Choose an option, then review and send your request by email or WhatsApp.', quoteTrail)}
<section class="section inquiry-section"><div class="container quote-grid">
  ${inquiry.choices}
  <div class="quote-fit" data-nosnippet><strong>If the lowest price is your only purchasing criterion, we may not be the right fit for you.</strong></div>
  <form id="inquiry-form" class="quote-form" method="post" data-email="${escape(email)}" data-whatsapp="${escape(whatsApp)}">
    <h2>Project Details</h2>
    ${inquiry.required}<noscript><p>Use the email or WhatsApp link under Contact Sales to send your specifications.</p></noscript>
    <div class="form-grid">
      <fieldset class="full quote-product-picker" data-quote-picker hidden>
        <fieldset class="quote-category-fieldset">
          <legend>What do you need? *</legend>
          <div class="quote-category-grid">${quoteCategories.map(category => `<label class="quote-category"><input type="radio" name="productCategory" value="${category.id}" disabled><span><strong>${escape(category.name)}</strong><small>${escape(category.hint)}</small></span></label>`).join('')}</div>
        </fieldset>
        <div data-quote-type-field class="quote-type-field">
          <label for="quote-family">Product type *</label>
          <select id="quote-family" disabled required aria-describedby="quote-type-hint"><option value="">Choose a category above</option></select>
          <p class="form-hint" id="quote-type-hint">A product type is enough to start. You can add an exact product below.</p>
        </div>
        <div class="quote-selected" data-quote-selected hidden>
          <span><small>Selected product</small><strong data-quote-selected-name></strong></span>
          <button type="button" class="quote-text-button" data-quote-clear>Use type only</button>
        </div>
        <p class="form-hint quote-unknown" data-quote-unknown hidden>Tell us what the part does, where it is installed and any known dimensions. You can add a drawing or photo below.</p>
        <details class="quote-product-search" data-quote-search>
          <summary>Know the product name? Search all products</summary>
          <label for="quote-product-search">Product name or type</label>
          <input type="search" id="quote-product-search" placeholder="e.g. Type K, Pt100, cartridge heater" autocomplete="off" maxlength="120" aria-describedby="quote-search-status" aria-controls="quote-search-results">
          <p class="form-hint" id="quote-search-status" role="status" aria-live="polite">Enter a product name, or choose a type above.</p>
          <ul id="quote-search-results" class="quote-search-results" aria-label="Matching products"></ul>
        </details>
      </fieldset>
      <label class="full" data-quote-product-fallback>Product type *<select name="product" id="quote-product" required><option value="">Select a product type</option>${productOptions}<option value="other">Not sure / custom product</option></select></label>
      ${inquiry.estimate}
      <p class="full form-hint" data-brief-excluded hidden>Your saved checklist entries are excluded from this quick inquiry. Switch to Engineering RFQ to include them.</p>
      <div class="full"><label><span data-quick-label="${inquiry.message} *">Technical requirements *</span><textarea name="requirements" id="technical-requirements" rows="5" required maxlength="6000" aria-describedby="spec-hint"></textarea></label><div data-engineering><p class="form-hint" id="spec-hint">Include dimensions, operating conditions and any required materials.</p><div data-service-record hidden>
        <button type="button" class="quote-text-button" data-add-service-record>Add a blank service record</button>
        <p class="form-hint" role="status" data-service-status></p>
      </div><p class="form-hint" data-replacement-checklist-link hidden><a href="#replacement-checklists">View the matching replacement checklist</a></p></div></div>
      <label><span>Your name<span data-engineering> *</span></span><input name="name" autocomplete="name" required maxlength="120"></label>
      <label>Email *<input name="email" type="email" autocomplete="email" maxlength="160" required></label>
      <fieldset class="full product-brief" data-product-brief hidden disabled>
        <legend class="sr-only">Product specifications</legend>
        <details class="quote-details">
          <summary>Fill in the checklist for <span data-brief-name></span></summary>
          <p class="form-hint">Include units. Skip anything you don’t know. You can attach a drawing below.</p>
          <div class="form-grid" data-brief-fields></div>
        </details>
      </fieldset>
      ${inquiry.engineering}
      <fieldset class="full inquiry-extra" data-engineering>
      <details class="quote-details full">
        <summary>Replacing an existing part? (optional)</summary>
        <p class="form-hint">Leave unknown details blank. Photos of the markings, mounting and terminal diagram can help identify what still needs to be confirmed.</p>
        <div class="form-grid">
          <label class="full">Equipment model or original part reference<input name="partReference" maxlength="240"></label>
          <label class="full">Observed issue or requested change<textarea name="replacementIssue" rows="3" maxlength="800"></textarea></label>
        </div>
      </details>
      <details class="quote-details full">
        <summary>Company, quantity and other project details</summary>
        <div class="form-grid">
          <label>Company<input name="company" autocomplete="organization" maxlength="160"></label>
          <label>Quantity<input type="number" name="quantity" min="1" max="100000000" placeholder="e.g. 100"></label>
          <label>Destination country<input name="country" autocomplete="country-name" maxlength="100"></label>
          <label>Application<input name="application" maxlength="200" placeholder="e.g. Packaging sealing jaw"></label>
        </div>
      </details>
      </fieldset>
      ${inquiry.files}
    </div>
    <div class="form-actions">
      <div class="quote-actions">
        <button class="button button-primary" type="submit" value="email" disabled>Open Email Draft</button>
        <button class="button button-secondary" type="submit" value="download" disabled>Download RFQ</button>
        <button class="button button-secondary" type="submit" value="whatsapp" disabled>Open WhatsApp ${icon('external')}</button>
      </div>
      <p class="form-hint" id="quote-feedback" role="status" aria-live="polite"></p>
    </div>
  </form>
  <aside class="spec-card quote-aside"><div data-engineering><h2>What to Include</h2><h3>Thermocouples &amp; RTDs</h3><p>Sensor type, working temperature, probe dimensions, sheath and termination.</p><p><a class="capacity-link" href="#${sensorRfqChecklistAnchor}">View the sensor RFQ checklist</a></p><h3>Heating elements</h3><p>Voltage, wattage, heating medium, installation geometry and mounting.</p><h3>Temperature controls</h3><p>Sensor input, control output, controller supply and panel cutout.</p><p class="capacity-jump"><a class="capacity-link" href="${capacityPath}">Check lead times and minimum order quantities</a></p></div><div class="quote-contact"><h3>Contact Sales</h3>${salesContacts()}</div></aside>
</div><div class="container">
  <section class="use-case" id="replacement-checklists" data-engineering>
    <h2>Replacement Inquiry Checklists</h2>
    <p>Use the checklist that matches your question. Fill in the known details and leave unknown items blank; keep labels, dimensions and test records tied to the actual part. The checklist helps prepare an inquiry and does not establish interchangeability.</p>
    ${replacementChecklists.map(checklist => `<details class="quote-details" id="${escape(checklist.id)}" data-replacement-checklist>
      <summary>${escape(checklist.title)}</summary>
      <p>${escape(checklist.intro)}</p>
      ${referenceTable([['Check', 'Details to provide'], ...checklist.rows], checklist.title)}
      <div class="actions"><button class="button button-primary" type="button" data-add-replacement-checklist data-checklist-prompt="${escape(checklist.prompt)}" hidden>Add checklist to requirements</button>${btn('Back to technical requirements', '#technical-requirements', 'secondary', '')}</div>
      <p class="form-hint" data-replacement-checklist-status role="status" aria-live="polite"></p>
      <ul class="link-list"><li><a href="${escape(checklist.guide[0])}">${escape(checklist.guide[1])} ${icon('arrow')}</a></li></ul>
    </details>`).join('')}
  </section>
  <section class="use-case" id="${sensorRfqChecklistAnchor}" data-sensor-rfq-checklist data-engineering>
    <h2>Thermocouple &amp; RTD RFQ Checklist</h2>
    <p>Copy the checklist into Technical requirements or an email and fill in the details that apply. For a replacement, attach the original drawing or a photo of the part and its markings.</p>
    ${referenceTable([
      ['Group', 'Details to provide'],
      ['Operating conditions', 'List the equipment, measurement point, process medium or atmosphere, and normal and peak temperatures. Include pressure, flow or vibration where applicable.'],
      ['Measurement requirements', 'Give the thermocouple type and junction style or the RTD type, such as Pt100 or Pt1000. Include tolerance class and response time if specified.'],
      ['Mounting and dimensions', 'List the connection standard, size and seal or seating face. Give the probe diameter, sheath material and insertion depth from the installed reference face. Include thermowell bore diameter and usable depth if applicable.'],
      ['Electrical connection', 'Give the instrument model or input setting, plus the RTD wire count (2, 3 or 4) or thermocouple polarity and cable type. Specify lead length, termination, and any transmitter output and span requirements.'],
    ], 'Thermocouple & RTD RFQ Checklist')}
    <div class="actions">
      <button class="button button-primary" type="button" data-copy-checklist hidden>Copy checklist</button>
      ${btn('Back to technical requirements', '#technical-requirements', 'secondary', '')}
    </div>
    <p class="form-hint" data-checklist-status role="status"></p>
  </section>
  ${questionsSection('Preparing and Sending Your RFQ', [
    ['How do I send my RFQ?', 'Select Quick Inquiry for an initial question or Engineering RFQ for a technical review. Review and send the draft in your email app. With files attached, use Download Email Draft and open the saved file. In WhatsApp, add files directly in the chat before sending.'],
    ['Can I request a quote without a finished drawing?', 'Yes. Include the equipment model or part number if known, the installed dimensions, the application, and any photos of markings or mounting. State the required operating conditions and which dimensions are still to be confirmed.'],
    ['How do I compare sample and production delivery dates?', 'List prototype quantity, first production lot and repeat volume separately. Give the destination postal code and required arrival date. Ask for ship dates from drawing approval and from sample acceptance, with transit time, tooling charges and delivery terms shown separately.'],
    ['Which inspection records should I request with the quote?', 'Attach the drawing revision and flag the dimensions or test points that decide acceptance. Ask for a sample report showing units, test conditions and traceability to the part or lot. Identify any approval needed before production and ask for exceptions to be listed in the reply.'],
    ['What should I send if the previous part failed early?', 'Include the part marking, hours or cycles in service, fault history and the last process readings before shutdown. Note any change in flow, wiring or controller settings. Keep the failed part. Before shipping it back, confirm return authorization, freight responsibility, warranty terms and the scope of the failure report. Have qualified personnel isolate the equipment and verify it is safe before inspection or removal.'],
  ])}
</div></section>
<script type="application/json" id="quote-product-data">${JSON.stringify({ categories: quoteCategories, families: quoteFamilies.map(({ prefixes, ids, ...type }) => type), products: quoteCatalog, servicePrompts }).replaceAll('<', '\\u003c')}</script>
`, { trail: quoteTrail, type: 'ContactPage' });

await intl.publish(page);
const maps = [['sitemap.xml', () => true], ...intl.locales.map(l => ['sitemap-' + l.lang.toLowerCase() + '.xml', path => path.startsWith(l.home)])];
const robots = 'User-agent: *\nAllow: /\n' + (origin ? maps.map(([file])=>`Sitemap: ${origin}/${file}\n`).join('') : '');
await writeFile(resolve(dist, 'robots.txt'), robots);
const dates = origin || recording ? sitemapDates(pageHashes, revisionArgs) : new Map();
if (origin) {
  for (const [file, include] of maps) {
    const urlset = [...pageDescriptions.keys()].filter(include).map(path => {
      const date = dates.get(path);
      const lastmod = date ? `<lastmod>${date}</lastmod>` : '';
      return `<url><loc>${escape(origin + path)}</loc>${lastmod}</url>`;
    }).join('\n');
    await writeFile(resolve(dist, file), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urlset + '\n</urlset>\n');
  }

  const sections = [
    ['Website and product catalog', [
      { name: 'Home', path: '/' },
      { name: 'Industrial Product Catalog', path: '/products/' },
      { name: 'Industrial Heating Elements', path: '/heating-elements/' },
    ]],
    ...Object.entries(groups).map(([group, label]) => [
      label, products.filter(product => product.group === group),
    ]),
    ['Engineering guides and glossary', [
      { name: 'Selection Guides', path: '/guides/' },
      { name: 'Engineering Calculators', path: calculatorsPath },
      ...calculatorPages,
      ...guides.map(guide => ({ name: guide.name, path: `/guides/${guide.slug}/` })),
      { name: 'Industrial Heating & Thermocouple Glossary', path: '/glossary/' },
    ]],
    ['Sensor reference data', sensorReferenceCharts],
    ['Applications and inquiries', [
      { name: 'Industrial Applications', path: '/applications/' },
      { name: 'About Lichengda', path: '/about-us/' },
      { name: 'Request a Quote', path: '/request-a-quote/' },
    ]],
  ];
  const lists = sections.map(([heading, links]) => [
    `## ${heading}`,
    '',
    ...links.map(({ name, path, description }) => `- [${name}](${origin}${path}): ${pageDescriptions.get(path) ?? description}`),
  ].join('\n'));
  const llms = [
    `# ${brand} Industrial Heating`,
    '> Custom industrial thermocouples, electric heaters and temperature controls for OEM equipment and process applications.',
    `${companyName} (${chineseCompanyName}) supplies made-to-spec heating and sensing products. The product pages describe configuration options and information to include in an RFQ. Final specifications depend on the drawing and operating conditions. Product imagery shows configurations and component details. Applications includes equipment illustrations and workshop photos of components. About Us includes photos of the factory exterior, reception, assembly and packing.`,
    `See [production capacity, lead times and minimum order quantities](${origin}${capacityPath}) for typical standard configurations. Lead times are estimates and are confirmed after specifications, availability of materials and order quantity are reviewed.`,
    ...lists,
  ].join('\n\n');
  await writeFile(resolve(dist, 'llms.txt'), llms + '\n');
}
console.log(`Built ${pageDescriptions.size} static pages in dist/`);
