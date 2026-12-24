// Sensible heating of liquid water only. Power is net heat delivered to the water.
const cp = 4.18; // kJ/(kg K)
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = n => Math.round(n * 1000);
const mass = (key, label, value) => [key, label + ' (kg)', value, 0.001, 10000];
const temperatures = (inlet, target) => [
  ['inlet', 'Inlet water (°C)', inlet, 0, 99.999],
  ['target', 'Target water (°C)', target, 0.001, 99.999],
];
const net = value => ['power', 'Net heat to water (kW)', value, 0.001, 1000];
function rise(inlet, target) {
  if (target <= inlet) throw new RangeError('Enter a target above the inlet temperature.');
  return (milli(target) - milli(inlet)) / 1000;
}

export const waterChecks = {
  boilerRefill: {
    product: 'water-boiler-heating-elements',
    title: 'Cold start and recovery between boiler draws',
    button: 'Check the refill interval',
    fields: [
      mass('tank', 'Water at full operating level', 15),
      mass('refill', 'Water replaced per draw', 4),
      ...temperatures(15, 90), net(3),
      ['interval', 'Time between draws (s)', 300, 0.001, 86400],
      ['delay', 'Time without heat per interval (s)', 30, 0, 86400],
    ],
    calculate({ tank, refill, inlet, target, power, interval, delay }) {
      const energy = cp * rise(inlet, target);
      if (refill > tank) throw new RangeError('The single draw cannot exceed the operating water mass.');
      if (delay >= interval) throw new RangeError('No heating time remains. Check the interval and time without heat.');
      const available = (milli(interval) - milli(delay)) / 1000;
      const start = tank * energy / power / 60;
      const recovery = refill * energy / power;
      const required = refill * energy / available;
      const margin = (available * power - refill * energy) / power;
      const timing = Math.abs(margin) < 1e-9 ? 'No time reserve.'
        : margin < 0 ? 'Short by ' + fmt(-margin) + ' s.' : 'Reserve ≈ ' + fmt(margin) + ' s.';
      return { start, recovery, required, margin,
        message: `Cold start ≈ ${fmt(start)} min of heating. Refill ≈ ${fmt(recovery)} s with ${available} s available. ${timing} Net power needed ≈ ${fmt(required)} kW.`,
        note: 'Liquid water only, 4.18 kJ/(kg·K). Equal draws from a recovered tank. Excludes vessel warm-up and evaporation. Check the actual fill interlock.' };
    },
  },
  tanklessDemand: {
    product: 'tankless-water-heater-elements',
    title: 'Simultaneous hot water flow and heating capacity',
    button: 'Check peak flow at the target temperature',
    fields: [
      ['first', 'First hot branch (L/min)', 5, 0.001, 1000],
      ['second', 'Other simultaneous hot flow (L/min)', 3, 0, 1000],
      ...temperatures(10, 45), net(18),
      ['activation', 'Documented start flow (L/min)', 1, 0.001, 1000],
    ],
    calculate({ first, second, inlet, target, power, activation }) {
      const delta = rise(inlet, target);
      const flow = (milli(first) + milli(second)) / 1000;
      const required = flow * cp * delta / 60;
      const capacity = power * 60 / (cp * delta);
      const status = flow < activation ? 'Below start flow. Heating cannot be assumed.'
        : Math.abs(power - required) < 1e-10 ? 'At the thermal limit with no reserve.'
        : power < required ? `Short by ${fmt(required - power)} kW. Estimated outlet at full net power ≈ ${fmt(inlet + power * 60 / (cp * flow))} °C.`
        : 'Within the heating budget. Verify modulation and flow limits.';
      return { flow, required, capacity,
        message: `Total hot flow = ${flow} L/min. Net demand ≈ ${fmt(required)} kW. Thermal capacity at target ≈ ${fmt(capacity)} L/min. ${status}`,
        note: 'Steady liquid water, 1 kg/L and 4.18 kJ/(kg·K). Excludes cold bypass. Verify minimum running flow, pressure drop and protective controls separately.' };
    },
  },
  dispenserDraws: {
    product: 'water-dispenser-heating-elements',
    title: 'Three successive draws from a hot reservoir',
    button: 'Estimate water temperature before each draw',
    fields: [
      mass('tank', 'Water in hot reservoir', 2),
      mass('draw', 'Water removed per cup', 0.25),
      ...temperatures(20, 85), net(0.5),
      ['seconds', 'Effective heating time between cups (s)', 40, 0, 3600],
    ],
    calculate({ tank, draw, inlet, target, power, seconds }) {
      const delta = rise(inlet, target);
      if (draw > tank) throw new RangeError('A single cup cannot exceed the hot reservoir water mass.');
      const recovery = draw * cp * delta / power;
      const afterRefill = before => Math.min(target,
        before - (before - inlet) * (draw / tank) + power * seconds / (tank * cp));
      const second = afterRefill(target);
      const third = afterRefill(second);
      return { second, third, recovery,
        message: `Before cups 1, 2 and 3 ≈ ${target}, ${fmt(second)} and ${fmt(third)} °C. Full recovery after cup 1 ≈ ${fmt(recovery)} s of heating.`,
        note: 'Start at target. Withdraw, refill completely, mix and heat up to target. Liquid water at 4.18 kJ/(kg·K). Check actual outlet temperatures separately.' };
    },
  },
};
