// The shared sizing form accepts up to three decimal places. Compare integer
// thousandths before displaying dimensions, temperature differences or power.
const ticks = value => Math.round(value * 1000);
const mm = n => `${n / 1000} mm`;
const dimension = (id, label, value, min = 0) => [id, label + ' (mm)', value, min, 100000];
const amps = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;

export const zoneAndContactChecks = {
  unequalZones: {
    product: 'cartridge-heaters-with-controllers',
    title: 'Two different cartridge heater zones',
    button: 'Calculate both zones',
    fields: [
      ['voltage', 'Rated supply across each heater (V)', 230, 0.001, 10000],
      ['countA', 'Zone A · heaters in parallel', 2, 1, 1000],
      ['powerA', 'Zone A · watts per heater', 300, 0.001, 1000000],
      ['countB', 'Zone B · heaters in parallel', 1, 1, 1000],
      ['powerB', 'Zone B · watts per heater', 450, 0.001, 1000000],
    ],
    calculate({ voltage, countA, powerA, countB, powerB }) {
      if (!Number.isInteger(countA) || !Number.isInteger(countB)) {
        throw new RangeError('Enter a whole number of heaters in each zone.');
      }
      const a = ticks(powerA) * countA;
      const b = ticks(powerB) * countB;
      const ampsA = a / ticks(voltage);
      const ampsB = b / ticks(voltage);
      const total = (a + b) / 1000;
      return {
        ampsA, ampsB, total,
        message: `A: ${a / 1000} W (≈ ${amps(ampsA)} A). B: ${b / 1000} W (≈ ${amps(ampsB)} A). Both fully on: ${total} W of heater load.`,
        note: 'Parallel resistive heaters at the same rated voltage. Mark the components to quote per zone. Confirm switching, heat dissipation and independent protection separately.',
      };
    },
  },
  transitionLocation: {
    product: 'inconel-thermocouples',
    title: 'Probe transition clearance',
    button: 'Locate the transition',
    fields: [
      dimension('length', 'Tip to start of transition', 240, 0.001),
      dimension('insertion', 'Tip to mounting face', 160),
      dimension('hot', 'Hot zone beyond mounting face', 60),
    ],
    calculate({ length, insertion, hot }) {
      const exposed = ticks(length) - ticks(insertion);
      if (exposed < 0) throw new RangeError('The mounting face is beyond the start of the transition. Check the assembly drawing.');
      const gap = exposed - ticks(hot);
      return {
        clearance: gap / 1000,
        message: gap > 0 ? `The transition starts ${mm(gap)} beyond the hot zone. Verify the local temperature before accepting this length.`
          : gap < 0 ? `The transition starts ${mm(-gap)} inside the hot zone. Review the sheath length before ordering.`
          : 'The transition starts at the hot boundary. No geometric clearance remains.',
        note: 'Straight axial dimensions from the same tip. Check actual transition, seal and lead temperatures against their individual limits, including heat soak and tolerances.',
      };
    },
  },
  remountSpread: {
    product: 'surface-mount-thermocouple',
    title: 'Surface probe remounting spread',
    button: 'Compare three readings',
    fields: [79.8, 80.4, 80.1].map((v, i) => ['run' + (i + 1), `Mount ${i + 1} · stable reading (°C)`, v, -273.15, 3000]),
    calculate({ run1, run2, run3 }) {
      const readings = [run1, run2, run3].map(ticks);
      const low = Math.min(...readings);
      const high = Math.max(...readings);
      const spread = (high - low) / 1000;
      return {
        spread,
        message: `Lowest ${low / 1000} °C, highest ${high / 1000} °C. Three-mount spread: ${spread} °C.`,
        note: 'Compare the range with your remounting requirement. Keep the point, reference conditions, contact force and lead support consistent. Even zero spread can hide a systematic error.',
      };
    },
  },
  patchPlacement: {
    product: 'self-adhesive-thermocouples',
    title: 'Stick-on thermocouple placement',
    button: 'Find usable edge positions',
    fields: [
      dimension('land', 'Usable bonding length', 24, 0.001),
      dimension('pad', 'Full patch length', 20, 0.001),
      dimension('offset', 'Junction from left patch edge', 4),
      dimension('start', 'Target start from surface datum', 10),
      dimension('end', 'Target end from surface datum', 16),
      dimension('placement', 'Placement tolerance (±)', 0),
      dimension('junction', 'Junction offset tolerance (±)', 0),
    ],
    calculate({land, pad, offset, start, end, placement, junction}) {
      const [u, l, d, x, y, p, j] = [land, pad, offset, start, end, placement, junction].map(ticks);
      if (x > y || y > u) throw new RangeError('Keep the ordered target limits inside the usable bonding length.');
      if (d < j || d + j > l) throw new RangeError('The junction and its offset tolerance must fit within the patch length.');
      // The patch edge can move ±p. The junction can move ±(p + j).
      const low = Math.max(p, x - d + p + j);
      const high = Math.min(u - l - p, y - d - p - j);
      let message;
      if (low > high) {
        message = u < l + 2 * p ? 'The patch cannot fit with the stated placement allowance. Review the usable surface and patch length.'
          : y - x < 2 * (p + j) ? 'The target is too narrow for the combined tolerances. Review the fixture and junction offset tolerance.'
          : 'The patch fits, but no left-edge position keeps the junction on target. Review the junction offset or usable bonding area.';
      } else {
        message = low === high ? `Only one nominal left-edge position: ${mm(low)} from the datum. No extra margin.`
          : `Set the left patch edge between ${mm(low)} and ${mm(high)} from the surface datum.`;
      }
      return {
        fits: low <= high, low: low / 1000, high: high / 1000, message,
        note: 'Fixed orientation, full backing support and inclusive target edges. Zero tolerance assumes nominal dimensions. Check patch width, length variation, heat movement, lead clearance and bond limits separately.',
      };
    },
  },
};
