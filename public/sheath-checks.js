const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = n => Math.round(n * 1000);

export const sheathChecks = {
  bathStartup: {
    product: 'chemical-immersion-heaters',
    title: 'Chemical bath and vessel warm-up duty',
    button: 'Estimate heat required during warm-up',
    fields: [
      ['volume', 'Starting bath volume (L)', 400, 0.001, 1000000],
      ['density', 'Density at initial fill (kg/L)', 1.15, 0.001, 30],
      ['cp', 'Mean solution specific heat (kJ/kg·K)', 3.4, 0.001, 100],
      ['hardware', 'Tank and fixture heat capacity (kJ/K)', 90, 0, 1000000],
      ['rise', 'Temperature rise (K)', 30, 0.001, 1000],
      ['minutes', 'Warm-up time (min)', 60, 0.001, 100000],
      ['loss', 'Average loss during warm-up (kW)', 2, 0, 100000],
    ],
    calculate({ volume, density, cp, hardware, rise, minutes, loss }) {
      const mass = volume * density;
      const liquid = mass * cp * rise / (60 * minutes);
      const vessel = hardware * rise / (60 * minutes);
      const total = liquid + vessel + loss;
      return { mass, liquid, vessel, total,
        message: `Bath mass ≈ ${fmt(mass)} kg. Liquid ≈ ${fmt(liquid)} kW. Tank and fixtures ≈ ${fmt(vessel)} kW. Including losses ≈ ${fmt(total)} kW.`,
        note: 'Single-phase batch, same temperature rise for vessel and liquid, no reaction or feed. Confirm holding duty, compatibility and surface loading separately.' };
    },
  },
  quartzRack: {
    product: 'quartz-immersion-heaters',
    title: 'Quartz heater guard and moving rack clearance',
    button: 'Check the closest rack approach',
    fields: [
      ['gap', 'Static gap from loaded rack to guard (mm)', 45, 0, 100000],
      ['swing', 'Rack travel toward guard (mm)', 24, 0, 100000],
      ['shift', 'Additional allowance for misalignment (mm)', 6, 0, 100000],
      ['required', 'Required separation on drawing (mm)', 20, 0.001, 100000],
    ],
    calculate({ gap, swing, shift, required }) {
      const nearest = milli(gap) - milli(swing) - milli(shift);
      const margin = (nearest - milli(required)) / 1000;
      const position = nearest < 0 ? `Predicted overlap ${fmt(-nearest / 1000)} mm.`
        : nearest === 0 ? 'Predicted contact.' : `Closest gap ${fmt(nearest / 1000)} mm.`;
      return { nearest: nearest / 1000, margin,
        message: `${position} Margin against specified separation ${fmt(margin)} mm.`,
        note: 'One direction, simultaneous worst-case movement. Negative margin means insufficient space. Verify the full travel path, guard and hot-zone immersion independently.' };
    },
  },
  chlorideBalance: {
    product: 'stainless-steel-immersion-heaters',
    title: 'Chloride concentration after water evaporation',
    button: 'Estimate bulk chloride after evaporation',
    fields: [
      ['initial', 'Initial water volume (L)', 500, 0.001, 1000000],
      ['final', 'Water remaining before refill (L)', 400, 0.001, 1000000],
      ['chloride', 'Initial chloride as Cl⁻ (mg/L)', 120, 0, 1000000],
    ],
    calculate({ initial, final, chloride }) {
      if (final > initial) throw new RangeError('Remaining volume cannot exceed the starting volume in an evaporation-only balance.');
      const factor = initial / final;
      const grams = initial * chloride / 1000;
      const concentration = factor * chloride;
      return { factor, grams, concentration,
        message: `Retained chloride ≈ ${fmt(grams)} g. Concentration factor ≈ ${fmt(factor)}×. Bulk chloride ≈ ${fmt(concentration)} mg/L as Cl⁻.`,
        note: 'Same volume reference temperature. Only water evaporates and all chloride stays dissolved. No refill or carryover. This cannot predict local corrosion or qualify a grade.' };
    },
  },
};
