const maxBytes = 10 * 1024 * 1024;
const types = new Map([
  ['pdf', 'application/pdf'], ['png', 'image/png'], ['jpg', 'image/jpeg'],
  ['jpeg', 'image/jpeg'], ['webp', 'image/webp'], ['dxf', 'application/dxf'],
  ['dwg', 'application/octet-stream'], ['step', 'application/step'], ['stp', 'application/step'],
]);

function extension(name) {
  return name.split('.').at(-1).toLowerCase();
}

function base64(bytes) {
  let binary = '';
  for (let start = 0; start < bytes.length; start += 16384) {
    binary += String.fromCharCode(...bytes.subarray(start, start + 16384));
  }
  return btoa(binary);
}

function mimeBase64(bytes) {
  return base64(bytes).match(/.{1,76}/g)?.join('\r\n') || '';
}

function filenameParameter(name) {
  return encodeURIComponent(name).replace(/['()*]/g, char => '%' + char.charCodeAt(0).toString(16));
}

export async function draft(recipient, files, subject, text) {
  const headers = ['X-Unsent: 1', 'MIME-Version: 1.0'];
  if (recipient) headers.push(`To: ${recipient}`);
  // Fold multilingual subjects between encoded words, never inside a character.
  const words = [];
  const encoder = new TextEncoder();
  let chunk = '';
  for (const character of subject) {
    if (encoder.encode(chunk + character).length > 42) {
      words.push(chunk);
      chunk = '';
    }
    chunk += character;
  }
  words.push(chunk);
  headers.push('Subject: ' + words.map(word =>
    '=?UTF-8?B?' + base64(encoder.encode(word)) + '?='
  ).join('\r\n '));
  const body = ['Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', mimeBase64(new TextEncoder().encode(text))];
  if (!files.length) return [...headers, ...body].join('\r\n');

  const boundary = 'rfq-' + globalThis.crypto.getRandomValues(new Uint32Array(3)).join('-');
  const parts = [`--${boundary}\r\n${body.join('\r\n')}`];
  for (const file of files) {
    parts.push([
      `--${boundary}`, `Content-Type: ${types.get(extension(file.name))}`,
      'Content-Transfer-Encoding: base64',
      `Content-Disposition: attachment;\r\n filename*=UTF-8''${filenameParameter(file.name)}`,
      '', mimeBase64(new Uint8Array(await file.arrayBuffer())),
    ].join('\r\n'));
  }
  return [...headers, `Content-Type: multipart/mixed; boundary="${boundary}"`, '', ...parts, `--${boundary}--`, ''].join('\r\n');
}

const messages = {
  invalid: [
    'Please enter the required details.', 'Bitte füllen Sie die Pflichtfelder aus.',
    'Complete los campos obligatorios.', 'Preencha os campos obrigatórios.',
    'Заполните обязательные поля.', 'Заповніть обов’язкові поля.',
    '请填写必填项。',
  ],
  files: [
    'Choose PDF, image or CAD files up to 10 MB in total.', 'Wählen Sie PDF-, Bild- oder CAD-Dateien mit insgesamt höchstens 10 MB.',
    'Seleccione archivos PDF, imágenes o CAD de hasta 10 MB en total.', 'Selecione arquivos PDF, imagens ou CAD de até 10 MB no total.',
    'Выберите PDF, изображения или файлы САПР общим объёмом до 10 МБ.', 'Виберіть PDF, зображення або файли САПР загальним обсягом до 10 МБ.',
    '请选择 PDF、图片或 CAD 文件，合计不超过 10 MB。',
  ],
  failed: [
    'Could not create the draft. Please email us directly.', 'Der Entwurf konnte nicht erstellt werden. Bitte schreiben Sie uns direkt per E-Mail.',
    'No se pudo crear el borrador. Envíenos un correo directamente.', 'Não foi possível criar o rascunho. Envie um e-mail diretamente.',
    'Не удалось создать черновик. Напишите нам по электронной почте.', 'Не вдалося створити чернетку. Напишіть нам електронною поштою.',
    '无法生成草稿，请直接发邮件联系我们。',
  ],
  long: [
    'This message is too long for WhatsApp. Use email instead.', 'Die Nachricht ist für WhatsApp zu lang. Bitte nutzen Sie E-Mail.',
    'El mensaje es demasiado largo para WhatsApp. Use el correo electrónico.', 'A mensagem é longa demais para o WhatsApp. Use o e-mail.',
    'Сообщение слишком длинное для WhatsApp. Отправьте его по электронной почте.', 'Повідомлення задовге для WhatsApp. Надішліть його електронною поштою.',
    '内容过长，无法通过 WhatsApp 发送，请改用电子邮件。',
  ],
  chat: [
    'Review and send in WhatsApp. Add any files in the chat.', 'Prüfen und senden Sie die Nachricht in WhatsApp. Fügen Sie Dateien im Chat hinzu.',
    'Revise y envíe el mensaje en WhatsApp. Añada los archivos en el chat.', 'Confira e envie a mensagem no WhatsApp. Adicione os arquivos na conversa.',
    'Проверьте и отправьте сообщение в WhatsApp. Файлы добавьте в чате.', 'Перевірте й надішліть повідомлення у WhatsApp. Файли додайте в чаті.',
    '请在 WhatsApp 中核对并发送消息，附件需在聊天中添加。',
  ],
  review: [
    'Review and send the draft in your email app.', 'Prüfen und senden Sie den Entwurf in Ihrem E-Mail-Programm.',
    'Revise y envíe el borrador en su aplicación de correo.', 'Confira e envie o rascunho no aplicativo de e-mail.',
    'Проверьте и отправьте письмо в почтовой программе.', 'Перевірте й надішліть лист у поштовій програмі.',
    '请在邮件应用中核对并发送草稿。',
  ],
  download: [
    'Open the downloaded draft in your email app to review and send it.', 'Öffnen Sie den heruntergeladenen Entwurf in Ihrem E-Mail-Programm, prüfen und versenden Sie ihn.',
    'Abra el borrador descargado en su aplicación de correo para revisarlo y enviarlo.', 'Abra o rascunho baixado no aplicativo de e-mail para conferir e enviar.',
    'Откройте скачанный черновик в почтовой программе, проверьте и отправьте его.', 'Відкрийте завантажену чернетку в поштовій програмі, перевірте й надішліть її.',
    '请用邮件应用打开已下载的草稿，核对后发送。',
  ],
  saved: [
    'Email the saved text to our team.', 'Senden Sie den gespeicherten Text per E-Mail an unser Team.',
    'Envíe el texto guardado a nuestro equipo por correo.', 'Envie o texto salvo por e-mail à nossa equipe.',
    'Отправьте сохранённый текст нам по электронной почте.', 'Надішліть збережений текст нам електронною поштою.',
    '请将保存的询价文本通过邮件发给我们。',
  ],
};

export function engineeringMode(hash) {
  const fragment = hash.replace(/^#/, '');
  if (new URLSearchParams(fragment).get('mode') === 'quick-inquiry') return false;
  return fragment === 'engineering-rfq' || fragment.startsWith('replacement-') ||
    fragment === 'sensor-rfq-checklist' || !!new URLSearchParams(fragment).get('estimate')?.trim();
}

export function filesValid(files) {
  return files.every(file => types.has(extension(file.name))) &&
    files.reduce((total, file) => total + file.size, 0) <= maxBytes;
}

function download(name, content, type) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], {type}));
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

// Only bind a calculation to a product actually selected by the catalog.
export function calculationFor(search, hash, selected) {
  const id = new URLSearchParams(search).get('product');
  const text = new URLSearchParams(hash.slice(1)).get('estimate')?.trim();
  if (!id || selected !== id || id === 'other' || id.startsWith('family:') ||
      !text || text.length > 6000) return () => '';
  return (current, include = true) => include && current === id ? text : '';
}

function messageBody(form, productName, calculation) {
  const data = new FormData(form);
  const lines = [productName];
  for (const [name, value] of data) {
    if (['product','productCategory','requirements','drawings'].includes(name) || !value.trim()) continue;
    const label = form.elements[name].labels[0].firstChild.textContent.replace(/\s*\*$/, '');
    lines.push(label + ': ' + value.trim());
  }
  const title = form.querySelector('[data-quick-label]').textContent.replace(/\s*\*$/, '');
  const details = [calculation, data.get('requirements').trim()].filter(Boolean).join('\r\n\r\n');
  if (details) lines.push('', title, details);
  return lines.join('\r\n');
}

// Only the current product's controls belong to the form. Keep switched-out
// controls in memory for this visit, never in URLs or browser storage.
function productBrief(form, product) {
  const panel = form.querySelector('[data-product-brief]');
  if (!panel) return;
  const list = panel.querySelector('[data-brief-fields]');
  const generic = form.querySelector('.inquiry-specs');
  const excluded = form.querySelector('[data-brief-excluded]');
  const title = panel.querySelector('[data-brief-name]');
  const summary = panel.querySelector('details');
  const drafts = new Map();
  let current;
  function filled() {
    return Array.from(list.querySelectorAll('input')).some(input => input.value.trim());
  }
  function update(engineering) {
    const option = product.selectedOptions[0];
    const exact = option?.dataset.specs && product.value !== 'other' && !product.value.startsWith('family:');
    if (current !== product.value) {
      current = product.value;
      let fields = drafts.get(current);
      if (exact && !fields) {
        fields = option.dataset.specs.split(' · ').map((spec, index) => {
          const label = document.createElement('label');
          label.className = 'full';
          const input = document.createElement('input');
          input.name = 'spec-' + index;
          input.maxLength = 300;
          input.autocomplete = 'off';
          label.append(spec, input);
          return label;
        });
        drafts.set(current, fields);
      }
      list.replaceChildren(...(fields || []));
      title.textContent = exact ? option.text : '';
      summary.open = filled();
    }
    panel.disabled = panel.hidden = !engineering || !exact;
    excluded.hidden = engineering || !filled();
    // Retain any general specifications already entered before an exact selection.
    const hasGeneral = Array.from(generic.querySelectorAll('input')).some(input => input.value.trim());
    generic.disabled = generic.hidden = !engineering || (!!exact && !hasGeneral);
  }
  return { update, hasDetails: () => !panel.disabled && filled() };
}

export function setupInquiry(form, status) {
  const locale = ['en','de','es','pt-BR','ru','uk','zh-CN'].indexOf(document.documentElement.lang);
  const show = key => { status.textContent = messages[key][locale]; };
  const { product, requirements, drawings } = form.elements;
  const brief = productBrief(form, product);
  const choices = document.querySelector('.inquiry-choices');
  const picker = form.querySelector('[data-quote-picker]:not([hidden])');
  const label = form.querySelector('[data-quick-label]');
  const technical = label.textContent;
  const rows = requirements.rows;
  const hints = requirements.getAttribute('aria-describedby');
  const actions = [...form.querySelectorAll('button[type=submit],button:not([type])')];
  const email = form.querySelector('button[value=email]');
  const emailLabel = email.textContent;
  const secondary = form.querySelector('button[value=download],button[value=save]');

  const estimate = calculationFor(location.search, location.hash, product.value);
  const panel = form.querySelector('.inquiry-estimate');
  const include = panel?.querySelector('input');
  // Never attach a hidden calculation if the browser has an older cached form.
  const activeCalculation = () => include?.checked ? estimate(product.value) : '';
  const languages = document.querySelector('.languages[data-local-products]');
  const supported = new Set(languages?.dataset.localProducts.split(' '));
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const source = referrer?.origin === location.origin && referrer.pathname !== location.pathname
    ? referrer.pathname : '';
  let mode;
  function trackingContext() {
    return {
      language: document.documentElement.lang, rfq_mode: mode,
      has_estimate: activeCalculation() ? 1 : 0,
      ...(brief && { has_product_specs: brief.hasDetails() ? 1 : 0 }),
      ...(product.value && { product_id: product.value }),
      ...(source && { rfq_source_page: source }),
    };
  }
  function track(event, params = trackingContext()) {
    window.gtag?.('event', event, params);
  }
  function syncCalculation() {
    const calculation = activeCalculation();
    if (panel && !panel.hidden) {
      const matching = Boolean(estimate(product.value));
      panel.querySelector('[data-estimate-preview]').hidden = !matching;
      panel.querySelector('[role=status]').hidden = matching;
      include.disabled = !matching;
    }
    brief?.update(mode === 'engineering-rfq');
    requirements.required = !calculation && !brief?.hasDetails();
    const caption = mode === 'engineering-rfq' ? technical : label.dataset.quickLabel;
    label.textContent = !requirements.required ? caption.replace(/\s*\*$/, '') : caption;
    status.textContent = '';
    if (!languages) return;
    const available = supported.has(product.value);
    for (const link of languages.querySelectorAll('a')) {
      link.search = available ? new URLSearchParams({product:product.value}) : '';
      link.hash = available && calculation ? new URLSearchParams({estimate:calculation, mode}) : mode;
    }
  }
  if (panel && estimate(product.value)) {
    panel.querySelector('[data-estimate-text]').textContent = estimate(product.value);
    panel.hidden = false;
    include.addEventListener('change', syncCalculation);
  }
  product.addEventListener('change', syncCalculation);
  form.querySelector('[data-product-brief]')?.addEventListener('input', syncCalculation);

  function selectMode() {
    const engineering = engineeringMode(location.hash);
    for (const link of choices.querySelectorAll('a')) {
      if (link.id === (engineering ? 'engineering-rfq' : 'quick-inquiry')) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    }
    for (const block of document.querySelectorAll('[data-engineering]')) {
      block.hidden = !engineering;
      // Only active fields should be submitted or validated.
      if (block.tagName === 'FIELDSET') block.disabled = !engineering;
    }
    if (picker) {
      picker.hidden = picker.disabled = !engineering;
      product.required = !engineering;
      form.querySelector('[data-quote-product-fallback]').hidden = engineering;
    }
    form.elements.name.required = engineering;
    const previous = mode;
    mode = engineering ? 'engineering-rfq' : 'quick-inquiry';
    requirements.rows = engineering ? rows : 3;
    if (engineering && hints) requirements.setAttribute('aria-describedby', hints);
    else requirements.removeAttribute('aria-describedby');
    syncCalculation();
    if (previous && mode !== previous) track('rfq_mode_change');
  }

  choices.hidden = false;
  selectMode();
  track('rfq_view');
  // The English picker also changes the product through search buttons.
  function start(event) {
    if (event.type === 'input' && event.target.closest('[data-quote-picker]')) return;
    form.removeEventListener('input', start);
    product.removeEventListener('change', start);
    track('rfq_start');
  }
  form.addEventListener('input', start);
  product.addEventListener('change', start);
  if (['#quick-inquiry', '#engineering-rfq'].includes(location.hash)) {
    choices.scrollIntoView({behavior:'instant', block:'start'});
  }
  window.addEventListener('hashchange', selectMode);
  choices.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    selectMode();
    if (matchMedia('(max-width: 700px)').matches) {
      document.querySelector('.quote-fit')?.scrollIntoView({block:'start'});
    }
  });

  function updateFiles() {
    const attached = drawings.files.length > 0;
    email.textContent = attached ? drawings.dataset.draft : emailLabel;
    secondary.hidden = attached;
    status.textContent = '';
    if (!filesValid([...drawings.files])) show('files');
  }
  drawings.addEventListener('change', updateFiles);
  updateFiles();
  actions.forEach(button => { button.disabled = false; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const calculation = activeCalculation();
    if (!product.value || (!calculation && !brief?.hasDetails() && !requirements.value.trim()) || (form.elements.name.required && !form.elements.name.value.trim())) {
      show('invalid');
      return;
    }
    const channel = event.submitter?.value || 'email';
    const files = [...drawings.files];
    const name = product.selectedOptions[0].text;
    const subject = choices.querySelector('[aria-current] strong').textContent + ' - ' + name;
    const text = messageBody(form, name, calculation);
    const context = trackingContext();
    const recipient = form.dataset.email;
    const id = product.value.replace(/[^a-z0-9_-]/gi, '-');
    if (channel === 'whatsapp') {
      const url = new URL(form.dataset.whatsapp);
      url.searchParams.set('text', subject + '\n\n' + text.replaceAll('\r\n','\n'));
      if (url.href.length > 8000) return show('long');
      window.open(url.href, '_blank', 'noopener,noreferrer');
      track('rfq_whatsapp_open');
      return show('chat');
    }
    if (!filesValid(files)) return show('files');
    if (channel === 'save' && !files.length) {
      download('RFQ-' + id + '.txt', [subject,recipient,'',text].join('\r\n'), 'text/plain;charset=utf-8');
      track('rfq_download', { ...context, file_format: 'txt' });
      return show('saved');
    }
    if (channel === 'email' && !files.length) {
      const url = 'mailto:' + encodeURIComponent(recipient).replace('%40','@') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      if (url.length <= 2000) {
        track('rfq_email_draft_open', context);
        location.assign(url);
        return show('review');
      }
    }
    actions.forEach(button => { button.disabled = true; });
    try {
      const content = await draft(recipient, files, subject, text);
      download('RFQ-' + id + '.eml', content, 'message/rfc822');
      track('rfq_download', { ...context, file_format: 'eml' });
      show('download');
    } catch {
      show('failed');
    } finally {
      actions.forEach(button => { button.disabled = false; });
    }
  });
}
