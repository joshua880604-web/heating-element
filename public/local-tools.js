import { referenceMillivolts } from './thermocouple-reference.js';
import { pt100Ohms } from './rtd-checks.js';

export function readDecimal(raw) {
  const text = raw.trim();
  if (!/^-?(?:\d+|\d*[.,]\d{1,3})$/.test(text)) throw new RangeError();
  return Number(text.replace(',', '.'));
}

const positive = v => v > 0 ? v : NaN;
const diff = (a, b) => (Math.round(a * 1000) - Math.round(b * 1000)) / 1000;
// Inputs have at most three decimal places. Subtract in 10⁻⁸ cm² units
// so an entirely unheated face cannot leave a phantom positive area.
function activeArea(length, width, excluded) {
  const scaled = n => BigInt(Math.round(n * 1000));
  return Number(scaled(length) * scaled(width) - scaled(excluded) * 100000n) / 1e8;
}
const formulas = {
  surface: (p, d, l) => p * 100 / (Math.PI * d * l),
  band: (p, d, w, g) => p * 100 / positive((Math.PI * d - g) * w),
  flat: (p, l, w, a) => p / positive(activeArea(l, w, a)),
  air: (q, rho, dt) => q * rho * 1.005 * dt / 3600,
  flow: (q, rho, cp, dt) => q * rho * cp * dt / 60,
  batch: (m, start, end, t) => m * 4.18 * positive(end - start) / (t * 60),
  mass: (m, cp, rise, t) => m * cp * rise / (t * 60),
  electric: (u, p) => p / u,
  energy: (p, t) => p * t / 60000,
  K: (hot, ref) => referenceMillivolts('K', hot) - referenceMillivolts('K', ref),
  J: (hot, ref) => referenceMillivolts('J', hot) - referenceMillivolts('J', ref),
  pt100: pt100Ohms,
  pt1000: t => pt100Ohms(t) * 10,
  error: (ref, sensor) => diff(sensor, ref),
  drift: (first, ref1, last, ref2) => diff(diff(last, ref2), diff(first, ref1)),
  reach: (l, s, a) => a > l ? NaN : diff(diff(l, s), a),
  well: (l, s, d) => diff(d, diff(l, s)),
  peak: (target, peak, allowed) => diff(allowed, Math.max(0, diff(peak, target))),
};

export function localizedResult(key, values, locale) {
  if (!Object.hasOwn(formulas, key) || !values.every(Number.isFinite)) throw new RangeError();
  const answer = formulas[key](...values);
  if (!Number.isFinite(answer)) throw new RangeError();
  // Remove binary noise at decimal ties (e.g. 138.50549999999998 Ω).
  // Keep the unrounded answer for calculations and tiny values for scientific display.
  const display = Number(answer.toPrecision(15));
  const formatted = new Intl.NumberFormat(locale, {
    useGrouping: false, maximumFractionDigits: 3,
    ...(answer !== 0 && Math.abs(answer) < 0.001 ? { notation: 'scientific', maximumSignificantDigits: 4 } : {}),
  }).format(display === 0 ? 0 : display)
    // Ukrainian Intl may use Cyrillic Е. Keep engineering exports interoperable.
    .replace('\u0415', 'E');
  return { answer, formatted };
}
