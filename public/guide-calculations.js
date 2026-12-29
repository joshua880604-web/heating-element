import { pt100Degrees, pt100Ohms } from './rtd-checks.js';

const positive = n => Number.isFinite(n) && n > 0;
const nonnegative = n => Number.isFinite(n) && n >= 0;
const scaleError = 'Check the scale and units of the entered values.';

export function heaterOhms({ voltage, watts, connection = 'single', measured = null }) {
  if (!['single', 'star', 'delta'].includes(connection) || !positive(voltage) || !positive(watts)) {
    throw new RangeError('Check the circuit and enter positive rated voltage and power.');
  }
  if (measured !== null && !nonnegative(measured)) {
    throw new RangeError('Use a nonnegative resistance in ohms. Leave the reading blank for an open circuit.');
  }
  // For equal branches and total bank watts, Y has two branches in series
  // between lines. Delta has one branch in parallel with two in series.
  const base = voltage ** 2 / watts;
  const branch = connection === 'delta' ? 3 * base : base;
  const pair = connection === 'single' ? base : 2 * base;
  if (!positive(branch) || !positive(pair)) throw new RangeError(scaleError);
  if (measured === null) return { branch, pair };
  const difference = measured - pair;
  const percent = difference / pair * 100;
  if (!Number.isFinite(percent)) throw new RangeError(scaleError);
  return { branch, pair, difference, percent };
}

export function compareRtdLeads({ temperature, loop, budget = null }) {
  if (!nonnegative(loop)) throw new RangeError('Enter the combined resistance of both leads and contacts in ohms.');
  const sensor = pt100Ohms(temperature);
  if (budget !== null && (!positive(budget) || temperature + budget > 850)) {
    throw new RangeError('Use a positive lead error allowance that stays within the 850 °C curve limit, or leave it blank.');
  }
  const maximum = pt100Ohms(850);
  function reading(scale) {
    const resistance = scale * sensor + loop;
    const normalized = resistance / scale;
    // The Pt100 can be overrange while the Pt1000 still has a valid reading.
    if (resistance > maximum * scale) return { resistance, overrange: true };
    const indicated = loop === 0 ? temperature : pt100Degrees(Math.min(normalized, maximum));
    const result = { resistance, indicated, error: indicated - temperature };
    if (budget !== null) {
      const maxLoop = scale * (pt100Ohms(temperature + budget) - sensor);
      result.maxLoop = maxLoop;
      // Compare before display rounding, allowing for subtraction at the curve boundary.
      result.within = loop <= maxLoop + 4 * Number.EPSILON * resistance;
    }
    return result;
  }
  const pt100 = reading(1);
  const pt1000 = reading(10);
  if (pt1000.overrange) throw new RangeError('Both readings exceed the nominal 850 °C curve. Check the loop and temperature.');
  return { pt100, pt1000 };
}

export const litersPerUsGallon = 3.785411784;

export function waterLoad({ mode, volume, gallons = false, start, target, fahrenheit = false,
  amount, loss = 0, capacity = 0 }) {
  if (!['power', 'time'].includes(mode) || !positive(volume) || !positive(amount)) {
    throw new RangeError('Enter a positive water volume and heat-up time or power.');
  }
  const [freezing, boiling, unit] = fahrenheit ? [32, 212, '°F'] : [0, 100, '°C'];
  if (!Number.isFinite(start) || !Number.isFinite(target) || start < freezing || target >= boiling || target <= start) {
    throw new RangeError(`Use a starting temperature of at least ${freezing} ${unit} and a higher target below ${boiling} ${unit}.`);
  }
  if (!nonnegative(loss) || !nonnegative(capacity)) {
    throw new RangeError('Heat loss and tank heat capacity must be zero or greater.');
  }
  const liters = volume * (gallons ? litersPerUsGallon : 1);
  const rise = (target - start) * (fahrenheit ? 5 / 9 : 1);
  const waterKj = liters * 4.186 * rise; // 1 kg/L of liquid water
  const tankKj = capacity * rise;
  const energy = waterKj + tankKj;
  const ideal = waterKj / 60 / amount;
  const netKw = mode === 'power' ? energy / 60 / amount : amount - loss;
  if (netKw <= 0 && mode === 'time') {
    throw new RangeError('Available power must exceed the average heat loss. This model has no net power for warm-up.');
  }
  const power = mode === 'power' ? netKw + loss : amount;
  const minutes = mode === 'time' ? energy / netKw / 60 : amount;
  if (![waterKj, ideal, netKw, power * 1000, minutes].every(positive)) throw new RangeError(scaleError);
  return { waterKj, tankKj, ideal, netKw, power, minutes };
}
