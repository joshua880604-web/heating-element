// Build and tests need the full registry. In the browser the static form tells us
// which modules to load. Only these explicit imports can be selected by the HTML.
const modules = {
  immersionChecks: () => import('./immersion-checks.js'),
  zoneAndContactChecks: () => import('./zone-and-contact-checks.js'),
  applianceChecks: () => import('./appliance-checks.js'),
  wellChecks: () => import('./well-checks.js'),
  vaporChecks: () => import('./vapor-checks.js'),
  kitchenChecks: () => import('./kitchen-checks.js'),
  waterChecks: () => import('./water-checks.js'),
  mountChecks: () => import('./mount-checks.js'),
  tankChecks: () => import('./tank-checks.js'),
  sheathChecks: () => import('./sheath-checks.js'),
  bathChecks: () => import('./bath-checks.js'),
  airChecks: () => import('./air-checks.js'),
  infraredChecks: () => import('./infrared-checks.js'),
  cartridgeChecks: () => import('./cartridge-checks.js'),
  insertChecks: () => import('./insert-checks.js'),
  bandChecks: () => import('./band-checks.js'),
  contactChecks: () => import('./contact-checks.js'),
  controllerChecks: () => import('./controller-checks.js'),
  powerReview: () => import('./power-review.js'),
  connectionChecks: () => import('./connection-checks.js'),
  thermowellChecks: () => import('./thermowell-checks.js'),
  sensorChecks: () => import('./sensor-checks.js'),
  purchaseChecks: () => import('./purchase-checks.js'),
  diagnosticChecks: () => import('./diagnostic-checks.js'),
  installationChecks: () => import('./installation-checks.js'),
  fieldChecks: () => import('./field-checks.js'),
  serviceChecks: () => import('./service-checks.js'),
  applicationChecks: () => import('./application-checks.js'),
  replacementChecks: () => import('./replacement-checks.js'),
  heaterDuty: () => import('./heater-duty.js'),
  heaterFit: () => import('./heater-fit.js'),
  controlChecks: () => import('./control-checks.js'),
  ntcChecks: () => import('./ntc-checks.js'),
  wireChecks: () => import('./wire-checks.js'),
  rtdChecks: () => import('./rtd-checks.js'),
  heaterSelectionTools: () => import('./heater-selection.js'),
  coreChecks: () => import('./core-checks.js'),
  thermocoupleChecks: () => import('./thermocouple-checks.js'),
  processChecks: () => import('./process-checks.js'),
};

const forms = typeof document === 'undefined' ? null : [...document.querySelectorAll('[data-sizing]')];
// Cached markup from before group selection must still work.
const groups = !forms || forms.some(form => !Object.hasOwn(modules, form.dataset.sizingGroup))
  ? Object.keys(modules) : [...new Set(forms.map(form => form.dataset.sizingGroup))];
export const sizingTools = {};
export const sizingGroups = {};
const loaded = await Promise.all(groups.map(group => modules[group]()));
for (const [index, group] of groups.entries()) {
  for (const [key, tool] of Object.entries(loaded[index][group])) {
    if (Object.hasOwn(sizingTools, key)) throw new Error('Duplicate calculator ' + key);
    sizingTools[key] = tool;
    sizingGroups[key] = group;
  }
}

export function evaluateSizing(tool, values) {
  const inputs = {};
  for (const [name, label, , min, max] of tool.fields) {
    const raw = values[name];
    if (tool.optional?.includes(name) && (raw === '' || raw == null)) continue;
    const number = Number(raw);
    if (!/^-?(?:\d+|\d*\.\d{1,3})$/.test(raw) || number < min || number > max) {
      throw new RangeError(`Check ${label}. Use up to three decimal places within the field limits.`);
    }
    inputs[name] = number;
  }
  return tool.calculate(inputs);
}

// Copy on request only. The destination keeps its independent inputs and
// must be checked again, so a previous RFQ cannot contain a stale result.
function transferButton(form) {
  const key = form.dataset.sizing;
  const targets = { stripGrowth: 'stripTravel', uBend: 'sheathLength', bandLayout: 'bandNetArea' };
  if (!Object.hasOwn(targets, key)) return;
  const slot = key === 'stripGrowth';
  const target = document.querySelector(`[data-sizing="${targets[key]}"]`);
  if (!target) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button button-secondary sizing-transfer';
  button.hidden = true;
  form.append(button);
  return {
    clear() { button.hidden = true; },
    prepare(result, values) {
      if (key === 'bandLayout') {
        // The opening width does not define the area that the winding must avoid.
        button.textContent = `Use Ø${values.diameter} mm in the active area check`;
        button.hidden = false;
        button.onclick = () => {
          target.elements.namedItem('diameter').value = values.diameter;
          target.dispatchEvent(new Event('input', { bubbles: true }));
          target.elements.namedItem('extra').focus({ preventScroll: true });
          target.scrollIntoView({ block: 'center' });
        };
        return;
      }
      const direction = result.relative > 0 ? 'away' : 'toward';
      const length = slot ? null : Math.floor((result.newActive ?? result.active) * 1000) / 1000;
      if (slot ? !result.relative || result.travel > 10000 : !length) return;
      button.hidden = false;
      button.textContent = slot
        ? `Use ${result.travel} mm ${direction} in slot check`
        : `Check ${result.newActive ? 'replacement' : 'original'} length against limit`;
      button.onclick = () => {
        const copy = slot ? { [direction]: result.travel }
          : { watts: values.watts, diameter: values.diameter, available: length, limit: '' };
        for (const [name, value] of Object.entries(copy)) target.elements.namedItem(name).value = value;
        target.dispatchEvent(new Event('input', { bubbles: true }));
        target.elements.namedItem(slot ? direction : 'limit').focus({ preventScroll: true });
        target.scrollIntoView({ block: 'center' });
      };
    },
  };
}

function enableSizing(form) {
  const tool = sizingTools[form.dataset.sizing];
  const output = form.querySelector('output');
  const quote = form.querySelector('a');
  const base = quote.href;
  const guidance = form.querySelector('.sizing-note');
  const examples = document.querySelector(`[data-order-tool="${form.dataset.sizing}"]`);
  const presets = [];
  const transfer = transferButton(form);
  const condition = tool.conditions && form.elements.namedItem('condition');
  if (condition) {
    const dimensions = new Map();
    let active = condition.value;
    condition.addEventListener('change', () => {
      clear();
      const fields = tool.fields.map(([name]) => form.elements.namedItem(name));
      dimensions.set(active, fields.map(field => field.value));
      active = condition.value;
      const saved = dimensions.get(active);
      fields.forEach((field, i) => { field.value = saved?.[i] ?? ''; });
    });
    form.addEventListener('reset', () => {
      dimensions.clear();
      active = tool.conditions[0];
    });
  }
  if (tool.channelOptions) {
    const defaults = Object.fromEntries(tool.fields.map(([name,,value]) => [name, value]));
    for (const button of form.querySelectorAll('[data-logger-channels]')) {
      const channels = Number(button.dataset.loggerChannels);
      presets.push({...defaults, channels});
      button.addEventListener('click', () => {
        clear();
        form.elements.namedItem('channels').value = channels;
        form.requestSubmit();
      });
    }
  }
  if (examples) {
    for (const button of examples.querySelectorAll('[data-order-values]')) {
      const values = JSON.parse(button.dataset.orderValues);
      presets.push(values);
      button.addEventListener('click', () => {
        clear();
        for (const [name] of tool.fields) form.elements.namedItem(name).value = values[name];
        form.requestSubmit();
        output.tabIndex = -1;
        output.focus({ preventScroll: true });
        output.scrollIntoView({ block: 'center' });
      });
    }
    examples.hidden = false;
  }
  function clear() {
    output.textContent = '';
    transfer?.clear();
    if (guidance) {
      guidance.hidden = true;
      guidance.textContent = '';
    }
    quote.hidden = true;
    quote.href = base;
  }
  // The chart diameter applies only to a specific standoff and optical model.
  if (form.dataset.sizing === 'pyrometerTarget') {
    const chart = form.elements.namedItem('chart');
    form.addEventListener('input', event => {
      if (chart && Number(chart.value) > 0 && ['distance', 'ratio'].includes(event.target.name)) {
        chart.value = '';
      }
    });
  }
  form.addEventListener('input', clear);
  form.addEventListener('reset', clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const values = Object.fromEntries(new FormData(form));
    try {
      const result = evaluateSizing(tool, values);
      const { message, note } = result;
      if (transfer) transfer.prepare(result, values);
      const inputs = tool.fields.map(([name, label]) => `${label} = ${values[name] === '' || values[name] == null ? 'unconfirmed' : Number(values[name])}`);
      if (tool.conditions?.includes(values.condition)) inputs.unshift(`Drawing condition = ${values.condition}`);
      const unchanged = tool.fields.every(([name, , initial]) => initial === '' ? values[name] === '' : values[name] !== '' && Number(values[name]) === Number(initial));
      const isExample = unchanged || presets.some(preset =>
        tool.fields.every(([name]) => Number(values[name]) === preset[name]));
      const context = guidance && isExample ? 'Example inputs unchanged. Confirm these values before ordering. ' + note : note;
      const estimate = [tool.title, ...inputs, message, context].join('\n');
      if (guidance) {
        guidance.textContent = context;
        guidance.hidden = false;
      }
      output.textContent = message;
      quote.href = base + '#' + new URLSearchParams({ estimate });
      quote.hidden = false;
    } catch (error) {
      output.textContent = error.message;
    }
  });
  form.hidden = false;
}

forms?.forEach(enableSizing);
