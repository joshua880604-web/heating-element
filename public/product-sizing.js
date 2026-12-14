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
  fanPressure: {
    product: 'fan-assisted-inline-duct-heaters',
    title: 'Fan pressure at the target flow',
    button: 'Check pressure',
    fields: [
      ['flow', 'Target airflow (m³/h)', 600, 0.001, 10000000],
      ['available', 'Fan static pressure at this flow (Pa)', 320, 0, 100000],
      ['heater', 'Heater pressure drop (Pa)', 100, 0, 100000],
      ['other', 'Other losses excluding filter and heater (Pa)', 110, 0, 100000],
      ['clean', 'Clean filter drop (Pa)', 40, 0, 100000],
      ['loaded', 'Final filter drop (Pa)', 140, 0, 100000],
    ],
    calculate: fanPressure,
  },
  conditioner: {
    product: 'thermocouple-signal-conditioners',
    title: 'Conditioner and PLC scaling',
    button: 'Check scaling',
    fields: [
      ['low', 'Conditioner lower endpoint (°C)', -50, -273.15, 3000],
      ['high', 'Conditioner upper endpoint (°C)', 350, -273.15, 3000],
      ['plcLow', 'PLC lower endpoint (°C)', 0, -273.15, 3000],
      ['plcHigh', 'PLC upper endpoint (°C)', 400, -273.15, 3000],
      ['temperature', 'Conditioner reading (°C)', 150, -273.15, 3000],
    ],
    calculate: conditioner,
  },
};

// Compare in millipascals so decimal inputs cannot produce a spurious shortfall.
function fanPressure({ flow, available, heater, other, clean, loaded }) {
  if (loaded < clean) throw new RangeError('Final filter drop must be at least the clean drop at the same airflow.');
  const milli = value => Math.round(value * 1000);
  const fixed = milli(heater) + milli(other);
  function point(filter) {
    const total = fixed + milli(filter);
    const margin = (milli(available) - total) / 1000;
    const status = margin === 0 ? 'zero margin'
      : margin < 0 ? `${-margin} Pa shortfall` : `${margin} Pa reserve`;
    return { total: total / 1000, margin, label: `${total / 1000} Pa required, ${status}` };
  }
  const start = point(clean);
  const end = point(loaded);
  return {
    start, end,
    message: `At ${flow} m³/h with a clean filter, ${start.label}. At final filter drop, ${end.label}.`,
    note: 'Verify the installed fan curve, minimum flow and heater controls separately.',
  };
}

function conditioner({ low, high, plcLow, plcHigh, temperature }) {
  if (high <= low || plcHigh <= plcLow) throw new RangeError('Each upper endpoint must exceed its lower endpoint.');
  if (temperature < low || temperature > high) throw new RangeError('Enter a reading within the conditioner span. Check out-of-range behavior in the instrument manual.');
  const fraction = (temperature - low) / (high - low);
  const current = 4 + 16 * fraction;
  const voltage = 10 * fraction;
  const indicated = plcLow + (plcHigh - plcLow) * fraction;
  const offset = indicated - temperature;
  const display = value => Number(value.toFixed(4));
  const agreement = low === plcLow && high === plcHigh ? 'The configured endpoints match.'
    : 'The configured endpoints differ. Check both ends even if this reading agrees.';
  return {
    current, voltage, indicated, offset,
    message: `Ideal output is ${display(current)} mA on 4–20 mA or ${display(voltage)} V on 0–10 V. PLC display ≈ ${display(indicated)} °C. PLC minus conditioner ≈ ${display(offset)} °C. ${agreement}`,
    note: 'Assumes a temperature-linear output. Confirm the selected electrical signal and receiving input.',
  };
}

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
    if (!/^-?(?:\d+|\d*\.\d{1,3})$/.test(raw) || number < min || number > max) {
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
