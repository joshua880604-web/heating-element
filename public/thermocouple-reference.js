// NIST ITS-90 reference functions, Monograph 175. Coefficients are in descending order.
export const thermocoupleRangesC = { K: [-270, 1372], J: [-210, 1200] };

const typeKBelowZero = [
  -0.163226974860e-22, -0.198892668780e-19, -0.104516093650e-16,
  -0.310888728940e-14, -0.574103274280e-12, -0.675090591730e-10,
  -0.499048287770e-08, -0.328589067840e-06, 0.236223735980e-04,
  0.394501280250e-01, 0,
];
const typeKAboveZero = [
  -1.21047212750e-26, 9.71511471520e-23, -3.20207200030e-19,
  5.60750590590e-16, -5.60728448890e-13, 3.18409457190e-10,
  -9.94575928740e-8, 1.85587700320e-5, 3.89212049750e-2,
  -1.76004136860e-2,
];
const typeJTo760 = [
  1.56317256970e-23, -1.25383953360e-19, 2.09480906970e-16,
  -1.70529583370e-13, 1.32281952950e-10, -8.56810657200e-8,
  3.04758369300e-5, 5.03811878150e-2, 0,
];
const typeJAbove760 = [
  -3.06913690560e-13, 1.57208190040e-9, -3.18476867010e-6,
  3.17871039240e-3, -1.49761277860, 296.456256810,
];

function polynomial(coefficients, temperatureC) {
  return coefficients.reduce((value, coefficient) => value * temperatureC + coefficient, 0);
}

export function referenceMillivolts(type, temperatureC) {
  const [min, max] = thermocoupleRangesC[type] ?? [];
  if (!Number.isFinite(temperatureC) || min === undefined || temperatureC < min || temperatureC > max) return NaN;
  if (temperatureC === 0) return 0;
  if (type === 'J') return polynomial(temperatureC <= 760 ? typeJTo760 : typeJAbove760, temperatureC);
  if (temperatureC < 0) return polynomial(typeKBelowZero, temperatureC);
  return polynomial(typeKAboveZero, temperatureC)
    + 0.1185976 * Math.exp(-0.0001183432 * (temperatureC - 126.9686) ** 2);
}

// Only the user-facing converter can interpret a printed table endpoint.
// Leave the strict inverse untouched for CJC, simulations and error checks.
export function convertReading(type, reading, referenceC) {
  const printedMinimum = type === 'K' && referenceC === 0
    && reading === Number(referenceMillivolts('K', thermocoupleRangesC.K[0]).toFixed(3));
  return {
    temperature: printedMinimum ? thermocoupleRangesC.K[0]
      : referenceTemperatureC(type, reading + referenceMillivolts(type, referenceC)),
    printedMinimum,
  };
}

export function referenceTemperatureC(type, millivolts) {
  const range = thermocoupleRangesC[type];
  if (!range || !Number.isFinite(millivolts)) return NaN;
  let [lower, upper] = range;
  const lowMv = referenceMillivolts(type, lower);
  const highMv = referenceMillivolts(type, upper);
  const toleranceMv = 1e-10;
  if (millivolts < lowMv - toleranceMv || millivolts > highMv + toleranceMv) return NaN;
  if (millivolts <= lowMv) return lower;
  if (millivolts >= highMv) return upper;
  if (millivolts === 0) return 0;
  // Invert the same reference function used for the forward conversion.
  for (let i = 0; i < 48; i += 1) {
    const midpoint = (lower + upper) / 2;
    if (referenceMillivolts(type, midpoint) < millivolts) lower = midpoint;
    else upper = midpoint;
  }
  return (lower + upper) / 2;
}
