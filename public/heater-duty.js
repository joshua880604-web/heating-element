const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const time = ['minutes', 'Available heating time (min)', 20, 0.001, 100000];
const losses = ['loss', 'Average heat loss during warm-up (kW)', 0.5, 0, 100000];

export const heaterDuty = {
  defrostEnergy: {
    product: 'defrost-heaters', title: 'Defrost energy per cycle',
    button: 'Compare electrical energy',
    fields: [['watts', 'Combined full-on heater power (W)', 1200, 0.001, 1e7],
      ['timer', 'Scheduled cycle duration (min)', 20, 0.001, 1440],
      ['on', 'Actual energized time in this cycle (min)', 12, 0, 1440],
      ['cycles', 'Identical cycles per day', 4, 1, 1440]],
    calculate({ watts, timer, on, cycles }) {
      if (on > timer || !Number.isInteger(cycles) || Math.round(timer * 1000) * cycles > 1440000) {
        throw new RangeError('Use whole, non-overlapping cycles within one day. Energized time cannot exceed the scheduled duration.');
      }
      const energy = watts * on / 60000;
      const daily = energy * cycles;
      const scheduled = watts * timer / 60000;
      return { energy, daily, scheduled,
        message: `Actual on-time estimate ≈ ${fmt(energy)} kWh per cycle or ${fmt(daily)} kWh per day. Full timer window ≈ ${fmt(scheduled)} kWh per cycle.`,
        note: 'One constant-power group. Use measured input and energized time. Excludes refrigeration recovery, fans and independently switched heaters.' };
    },
  },
  heaterStages: {
    product: 'other', title: 'Heating element duty by operating stage', button: 'Compare stage loads',
    fields: [['energy', 'Net stored energy increase (kJ)', 5400, 0, 1e9], time, losses,
      ['production', 'Total continuous production duty including losses (kW)', 6, 0, 100000]],
    calculate({ energy, minutes, loss, production }) {
      const startup = energy / (60 * minutes) + loss;
      const duty = Math.max(startup, production);
      return { startup, duty, message: `Warm-up ≈ ${fmt(startup)} kW. Production = ${production} kW. Larger thermal duty ≈ ${fmt(duty)} kW.`,
        note: 'Separate stages at constant average load. Check simultaneous loads, transfer efficiency and electrical limits before selecting installed power.' };
    },
  },
  tankRecovery: {
    product: 'immersion-heaters', title: 'Immersion heater recovery after a draw', button: 'Estimate recovery time',
    fields: [['mass', 'Replacement liquid mass (kg)', 20, 0.001, 1e7],
      ['cp', 'Mean specific heat (kJ/kg·K)', 4.18, 0.001, 100],
      ['rise', 'Target minus incoming temperature (°C)', 45, 0.001, 2000],
      ['power', 'Power transferred to tank (kW)', 6, 0.001, 100000],
      ['loss', 'Average tank loss (kW)', 0.5, 0, 100000],
      ['minutes', 'Time between draws (min)', 10, 0.001, 100000]],
    calculate({ mass, cp, rise, power, loss, minutes }) {
      const energy = mass * cp * rise;
      const required = energy / (60 * minutes) + loss;
      const recovery = power > loss ? energy / (60 * (power - loss)) : null;
      const capacity = Math.max(0, power - loss) * minutes * 60 / (cp * rise);
      return { energy, required, recovery, capacity,
        message: `Energy deficit ≈ ${fmt(energy)} kJ. ${recovery === null ? 'No net heating available.' : `Recovery ≈ ${fmt(recovery)} min.`} Required transfer ≈ ${fmt(required)} kW. Recoverable refill mass in this interval ≈ ${fmt(capacity)} kg.`,
        note: 'One draw from a mixed tank initially at target. No further flow, phase change or change in vessel energy during recovery.' };
    },
  },
  sheathLength: {
    product: 'tubular-heaters', title: 'Required heated sheath length', button: 'Compare available heated length',
    fields: [['watts', 'Power per element (W)', 240, 0.001, 1e7],
      ['diameter', 'Sheath outside diameter (mm)', 8, 0.001, 1000],
      ['limit', 'Application-specific average load limit (W/cm²)', 3, 0.001, 10000],
      ['available', 'Available heated centerline length (mm)', 312.832, 0.001, 1e6]],
    calculate({ watts, diameter, limit, available }) {
      const needed = 100 * watts / (Math.PI * diameter * limit);
      const margin = available - needed;
      return { needed, margin, message: `Minimum active length ≈ ${fmt(needed)} mm. ${margin < 0 ? 'Shortfall' : 'Reserve'} ≈ ${fmt(Math.abs(margin))} mm.`,
        note: 'Uniform loading on a circular sheath. Exclude cold ends. Verify bend geometry, local cooling and the project limit separately.' };
    },
  },
  micaTaper: {
    product: 'mica-band-heaters', title: 'Mica band fit across a tapered barrel', button: 'Compare edge gaps',
    fields: [['first', 'Barrel diameter at first edge (mm)', 100, 0.001, 10000],
      ['second', 'Barrel diameter at second edge (mm)', 99.6, 0.001, 10000],
      ['gap', 'First edge gap along barrel arc (mm)', 5, 0, 40000]],
    calculate({ first, second, gap }) {
      if (gap >= Math.PI * first) throw new RangeError('The gap must be smaller than the barrel circumference.');
      const change = Math.PI * (Math.round(second * 1000) - Math.round(first * 1000)) / 1000;
      const other = gap + change;
      return { change, other, message: `Circumference change ≈ ${fmt(change)} mm. Second edge gap ≈ ${fmt(other)} mm.${other < 0 ? ' Negative gap implies overlap in this model.' : ''}`,
        note: 'Single split, equal developed band length at both edges and circular sections. Check actual contact and clamp travel separately.' };
    },
  },
  finBypass: {
    product: 'finned-tubular-heaters', title: 'Finned heater airflow and bypass', button: 'Compare air temperature rises',
    fields: [['flow', 'Total inlet flow at actual conditions (m³/h)', 1000, 0.001, 1e8],
      ['bypass', 'Inlet flow bypassing the fin bank (%)', 25, 0, 99.999],
      ['density', 'Inlet air density (kg/m³)', 1.2, 0.001, 100],
      ['cp', 'Mean specific heat (kJ/kg·K)', 1.005, 0.001, 100],
      ['power', 'Heat delivered to air (kW)', 6, 0, 1e6]],
    calculate({ flow, bypass, density, cp, power }) {
      const through = flow * (100 - bypass) / 100;
      const mixed = 3600 * power / (flow * density * cp);
      const bank = mixed * flow / through;
      return { through, mixed, bank, message: `Fin bank flow ≈ ${fmt(through)} m³/h. Bank air rise ≈ ${fmt(bank)} °C. Fully mixed rise ≈ ${fmt(mixed)} °C.`,
        note: 'Steady sensible heating with common inlet conditions and unheated bypass. No prediction of fin or sheath temperature.' };
    },
  },
};
