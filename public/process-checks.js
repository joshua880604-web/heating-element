// Form values are limited to three decimal places. Compare limits before rounding.
const ticks = x => Math.round(x * 1000);
const mm = (id, label, value, min = 0) => [id, label + ' (mm)', value, min, 100000];
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const margin = n => n === 0 ? 'At the specified gap with no reserve.' :
  (n < 0 ? 'Shortfall' : 'Reserve') + ' = ' + fmt(Math.abs(n)) + ' mm.';

export const processChecks = {
  fanEnvelope: {
    product: 'air-fryer-heating-elements', title: 'Air fryer tube clearance to the fan sweep',
    button: 'Check axial clearance',
    fields: [
      mm('center', 'Bracket datum to nearest tube centerline', 19),
      mm('diameter', 'Maximum tube diameter', 8, 0.001),
      mm('fan', 'Same datum to nominal blade face', 11),
      mm('float', 'Blade travel toward tube', 0.8),
      mm('shift', 'Tube travel toward blade', 0.5),
      mm('required', 'Minimum gap on drawing', 3),
    ],
    calculate({ center, diameter, fan, float, shift, required }) {
      const gap2 = 2 * (ticks(center) - ticks(fan) - ticks(float) - ticks(shift)) - ticks(diameter);
      const gap = gap2 / 2000, reserve = (gap2 - 2 * ticks(required)) / 2000;
      return { gap, reserve,
        message: `Minimum axial gap = ${gap} mm. ${margin(reserve)}${gap <= 0 ? ' Contact or interference is possible.' : ''}`,
        note: 'Common axial datum with the tube beyond the blade face. Check the entire rotating envelope, guard and hot distortion on the assembly drawing.' };
    },
  },
  furnaceLining: {
    product: 'muffle-furnace-thermocouples', title: 'Muffle furnace junction position after relining',
    button: 'Compare projections',
    fields: [
      mm('reach', 'Seat to probe tip', 180, 0.001),
      mm('setback', 'Original junction setback from tip', 8),
      mm('oldFace', 'Seat to original hot face', 130),
      mm('newFace', 'Seat to replacement hot face', 145),
      mm('newSetback', 'Replacement junction setback from tip', 8),
      mm('limit', 'Maximum permitted tip reach from seat', 190, 0.001),
    ],
    calculate({ reach, setback, oldFace, newFace, newSetback, limit }) {
      if (setback > reach || newSetback > reach) throw new RangeError('Setback exceeds the tip reach used for comparison.');
      const original = ticks(reach) - ticks(setback) - ticks(oldFace);
      if (original < 0) throw new RangeError('Original junction behind the hot face. Verify the intended sensing position and seat datum.');
      if (limit < newFace) throw new RangeError('The tip limit is behind the new hot face. Check the seat datum and guard clearance.');
      const before = original / 1000;
      const after = (ticks(reach) - ticks(newSetback) - ticks(newFace)) / 1000;
      const proposed = original + ticks(newFace) + ticks(newSetback);
      const reserve = (ticks(limit) - proposed) / 1000;
      const status = reserve < 0 ? `Exceeds reach limit by ${-reserve} mm. Review the mount before ordering.`
        : reserve === 0 ? 'At the reach limit with no reserve for variation.' : `Remaining reach allowance = ${reserve} mm.`;
      return { before, after, required: proposed / 1000, reserve,
        message: `At the original length, junction projection changes from ${before} to ${after} mm. Matching the original projection requires ${proposed / 1000} mm tip reach. ${status}${after <= 0 ? ' At the original length the new junction is at or behind the hot face.' : ''}`,
        note: 'Use one seat datum and a limit that already includes guard clearance. Confirm both setbacks, thermal expansion, support and actual temperature under load.' };
    },
  },
  radiatorGrowth: {
    product: 'radiator-heating-elements', title: 'Radiator rod growth and hot divider clearance',
    button: 'Estimate hot tip gap',
    fields: [
      mm('rod', 'Maximum installed cold reach', 600, 0.001),
      mm('divider', 'Minimum cold distance to divider', 606, 0.001),
      ['alpha', 'Mean rod expansion coefficient (µm/m·K)', 17, 0, 100],
      ['rise', 'Mean rod temperature rise (K)', 100, 0, 1000],
      mm('approach', 'Divider movement toward seat', 0.5),
      mm('required', 'Minimum hot gap on drawing', 5),
    ],
    calculate({ rod, divider, alpha, rise, approach, required }) {
      // Use a common integer scale for a reliable zero-margin comparison.
      const growth = BigInt(ticks(rod)) * BigInt(ticks(alpha)) * BigInt(ticks(rise));
      const gapRaw = BigInt(ticks(divider) - ticks(rod) - ticks(approach)) * 10n ** 12n - growth;
      const gap = Number(gapRaw) / 1e15;
      const reserve = Number(gapRaw - BigInt(ticks(required)) * 10n ** 12n) / 1e15;
      const extension = Number(growth) / 1e15;
      return { extension, gap, reserve,
        message: `Rod growth ≈ ${fmt(extension)} mm. Hot tip gap ≈ ${fmt(gap)} mm. ${margin(reserve)}${gap <= 0 ? ' Check for contact with the divider.' : ''}`,
        note: 'Free axial expansion from a fixed seat. Use the effective coefficient and mean metal temperature for the actual rod. Check bowing and fill conditions separately.' };
    },
  },
  drainTiming: {
    product: 'drain-pan-heating-elements', title: 'Drain pan heating and runoff timing',
    button: 'Compare time windows',
    fields: [
      ['start', 'Pan heater on (min)', 2, 0, 1440], ['stop', 'Pan heater off (min)', 16, 0, 1440],
      ['first', 'First runoff at pan (min)', 5, 0, 1440], ['last', 'Last runoff at pan (min)', 19, 0, 1440],
    ],
    calculate({ start, stop, first, last }) {
      if (stop <= start || last <= first) throw new RangeError('Each interval must end after it starts. Use elapsed minutes from one cycle origin.');
      const early = Math.max(0, ticks(Math.min(start, last)) - ticks(first)) / 1000;
      const late = Math.max(0, ticks(last) - ticks(Math.max(stop, first))) / 1000;
      const overlap = Math.max(0, ticks(Math.min(stop, last)) - ticks(Math.max(start, first))) / 1000;
      return { early, late, overlap,
        message: `Runoff interval with power on = ${overlap} min. Before switch-on = ${early} min. After switch-off = ${late} min.`,
        note: 'One uninterrupted heating interval and one observed runoff window. Power timing cannot establish pan temperature, water volume or drainage performance.' };
    },
  },
  chamberSpread: {
    product: 'incubator-heating-elements', title: 'Incubator temperature spread and common offset',
    button: 'Check the temperature band',
    fields: [
      ['target', 'Target (°C)', 37, -100, 300],
      ['band', 'Allowed deviation either side (K)', 0.5, 0, 100],
      ['low', 'Coldest measured location (°C)', 36.3, -100, 300],
      ['high', 'Warmest measured location (°C)', 37.5, -100, 300],
      ['error', 'Symmetric reading allowance per point (K)', 0.1, 0, 100],
    ],
    calculate({ target, band, low, high, error }) {
      if (low > high) throw new RangeError('Coldest location cannot exceed the warmest.');
      const min = ticks(target) - ticks(band) - ticks(low) + ticks(error);
      const max = ticks(target) + ticks(band) - ticks(high) - ticks(error);
      const spread = (ticks(high) - ticks(low)) / 1000;
      const excess = (min - max) / 1000;
      return { spread, min: min / 1000, max: max / 1000, excess,
        message: `Measured spread = ${spread} K. ${min > max ? 'No common shift fits. Allowance-adjusted span exceeds the band by ' + excess + ' K.' : 'Common temperature shift that fits = ' + min / 1000 + ' to ' + max / 1000 + ' K.'}`,
        note: 'Assumes both extremes move by the same amount. Compare simultaneous stabilized readings under the same load. This is not a controller adjustment instruction.' };
    },
  },
  stillResidue: {
    product: 'distiller-heating-elements', title: 'Batch distiller residual water and concentration factor',
    button: 'Check batch endpoint',
    fields: [
      ['fill', 'Starting liquid mass (kg)', 4, 0.001, 100000],
      ['removed', 'Water vaporized up to switch-off (kg)', 3.2, 0, 100000],
      ['coast', 'Further evaporation after switch-off (kg)', 0.1, 0, 100000],
      ['minimum', 'Required liquid remaining (kg)', 1, 0.001, 100000],
    ],
    calculate({ fill, removed, minimum, coast }) {
      if (removed >= fill) throw new RangeError('The batch must retain liquid. Check evaporation and initial charge.');
      if (minimum > fill) throw new RangeError('The starting charge is below the specified minimum.');
      const left = ticks(fill) - ticks(removed);
      const factor = ticks(fill) / left;
      const reserve = (left - ticks(minimum)) / 1000;
      const final = left - ticks(coast);
      const limit = (ticks(fill) - ticks(minimum) - ticks(coast)) / 1000;
      if (final <= 0) throw new RangeError('No liquid would remain after further evaporation. Review the measured losses and low-water protection.');
      const finalReserve = (final - ticks(minimum)) / 1000;
      const finalFactor = ticks(fill) / final;
      return { remaining: left / 1000, factor, reserve, finalMass: final / 1000, finalFactor, finalReserve, limit,
        message: `At switch-off = ${left / 1000} kg (${fmt(factor)}× initial). After further evaporation = ${final / 1000} kg (${fmt(finalFactor)}× initial). ${finalReserve < 0 ? 'Below the specified minimum by ' + -finalReserve + ' kg.' : 'Final margin = ' + finalReserve + ' kg.'} ${limit < 0 ? 'Even the starting charge lacks the required reserve.' : 'Maximum evaporation before switch-off by mass balance = ' + limit + ' kg.'}`,
        note: 'Ideal concentration factors for nonvolatile solutes. Only water leaves as vapor. Assumes no refill, liquid carryover or precipitation. Verify actual minimum level and protective cutouts separately.' };
    },
  },
  armorSweep: {
    product: 'armored-thermocouples', title: 'Thermocouple lead armor across a moving contact point',
    button: 'Check protected span',
    fields: [
      mm('start', 'Start of armor from fixed termination', 80),
      mm('length', 'Continuous protected length', 400, 0.001),
      mm('near', 'Nearest rub position along cable', 100), mm('far', 'Farthest rub position along cable', 470),
      mm('buffer', 'Required extra protection each end', 20),
    ],
    calculate({ start, length, near, far, buffer }) {
      if (near > far || buffer > near) throw new RangeError('Check the contact positions and allow room before the nearest point.');
      const first = ticks(near) - ticks(buffer), last = ticks(far) + ticks(buffer);
      const entry = (first - ticks(start)) / 1000;
      const exit = (ticks(start) + ticks(length) - last) / 1000;
      return { entry, exit, span: (last - first) / 1000,
        message: `Required armor interval = ${first / 1000}–${last / 1000} mm. Near-end margin = ${entry} mm. Far-end margin = ${exit} mm.${entry < 0 || exit < 0 ? ' Negative margin indicates missing coverage.' : ''}`,
        note: 'Distances follow the cable from one termination. Check the entire travel, bend radius, end support and flex rating separately.' };
    },
  },
  retortTime: {
    product: 'retort-thermocouples', title: 'Retort thermocouple comparison at a shared timestamp',
    button: 'Align reference readings',
    fields: [
      ['first', 'Reference at start (°C)', 110, -100, 500],
      ['last', 'Reference at end (°C)', 114, -100, 500],
      ['interval', 'Time between reference records (s)', 20, 0.001, 86400],
      ['elapsed', 'Probe sample time after start (s)', 15, 0, 86400],
      ['probe', 'Probe reading at sample time (°C)', 112.8, -100, 500],
    ],
    calculate({ first, last, interval, elapsed, probe }) {
      if (elapsed > interval) throw new RangeError('Probe time lies outside the reference interval. Use bracketing records.');
      const width = ticks(interval), time = ticks(elapsed);
      const weighted = ticks(first) * (width - time) + ticks(last) * time;
      const reference = weighted / (1000 * width);
      const residual = (ticks(probe) * width - weighted) / (1000 * width);
      return { reference, residual,
        message: `Interpolated reference ≈ ${fmt(reference)} °C. Probe minus reference ≈ ${fmt(residual)} °C.`,
        note: 'Use synchronized clocks, adjacent measurement points and a locally linear trend. This estimate cannot separate response lag, temperature gradients and calibration error.' };
    },
  },
};
