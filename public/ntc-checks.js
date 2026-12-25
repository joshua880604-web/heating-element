const product = 'ntc-thermistor-probes';
const r25 = ['r25', 'Resistance at 25 °C (Ω)', 10000, 1, 10000000];
const beta = ['beta', 'Specified B value (K)', 3950, 1, 10000];
const note = 'Constant-beta estimate only. Check the specified temperature interval, R–T table and probe limits.';
const kelvin = t => t + 273.15;
const display = n => Number(n.toFixed(3));
const resistance = (key, label, value) => [key, label + ' (Ω)', value, 0.001, 10000000000];

export const ntcChecks = {
  ntcResistance: {
    product, title: 'NTC temperature to resistance', button: 'Estimate resistance',
    fields: [r25, beta, ['temperature', 'Element temperature (°C)', 50, -100, 300]],
    calculate({ r25, beta, temperature }) {
      const ohms = r25 * Math.exp(beta * (1 / kelvin(temperature) - 1 / 298.15));
      if (ohms < 0.001 || ohms > 1e10) throw new RangeError('Result outside the supported resistance range. Check units and curve.');
      return { ohms, message: `Estimated resistance ≈ ${display(ohms)} Ω.`, note };
    },
  },
  ntcTemperature: {
    product, title: 'NTC resistance to temperature', button: 'Estimate temperature',
    fields: [r25, beta, resistance('reading', 'Element resistance', 4100)],
    calculate({ r25, beta, reading }) {
      const inverse = 1 / 298.15 + Math.log(reading / r25) / beta;
      const temperature = 1 / inverse - 273.15;
      if (!(inverse > 0) || temperature < -100 - 1e-9 || temperature > 300 + 1e-9) {
        throw new RangeError('No result from −100 to 300 °C. Check resistance units, R25 and B.');
      }
      return { temperature, message: `Estimated temperature ≈ ${display(temperature)} °C (${display(temperature * 1.8 + 32)} °F).`, note };
    },
  },
  ntcBeta: {
    product, title: 'Two-point NTC beta value', button: 'Estimate B for this interval',
    fields: [['low', 'Lower reference temperature (°C)', 25, -100, 300],
      resistance('cold', 'Resistance at lower temperature', 10000),
      ['high', 'Higher reference temperature (°C)', 50, -100, 300],
      resistance('warm', 'Resistance at higher temperature', 3590)],
    calculate({ low, cold, high, warm }) {
      if (high <= low || warm >= cold) throw new RangeError('Use increasing temperatures and decreasing NTC resistances.');
      const value = Math.log(cold / warm) * kelvin(low) * kelvin(high) / (high - low);
      return { value, message: `B from ${low} to ${high} °C ≈ ${Number(value.toPrecision(6))} K.`,
        note: 'An interval estimate from two stable readings. Small temperature differences amplify measurement error.' };
    },
  },
  ntcDivider: {
    product, title: 'NTC divider voltage and self-heating', button: 'Estimate self-heating',
    fields: [
      ['supply', 'Continuous DC supply (V)', 3.3, 0.001, 24],
      resistance('fixed', 'Fixed series resistor', 10000),
      resistance('element', 'NTC at the test temperature', 10000),
      ['delta', 'Dissipation factor in this mounting (mW/K)', 2, 0.001, 1000],
    ],
    calculate({ supply, fixed, element, delta }) {
      const current = supply / (fixed + element);
      const voltage = current * element;
      const power = 1000 * current * voltage;
      const rise = power / delta;
      // At fixed supply and series resistor, maximum NTC power occurs at Rntc = Rfixed.
      const peak = 1000 * supply ** 2 / (4 * fixed);
      const fmt = value => Number(value.toPrecision(6));
      return {
        current, voltage, power, rise, peak,
        message: `NTC voltage ≈ ${fmt(voltage)} V. Current ≈ ${fmt(current * 1000)} mA. NTC power ≈ ${fmt(power)} mW. First-order rise ≈ ${fmt(rise)} K. Peak possible NTC power ≈ ${fmt(peak)} mW.`,
        note: 'Steady DC at unchanged resistance. Large changes require a thermal model. Verify the allowable measuring current, power and temperature rise in the installed medium.',
      };
    },
  },
  ntcFit: {
    product, title: 'Replacement probe resistance window', button: 'Compare resistance ranges',
    fields: [['point', 'Common test temperature (°C)', 50, -100, 300],
      resistance('min', 'Controller minimum', 3500), resistance('max', 'Controller maximum', 3700),
      resistance('lower', 'Candidate minimum at input', 3550), resistance('upper', 'Candidate maximum at input', 3730)],
    calculate({ min, max, lower, upper, point }) {
      if (min > max || lower > upper) throw new RangeError('Each minimum must be at or below its maximum.');
      const lowMargin = display(lower - min);
      const highMargin = display(max - upper);
      const fits = lowMargin >= 0 && highMargin >= 0;
      return { lowMargin, highMargin, fits,
        message: `At ${point} °C the candidate range ${fits ? 'fits within' : 'extends outside'} the controller limits. Lower margin = ${lowMargin} Ω. Upper margin = ${highMargin} Ω.`,
        note: 'Negative margins indicate a shortfall. Repeat across the operating range using specified limits at each temperature.' };
    },
  },
};
