// Keep the exact product ID used by existing product-page links and RFQ exports.
export function setupQuoteProducts(form, data, initialProduct = '') {
  const picker = form.querySelector('[data-quote-picker]');
  const product = form.querySelector('#quote-product');
  const categoryInputs = [...picker.querySelectorAll('[name="productCategory"]')];
  const family = picker.querySelector('#quote-family');
  const familyField = picker.querySelector('[data-quote-type-field]');
  const selected = picker.querySelector('[data-quote-selected]');
  const selectedName = picker.querySelector('[data-quote-selected-name]');
  const unknown = picker.querySelector('[data-quote-unknown]');
  const searchPanel = picker.querySelector('[data-quote-search]');
  const search = picker.querySelector('#quote-product-search');
  const results = picker.querySelector('#quote-search-results');
  const status = picker.querySelector('#quote-search-status');
  const products = new Map(data.products.map(item => [item.id, item]));
  const families = new Map(data.families.map(item => [item.id, item]));

  function setProduct(value, notify = true) {
    let option = [...product.options].find(item => item.value === value);
    const item = products.get(value);
    if (item && !option) {
      option = new Option(item.name, item.id);
      option.dataset.specs = item.specs;
      option.dataset.replacementChecklist = item.checklist;
      product.add(option);
    }
    const type = value.startsWith('family:') ? families.get(value.slice(7)) : null;
    if (type && option) {
      option.dataset.specs = {
        sensors: 'Sensor type, normal and peak temperature, probe dimensions, mounting and lead or connector details.',
        heaters: 'Supply voltage and phase, wattage, heated medium, working temperature, dimensions and mounting.',
        controls: 'Instrument type, sensor input, supply voltage, load voltage and current, control output and mounting.',
      }[type.category];
    }
    product.value = option ? value : '';
    selected.hidden = !item;
    selectedName.textContent = item?.name || '';
    if (notify) product.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function setCategory(value) {
    for (const input of categoryInputs) input.checked = input.value === value;
    family.replaceChildren(new Option(value ? 'Select a product type' : 'Choose a category above', ''));
    for (const type of data.families.filter(item => item.category === value)) {
      family.add(new Option(type.name, type.id));
    }
    familyField.hidden = value === 'other';
    family.disabled = !value || value === 'other';
    family.required = value !== 'other';
    unknown.hidden = value !== 'other';
  }

  const normalize = text => text.toLowerCase().replace(/[–—-]/g, ' ').replace(/\btype\s+([a-z])\b/g, '$1 type').replace(/[^a-z0-9]+/g, ' ').trim();

  function searchProducts() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches;
    if (words.length) {
      matches = data.products.filter(item => {
        const text = normalize(item.name + ' ' + item.id + ' ' + families.get(item.family).name);
        return words.every(word => text.includes(word));
      });
    } else {
      matches = family.value ? data.products.filter(item => item.family === family.value) : [];
    }
    results.replaceChildren();
    for (const item of matches.slice(0, 8)) {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.quoteProductId = item.id;
      const name = document.createElement('strong');
      name.textContent = item.name;
      const type = document.createElement('small');
      type.textContent = families.get(item.family).name;
      button.append(name, type);
      row.append(button);
      results.append(row);
    }
    status.textContent = matches.length
      ? `${matches.length} matching ${matches.length === 1 ? 'product' : 'products'}.${matches.length > 8 ? ' Showing 8. Add a more specific name to narrow the results.' : ' Select a product below.'}`
      : words.length
        ? 'No matching product. Choose a product type, or select Not sure / custom and describe your part.'
        : 'Enter a product name, or choose a type above.';
  }

  function chooseProduct(id) {
    const item = products.get(id);
    if (!item) return;
    setCategory(item.category);
    family.value = item.family;
    setProduct(id);
    search.value = '';
    searchProducts();
    searchPanel.open = false;
    selected.tabIndex = -1;
    selected.focus({ preventScroll: true });
  }

  categoryInputs.forEach(input => {
    input.disabled = false;
    input.required = true;
    input.addEventListener('change', () => {
      setCategory(input.value);
      setProduct(input.value === 'other' ? 'other' : '');
      search.value = '';
      searchProducts();
    });
  });
  family.addEventListener('change', () => {
    setProduct(family.value ? 'family:' + family.value : '');
    search.value = '';
    searchProducts();
  });
  picker.querySelector('[data-quote-clear]').addEventListener('click', () => {
    setProduct('family:' + family.value);
    family.focus();
  });
  search.addEventListener('input', searchProducts);
  // Enter in this search field should not accidentally open WhatsApp or email.
  search.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      results.querySelector('button')?.focus();
    }
  });
  results.addEventListener('click', event => {
    const button = event.target.closest('button[data-quote-product-id]');
    if (button) chooseProduct(button.dataset.quoteProductId);
  });

  // Allow the old category-only fallback value to survive browser restoration.
  const initial = products.has(initialProduct) || initialProduct === 'other' || families.has(initialProduct.replace(/^family:/, ''))
    ? initialProduct : product.value;
  if (products.has(initial)) {
    const item = products.get(initial);
    setCategory(item.category);
    family.value = item.family;
    setProduct(initial, false);
  } else if (initial === 'other') {
    setCategory('other');
    setProduct('other', false);
  } else if (initial.startsWith('family:') && families.has(initial.slice(7))) {
    const type = families.get(initial.slice(7));
    setCategory(type.category);
    family.value = type.id;
    setProduct(initial, false);
  } else {
    setCategory('');
    setProduct('', false);
  }
  searchProducts();
  product.required = false;
  form.querySelector('[data-quote-product-fallback]').hidden = true;
  picker.hidden = false;
}
