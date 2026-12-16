import { iecTolerance, calibrationCheck } from './measurement-checks.js';
import { junctionError } from './cold-junction.js';
import { referenceMillivolts, referenceTemperatureC, thermocoupleRangesC } from './thermocouple-reference.js';

const form = document.querySelector('[data-calculator]');
const output = form.querySelector('output');
const quoteLink = form.querySelector('[data-calculator-quote]');
const quoteHint = form.querySelector('[data-calculator-quote-hint]');
const quoteUrl = new URL(quoteLink.href);
const inputs = form.elements;
const number = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 4 });
const millivoltFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });
const temperatureFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

const toCelsius = value => (value - 32) * 5 / 9;
const toFahrenheit = value => value * 9 / 5 + 32;

function thermocoupleConversion() {
  const type = inputs.namedItem('thermocoupleType').value;
  const reading = inputs.namedItem('amount').valueAsNumber;
  const cold = inputs.namedItem('referenceTemperature').valueAsNumber;
  const fahrenheit = inputs.namedItem('temperatureUnit').value === 'f';
  const millivoltsToTemperature = inputs.namedItem('mode').value === 'temperature';
  const unit = fahrenheit ? '°F' : '°C';
  const fromCelsius = fahrenheit ? toFahrenheit : value => value;
  const coldMv = referenceMillivolts(type, fahrenheit ? toCelsius(cold) : cold);
  const [min, max] = thermocoupleRangesC[type];
  const temperatureRange = `${temperatureFormat.format(fromCelsius(min))} to ${temperatureFormat.format(fromCelsius(max))} ${unit}`;
  if (!Number.isFinite(coldMv)) return { message: `Enter a reference junction temperature within ${temperatureRange} for Type ${type}.` };

  let message;
  if (millivoltsToTemperature) {
    const tipC = referenceTemperatureC(type, reading + coldMv);
    if (!Number.isFinite(tipC)) return { message: `This measured voltage is outside the Type ${type} reference curve for the entered cold-junction temperature. Check the value and polarity.` };
    message = `Nominal Type ${type} tip temperature: ${temperatureFormat.format(fromCelsius(tipC))} ${unit}.`;
  } else {
    const hotMv = referenceMillivolts(type, fahrenheit ? toCelsius(reading) : reading);
    if (!Number.isFinite(hotMv)) return { message: `Enter a Type ${type} tip temperature within ${temperatureRange}.` };
    message = `Nominal Type ${type} voltage: ${millivoltFormat.format(hotMv - coldMv)} mV.`;
  }
  return { message, details: [
    'Thermocouple conversion using NIST ITS-90 reference functions',
    `Thermocouple: Type ${type}`,
    `Reference junction: ${cold} ${unit}`,
    millivoltsToTemperature ? `Measured voltage: ${reading} mV` : `Sensing tip: ${reading} ${unit}`,
  ] };
}

function heaterAmps() {
  const voltage = inputs.namedItem('voltage').valueAsNumber;
  const power = inputs.namedItem('power').valueAsNumber;
  const unit = inputs.namedItem('powerUnit').value === 'kw' ? 'kW' : 'W';
  const threePhase = inputs.namedItem('phase').value === 'three';
  if (![voltage, power].every(value => Number.isFinite(value) && value > 0)) {
    return { message: 'Enter a positive supply voltage and total heater power.' };
  }
  const watts = unit === 'kW' ? power * 1000 : power;
  const current = watts / voltage / (threePhase ? Math.sqrt(3) : 1);
  if (!Number.isFinite(current) || current <= 0) return { message: 'Check the scale and units of the entered values.' };
  return {
    message: `Nominal ${threePhase ? 'current per line' : 'line current'}: ${number.format(current)} A.`,
    details: [
      'Preliminary heater current for a resistive load',
      `Supply: ${threePhase ? 'Balanced three-phase' : 'Single-phase'}`,
      `${threePhase ? 'Line-to-line supply voltage' : 'Voltage across the load'}: ${voltage} V RMS`,
      `Total heater power: ${power} ${unit}`,
    ],
  };
}

function heaterResistance() {
  const voltage = inputs.namedItem('voltage').valueAsNumber;
  const power = inputs.namedItem('power').valueAsNumber;
  if (![voltage, power].every(value => Number.isFinite(value) && value > 0)) {
    return { message: 'Enter positive values for rated circuit voltage and power.' };
  }
  const resistance = voltage ** 2 / power;
  if (!Number.isFinite(resistance) || resistance <= 0) {
    return { message: 'Check the scale and units of the entered values.' };
  }
  return {
    message: `Nominal resistance at the rated conditions: ${number.format(resistance)} Ω.`,
    details: [
      'Preliminary resistance calculation for one heater circuit',
      `Rated circuit voltage: ${voltage} V`,
      `Rated circuit power: ${power} W`,
    ],
  };
}

function wattDensity() {
  const power = inputs.namedItem('power').valueAsNumber;
  const diameter = inputs.namedItem('diameter').valueAsNumber;
  const length = inputs.namedItem('length').valueAsNumber;
  if ([power, diameter, length].some(value => !Number.isFinite(value) || value <= 0)) {
    return { message: 'Enter positive values for power, diameter and active heated length.' };
  }
  const lengthUnit = inputs.namedItem('lengthUnit').value;
  const mmPerUnit = lengthUnit === 'in' ? 25.4 : 1;
  const areaCm2 = Math.PI * diameter * length * (mmPerUnit / 10) ** 2;
  const wattsPerCm2 = power / areaCm2;
  const wattsPerIn2 = wattsPerCm2 * 2.54 ** 2;
  if (![areaCm2, wattsPerCm2, wattsPerIn2].every(value => Number.isFinite(value) && value > 0)) {
    return { message: 'Check the scale and units of the entered values.' };
  }
  return {
    message: `Surface watt density: ${number.format(wattsPerCm2)} W/cm² or ${number.format(wattsPerIn2)} W/in². Active sheath area: ${number.format(areaCm2)} cm².`,
    details: [
      'Preliminary tubular heater calculation',
      `Element power: ${power} W`,
      `Sheath outside diameter: ${diameter} ${lengthUnit}`,
      `Active heated length: ${length} ${lengthUnit}`,
    ],
  };
}

const waterSpecificHeat = 4.186;
const litersPerUsGallon = 3.785411784;

function waterHeating() {
  const volume = inputs.namedItem('volume').valueAsNumber;
  const amount = inputs.namedItem('amount').valueAsNumber;
  if (![volume, amount].every(value => Number.isFinite(value) && value > 0)) {
    return { message: 'Enter a positive water volume and heat-up time or power.' };
  }
  const start = inputs.namedItem('start').valueAsNumber;
  const target = inputs.namedItem('target').valueAsNumber;
  const fahrenheit = inputs.namedItem('temperatureUnit').value === 'f';
  const [freezing, boiling] = fahrenheit ? [32, 212] : [0, 100];
  if (!Number.isFinite(start) || !Number.isFinite(target) || start < freezing || target >= boiling || target <= start) {
    const units = fahrenheit ? '°F' : '°C';
    return { message: `Use a starting temperature of at least ${freezing} ${units} and a higher target below ${boiling} ${units}.` };
  }
  const gallons = inputs.namedItem('volumeUnit').value === 'gal';
  const liters = volume * (gallons ? litersPerUsGallon : 1);
  const riseC = (target - start) * (fahrenheit ? 5 / 9 : 1);
  const energyKj = liters * waterSpecificHeat * riseC; // Approximate liquid water mass as 1 kg per liter.
  const powerMode = inputs.namedItem('mode').value === 'power';
  const result = energyKj / amount / 60;
  if (!Number.isFinite(result) || result <= 0 || (powerMode && !Number.isFinite(result * 1000))) {
    return { message: 'Check the scale and units of the entered values.' };
  }
  return {
    message: powerMode
      ? `Ideal heat-up power: ${number.format(result)} kW (${number.format(result * 1000)} W).`
      : `Ideal heat-up time: ${number.format(result)} minutes.`,
    details: [
      'Preliminary water heat-up calculation (liquid only)',
      `Water volume: ${volume} ${gallons ? 'US gal' : 'L'}`,
      `Water temperatures: ${start} to ${target} ${fahrenheit ? '°F' : '°C'}`,
      powerMode ? `Allowed heat-up time: ${amount} minutes` : `Available heater power: ${amount} kW`,
    ],
  };
}

function coldJunction() {
  const type = inputs.namedItem('thermocoupleType').value;
  const raw = inputs.namedItem('rawMv').valueAsNumber;
  const terminal = inputs.namedItem('terminal').valueAsNumber;
  const sensor = inputs.namedItem('sensor').valueAsNumber;
  const fahrenheit = inputs.namedItem('temperatureUnit').value === 'f';
  const unit = fahrenheit ? '°F' : '°C';
  const celsius = value => fahrenheit ? toCelsius(value) : value;
  const reading = value => Number((fahrenheit ? toFahrenheit(value) : value).toFixed(2));
  try {
    const result = junctionError(type, raw, celsius(terminal), celsius(sensor));
    const error = Number((result.error * (fahrenheit ? 1.8 : 1)).toFixed(2));
    return {
      message: `Reference correction ${result.correction.toFixed(4)} mV. At 0 °C reference, ${result.correctedMv.toFixed(4)} mV. Corrected tip ≈ ${reading(result.tip)} ${unit}. Instrument ≈ ${reading(result.display)} ${unit}. Display minus tip ≈ ${error > 0 ? '+' : ''}${error} ${unit}.`,
      details: [
        `Type ${type} cold junction check, raw signal ${raw} mV`,
        `Copper transitions ${terminal} ${unit}, instrument reference ${sensor} ${unit}`,
      ],
    };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return { message: error.message };
  }
}

function toleranceCheck() {
  const type = inputs.namedItem('sensorType').value;
  const grade = Number(inputs.namedItem('grade').value);
  const point = inputs.namedItem('point').valueAsNumber;
  const limit = iecTolerance(type, grade, point);
  return {
    message: `Initial Type ${type} Class ${grade} tolerance at ${point} °C = ±${Number(limit.toFixed(7))} °C (±${Number((1.8 * limit).toFixed(8))} °F difference).`,
    details: ['IEC 60584-1:2013 thermocouple tolerance, excluding the rest of the circuit'],
  };
}

function deviationCheck() {
  const [ref, indicated, limit, u] = ['reference', 'indicated', 'tolerance', 'uncertainty'].map(name => inputs.namedItem(name).valueAsNumber);
  const { error, correction, margin } = calibrationCheck(ref, indicated, limit, u);
  const decision = margin >= 0 ? 'Within the example acceptance band.' : 'Outside the example acceptance band. Review the agreed rule.';
  return {
    message: `Deviation = ${error} °C. Correction = ${correction} °C. Margin = ${margin} °C. ${decision}`,
    details: [`Reference ${ref} °C, indicated ${indicated} °C. Example rule |deviation| + ${u} °C ≤ ${limit} °C.`],
  };
}

const calculate = {
  tolerance: toleranceCheck,
  deviation: deviationCheck,
  cjc: coldJunction,
  thermocouple: thermocoupleConversion,
  'heater-amps': heaterAmps,
  'heater-resistance': heaterResistance,
  'watt-density': wattDensity,
  'water-heating': waterHeating,
}[form.dataset.calculator];
if (calculate === coldJunction) {
  const unit = inputs.namedItem('temperatureUnit');
  unit.addEventListener('change', () => {
    for (const name of ['terminal', 'sensor']) {
      const field = inputs.namedItem(name);
      if (field.value !== '') {
        const convert = unit.value === 'f' ? toFahrenheit : toCelsius;
        field.value = Number(convert(field.valueAsNumber).toFixed(8));
      }
    }
  });
}
if (calculate === thermocoupleConversion) {
  const mode = inputs.namedItem('mode');
  const unit = inputs.namedItem('temperatureUnit');
  const amount = inputs.namedItem('amount');
  const reference = inputs.namedItem('referenceTemperature');
  const amountLabel = form.querySelector('[data-amount-label]');
  const referenceLabel = form.querySelector('[data-reference-label]');
  function setLabels() {
    const symbol = unit.value === 'f' ? '°F' : '°C';
    amountLabel.textContent = mode.value === 'temperature' ? 'Measured voltage (mV)' : `Sensing tip temperature (${symbol})`;
    referenceLabel.textContent = `Reference junction temperature (${symbol})`;
  }
  mode.addEventListener('change', () => {
    amount.value = '';
    setLabels();
  });
  unit.addEventListener('change', () => {
    const convert = unit.value === 'f' ? toFahrenheit : toCelsius;
    if (Number.isFinite(reference.valueAsNumber)) reference.value = Number(convert(reference.valueAsNumber).toFixed(6));
    if (mode.value === 'voltage' && Number.isFinite(amount.valueAsNumber)) {
      amount.value = Number(convert(amount.valueAsNumber).toFixed(6));
    }
    setLabels();
  });
  setLabels();
}
if (calculate === heaterAmps) {
  const phase = inputs.namedItem('phase');
  const voltageLabel = form.querySelector('[data-voltage-label]');
  function setVoltageLabel() {
    voltageLabel.textContent = phase.value === 'three'
      ? 'Line-to-line supply voltage (V RMS)'
      : 'Voltage across the load (V RMS)';
  }
  setVoltageLabel();
  phase.addEventListener('change', setVoltageLabel);
}
if (calculate === waterHeating) {
  const mode = inputs.namedItem('mode');
  const label = form.querySelector('[data-amount-label]');
  function setAmountLabel() {
    label.textContent = mode.value === 'power' ? 'Allowed heat-up time (minutes)' : 'Available heater power (kW)';
  }
  setAmountLabel();
  mode.addEventListener('change', () => {
    setAmountLabel();
    inputs.namedItem('amount').value = '';
  });
}

function showQuoteAction(visible) {
  quoteLink.hidden = !visible;
  if (quoteHint) quoteHint.hidden = !visible;
}

form.addEventListener('input', () => {
  output.textContent = '';
  showQuoteAction(false);
});
form.addEventListener('submit', event => {
  event.preventDefault();
  let result;
  try {
    result = calculate();
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    result = { message: error.message };
  }
  const { message, details } = result;
  output.textContent = message;
  showQuoteAction(Boolean(details));
  if (details) {
    // Transport the calculation in the fragment, which stays out of the HTTP request.
    quoteUrl.hash = new URLSearchParams({ estimate: [...details, message].join('\n') }).toString();
    quoteLink.href = quoteUrl.href;
  }
});
form.querySelector('fieldset').disabled = false;
