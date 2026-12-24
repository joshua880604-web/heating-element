const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const mm = (key, label, value, min = 0) => [key, label + ' (mm)', value, min, 100000];
const milli = x => Math.round(x * 1000);

export const applicationChecks = {
  soleplateWeb: {
    product: 'steam-iron-heating-elements', title: 'Soleplate metal between heater and steam channel',
    button: 'Check minimum web',
    fields: [mm('depth', 'Nominal face to heater center', 9, 0.001),
      mm('shift', 'Maximum center shift toward channel', 0.4),
      mm('od', 'Maximum heater sheath diameter', 8, 0.001),
      mm('channel', 'Maximum channel depth from same face', 3.5),
      mm('required', 'Minimum metal thickness on drawing', 1.5)],
    calculate({ depth, shift, od, channel, required }) {
      if (shift >= depth) throw new RangeError('Center shift must leave a positive center depth.');
      const twiceWeb = 2 * (milli(depth) - milli(shift) - milli(channel)) - milli(od);
      const web = twiceWeb / 2000;
      const margin = (twiceWeb - 2 * milli(required)) / 2000;
      return { web, margin,
        message: `Minimum metal web = ${web} mm. ${margin < 0 ? 'Shortfall' : 'Reserve'} = ${Math.abs(margin)} mm.${web <= 0 ? ' No separating metal remains in this section.' : ''}`,
        note: 'One aligned section measured normal to a common face. Check bends, channel corners and casting variation separately.' };
    },
  },
  dryerBranches: {
    product: 'electric-dryer-heating-elements', title: 'Two parallel dryer heater branches',
    button: 'Compare heating stages',
    fields: [['volts', 'RMS voltage across each energized branch (V)', 240, 0.001, 1000],
      ['a', 'Branch A operating resistance (Ω)', 24, 0.001, 100000],
      ['b', 'Branch B operating resistance (Ω)', 36, 0.001, 100000]],
    calculate({ volts, a, b }) {
      const first = volts ** 2 / a;
      const second = volts ** 2 / b;
      const total = first + second;
      const current = total / volts;
      return { first, second, total, current,
        message: `A alone ≈ ${fmt(first)} W. B alone ≈ ${fmt(second)} W. Both ≈ ${fmt(total)} W and ${fmt(current)} A.`,
        note: 'Two independent resistive branches on the same supply at full duty. Excludes motor current, temperature cycling and series-connected coils.' };
    },
  },
  steamRate: {
    product: 'garment-steamer-heating-elements', title: 'Continuous garment steamer output',
    button: 'Estimate continuous steam rate',
    fields: [['net', 'Average heat reaching the water (W)', 1500, 0, 100000],
      ['feed', 'Incoming water temperature (°C)', 20, 0, 100],
      ['target', 'Requested continuous steam (g/min)', 35, 0, 100000],
      ['burst', 'Steam rate during a burst (g/min)', 50, 0.001, 100000],
      ['active', 'Burst time per minute (s)', 30, 0, 60]],
    calculate({ net, feed, target, burst, active }) {
      // kJ/kg is numerically equal to J/g at the same state.
      const perGram = 2257 + 4.18 * (100 - feed);
      const rate = 60 * net / perGram;
      const needed = target * perGram / 60;
      const average = burst * active / 60;
      const limit = Math.min(60, rate * 60 / burst);
      return { perGram, rate, needed, average, limit,
        message: `Water-to-steam energy ≈ ${fmt(perGram)} J/g. Estimated output ≈ ${fmt(rate)} g/min. Target needs ≈ ${fmt(needed)} W net. Burst average ≈ ${fmt(average)} g/min. Energy budget allows up to ${fmt(limit)} s/min at the burst rate.`,
        note: 'Assumes zero output between bursts. Peak delivery depends on storage and feed. Steady atmospheric boiling at 100 °C with continuous makeup and dry saturated steam. Excludes startup, pressurized operation and droplet carryover.' };
    },
  },
  conduitArc: {
    product: 'pvc-conduit-heaters', title: 'PVC conduit bend coverage',
    button: 'Compare active wrap length',
    fields: [mm('radius', 'Bend radius to conduit centerline', 150, 0.001),
      ['angle', 'Change in direction (degrees)', 90, 0.001, 180],
      mm('allowance', 'Specified extra heated length at each tangent', 30),
      mm('active', 'Active axial length of wrap', 280, 0.001)],
    calculate({ radius, angle, allowance, active }) {
      const arc = Math.PI * radius * angle / 180;
      const required = arc + 2 * allowance;
      const margin = active - required;
      return { arc, required, margin,
        message: `Centerline arc ≈ ${fmt(arc)} mm. Total coverage ≈ ${fmt(required)} mm. ${margin < 0 ? 'Shortfall' : 'Reserve'} ≈ ${fmt(Math.abs(margin))} mm.`,
        note: 'Single circular bend with equal allowances. Confirm permitted bend geometry, heating method and active length with the manufacturer.' };
    },
  },
  vacuumRise: {
    product: 'uhv-loop-thermocouple-feedthroughs', title: 'Isolated chamber pressure rise',
    button: 'Estimate net gas load',
    fields: [['volume', 'Isolated volume (L)', 20, 0.001, 1e7],
      ['start', 'Initial pressure (µPa)', 2, 0, 1e8],
      ['end', 'Final pressure (µPa)', 5, 0, 1e8],
      ['seconds', 'Elapsed time (s)', 600, 0.001, 1e8]],
    calculate({ volume, start, end, seconds }) {
      if (end < start) throw new RangeError('Pressure fell. Check the interval, pump isolation and thermal stability before using a rise model.');
      const change = (milli(end) - milli(start)) / 1000;
      const throughput = volume * change * 1e-8 / seconds;
      return { change, throughput,
        message: `Pressure rise = ${change} µPa. Net chamber gas load ≈ ${throughput.toExponential(4)} mbar·L/s (${(throughput / 10).toExponential(4)} Pa·m³/s).`,
        note: 'Constant volume and temperature. Includes gas release from all surfaces. Cannot establish a component helium leak rate or acceptance.' };
    },
  },
};
