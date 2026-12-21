document.body.classList.add('enhanced');

function trackInquiry(eventName, productId, sourcePage) {
  const params = {};
  if (productId) params.product_id = productId;
  if (sourcePage) params.rfq_source_page = sourcePage;
  window.gtag?.('event', eventName, params);
}

if (window.gtag) {
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || link.matches('.inquiry-choice') || link.origin !== location.origin || !['/request-a-quote/','/de/angebot/','/es/cotizacion/','/pt-br/orcamento/','/ru/zapros-tseny/','/uk/zapyt-tsiny/'].includes(link.pathname)) return;
    const productId = new URLSearchParams(link.search).get('product');
    trackInquiry('quote_click', productId, location.pathname);
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#header-nav');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  if (document.documentElement.lang === 'en') menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('is-open', open);
}

menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

const backToTop = document.querySelector('.back-to-top');
const backToTopThreshold = 2;

function updateBackToTop() {
  const hide = window.scrollY <= backToTopThreshold * window.innerHeight;
  if (hide !== backToTop.hidden) backToTop.hidden = hide;
}

backToTop.addEventListener('click', () => {
  if (document.activeElement === backToTop) {
    document.querySelector('.site-header .brand').focus({ preventScroll: true });
  }
  window.scrollTo({ top: 0 });
});
window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('resize', updateBackToTop);
window.addEventListener('pageshow', updateBackToTop);
updateBackToTop();

const catalog = document.querySelector('[data-catalog]');
if (catalog) {
  import('./catalog.js').then(({ setupCatalog }) => setupCatalog(catalog));
}

const glossary = document.querySelector('[data-glossary]');
if (glossary) {
  const search = glossary.querySelector('#glossary-search');
  const status = glossary.querySelector('#glossary-status');
  const empty = glossary.querySelector('[data-glossary-empty]');
  const alphabets = new Map([...glossary.querySelectorAll('.glossary-alphabet a')]
    .map(link => [link.hash.slice(1), link]));
  const groups = [...glossary.querySelectorAll('.glossary-group')].map(section => ({
    section,
    link: alphabets.get(section.id),
    entries: [...section.querySelectorAll('.glossary-term')].map(entry => ({
      entry,
      text: (entry.querySelector('dt').textContent + ' ' + entry.querySelector('dd p').textContent).toLowerCase(),
    })),
  }));

  function filterTerms() {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { section, link, entries } of groups) {
      let hasMatches = false;
      for (const { entry, text } of entries) {
        const match = words.every(word => text.includes(word));
        entry.hidden = !match;
        if (match) {
          count += 1;
          hasMatches = true;
        }
      }
      section.hidden = !hasMatches;
      link.hidden = !hasMatches;
    }
    status.textContent = `${count} ${count === 1 ? 'term' : 'terms'}`;
    empty.hidden = count > 0;
  }

  glossary.querySelector('.glossary-tools').hidden = false;
  search.addEventListener('input', filterTerms);
  filterTerms();
}

const checklist = document.querySelector('[data-sensor-rfq-checklist]');
if (checklist && navigator.clipboard?.writeText) {
  const copyChecklist = checklist.querySelector('[data-copy-checklist]');
  const checklistStatus = checklist.querySelector('[data-checklist-status]');
  copyChecklist.hidden = false;
  copyChecklist.addEventListener('click', async () => {
    const rows = Array.from(checklist.querySelectorAll('tbody tr'), row =>
      Array.from(row.cells, cell => cell.textContent.trim()).join('\n'));
    try {
      await navigator.clipboard.writeText(rows.join('\n\n'));
      checklistStatus.textContent = 'Checklist copied. Paste it into Technical requirements or your email.';
    } catch {
      checklistStatus.textContent = 'Select and copy the checklist text from the table.';
    }
  });
}

const quote = document.querySelector('.quote-form');
const languageLinks = document.querySelector('.languages[data-local-products]');
if (languageLinks) {
  const ids = new Set(languageLinks.dataset.localProducts.split(' '));
  const initial = new URLSearchParams(location.search).get('product');
  const estimate = new URLSearchParams(location.hash.slice(1)).get('estimate');
  const selection = document.querySelector('select[name="product"]');
  let mode = '';
  function syncSelection(product) {
    for (const link of languageLinks.querySelectorAll('a')) {
      link.search = ids.has(product) ? new URLSearchParams({ product }) : '';
      link.hash = ids.has(product) && product === initial && estimate && estimate.length < 1500
        ? new URLSearchParams({ estimate }) : mode;
    }
  }
  syncSelection(initial);
  selection?.addEventListener('change', event => syncSelection(event.target.value));
  selection?.form.addEventListener('inquiry-mode', event => {
    mode = event.detail;
    syncSelection(selection.value);
  });
}
if (quote) {
  const product = quote.querySelector('#quote-product');
  const specs = quote.querySelector('#spec-hint');
  const feedback = quote.querySelector('#quote-feedback');
  const { setupInquiry } = await import('./inquiry.js');
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const sourcePage = referrer?.origin === location.origin && referrer.pathname !== location.pathname
    ? referrer.pathname : '';
  const serviceRecord = quote.querySelector('[data-service-record]');
  let servicePrompts = new Map();
  function setSpecHint() {
    if (serviceRecord) {
      serviceRecord.hidden = !servicePrompts.has(product.value);
      serviceRecord.querySelector('[data-service-status]').textContent = '';
    }
    specs.textContent = product.selectedOptions[0].dataset.specs ||
      'Include dimensions, operating conditions and any required materials.';
    const reviewLink = quote.querySelector('[data-replacement-checklist-link]');
    const checklistId = product.selectedOptions[0].dataset.replacementChecklist;
    if (reviewLink) {
      reviewLink.hidden = !checklistId;
      if (checklistId) reviewLink.querySelector('a').href = '#' + checklistId;
    }
  }

  const initialProduct = new URLSearchParams(location.search).get('product');
  try {
    const data = JSON.parse(document.querySelector('#quote-product-data').textContent);
    servicePrompts = new Map(Object.entries(data.servicePrompts ?? {}));
    // Preserve existing exact-product links even if the enhanced picker fails to load.
    const initial = data.products.find(item => item.id === initialProduct);
    if (initial) {
      const option = new Option(initial.name, initial.id);
      option.dataset.specs = initial.specs;
      option.dataset.replacementChecklist = initial.checklist;
      product.add(option);
    }
    const { setupQuoteProducts } = await import('./quote-products.js');
    setupQuoteProducts(quote, data, initialProduct || '');
  } catch (error) {
    const picker = quote.querySelector('[data-quote-picker]');
    picker.hidden = true;
    picker.querySelectorAll('input, select').forEach(field => { field.disabled = true; });
    quote.querySelector('[data-quote-product-fallback]').hidden = false;
    product.required = true;
    console.error('Product picker unavailable; using product types.', error);
  }
  if (initialProduct && [...product.options].some(option => option.value === initialProduct)) {
    product.value = initialProduct;
    const requirements = quote.elements.requirements;
    const estimate = new URLSearchParams(location.hash.slice(1)).get('estimate')?.trim();
    if (estimate && !requirements.value && estimate.length + 2 <= requirements.maxLength) {
      requirements.value = estimate + '\n\n';
      quote.querySelector('#calculation-hint').hidden = false;
      requirements.setAttribute('aria-describedby', 'calculation-hint spec-hint');
    }
  }
  setSpecHint();
  product.addEventListener('change', setSpecHint);
  const legacyChecklistByProduct = {
    'threaded-thermocouple': 'replacement-fitting-checklist',
    'threaded-rtd-probes': 'replacement-input-checklist',
    'cartridge-heaters': 'replacement-heater-checklist',
  };
  function openReplacementChecklist() {
    let checklistId = location.hash.slice(1);
    const currentChecklist = product.selectedOptions[0].dataset.replacementChecklist;
    if (checklistId && checklistId === legacyChecklistByProduct[product.value] && currentChecklist) {
      checklistId = currentChecklist;
      const current = new URL(location.href);
      current.hash = checklistId;
      history.replaceState(history.state, '', current);
    }
    const target = document.getElementById(checklistId);
    if (target?.matches('[data-replacement-checklist]')) target.open = true;
  }
  openReplacementChecklist();
  window.addEventListener('hashchange', openReplacementChecklist);
  function appendChecklist(prompt, status, marker = prompt) {
    const requirements = quote.elements.requirements;
    if (requirements.value.includes(marker)) {
      status.textContent = 'This checklist is already in Technical requirements.';
      return;
    }
    const prefix = requirements.value ? requirements.value + '\n\n' : '';
    const next = prefix + prompt + '\n';
    if (next.length > requirements.maxLength) {
      status.textContent = 'There is not enough space for the checklist. Your existing requirements have been kept.';
      return;
    }
    requirements.value = next;
    requirements.dispatchEvent(new Event('input', { bubbles: true }));
    status.textContent = 'Checklist added. Fill in known details and leave unknown items blank.';
    requirements.focus();
    // Put the cursor at the first editable line, even after a long estimate.
    const position = prefix.length + prompt.split('\n', 2).join('\n').length;
    requirements.setSelectionRange(position, position);
  }
  if (serviceRecord) {
    serviceRecord.querySelector('button').addEventListener('click', () => {
      const prompt = servicePrompts.get(product.value);
      if (!prompt) return;
      appendChecklist(prompt, serviceRecord.querySelector('[data-service-status]'), prompt.split('\n')[0] + '\n');
    });
  }
  document.querySelectorAll('[data-add-replacement-checklist]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      const status = button.closest('[data-replacement-checklist]').querySelector('[data-replacement-checklist-status]');
      appendChecklist(button.dataset.checklistPrompt, status);
    });
  });
  trackInquiry('rfq_view', product.value, sourcePage);
  quote.addEventListener('input', () => trackInquiry('rfq_start', product.value, sourcePage), { once: true });
  quote.addEventListener('invalid', event => {
    const details = event.target.closest('details');
    if (details) details.open = true;
  }, true);
  setupInquiry(quote, feedback, event => trackInquiry(event, product.value, sourcePage));
}
