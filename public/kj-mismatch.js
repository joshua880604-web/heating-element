import { referenceMillivolts as emf, referenceTemperatureC } from './thermocouple-reference.js';

// The extension pair matches the probe right up to the isothermal terminals.
// The controller adds CJC and inverts the signal using its own (wrong) type.
export function mismatch(probe, tip, reference) {
  if (!['K', 'J'].includes(probe)) throw new RangeError('Choose a Type K or J probe.');
  const input = probe === 'K' ? 'J' : 'K';
  const raw = emf(probe, tip) - emf(probe, reference);
  const correction = emf(input, reference);
  if (![raw, correction].every(Number.isFinite)) {
    throw new RangeError('Enter both temperatures within the NIST reference intervals. The terminal temperature must be valid for both types.');
  }
  const indicated = referenceTemperatureC(input, raw + correction);
  if (!Number.isFinite(indicated)) throw new RangeError('The compensated signal falls outside the Type ' + input + ' curve. No indication can be predicted.');
  return { input, raw, indicated, error: indicated - tip };
}

function setupMismatch(tool) {
  const [probe, tip, reference] = tool.querySelectorAll('select, input');
  const output = tool.querySelector('output');
  const format = (value, digits) => value.toFixed(digits).replace(/^-0(?=\.0+$)/, '0');
  function update() {
    try {
      const result = mismatch(probe.value, tip.valueAsNumber, reference.valueAsNumber);
      output.textContent = `Raw signal ${format(result.raw, 3)} mV. Type ${result.input} input would indicate ${format(result.indicated, 2)} °C. Error (indicated minus actual) ${format(result.error, 2)} °C.`;
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      output.textContent = error.message;
    }
  }
  tool.addEventListener('input', update);
  update();
  tool.hidden = false;
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-kj-mismatch]').forEach(setupMismatch);
