import { localizedResult, readDecimal } from './local-tools.js';

const locale = document.documentElement.lang;
const form = document.querySelector('[data-local-tool]');
if (form) {
  const output = form.querySelector('output');
  const link = form.querySelector('a');
  const inputs = Array.from(form.querySelectorAll('input'));
  const url = link.href;
  const clear = () => {
    link.hidden = true;
    link.href = url;
    output.textContent = '';
    inputs.forEach(input => input.removeAttribute('aria-invalid'));
  };
  form.addEventListener('input', clear);
  for (const button of form.querySelectorAll('[data-example]')) {
    button.addEventListener('click', () => {
      const values = button.dataset.example.split(' ');
      inputs.forEach((input, index) => { input.value = values[index]; });
      form.requestSubmit();
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    try {
      const values = inputs.map(input => {
        try {
          const value = readDecimal(input.value);
          if (value < Number(input.dataset.low) || value > Number(input.dataset.high)) throw new RangeError();
          return value;
        } catch (error) {
          input.setAttribute('aria-invalid','true');
          input.focus();
          throw error;
        }
      });
      const result = localizedResult(form.dataset.localTool, values, locale);
      output.textContent = form.dataset.title + ' ≈ ' + result.formatted + ' ' + form.dataset.unit;
      const lines = inputs.map(input => input.labels[0].firstChild.textContent + ' = ' + input.value.trim());
      const sample = Array.from(form.querySelectorAll('[data-example]')).some(button =>
        button.dataset.example.split(' ').every((value, i) => readDecimal(value) === values[i]));
      if (sample && form.dataset.sample) lines.unshift(form.dataset.sample);
      const estimate = [...lines,output.textContent].join('\n');
      link.href = url + '#' + new URLSearchParams({ estimate });
      link.hidden = false;
    } catch {
      output.textContent = form.dataset.invalid;
    }
  });
  form.hidden = false;
}

const rfq = document.querySelector('[data-local-rfq]');
if (rfq) {
  const selection = rfq.elements.product;
  const product = new URLSearchParams(location.search).get('product');
  if ([...selection.options].some(option => option.value === product)) selection.value = product;
  const { setupInquiry } = await import('./inquiry.js');
  setupInquiry(rfq, rfq.querySelector('p[role=status]'));
  rfq.hidden = false;
}
