import { referenceMillivolts, referenceTemperatureC } from './thermocouple-reference.js';

// Both alloy-to-copper transitions must be at the same temperature.
export function junctionError(type, rawMv, terminalC, sensorC) {
  if (type !== 'K' && type !== 'J') throw new RangeError('Choose Type K or J.');
  const correction = referenceMillivolts(type, terminalC);
  const applied = referenceMillivolts(type, sensorC);
  if (![rawMv, correction, applied].every(Number.isFinite)) {
    throw new RangeError('Check the raw signal and both reference temperatures against the selected curve.');
  }
  const correctedMv = rawMv + correction;
  const tip = referenceTemperatureC(type, correctedMv);
  const display = referenceTemperatureC(type, rawMv + applied);
  if (!Number.isFinite(tip) || !Number.isFinite(display)) {
    throw new RangeError('The compensated signal is outside the selected curve. Check polarity, units and whether compensation was already applied.');
  }
  // Hold the actual transitions fixed for the two hypothetical faults.
  // Either fault can exceed the curve even when the measured case is valid.
  const missing = referenceTemperatureC(type, rawMv);
  const doubled = referenceTemperatureC(type, correctedMv + correction);
  return { correction, correctedMv, tip, display, error: display - tip, missing, doubled };
}
