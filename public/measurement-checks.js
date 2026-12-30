// IEC 60584-1:2013. Each base-metal row gives minimum and maximum °C,
// fixed tolerance in °C and the coefficient applied to |t| in °C.
export const thermocoupleToleranceBands = {
  K: [[-40, 1000, 1.5, 0.004], [-40, 1200, 2.5, 0.0075], [-200, 40, 2.5, 0.015]],
  J: [[-40, 750, 1.5, 0.004], [-40, 750, 2.5, 0.0075]],
  T: [[-40, 350, 0.5, 0.004], [-40, 350, 1, 0.0075], [-200, 40, 1, 0.015]],
  E: [[-40, 800, 1.5, 0.004], [-40, 900, 2.5, 0.0075], [-200, 40, 2.5, 0.015]],
  N: [[-40, 1000, 1.5, 0.004], [-40, 1200, 2.5, 0.0075], [-200, 40, 2.5, 0.015]],
};

const platinum = [[0, 1600, 1, 0.003, 1100], [0, 1600, 1.5, 0.0025]];
export const iecClasses = {
  ...thermocoupleToleranceBands,
  R: platinum,
  S: platinum,
  B: [null, [600, 1700, 0, 0.0025], [600, 1700, 4, 0.005]],
};

export function iecTolerance(type, grade, temperature) {
  const rule = Object.hasOwn(iecClasses, type) && Number.isInteger(grade) && iecClasses[type][grade - 1];
  if (!rule) throw new RangeError('This type has no such IEC class in the table. Select an assigned class.');
  const [min, max, fixed, factor, threshold] = rule;
  if (!Number.isFinite(temperature) || temperature < min || temperature > max) {
    throw new RangeError(`Type ${type} Class ${grade} covers ${min} to ${max} °C. Check the ordered interval.`);
  }
  // R/S Class 1 adds a term above 1100 °C instead of taking a maximum.
  return threshold === undefined
    ? Math.max(fixed, factor * Math.abs(temperature))
    : fixed + factor * Math.max(0, temperature - threshold);
}

// Bounds refer to indicated temperature at the same operating point. Keep
// seven decimal places for a 0.001 °C input times an IEC coefficient.
export function channelBudget(conductor, target, extension, instrument, separateCjc = 0) {
  if (![conductor, target, extension, instrument, separateCjc].every(n => Number.isFinite(n) && n >= 0)
      || target === 0) throw new RangeError('Enter a positive channel limit and nonnegative bounds for all applicable components.');
  const total = Number((conductor + extension + instrument + separateCjc).toFixed(7));
  if (!Number.isFinite(total)) throw new RangeError('Check the units of the component bounds.');
  return { total, remaining: Number((target - total).toFixed(7)) };
}

// Compare initial sensor limits at one operating point. The peak is a
// separate range check. Neither number establishes installed accuracy.
export function sensorScreen(input, point, peak, budget) {
  if (!['both', 'pt100', 'k', 'other'].includes(input) ||
      ![point, peak, budget].every(Number.isFinite) || point < -273.15 || peak < point ||
      peak > 10000 || budget <= 0 || budget > 10000 ||
      [point, peak, budget].some(v => Math.round(v * 1000) / 1000 !== v)) {
    throw new RangeError('Check the temperatures and positive error allowance. The peak must be at least the operating temperature.');
  }
  const options = [
    { id: 'pt100', name: 'Wire-wound Pt100 Class A', min: -100, max: 450,
      tolerance: () => 0.15 + 0.002 * Math.abs(point) },
    { id: 'k', name: 'Type K Class 1', min: -40, max: 1000,
      tolerance: () => iecTolerance('K', 1, point) },
  ];
  return options.map(({ id, name, min, max, tolerance }) => {
    if (input !== 'both' && input !== id) return { id, name, reason: 'Input support unconfirmed.' };
    if (point < min || peak > max) return { id, name, reason: `Outside the ${min} to ${max} °C class interval. Check another construction or grade.` };
    // Millidegree inputs and the two slopes need up to six decimal places.
    const limit = Math.round(tolerance() * 1e6);
    return { id, name, limit: limit / 1e6, remaining: (Math.round(budget * 1e6) - limit) / 1e6 };
  });
}

export function calibrationCheck(reference, indicated, tolerance, uncertainty) {
  const values = [reference, indicated, tolerance, uncertainty];
  if (!values.every(v => Number.isFinite(v) && Math.abs(v) <= 10000 && Math.round(v * 1000) / 1000 === v)
      || Math.min(reference, indicated) < -273.15 || tolerance <= 0 || uncertainty < 0) {
    throw new RangeError('Check the readings and limits. Use up to three decimals, a positive tolerance and a nonnegative uncertainty.');
  }
  // Compare integer millidegrees at the inclusive acceptance boundary.
  const [ref, reading, limit, expanded] = values.map(v => Math.round(v * 1000));
  const error = reading - ref;
  const margin = limit - expanded - Math.abs(error);
  return { error: error / 1000, correction: (ref - reading) / 1000, margin: margin / 1000 };
}
