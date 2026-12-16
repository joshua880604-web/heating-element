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
