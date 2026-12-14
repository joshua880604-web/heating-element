// The build and the browser share the input definitions and calculator limits.
export const sizingTools = {
  pt1000: {
    product: 'pt1000-sensors',
    title: 'Two-wire Pt1000 cable length',
    button: 'Check cable length',
    fields: [
      ['temperature', 'Sensor temperature (°C)', 25, 0, 850],
      ['error', 'Allowed wiring error (°C)', 0.25, 0.001, 850],
      ['rate', 'One conductor at cable temperature (Ω/km)', 50, 0.001, 100000],
      ['contacts', 'Total connection resistance (Ω)', 0.1, 0, 10000],
      ['length', 'One-way cable length (m)', 10, 0, 100000],
    ],
    calculate: cableLength,
  },
  pad: {
    product: 'flexible-heaters',
    title: 'Flexible heater active area',
    button: 'Calculate density',
    fields: [
      ['length', 'Pad length (mm)', 120, 0.001, 50000],
      ['width', 'Pad width (mm)', 80, 0.001, 50000],
      ['border', 'Unheated border on each edge (mm)', 5, 0, 50000],
      ['excluded', 'Internal unheated area (mm²)', 600, 0, 2500000000],
      ['power', 'Power for this zone (W)', 18, 0.001, 1000000],
    ],
    calculate: padDensity,
  },
};

function cableLength({ temperature, error, rate, contacts, length }) {
  if (temperature + error > 850) throw new RangeError('Sensor temperature plus wiring error must be at most 850 °C for this curve.');
  // Nominal IEC 60751 Pt1000 R(T + error) − R(T), expanded to avoid cancellation.
  const budget = 1000 * error * (3.9083e-3 - 5.775e-7 * (2 * temperature + error));
  const loop = contacts + 2 * length * rate / 1000;
  const maxLength = Math.max(0, (budget - contacts) * 1000 / (2 * rate));
  const status = contacts > budget ? 'Connections alone exceed the allowance.'
    : loop > budget ? 'The run exceeds the wiring allowance.' : 'The run is within the wiring allowance.';
  const limit = contacts >= budget ? 'No allowance remains for cable.'
    : `Estimated one-way limit is ${format(maxLength)} m.`;
  return {
    budget, loop, maxLength,
    message: `Wiring allowance ≈ ${format(budget)} Ω. Leads and connections add ${format(loop)} Ω. ${status} ${limit}`,
    note: 'For two equal, uncompensated leads. Confirm the instrument and complete error budget.',
  };
}

function padDensity({ length, width, border, excluded, power }) {
  // Subtract in square micrometers to handle exact cutout boundaries.
  const innerLength = Math.round(length * 1000) - 2 * Math.round(border * 1000);
  const innerWidth = Math.round(width * 1000) - 2 * Math.round(border * 1000);
  if (innerLength <= 0 || innerWidth <= 0) throw new RangeError('The two borders must leave a positive length and width.');
  const heated = innerLength * innerWidth - Math.round(excluded * 1000) * 1000;
  if (heated <= 0) throw new RangeError('The internal exclusions must leave some active area inside the border.');
  const area = heated / 1e8;
  const density = power / area;
  return {
    area, density,
    message: `Active area is ${format(area)} cm². Average load is approximately ${format(density)} W/cm² (${format(density * 6.4516)} W/in²).`,
    note: 'Review the heater pattern, attachment and thermal limits separately.',
  };
}

const format = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 4 }).format;

export function evaluateSizing(tool, values) {
  const inputs = {};
  for (const [name, label, , min, max] of tool.fields) {
    const raw = values[name];
    const number = Number(raw);
    if (!/^(?:\d+|\d*\.\d{1,3})$/.test(raw) || number < min || number > max) {
      throw new RangeError(`Check ${label}. Use up to three decimal places within the field limits.`);
    }
    inputs[name] = number;
  }
  return tool.calculate(inputs);
}

function enableSizing(form) {
  const tool = sizingTools[form.dataset.sizing];
  const output = form.querySelector('output');
  const quote = form.querySelector('a');
  const base = quote.href;
  function clear() {
    output.textContent = '';
    quote.hidden = true;
    quote.href = base;
  }
  form.addEventListener('input', clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const values = Object.fromEntries(new FormData(form));
    try {
      const { message, note } = evaluateSizing(tool, values);
      const inputs = tool.fields.map(([name, label]) => `${label} = ${Number(values[name])}`);
      const estimate = [tool.title, ...inputs, message, note].join('\n');
      output.textContent = message;
      quote.href = base + '#' + new URLSearchParams({ estimate });
      quote.hidden = false;
    } catch (error) {
      output.textContent = error.message;
    }
  });
  form.hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-sizing]').forEach(enableSizing);
}
