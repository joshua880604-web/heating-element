// Inputs have at most three decimals. Keep fit comparisons in integer micrometres
// until display, including the diametral difference for a two-sided gap.
const um = mm => Math.round(mm * 1000);
const size = (id, label, value, min = 0.001) => [id, label + ' (mm)', value, min, 100000];
const margin = value => value === 0 ? 'at the limit with no spare clearance'
  : value > 0 ? `${value / 1000} mm spare` : `${-value / 1000} mm short`;
function clearance(spare, required) {
  const actual = spare + required;
  const contact = actual < 0 ? ` (${-actual / 1000} mm overlap)` : actual === 0 ? ' (contact)' : '';
  return margin(spare) + contact;
}
const kw = value => value > 0 && value < 0.005 ? 'under 0.005 kW' : `${value.toFixed(2)} kW`;

function loadSummary(demand, available) {
  const difference = available - demand;
  const status = Math.abs(difference) <= Number.EPSILON * Math.max(demand, available) * 4
    ? 'no reserve' : kw(Math.abs(difference)) + (difference > 0 ? ' spare' : ' short');
  return kw(demand) + ' needed, ' + status;
}

export const immersionChecks = {
  tankMakeup: {
    product: 'immersion-heaters',
    title: 'Tank warm-up and continuous makeup water',
    button: 'Compare both loads',
    fields: [
      ['litres', 'Starting water volume (L)', 500, 0.001, 1000000],
      ['rise', 'Target minus starting temperature (°C)', 40, 0.001, 99],
      ['minutes', 'Time allowed for warm-up (min)', 120, 0.001, 100000],
      ['flow', 'Continuous replacement flow (L/min)', 5, 0, 100000],
      ['makeupRise', 'Target minus makeup temperature (°C)', 40, 0, 99],
      ['power', 'Heat available to water (kW)', 12, 0, 1000000],
    ],
    calculate({ litres, rise, minutes, flow, makeupRise, power }) {
      const start = litres * 4.186 * rise / (minutes * 60);
      const makeup = flow * 4.186 * makeupRise / 60;
      return {
        start, makeup,
        message: `Warm-up: ${loadSummary(start, power)}. Continuous makeup: ${loadSummary(makeup, power)}.`,
        note: 'Separate stages at constant available heat. Mixed water at 1 kg/L and 4.186 kJ/(kg·K). Excludes vessel heating, losses and evaporation. Check concurrent loads separately.',
      };
    },
  },
  rimWithdrawal: {
    product: 'over-the-side-immersion',
    title: 'L-shaped heater reach and lift-out clearance',
    button: 'Check the lift path',
    fields: [
      size('working', 'Riser axis to obstruction in service', 360),
      size('passage', 'Axis to nearest obstruction during lift', 300),
      size('reach', 'Maximum reach from axis including guard', 310),
      size('gap', 'Required side gap', 15, 0),
    ],
    calculate({ working, passage, reach, gap }) {
      const required = um(reach) + um(gap);
      const installed = um(working) - required;
      const lift = um(passage) - required;
      return {
        installed: installed / 1000, lift: lift / 1000,
        message: `In service: ${clearance(installed, um(gap))}. Straight lift: ${clearance(lift, um(gap))}.`,
        note: 'One side of a fixed vertical path, measured from the same riser axis. Check the opposite side, full width, overhead space, mounting tolerances and liquid cover separately.',
      };
    },
  },
  drumPassage: {
    product: 'drum-immersion-heaters',
    title: 'Clear bore through a drum bung and adapter',
    button: 'Check the opening',
    fields: [
      size('bore', 'Smallest clear inside diameter', 46),
      size('envelope', 'Largest diameter that must pass', 44),
      size('gap', 'Required gap per side', 1.5, 0),
    ],
    calculate({ bore, envelope, gap }) {
      const difference = um(bore) - um(envelope);
      const extra = difference - 2 * um(gap);
      const minimum = um(envelope) + 2 * um(gap);
      const result = difference < 0
        ? `Cannot pass straight through. The heater exceeds the bore by ${-difference / 1000} mm in diameter.`
        : `Radial gap ${difference / 2000} mm. After the allowance: ${clearance(extra / 2, um(gap))} per side.`;
      return {
        radial: difference / 2000, spare: extra / 2000, minimum: minimum / 1000,
        message: `${result} Minimum bore with this allowance: ${minimum / 1000} mm.`,
        note: 'Round, concentric passage only. Zero spare leaves no tolerance. Check thread engagement, supports, liquid compatibility, low-level protection and cover separately.',
      };
    },
  },
  waterElementFit: {
    product: 'low-watt-density-water-heating-elements',
    title: 'Water element replacement depth',
    button: 'Compare insertion lengths',
    fields: [
      size('depth', 'Installed datum to first obstruction', 240),
      size('oldLength', 'A · Original immersed length', 206),
      size('newLength', 'B · Proposed immersed length', 248),
      size('gap', 'Required end gap', 10, 0),
    ],
    calculate({ depth, oldLength, newLength, gap }) {
      const limit = um(depth) - um(gap);
      const original = limit - um(oldLength);
      const proposed = limit - um(newLength);
      return {
        original: original / 1000, proposed: proposed / 1000,
        message: `A: ${clearance(original, um(gap))}. B: ${clearance(proposed, um(gap))}. B needs at least ${(um(newLength) + um(gap)) / 1000} mm to the obstruction.`,
        note: 'Axial dimensions from the same installed datum. Use drawing limits after thread engagement. Verify width, withdrawal, water chemistry, sheath, seal, supply and minimum liquid cover separately.',
      };
    },
  },
};
