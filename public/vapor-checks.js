const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = n => Math.round(n * 1000);

// IAPWS-IF97 region 4, Eq. (31) and Table 34. Pressure in MPa absolute.
function saturationCelsius(mpa) {
  const b = Math.sqrt(Math.sqrt(mpa));
  const e = b * b - 17.073846940092 * b + 14.91510861353;
  const f = 1167.0521452767 * b * b + 12020.82470247 * b - 4823.2657361591;
  const g = -724213.16703206 * b * b - 3232555.0322333 * b + 405113.40542057;
  const d = 2 * g / (-f - Math.sqrt(f * f - 4 * e * g));
  const n9 = -0.23855557567849;
  const n10 = 650.17534844798;
  return (n10 + d - Math.sqrt((n10 + d) ** 2 - 4 * (n9 + n10 * d))) / 2 - 273.15;
}

export const vaporChecks = {
  generatorDuty: {
    product: 'steam-generator-heating-elements',
    title: 'Steam generator output at the specified enthalpy rise',
    button: 'Compare net heat with steam demand',
    fields: [
      ['power', 'Net heat into steam production (kW)', 60, 0.001, 100000],
      ['feed', 'Feedwater enthalpy (kJ/kg)', 83.91, 0, 2100],
      ['outlet', 'Steam outlet enthalpy (kJ/kg)', 2745.9, 1, 5000],
      ['demand', 'Required steam rate (kg/h)', 85, 0.001, 1000000],
    ],
    calculate({ power, feed, outlet, demand }) {
      if (outlet <= feed) throw new RangeError('Use a steam enthalpy above the feedwater enthalpy, from tables with the same reference state.');
      const rise = (milli(outlet) - milli(feed)) / 1000;
      const output = power * 3600 / rise;
      const required = demand * rise / 3600;
      const margin = output - demand;
      return { rise, output, required, margin,
        message: `Enthalpy rise = ${rise} kJ/kg. Estimated steam ≈ ${fmt(output)} kg/h. Net power needed ≈ ${fmt(required)} kW. ${Math.abs(margin) < 1e-9 ? 'No reserve.' : (margin < 0 ? 'Shortfall' : 'Reserve') + ' ≈ ' + fmt(Math.abs(margin)) + ' kg/h.'}`,
        note: 'Steady flow. Use consistent feed and outlet properties. Deduct losses, other loads and blowdown duty from available power before entry.' };
    },
  },
  humidifierLoad: {
    product: 'steam-humidifier-heating-elements',
    title: 'Steam demand from dry air flow and humidity ratio',
    button: 'Estimate required steam at the chamber',
    fields: [
      ['air', 'Dry air mass flow (kg/h)', 2400, 0.001, 10000000],
      ['entering', 'Inlet water vapor (g/kg dry air)', 4, 0, 200],
      ['target', 'Target water vapor (g/kg dry air)', 8, 0, 200],
      ['uptake', 'Additional moisture absorbed by materials (kg/h)', 0.6, 0, 100000],
      ['loss', 'Steam lost to line condensation (kg/h)', 1.2, 0, 100000],
    ],
    calculate({ air, entering, target, uptake, loss }) {
      if (target < entering) throw new RangeError('The target is below the inlet humidity ratio. Check whether moisture removal is needed.');
      const delta = (milli(target) - milli(entering)) / 1000;
      const base = air * delta / 1000;
      const delivered = base + uptake;
      const generated = delivered + loss;
      return { delta, base, delivered, generated,
        message: `Air load ≈ ${fmt(base)} kg/h. Delivered moisture including uptake ≈ ${fmt(delivered)} kg/h. Required generation ≈ ${fmt(generated)} kg/h.`,
        note: 'Use humidity ratios on a dry air basis, never relative humidity percentages. Add only loads outside the air balance. Verify duct absorption and control limits separately.' };
    },
  },
  steamPressureBasis: {
    product: 'autoclave-heating-elements',
    title: 'Gauge pressure and pure water saturation reference',
    button: 'Check the pressure reference',
    fields: [
      ['gauge', 'Vented gauge reading (kPa gauge)', 100, -120, 22064],
      ['ambient', 'Local atmospheric pressure (kPa absolute)', 100, 1, 120],
    ],
    calculate({ gauge, ambient }) {
      const absolute = (milli(gauge) + milli(ambient)) / 1000;
      if (absolute < 0.612 || absolute > 22064) throw new RangeError('Absolute pressure must be between 0.612 and 22,064 kPa for this saturation check.');
      const temperature = saturationCelsius(absolute / 1000);
      return { absolute, temperature,
        message: `Absolute pressure = ${absolute} kPa. Pure water saturation temperature ≈ ${temperature.toFixed(2)} °C.`,
        note: 'IAPWS-IF97 region 4 for pure water at equilibrium. A total pressure reading alone cannot establish actual temperature, steam quality, vessel rating or process acceptance.' };
    },
  },
};
