const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const mm = (key, label, value, min = 0) => [key, label + ' (mm)', value, min, 100000];
const milli = n => Math.round(n * 1000);

export const replacementChecks = {
  panelDepth: {
    product: 'panel-mount-thermometers', title: 'Panel thermometer rear clearance',
    button: 'Check rear clearance',
    fields: [mm('space', 'Rear panel face to nearest obstruction', 90, 0.001),
      mm('body', 'Instrument projection behind panel', 58, 0.001),
      mm('plug', 'Additional mated connector projection', 14),
      mm('route', 'Required cable routing depth beyond connector', 22)],
    calculate({ space, body, plug, route }) {
      const total = milli(body) + milli(plug) + milli(route);
      const margin = (milli(space) - total) / 1000;
      return { depth: total / 1000, margin,
        message: `Required depth = ${total / 1000} mm. ${margin < 0 ? 'Shortfall' : 'Spare depth'} = ${Math.abs(margin)} mm.`,
        note: 'One axial stack from the rear panel face. Check the full cable bend envelope, clip access and door travel separately.' };
    },
  },
  exhaustTrend: {
    product: 'gas-turbine-exhaust-thermocouples', title: 'Exhaust probe comparison at one load',
    button: 'Compare three readings',
    fields: [['left', 'Adjacent probe A (°C)', 498, -273.15, 2500],
      ['center', 'Probe under review (°C)', 515, -273.15, 2500],
      ['right', 'Adjacent probe B (°C)', 502, -273.15, 2500]],
    calculate({ left, center, right }) {
      const sum = milli(left) + milli(right);
      const mean = sum / 2000;
      const delta = (2 * milli(center) - sum) / 2000;
      const spread = Math.abs(milli(left) - milli(right)) / 1000;
      return { mean, delta, spread,
        message: `Adjacent mean = ${mean} °C. Center minus mean = ${delta} °C. Difference between neighbors = ${spread} °C.`,
        note: 'Compare simultaneous records from equally spaced locations. Descriptive only. Use OEM procedures for alarms, protection and diagnosis.' };
    },
  },
  sealPulse: {
    product: 'impulse-sealer-heating-elements', title: 'Impulse sealer pulse energy and duty',
    button: 'Compare pulse and average power',
    fields: [['watts', 'Mean real power in the ribbon during pulse (W)', 600, 0.001, 1e7],
      ['pulse', 'Energized time per seal (s)', 0.4, 0.001, 3600],
      ['cycle', 'Start-to-start cycle time (s)', 4, 0.001, 86400],
      mm('length', 'Active ribbon length', 300, 0.001)],
    calculate({ watts, pulse, cycle, length }) {
      if (pulse > cycle) throw new RangeError('The pulse cannot exceed the full cycle time.');
      const joules = watts * pulse;
      const average = joules / cycle;
      const linear = joules / length;
      const duty = 100 * pulse / cycle;
      return { joules, average, linear, duty,
        message: `Energy ≈ ${fmt(joules)} J per seal or ${fmt(linear)} J/mm. Duty ≈ ${fmt(duty)}%. Cycle average ≈ ${fmt(average)} W.`,
        note: 'One pulse per cycle. Electrical energy in the active span excludes transformer and lead losses. Heat transferred to film depends on jaw contact and cooling.' };
    },
  },
  gunFlow: {
    product: 'heat-gun-heating-elements', title: 'Heat gun air temperature rise',
    button: 'Estimate bulk air rise',
    fields: [['flow', 'Actual inlet flow (L/min)', 500, 0.001, 1e6],
      ['density', 'Inlet density (kg/m³)', 1.2, 0.001, 100],
      ['cp', 'Mean air specific heat (kJ/kg·K)', 1.02, 0.001, 100],
      ['heat', 'Heat transferred to air (W)', 1020, 0, 1e6],
      ['inlet', 'Inlet air temperature (°C)', 20, -273.15, 2000]],
    calculate({ flow, density, cp, heat, inlet }) {
      const mass = flow * density / 60000;
      const rise = heat / (1000 * cp * mass);
      const outlet = inlet + rise;
      return { mass, rise, outlet,
        message: `Mass flow ≈ ${fmt(mass)} kg/s. Air rise ≈ ${fmt(rise)} °C. Bulk outlet ≈ ${fmt(outlet)} °C.`,
        note: 'Steady flow with constant mean heat capacity. This estimate cannot establish wire temperature, nozzle limits or a safe minimum airflow.' };
    },
  },
  vacuumTravel: {
    product: 'vacuum-furnace-heating-elements', title: 'Vacuum furnace element and support travel',
    button: 'Compare relative movement',
    fields: [mm('span', 'Cold length from fixed end to sliding end', 600, 0.001),
      ['strain', 'Integrated free expansion over this temperature interval (%)', 0.8, 0, 100],
      mm('support', 'Support movement away from fixed end, negative toward', 1.2, -100000),
      mm('forward', 'Available travel away from fixed end', 3),
      mm('reverse', 'Available travel toward fixed end', 1)],
    calculate({ span, strain, support, forward, reverse }) {
      // Keep 10⁻⁸ mm units through subtraction to distinguish exact travel limits.
      const scale = 100000;
      const scaled = value => milli(value) * scale;
      const growth = milli(span) * milli(strain);
      const shift = growth - scaled(support);
      const remaining = shift < 0 ? scaled(reverse) + shift : scaled(forward) - shift;
      const units = n => n / 1e8;
      return { growth: units(growth), shift: units(shift), margin: units(remaining),
        message: `Free growth ≈ ${fmt(units(growth))} mm. Relative movement ≈ ${fmt(units(shift))} mm. ${remaining < 0 ? 'Shortfall' : 'Travel remaining in that direction'} ≈ ${fmt(Math.abs(units(remaining)))} mm.`,
        note: 'Positive travel is away from the fixed end. Single free span, one cycle condition. Check both directions, creep, bowing and electrical spacing separately.' };
    },
  },
};
