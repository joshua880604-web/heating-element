import { heaterOhms, compareRtdLeads, waterLoad, litersPerUsGallon } from './guide-calculations.js';
import { iecTolerance, channelBudget, calibrationCheck, sensorScreen } from './measurement-checks.js';
import { junctionError } from './cold-junction.js';
import { referenceMillivolts, convertReading, thermocoupleRangesC } from './thermocouple-reference.js';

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
  const coldC = fahrenheit ? toCelsius(cold) : cold;
  const coldMv = referenceMillivolts(type, coldC);
  const [min, max] = thermocoupleRangesC[type];
  const temperatureRange = `${temperatureFormat.format(fromCelsius(min))} to ${temperatureFormat.format(fromCelsius(max))} ${unit}`;
  if (!Number.isFinite(coldMv)) return { message: `Enter a reference junction temperature within ${temperatureRange} for Type ${type}.` };

  let message;
  if (millivoltsToTemperature) {
    const { temperature: tipC, printedMinimum } = convertReading(type, reading, coldC);
    if (!Number.isFinite(tipC)) return { message: `This measured voltage is outside the Type ${type} reference curve for the entered cold-junction temperature. Check the value and polarity.` };
    message = `Nominal Type ${type} tip temperature: ${temperatureFormat.format(fromCelsius(tipC))} ${unit}.`;
    if (printedMinimum) message += ' This is the rounded lower endpoint of the Type K table. Verify raw measurements at the limit.';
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

const numeric = name => inputs.namedItem(name).valueAsNumber;
const optional = name => inputs.namedItem(name).value === '' ? null : numeric(name);
const precise = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 });
const rtdTemperature = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
const percentFormat = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 });
const signed = (n, format = number) => (n > 0 ? '+' : '') + format.format(n);

function heaterResistance() {
  const voltage = numeric('voltage');
  const power = numeric('power');
  const unit = inputs.namedItem('powerUnit').value === 'kw' ? 'kW' : 'W';
  const connection = inputs.namedItem('connection').value;
  const single = connection === 'single';
  const measured = optional('measured');
  const testTemperature = optional('testTemperature');
  const result = heaterOhms({ voltage, watts: unit === 'kW' ? power * 1000 : power, connection, measured });
  const lines = single
    ? [`Nominal circuit resistance at rated conditions ≈ ${number.format(result.pair)} Ω.`]
    : [`Nominal line pair ≈ ${number.format(result.pair)} Ω. Each ${connection} branch ≈ ${number.format(result.branch)} Ω.`,
       'Assumes intact links, a free third line and no external paths or neutral connection.'];
  const details = [
    single ? 'One resistive heater circuit' : `Balanced three-phase ${connection} bank`,
    `${single ? 'Circuit' : 'Line-to-line'} voltage: ${voltage} V. ${single ? 'Circuit' : 'Total bank'} power: ${power} ${unit}.`,
  ];
  if (measured !== null) {
    const reading = `${measured} Ω${testTemperature === null ? '' : ` at ${testTemperature} °C`}`;
    lines.push(`Measured ${single ? 'circuit' : 'line pair'}: ${reading}. Difference from nominal ≈ ${signed(result.difference)} Ω (${signed(result.percent, percentFormat)}%).`,
      'Check the specified limits at the test temperature. This comparison applies no temperature correction.');
  }
  return { message: lines.join('\n'), details };
}

function rtdComparison() {
  const temperature = numeric('temperature');
  const loop = numeric('loop');
  const budget = optional('budget');
  const { pt100, pt1000 } = compareRtdLeads({ temperature, loop, budget });
  function line(name, result) {
    if (result.overrange) return `${name} exceeds the 850 °C reference curve. Check the instrument range.`;
    const error = result.error > 0 && result.error < 0.001 ? signed(result.error) : signed(result.error, rtdTemperature);
    const reading = `${name} reads ≈ ${rtdTemperature.format(result.indicated)} °C. Lead error ≈ ${error} °C.`;
    if (budget === null) return reading;
    return `${reading} ${result.within ? 'Within' : 'Exceeds'} lead allowance (loop limit ≈ ${number.format(result.maxLoop)} Ω).`;
  }
  return {
    message: [line('Pt100', pt100), line('Pt1000', pt1000),
      'Two-wire estimate only. Check input compatibility, tolerance, self-heating and mounting separately.'].join('\n'),
    details: [
      `IEC 60751 two-wire comparison at ${temperature} °C. Total lead and contact resistance: ${loop} Ω.`,
      ...(budget === null ? [] : [`Lead error allowance: ${budget} °C.`]),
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

function waterHeating() {
  const volume = numeric('volume');
  const amount = numeric('amount');
  const start = numeric('start');
  const target = numeric('target');
  const loss = optional('loss') ?? 0;
  const capacity = optional('capacity') ?? 0;
  const mode = inputs.namedItem('mode').value;
  const fahrenheit = inputs.namedItem('temperatureUnit').value === 'f';
  const gallons = inputs.namedItem('volumeUnit').value === 'gal';
  const load = waterLoad({ mode, volume, gallons, start, target, fahrenheit, amount, loss, capacity });
  const powerMode = mode === 'power';
  const lines = [powerMode
    ? `Required input ≈ ${number.format(load.power)} kW (${number.format(load.power * 1000)} W).`
    : `Heat-up time ≈ ${number.format(load.minutes)} minutes.`];
  if (loss || capacity) {
    lines.push(`Ideal water only ≈ ${number.format(load.ideal)} ${powerMode ? 'kW' : 'minutes'}. Net heating power ≈ ${number.format(load.netKw)} kW.`);
  } else {
    lines.push('Ideal water only. No tank load or losses included.');
  }
  lines.push(`Water energy ≈ ${precise.format(load.waterKj)} kJ. Tank energy ≈ ${precise.format(load.tankKj)} kJ. No design margin included.`);
  return {
    message: lines.join('\n'),
    details: [
      `Batch water heating: ${volume} ${gallons ? 'US gal' : 'L'} from ${start} to ${target} ${fahrenheit ? '°F' : '°C'}.`,
      powerMode ? `Allowed heat-up time: ${amount} minutes` : `Delivered heater power: ${amount} kW`,
      `Average warm-up loss: ${loss} kW. Tank heat capacity: ${capacity} kJ/°C.`,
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
    const scenario = value => Number.isFinite(value) ? `${reading(value)} ${unit}` : 'outside reference curve';
    const error = Number((result.error * (fahrenheit ? 1.8 : 1)).toFixed(2));
    return {
      message: `Reference correction ${result.correction.toFixed(6)} mV. At 0 °C reference, ${result.correctedMv.toFixed(6)} mV. Corrected tip ≈ ${reading(result.tip)} ${unit}. Instrument ≈ ${reading(result.display)} ${unit}. Display minus tip ≈ ${error > 0 ? '+' : ''}${error} ${unit}.\nAt the actual terminals, no correction gives ${scenario(result.missing)}, one correction gives ${scenario(result.tip)} and double compensation gives ${scenario(result.doubled)}.`,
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
  const scope = inputs.namedItem('scope').value;
  const initial = `Initial Type ${type} Class ${grade} tolerance at ${point} °C = ±${Number(limit.toFixed(7))} °C (±${Number((1.8 * limit).toFixed(8))} °F difference).`;
  const details = ['IEC 60584-1:2013 initial conductor tolerance'];
  if (scope === 'conductor') return { message: initial + ' The rest of the channel is excluded.', details };
  const [target, extension, instrument] = ['target', 'extension', 'instrument'].map(numeric);
  const cjc = scope === 'separate' ? numeric('cjc') : 0;
  const { total, remaining } = channelBudget(limit, target, extension, instrument, cjc);
  const compensation = scope === 'separate' ? `separate CJC ±${cjc} °C` : 'CJC included in input';
  const balance = remaining < 0 ? `Exceeds the allowance by ${-remaining} °C.`
    : remaining === 0 ? 'No allowance remains.' : `${remaining} °C remains for other effects.`;
  const message = [initial, `Worst-case sum ±${total} °C against ±${target} °C. ${balance}`,
    'Excludes drift and installation effects. Verify the installed channel before acceptance.'].join('\n');
  details.push(`Extension ±${extension} °C, input ±${instrument} °C, ${compensation}.`);
  return { message, details };
}

function sensorChoice() {
  const channel = inputs.namedItem('channel');
  const [point, peak, budget, response] = ['point', 'peak', 'budget', 'response'].map(name => inputs.namedItem(name).valueAsNumber);
  const candidates = sensorScreen(channel.value, point, peak, budget);
  if (channel.value === 'other') {
    return { message: 'Check the input card model and signal first. For a current loop, identify the transmitter and check its sensor input.' };
  }
  const lines = candidates.map(({ name, reason, limit, remaining }) => {
    if (reason) return `${name} — ${reason}`;
    const result = remaining < 0 ? `exceeds the budget by ${-remaining} °C` : `leaves ${remaining} °C for other errors`;
    return `${name} at ${point} °C — ±${limit} °C, which ${result}.`;
  });
  const shortlist = candidates.filter(c => c.remaining > 0).sort((a, b) => b.remaining - a.remaining);
  if (!shortlist.length) {
    lines.push('Neither class leaves a usable allowance on the selected input. Review the grade, individual calibration or input options.');
    return { message: lines.join('\n') };
  }
  const first = shortlist[0];
  lines.push(`Review ${first.name} first${shortlist.length > 1 ? ' for its larger allowance' : ''}. Verify the wiring, readout, drift and installation before accepting the assembly.`);
  if (Number.isFinite(response)) lines.push(`Request a t90 test against ${response} s in the specified medium, flow and mounting.`);
  return {
    product: first.id === 'pt100' ? 'rtd' : 'type-k',
    message: lines.join('\n'),
    details: [`Supported input — ${channel.selectedOptions[0].text}. Operating point ${point} °C, peak ${peak} °C, installed limit ±${budget} °C.`],
  };
}

function deviationCheck() {
  const setup = inputs.namedItem('setup');
  const [ref, indicated, limit, u] = ['reference', 'indicated', 'tolerance', 'uncertainty'].map(name => inputs.namedItem(name).valueAsNumber);
  const { error, correction, margin } = calibrationCheck(ref, indicated, limit, u);
  const band = Number((limit - u).toFixed(3));
  const decision = band < 0 ? 'U exceeds the tolerance. No indication can satisfy this rule.'
    : `Acceptance limit ±${band} °C. ${margin >= 0 ? 'Within the example acceptance band.' : 'Outside the example acceptance band. Review before declaring conformity.'}`;
  const check = {
    'dry-block-calibrators': 'Check bore fit and immersion at the reference depth.',
    'temperature-calibration-baths': 'Confirm uniformity around both sensing regions under load.',
    'thermocouple-calibrators': 'Verify the reference mode and leads. The probe remains untested.',
    'rtd-calibrators': 'Confirm curve, wire count and excitation. The probe remains untested.',
  }[setup.value];
  return {
    product: setup.value,
    message: `Deviation = ${error} °C. Correction = ${correction} °C. Margin = ${margin} °C.\n${decision} ${check}`,
    details: [setup.selectedOptions[0].text, `Reference ${ref} °C, indicated ${indicated} °C. Example rule |deviation| + ${u} °C ≤ ${limit} °C.`],
  };
}

const calculate = {
  'sensor-choice': sensorChoice,
  tolerance: toleranceCheck,
  deviation: deviationCheck,
  cjc: coldJunction,
  thermocouple: thermocoupleConversion,
  'heater-amps': heaterAmps,
  'heater-resistance': heaterResistance,
  'rtd-comparison': rtdComparison,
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
function convertField(name, convert) {
  const field = inputs.namedItem(name);
  if (Number.isFinite(field.valueAsNumber)) field.value = Number(convert(field.valueAsNumber).toPrecision(14));
}
if (calculate === heaterResistance) {
  const connection = inputs.namedItem('connection');
  function setCircuitLabels() {
    const single = connection.value === 'single';
    form.querySelector('[data-voltage-label]').textContent = single ? 'Rated circuit voltage (V)' : 'Line-to-line voltage (V)';
    form.querySelector('[data-power-label]').textContent = single ? 'Rated circuit power' : 'Total bank power';
    form.querySelector('[data-measured-label]').textContent = single ? 'Measured circuit Ω (optional)' : 'Measured line pair Ω (optional)';
  }
  setCircuitLabels();
  connection.addEventListener('change', setCircuitLabels);
  const unit = inputs.namedItem('powerUnit');
  unit.addEventListener('change', () => convertField('power', n => unit.value === 'kw' ? n / 1000 : n * 1000));
}
if (calculate === wattDensity) {
  const unit = inputs.namedItem('lengthUnit');
  unit.addEventListener('change', () => {
    for (const name of ['diameter', 'length']) convertField(name, n => unit.value === 'in' ? n / 25.4 : n * 25.4);
  });
}
if (calculate === waterHeating) {
  const mode = inputs.namedItem('mode');
  const label = form.querySelector('[data-amount-label]');
  function setAmountLabel() {
    label.textContent = mode.value === 'power' ? 'Allowed heat-up time (minutes)' : 'Available heater power (kW)';
  }
  setAmountLabel();
  const temperatures = inputs.namedItem('temperatureUnit');
  temperatures.addEventListener('change', () => {
    for (const name of ['start', 'target']) convertField(name, temperatures.value === 'f' ? toFahrenheit : toCelsius);
  });
  const units = inputs.namedItem('volumeUnit');
  units.addEventListener('change', () => convertField('volume', v => units.value === 'gal' ? v / litersPerUsGallon : v * litersPerUsGallon));
  mode.addEventListener('change', () => {
    setAmountLabel();
    inputs.namedItem('amount').value = '';
  });
}

function showQuoteAction(visible) {
  quoteLink.hidden = !visible;
  if (quoteHint) quoteHint.hidden = !visible;
}

if (calculate === toleranceCheck) {
  const scope = inputs.namedItem('scope');
  function updateBudgetFields() {
    for (const name of ['target', 'extension', 'instrument', 'cjc']) {
      const field = inputs.namedItem(name);
      field.disabled = scope.value === 'conductor' || (name === 'cjc' && scope.value !== 'separate');
      field.closest('label').hidden = field.disabled;
    }
    // Changing the CJC convention changes the meaning of the input bound.
    inputs.namedItem('instrument').value = '';
    inputs.namedItem('cjc').value = '';
  }
  scope.addEventListener('change', updateBudgetFields);
  updateBudgetFields();
}

// These two tools start with worked values even before the example button is used.
let exampleLoaded = calculate === coldJunction || calculate === deviationCheck;
form.addEventListener('input', () => {
  exampleLoaded = false;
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
  const { message, details, product } = result;
  output.textContent = message;
  showQuoteAction(Boolean(details));
  if (details) {
    if (product) quoteUrl.searchParams.set('product', product);
    if (exampleLoaded) details.unshift('Worked example from the guide. Please confirm the inputs for this application.');
    // Transport the calculation in the fragment, which stays out of the HTTP request.
    quoteUrl.hash = new URLSearchParams({ estimate: [...details, message].join('\n') }).toString();
    quoteLink.href = quoteUrl.href;
  }
});
const example = form.querySelector('[data-example]');
example?.addEventListener('click', () => {
  const values = JSON.parse(example.dataset.example);
  // Set selectors first so unit conversions and mode changes precede example values.
  for (const field of form.querySelectorAll('select')) {
    field.value = values[field.name];
    field.dispatchEvent(new Event('change'));
  }
  for (const field of form.querySelectorAll('input')) field.value = values[field.name];
  exampleLoaded = true;
  form.requestSubmit();
});
form.querySelector('fieldset').disabled = false;
