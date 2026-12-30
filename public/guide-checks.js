// Each exported check returns display text, or an error that clears the RFQ link.
// Carry the user's original inputs and units, never rounded intermediate values.
const positive = x => Number.isFinite(x) && x > 0;
const nonnegative = x => Number.isFinite(x) && x >= 0;
const fmt = (x, digits = 4) => x && (Math.abs(x) < 10 ** -digits || Math.abs(x) >= 1e7)
  ? x.toExponential(4) : String(Number(x.toFixed(digits)));
const error = message => ({ error: message });
const result = (message, inputs) => ({ message, estimate: inputs + '\n' + message });

export function flow({ flow, pipe, tip, density, viscosity }) {
  if (![flow, pipe, tip, density, viscosity].every(positive) || tip >= pipe)
    return error('Use positive inputs and a tip diameter smaller than the pipe ID.');
  const velocity = (flow / 3600) / (Math.PI * (pipe / 2000) ** 2);
  // tip in mm and viscosity in mPa·s both carry a factor of 10^-3.
  const re = density * velocity * tip / viscosity;
  if (![velocity, re].every(positive)) return error('Check flow, dimensions and fluid properties.');
  return result(`Mean pipe velocity ${fmt(velocity)} m/s\nRe based on tip diameter ≈ ${fmt(re, 0)}\nFor crossflow review only. Verify local velocity, unsupported length and vibration separately.`,
    `Thermowell review: actual ${flow} m³/h, pipe ID ${pipe} mm, tip OD ${tip} mm, density ${density} kg/m³, dynamic viscosity ${viscosity} mPa·s.`);
}

const perInch = 2.54 ** 2;
const loading = q => `${fmt(q, 2)} W/cm² (${fmt(q * perInch, 2)} W/in²)`;
function group(data, id) {
  const [n, p, d, l] = ['count', 'power', 'diameter', 'length'].map(key => data[key + id]);
  if (!Number.isSafeInteger(n) || ![n,p,d,l].every(positive)) return null;
  const area = n * Math.PI * d * l / 100;
  const watts = p * n;
  const q = watts / area;
  if (![area, watts, q, q * perInch].every(positive)) return null;
  return { area, watts, q, description: `Group ${id}: ${n} × ${p} W, each Ø${d} mm × ${l} mm heated` };
}

export function zones(data) {
  const a = group(data, 'A'), b = group(data, 'B');
  if (!a || !b) return error('Enter positive dimensions and watts per tube, with whole tube counts of one or more.');
  const power = a.watts + b.watts;
  const area = a.area + b.area;
  const q = power / area;
  if (![q, q * perInch].every(positive)) return error('Check the power and active area totals.');
  return result(`A   ${loading(a.q)}\nB   ${loading(b.q)}\nCombined   ${fmt(power)} W / ${fmt(area, 2)} cm² = ${loading(q)}\nCheck each group against its own heat removal conditions.`,
    [a.description, b.description].join('\n'));
}

export function pad({power, width, length, excluded}) {
  const area = width * length / 100 - excluded;
  const q = power / area;
  if (![power, width, length, area, q, q * perInch].every(positive) || !nonnegative(excluded))
    return error('Enter positive watts and dimensions. Exclude zero or more cm², less than the full footprint.');
  return result(`Active footprint ${fmt(area)} cm²\nAverage ${loading(q)}\nConfirm contact near cutouts and the maximum local temperature.`,
    `Flexible heater: ${power} W, ${width} × ${length} mm, ${excluded} cm² excluded on one face.`);
}

export function units({value, unit}) {
  const inches = unit === 'W/in²';
  const converted = inches ? value / perInch : value * perInch;
  if (!positive(value) || !positive(converted) || (!inches && unit !== 'W/cm²'))
    return error('Enter a positive surface loading with its area unit.');
  return { message: `${value} ${unit} ≈ ${fmt(converted, 6)} ${inches ? 'W/cm²' : 'W/in²'} on the same active surface.` };
}

// Limit the positional comparisons to thousandths of a mm to compare the
// entered decimal boundaries exactly, including endpoints shared by two bands.
function microns(x) {
  const n = Math.round(x * 1000);
  return Number.isSafeInteger(n) && n / 1000 === x && Math.abs(n) <= Number.MAX_SAFE_INTEGER / 10 ? n : NaN;
}
export function depth(data) {
  const [r, dr, w, dw, s, ds, lo, hi] = ['reach','reachTol','wall','wallTol','offset','offsetTol','min','max'].map(k => microns(data[k]));
  if (![r,dr,w,dw,s,ds,lo,hi].every(nonnegative) || r <= dr || w < dw || s < ds || lo > hi || r - dr < s + ds)
    return error('Use nonnegative dimensions with up to 3 decimals. Check the tolerances, setback and target order.');
  const position = r - w - s;
  const spread = dr + dw + ds;
  const lower = position - spread, upper = position + spread;
  const notes = [];
  if (lower <= 0) notes.push('The junction can stay at or behind the wall.');
  if (lower < lo) notes.push(`Short by up to ${(lo - lower) / 1000} mm.`);
  if (upper > hi) notes.push(`Beyond target by up to ${(upper - hi) / 1000} mm.`);
  return result(`Junction past wall ${position / 1000} mm · Range ${lower / 1000} to ${upper / 1000} mm\n${notes.join(' ') || 'Full interval within the specified band.'}\nLongest tip projection ${(r + dr - w + dw) / 1000} mm. Check physical clearance and thermal response.`,
    `Thermocouple installation (mm): reach ${data.reach} ± ${data.reachTol}, wall ${data.wall} ± ${data.wallTol}, setback ${data.offset} ± ${data.offsetTol}, junction target ${data.min} to ${data.max}.`);
}

export function fitting({probe, tol, grip, unit, port, body, material, adjust, temperature, pressure}) {
  if (!positive(probe) || !nonnegative(tol) || tol >= probe || !positive(grip) ||
      !['in','mm'].includes(unit) || (pressure != null && !positive(pressure)) ||
      (temperature != null && (!Number.isFinite(temperature) || temperature <= -273.15)))
    return error('Check the OD, tolerance and ferrule size. Use positive absolute pressure and a temperature above absolute zero or leave service fields blank.');
  const nominal = unit === 'in' ? grip * 25.4 : grip;
  if (!positive(nominal) || !positive(probe + tol)) return error('Check dimensional units.');
  const diff = Math.abs(nominal - probe);
  const same = diff <= 4 * Number.EPSILON * Math.max(nominal, probe);
  const thread = [port, body].includes('Other / unknown') ? 'Obtain both complete thread codes.'
    : port === body ? 'Thread labels agree. Check the mating seal and engagement.' : 'Thread designations differ. Verify the port drawing before ordering.';
  const service = [
    temperature == null && 'temperature', pressure == null && 'absolute pressure',
    ['Other','Unknown'].includes(material) && 'ferrule grade', adjust === 'Unknown' && 'adjustment need',
  ].filter(Boolean);
  const report = [
    `Sheath ${fmt(probe - tol, 6)} to ${fmt(probe + tol, 6)} mm · Ferrule nominal ${fmt(nominal, 6)} mm`,
    same ? 'Nominal sizes agree. Check the permitted sheath OD range.' : `Nominal sizes differ by ${fmt(diff, 6)} mm. Obtain a specified grip for this sheath.`,
    thread, adjust === 'Yes' && 'Request explicit approval for repositioning after tightening.',
    service.length && 'Still needed: ' + service.join(', ') + '.',
    'Verify the complete assembly at service conditions. No seal or pressure approval.',
  ].filter(Boolean);
  return result(report.join('\n'), `Probe ${probe} ± ${tol} mm, ${grip} ${unit} ${material} ferrule. Port ${port}, fitting ${body}. Reposition: ${adjust}. Temperature: ${temperature == null ? 'unknown' : temperature + ' °C'}. Pressure: ${pressure == null ? 'unknown' : pressure + ' bar abs'}.`);
}

const checks = { flow, zones, pad, units, depth, fitting };
function connect(form) {
  const output = form.querySelector('output');
  const link = form.querySelector('a');
  const fields = [...form.querySelectorAll('input, select')];
  const update = () => {
    const values = Object.fromEntries(fields.map(el => [el.name,
      el.type !== 'number' ? el.value : (!el.required && !el.value && !el.validity.badInput ? null : el.valueAsNumber)]));
    const check = checks[form.dataset.guideCheck](values);
    output.textContent = check.error || check.message;
    if (link) {
      link.hidden = !check.estimate;
      const unchanged = fields.every(el => el.value === (el.tagName === 'SELECT' ? el.options[0].value : el.defaultValue));
      const note = unchanged ? 'Guide example. Confirm inputs for the application.\n' : 'Guide calculation. Verify all entries, including any example values left in place.\n';
      link.hash = check.estimate ? new URLSearchParams({estimate: note + check.estimate}).toString() : 'engineering-rfq';
    }
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  form.addEventListener('reset', () => setTimeout(update, 0));
  window.addEventListener('pageshow', update);
  update();
  form.hidden = false;
}
if (typeof document !== 'undefined') document.querySelectorAll('[data-guide-check]').forEach(connect);
