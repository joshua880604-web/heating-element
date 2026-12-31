export const coreChecks = {
  extensionLoop: {
    product: 'thermocouple-extension-wire',
    title: 'Extension wire loop resistance budget',
    button: 'Check the proposed run',
    fields: [
      ['length', 'One-way cable length (m)', 20, 0.001, 10000],
      ['pair', 'Pair resistance at service temperature (Ω/m)', 0.6, 0.001, 1000],
      ['other', 'Other series resistance including contacts (Ω)', 0.4, 0, 100000],
      ['limit', 'Receiver loop resistance limit (Ω)', 10, 0.001, 100000],
    ],
    calculate({ length, pair, other, limit }) {
      // Use microohms for the comparison, including exact zero margin.
      const milli = value => Math.round(value * 1000);
      const cable = milli(length) * milli(pair);
      const total = cable + milli(other) * 1000;
      const budget = (milli(limit) - milli(other)) * 1000;
      const margin = (budget - cable) / 1e6;
      const maxLength = Math.max(0, budget / milli(pair) / 1000);
      const available = budget <= 0 ? 'No resistance allowance remains for cable.'
        : `Maximum one-way length ≈ ${format(maxLength)} m at the entered pair resistance.`;
      return {
        total: total / 1e6, margin, maxLength,
        message: `Total loop = ${total / 1e6} Ω. ${margin < 0 ? 'Excess' : 'Remaining allowance'} = ${Math.abs(margin)} Ω. ${available}`,
        note: 'Pair resistance includes both legs. Compare only with a loop limit. Confirm thermoelectric grade and receiver diagnostics separately.',
      };
    },
  },
  kResponse: {
    product: 'type-k',
    title: 'Type K probe response at the sampling deadline',
    button: 'Compare probe lag',
    fields: [
      ['step', 'Absolute temperature step (°C)', 100, 0.001, 2000],
      ['band', 'Allowed dynamic lag (°C)', 2, 0.001, 2000],
      ['tau', 'Original time constant (s)', 4, 0.001, 10000],
      ['time', 'Available dwell (s)', 10, 0, 100000],
      ['candidate', 'Candidate time constant (s, optional)', 2.5, 0.001, 10000],
    ],
    optional: ['candidate'],
    calculate({ step, band, tau, time, candidate }) {
      const factor = Math.max(0, Math.log(step / band));
      const limit = factor > 0 ? time / factor : null;
      const target = limit === null ? 'The initial step is already within the band.'
        : time === 0 ? 'A positive dwell is required.'
        : `Target time constant ≤ approximately ${format(limit)} s.`;
      function response(label, seconds) {
        const required = seconds * factor;
        const residual = step * Math.exp(-time / seconds);
        const within = required <= time;
        const lag = residual < 0.0001 ? '< 0.0001' : '≈ ' + format(residual);
        return {required, residual, within,
          text: `${label} · time to band ≈ ${format(required)} s. Lag ${lag} °C (${within ? 'within band' : 'outside band'}).`};
      }
      const original = response('Original', tau);
      const other = candidate === undefined ? null : response('Candidate', candidate);
      return {
        required: original.required, residual: original.residual, within: original.within, limit, candidate: other,
        message: [original.text, other?.text, target].filter(Boolean).join(' '),
        note: 'First-order step with no delay. Use the same medium, flow and mounting. Verify the measured trace, controller delay and static error budget separately.',
      };
    },
  },
  tChamber: {
    product: 'type-t',
    title: 'Type T chamber comparison at two positions',
    button: 'Compare signed deviations',
    fields: [
      ['probeA', 'Probe at position A (°C)', -78.4, -270, 400],
      ['refA', 'Reference at A (°C)', -80, -270, 400],
      ['probeB', 'Probe at position B (°C)', -80.1, -270, 400],
      ['refB', 'Reference at B (°C)', -80.4, -270, 400],
    ],
    calculate({ probeA, refA, probeB, refB }) {
      const milli = value => Math.round(value * 1000);
      const first = milli(probeA) - milli(refA);
      const second = milli(probeB) - milli(refB);
      const change = (second - first) / 1000;
      return {
        a: first / 1000, b: second / 1000, change,
        message: `Probe minus reference at A = ${first / 1000} °C, at B = ${second / 1000} °C. Change in deviation (B − A) = ${change} °C.`,
        note: 'Stabilized paired readings at each position. Review reference uncertainty, airflow and lead routing before assigning a cause.',
      };
    },
  },
  sJunction: {
    product: 'type-s',
    title: 'Type S furnace junction position',
    button: 'Check zone margins',
    fields: [
      ['reach', 'Seat to outer ceramic tip (mm)', 600, 0.001, 100000],
      ['offset', 'Outer tip to junction setback (mm)', 18, 0, 100000],
      ['tolerance', 'Combined position tolerance ± (mm)', 4, 0, 100000],
      ['near', 'Seat to start of uniform zone (mm)', 580, 0, 100000],
      ['far', 'Seat to end of uniform zone (mm)', 620, 0.001, 100000],
    ],
    calculate({ reach, offset, tolerance, near, far }) {
      if (near >= far) throw new RangeError('Zone end must be beyond its start.');
      const center = micrometres(reach) - micrometres(offset);
      const low = center - micrometres(tolerance);
      const high = center + micrometres(tolerance);
      if (low < 0) throw new RangeError('The junction range extends behind the mounting seat.');
      const margin = Math.min(low - micrometres(near), micrometres(far) - high) / 1000;
      return {
        low: low / 1000, high: high / 1000, margin,
        message: `Junction range = ${low / 1000} to ${high / 1000} mm from seat. ${margin < 0 ? 'Maximum excursion outside zone' : 'Minimum margin inside zone'} = ${Math.abs(margin)} mm.`,
        note: 'Axial position only. Use one datum and include service movement in the tolerance. Check ceramic tip clearance separately.',
      };
    },
  },
  plugSeat: {
    product: 'screw-plug-immersion',
    title: 'Screw plug seating variation',
    button: 'Check both seating extremes',
    fields: [
      ['start', 'First heat past wall at nominal seat (mm)', 25, 0, 100000],
      ['end', 'Tip clearance at nominal seat (mm)', 25, 0, 100000],
      ['out', 'Maximum outward shift (mm)', 3, 0, 100000],
      ['into', 'Maximum inward shift (mm)', 6, 0, 100000],
      ['wall', 'Required first heat past wall (mm)', 20, 0, 100000],
      ['gap', 'Required tip clearance (mm)', 20, 0, 100000],
    ],
    calculate({ start, end, out, into, wall, gap }) {
      const first = micrometres(start) - micrometres(out);
      const last = micrometres(end) - micrometres(into);
      const wallMargin = (first - micrometres(wall)) / 1000;
      const tipMargin = (last - micrometres(gap)) / 1000;
      // A new element drawing can move both features equally relative to a fixed seat.
      const minShift = -wallMargin || 0;
      const maxShift = tipMargin;
      const window = minShift > maxShift ? 'No common shift meets both minima.'
        : `Drawing shift range = ${minShift} to ${maxShift} mm (positive inward).`;
      return {
        wallMargin, tipMargin, minShift, maxShift,
        message: `Minimum first heat past wall = ${first / 1000} mm (margin ${wallMargin} mm). Minimum tip gap = ${last / 1000} mm (margin ${tipMargin} mm). ${window}`,
        note: 'For design review only. Shift both element features relative to the fixed plug seat, keeping tolerances unchanged. Never alter thread engagement to obtain clearance.',
      };
    },
  },
  txRange: {
    product: 'type-t-thermocouple-wire',
    title: 'TX cable route temperature limits',
    button: 'Check temperature margins',
    fields: [
      ['cold', 'Coldest cable exposure (°C)', -70, -273.15, 1000],
      ['hot', 'Warmest cable exposure (°C)', 35, -273.15, 1000],
      ['low', 'Certified grade minimum (°C)', -25, -273.15, 1000],
      ['high', 'Certified grade maximum (°C)', 100, -273.15, 1000],
      ['jacketLow', 'Jacket service minimum (°C)', -80, -273.15, 1000],
      ['jacketHigh', 'Jacket service maximum (°C)', 150, -273.15, 1000],
    ],
    calculate({ cold, hot, low, high, jacketLow, jacketHigh }) {
      if (cold > hot || low >= high || jacketLow >= jacketHigh) throw new RangeError('Check the order of the route and both material limits.');
      const min = Math.max(low, jacketLow);
      const max = Math.min(high, jacketHigh);
      if (min > max) throw new RangeError('These grade and jacket ranges do not overlap.');
      const milli = value => Math.round(value * 1000);
      const lower = (milli(cold) - milli(min)) / 1000;
      const upper = (milli(max) - milli(hot)) / 1000;
      return {
        min, max, lower, upper,
        message: `Shared range = ${min} to ${max} °C. Cold margin = ${lower} °C. Warm margin = ${upper} °C. Negative margins exceed the entered limits.`,
        note: 'Illustrative limits only. Check the actual cable certificate, junction temperatures, flex rating and connectors.',
      };
    },
  },
  micaFace: {
    product: 'mica-strip-heaters',
    title: 'Flat strip contact footprint',
    button: 'Compare face loads',
    fields: [
      ['length', 'Heated length (mm)', 200, 0.001, 10000],
      ['width', 'Contact width (mm)', 30, 0.001, 1000],
      ['voids', 'Inactive cutouts within footprint (mm²)', 600, 0, 10000000],
      ['power', 'Total input (W)', 300, 0.001, 100000],
    ],
    calculate({ length, width, voids, power }) {
      const net = micrometres(length) * micrometres(width) - Math.round(voids * 1000) * 1000;
      if (net <= 0) throw new RangeError('Cutouts must leave a positive contact area.');
      const area = net / 1e8;
      const load = power / area;
      return {
        area, load,
        message: `One heated face ≈ ${format(area)} cm². Gross load ≈ ${format(power * 100 / (length * width))} W/cm². Net load ≈ ${format(load)} W/cm².`,
        note: 'One flat face with inactive openings. Check the actual winding and clamp pattern.',
      };
    },
  },
  microBore: {
    product: 'miniature-cartridge-heaters',
    title: 'Miniature cartridge diametral fit',
    button: 'Check tolerance extremes',
    fields: [
      ['small', 'Minimum heater OD (mm)', 3.14, 0.001, 100],
      ['large', 'Maximum heater OD (mm)', 3.16, 0.001, 100],
      ['low', 'Minimum bore (mm)', 3.175, 0.001, 100],
      ['high', 'Maximum bore (mm)', 3.2, 0.001, 100],
    ],
    calculate({ small, large, low, high }) {
      if (small > large || low > high) throw new RangeError('Check the minimum and maximum of each diameter.');
      const tight = (micrometres(low) - micrometres(large)) / 1000;
      const loose = (micrometres(high) - micrometres(small)) / 1000;
      return {
        tight, loose,
        message: `Bore minus heater ranges from ${tight} to ${loose} mm on diameter. ${tight < 0 ? 'Interference is possible.' : tight === 0 ? 'Zero clearance is possible.' : 'Check the maximum gap against the heater specification.'}`,
        note: 'Cold diameters only. Check straightness, thermal expansion and bore finish.',
      };
    },
  },
  bandArc: {
    product: 'mica-band-heaters',
    title: 'Mica band replacement at the same power',
    button: 'Compare active area and watt density',
    fields: [
      ['diameter', 'Installed barrel OD (mm)', 100, 0.001, 10000],
      ['width', 'Active axial width (mm)', 40, 0.001, 1000],
      ['power', 'Input for each design (W)', 500, 0.001, 100000],
      ['gap', 'Original inactive arc including gap (mm)', 14, 0, 40000],
      ['replacement', 'Replacement inactive arc including gap (mm)', 34, 0, 40000],
    ],
    calculate({ diameter, width, gap, replacement, power }) {
      const arc = Math.PI * diameter - gap;
      const revisedArc = Math.PI * diameter - replacement;
      if (arc <= 0 || revisedArc <= 0) throw new RangeError('Both inactive arcs must be smaller than the installed circumference.');
      const area = arc * width / 100;
      const revisedArea = revisedArc * width / 100;
      const load = power / area;
      const revisedLoad = power / revisedArea;
      const change = 100 * (replacement - gap) / revisedArc;
      const equalLoadWatts = power * (revisedArc / arc);
      const show = n => Number(n.toPrecision(6));
      return {
        arc, area, load, revisedArc, revisedArea, revisedLoad, change, equalLoadWatts,
        message: `Original ≈ ${show(arc)} mm active, ${show(area)} cm² at ${show(load)} W/cm². Replacement ≈ ${show(revisedArc)} mm active, ${show(revisedArea)} cm² at ${show(revisedLoad)} W/cm². Load change ≈ ${show(change)}%. Matching the original average would take ≈ ${show(equalLoadWatts)} W.`,
        note: 'Area comparison only. No safe wattage is inferred. Use one complete band with full-width inactive sections and check the actual winding layout, temperature and contact.',
      };
    },
  },
  rackDuty: {
    product: 'plating-tank-heaters',
    title: 'Plating line rack recovery',
    button: 'Compare recovery and average duty',
    fields: [
      ['mass', 'Incoming metal mass per rack (kg)', 24, 0.001, 10000],
      ['cp', 'Mean specific heat (kJ/kg·K)', 0.5, 0.001, 10],
      ['rise', 'Metal temperature rise (°C)', 40, 0.001, 300],
      ['time', 'Recovery time (min)', 4, 0.001, 1440],
      ['cycle', 'Rack interval (min)', 10, 0.001, 1440],
      ['loss', 'Standing bath loss (kW)', 2, 0, 10000],
    ],
    calculate({ mass, cp, rise, time, cycle, loss }) {
      if (time > cycle) throw new RangeError('For separate recovery periods, use a recovery time no longer than the rack interval.');
      const energy = mass * cp * rise;
      const recovery = loss + energy / (60 * time);
      const average = loss + energy / (60 * cycle);
      const cycleEnergy = average * cycle / 60;
      return {
        energy, recovery, average, cycleEnergy,
        message: `Metal absorbs ≈ ${format(energy)} kJ. With standing losses, recovery requires ≈ ${format(recovery)} kW over the recovery window and ≈ ${format(average)} kW over the full cycle. Total heat per cycle ≈ ${format(cycleEnergy)} kWh.`,
        note: 'Single rack per interval. Excludes evaporation beyond entered losses, drag-in and electrochemical heat.',
      };
    },
  },
  pyrometerTarget: {
    product: 'handheld-infrared-pyrometers',
    title: 'Handheld pyrometer target fill',
    button: 'Check sighting margin',
    fields: [
      ['distance', 'Working distance (mm)', 600, 0.001, 100000],
      ['ratio', 'Distance-to-spot ratio', 12, 0.001, 1000],
      ['target', 'Target width (mm)', 60, 0.001, 100000],
      ['offset', 'Lateral aiming error (mm)', 8, 0, 100000],
      ['chart', 'Chart spot at this distance (mm, 0 uses ratio)', 0, 0, 100000],
    ],
    calculate({ distance, ratio, target, offset, chart }) {
      const spot = chart || distance / ratio;
      const free = micrometres(target) - 2 * micrometres(offset);
      const margin = chart ? (free - micrometres(chart)) / 2000
        : (free * Math.round(ratio * 1000) - micrometres(distance) * 1000) / (2e6 * ratio);
      return {
        spot, margin,
        message: `${chart ? 'Chart spot = ' + chart : 'Approximate spot ≈ ' + format(spot)} mm. ${margin < 0 ? 'Overhang' : 'Edge margin'} ≈ ${format(Math.abs(margin))} mm.`,
        note: chart ? 'Chart diameter overrides the ratio. Verify the distance and optical version. Normal incidence only.'
          : 'Simple D:S model at normal incidence. Use the instrument spot chart, especially near focus.',
      };
    },
  },
  wetLength: {
    product: 'immersion-cartridge-heaters',
    title: 'Vertical immersion cartridge coverage',
    button: 'Locate the active zone',
    fields: [
      ['depth', 'Mount to tip (mm)', 180, 0.001, 10000],
      ['cold', 'Upper unheated length (mm)', 40, 0, 10000],
      ['level', 'Mount to lowest liquid level (mm)', 55, 0, 10000],
      ['cover', 'Required liquid above active zone (mm)', 10, 0, 10000],
    ],
    calculate({ depth, cold, level, cover }) {
      if (cold >= depth) throw new RangeError('The cold end must leave a heated section.');
      const submerged = (micrometres(depth) - micrometres(level)) / 1000;
      const margin = (micrometres(cold) - micrometres(level) - micrometres(cover)) / 1000;
      return {
        submerged, margin,
        message: `Tip depth relative to liquid = ${submerged} mm (positive below surface). ${margin < 0 ? 'Cover shortfall' : 'Cover reserve'} = ${Math.abs(margin)} mm.`,
        note: 'Top entry from a common datum. Verify liquid rating, seal location and independent low-level protection.',
      };
    },
  },
  rtdProjection: {
    product: 'threaded-rtd-probes',
    title: 'Threaded RTD active length in flow',
    button: 'Check sensor placement',
    fields: [
      ['reach', 'Shoulder to tip (mm)', 80, 0.001, 10000],
      ['seal', 'Compressed seal thickness (mm)', 2, 0, 100],
      ['wall', 'Port face to pipe interior (mm)', 65, 0, 10000],
      ['zone', 'Sensitive length ending at tip (mm)', 15, 0.001, 1000],
    ],
    calculate({ reach, seal, wall, zone }) {
      if (zone > reach) throw new RangeError('Sensitive length exceeds the probe reach.');
      const tip = micrometres(reach) - micrometres(seal) - micrometres(wall);
      const margin = (tip - micrometres(zone)) / 1000;
      return {
        tip: tip / 1000, margin,
        message: `Tip projection = ${tip / 1000} mm. Sensitive zone starts ${Math.abs(margin)} mm ${margin < 0 ? 'behind' : 'past'} the inner wall.`,
        note: 'Shoulder-sealed fitting with a tip-ending element. Confirm actual sensing offset and opposite-wall clearance.',
      };
    },
  },
  panelCoverage: {
    product: 'infrared-heating-panels',
    title: 'Panel array input per product area',
    button: 'Compare input density',
    fields: [
      ['power', 'Average electrical input per panel (W)', 1500, 0.001, 100000],
      ['count', 'Panel count', 4, 1, 1000],
      ['width', 'Product width (m)', 1.2, 0.001, 1000],
      ['length', 'Product length (m)', 2, 0.001, 1000],
    ],
    calculate({ power, count, width, length }) {
      if (!Number.isInteger(count)) throw new RangeError('Use a whole number of panels.');
      const total = power * count;
      const density = total / (width * length);
      return {
        total, density,
        message: `Array input ≈ ${format(total)} W. Input per product area ≈ ${format(density)} W/m². Absorbed flux requires measurement.`,
        note: 'Single stationary product. Excludes view factors, edge losses and absorption.',
      };
    },
  },
  runnerZones: {
    product: 'hot-runner-temperature-controllers',
    title: 'Hot runner zone current',
    button: 'Compare single-zone and bank loads',
    fields: [
      ['power', 'Rated watts per identical zone (W)', 800, 0.001, 100000],
      ['voltage', 'Rated voltage per zone (V)', 230, 0.001, 1000],
      ['count', 'Zones on one single-phase feed', 6, 1, 1000],
      ['limit', 'Continuous output rating per zone (A)', 4, 0.001, 1000],
    ],
    calculate({ power, voltage, count, limit }) {
      if (!Number.isInteger(count)) throw new RangeError('Enter a whole number of zones.');
      const current = power / voltage;
      const margin = (Math.round(limit * 1000) * Math.round(voltage * 1000) - Math.round(power * 1000) * 1000) / (voltage * 1e6);
      return {
        current, margin, total: current * count,
        message: `At full output ≈ ${format(current)} A per zone and ≈ ${format(current * count)} A on the shared feed. Per-zone ${margin < 0 ? 'overload' : 'reserve'} ≈ ${format(Math.abs(margin))} A.`,
        note: 'Identical resistive zones at rated voltage. Check simultaneous card limits, cold current and phase allocation.',
      };
    },
  },
  sicAging: {
    product: 'silicon-carbide-heating-elements',
    title: 'SiC element resistance drift',
    button: 'Compare hot resistance states',
    fields: [
      ['voltage', 'Initial element voltage (V RMS)', 120, 0.001, 2000],
      ['initial', 'Initial hot resistance (Ω)', 6, 0.001, 100000],
      ['aged', 'Later hot resistance (Ω)', 9, 0.001, 100000],
    ],
    calculate({ voltage, initial, aged }) {
      const original = voltage ** 2 / initial;
      const later = voltage ** 2 / aged;
      const equivalent = voltage * Math.sqrt(aged / initial);
      return {
        original, later, equivalent,
        message: `Fixed-voltage power ≈ ${format(original)} W initially and ≈ ${format(later)} W later. Equal-power voltage ≈ ${format(equivalent)} V RMS (theoretical only).`,
        note: 'Single element at comparable temperature. Verify transformer range, current and surface loading before any adjustment.',
      };
    },
  },
  bathSamples: {
    product: 'water-bath-heating-elements',
    title: 'Water bath sample recovery',
    button: 'Estimate recovery time',
    fields: [
      ['mass', 'Water in sample containers (kg)', 5, 0.001, 10000],
      ['rise', 'Sample temperature rise (°C)', 30, 0.001, 100],
      ['power', 'Available heater input (W)', 1500, 0.001, 100000],
      ['loss', 'Holding loss (W)', 250, 0, 100000],
    ],
    calculate({ mass, rise, power, loss }) {
      const net = (Math.round(power * 1000) - Math.round(loss * 1000)) / 1000;
      if (net <= 0) throw new RangeError('No power remains for recovery after holding losses.');
      const seconds = mass * 4180 * rise / net;
      return {
        net, seconds,
        message: `Net heat ≈ ${format(net)} W. Ideal recovery ≈ ${format(seconds)} seconds (${format(seconds / 60)} min).`,
        note: 'Same bath temperature at start and finish. Water samples at 4.18 kJ/(kg·K). Excludes container mass and heat transfer lag.',
      };
    },
  },
  oilBatch: {
    product: 'oil-immersion-heaters',
    title: 'Oil tank warm-up including steel',
    button: 'Compare batch duty and full-on loading',
    fields: [
      ['volume', 'Initial oil volume (L)', 200, 0.001, 100000],
      ['density', 'Initial density (kg/L)', 0.85, 0.001, 10],
      ['cp', 'Mean oil specific heat (kJ/kg·K)', 2, 0.001, 10],
      ['steel', 'Heated steel mass (kg)', 60, 0, 100000],
      ['rise', 'Common temperature rise (°C)', 50, 0.001, 500],
      ['minutes', 'Warm-up time (min)', 60, 0.001, 10000],
      ['loss', 'Mean warm-up loss (kW)', 0.5, 0, 100000],
      ['rated', 'Power when fully on (kW)', 6, 0.001, 100000],
      ['area', 'Active heated sheath area (cm²)', 3000, 0.001, 10000000],
    ],
    calculate({ volume, density, cp, steel, rise, minutes, loss, rated, area }) {
      const mass = volume * density;
      const oil = mass * cp * rise / (60 * minutes);
      const tank = steel * 0.5 * rise / (60 * minutes);
      const total = oil + tank;
      const demand = total + loss;
      const percent = demand / rated * 100;
      const loading = rated * 1000 / area;
      return {
        mass, oil, tank, total, demand, percent, loading,
        message: `Oil ≈ ${format(mass)} kg. Oil load ≈ ${format(oil)} kW plus steel ≈ ${format(tank)} kW. Total before losses ≈ ${format(total)} kW. With losses ≈ ${format(demand)} kW (${format(percent)}% of full power). Full-on loading ≈ ${format(loading)} W/cm².` +
          (percent > 100 + 1e-10 ? ' Required mean power exceeds full power.' : ''),
        note: 'Steel at 0.50 kJ/(kg·K). Uniform active area. Check full-on loading at cold viscosity and actual circulation. The mean demand is not a control setting.',
      };
    },
  },
  springWindow: {
    product: 'spring-loaded-rtd-probes',
    title: 'RTD spring compression range',
    button: 'Check travel limits',
    fields: [
      ['free', 'Free reach (mm)', 205, 0.001, 10000],
      ['short', 'Minimum cavity depth (mm)', 199, 0.001, 10000],
      ['long', 'Maximum cavity depth (mm)', 202, 0.001, 10000],
      ['low', 'Minimum specified compression (mm)', 2, 0, 1000],
      ['high', 'Maximum specified compression (mm)', 5, 0, 1000],
    ],
    calculate({ free, short, long, low, high }) {
      if (short > long || low > high) throw new RangeError('Minimum values must not exceed maximum values.');
      const min = micrometres(free) - micrometres(long);
      const max = micrometres(free) - micrometres(short);
      const under = Math.max(0, micrometres(low) - min) / 1000;
      const over = Math.max(0, max - micrometres(high)) / 1000;
      return {
        under, over,
        message: `Free reach minus depth = ${min / 1000} to ${max / 1000} mm. Minimum compression shortfall = ${under} mm. Excess travel = ${over} mm.`,
        note: 'Fixed free reach. Negative difference means a gap. Repeat for insert tolerances and service temperatures.',
      };
    },
  },
  rtdScale: {
    product: 'rtd-temperature-transmitters',
    title: 'RTD transmitter span check',
    button: 'Calculate ideal loop current',
    fields: [
      ['low', 'Lower range at 4 mA (°C)', -50, -273.15, 1000],
      ['high', 'Upper range at 20 mA (°C)', 150, -273.15, 1000],
      ['temp', 'Applied temperature (°C)', 75, -273.15, 1000],
      ['reading', 'Measured current (mA)', 13.92, 0, 30],
    ],
    calculate({ low, high, temp, reading }) {
      if (high <= low || temp < low || temp > high) throw new RangeError('Use an increasing span and an applied temperature inside it.');
      const span = Math.round(high * 1000) - Math.round(low * 1000);
      const step = Math.round(temp * 1000) - Math.round(low * 1000);
      const ideal = 4 + 16 * step / span;
      const error = ((Math.round(reading * 1000) - 4000) * span - 16000 * step) / 16000000;
      if (reading < 4 || reading > 20) throw new RangeError('Current outside 4–20 mA. Check fault signaling and saturation before converting.');
      return {
        ideal, error,
        message: `Expected ≈ ${format(ideal)} mA. Measured minus applied temperature equivalent ≈ ${format(error)} °C.`,
        note: 'Linear temperature output only. Includes all errors in the measurement chain.',
      };
    },
  },
  defrostOverlap: {
    product: 'evaporator-defrost-heaters',
    title: 'Evaporator tube active overlap',
    button: 'Compare heated paths',
    fields: [
      ['start', 'Target start (mm)', 50, 0, 100000],
      ['span', 'Target length (mm)', 500, 0.001, 100000],
      ['active', 'Heater active start (mm)', 80, 0, 100000],
      ['length', 'Active length (mm)', 500, 0.001, 100000],
    ],
    calculate({ start, span, active, length }) {
      const overlapStart = Math.max(micrometres(start), micrometres(active));
      const end = Math.min(micrometres(start) + micrometres(span), micrometres(active) + micrometres(length));
      const overlap = Math.max(0, end - overlapStart);
      const missed = (micrometres(span) - overlap) / 1000;
      return {
        missed, overlap: overlap / 1000,
        message: `Overlap = ${overlap / 1000} mm. Unheated target length = ${missed} mm. Active length outside target = ${(micrometres(length) - overlap) / 1000} mm.`,
        note: 'One continuous zone measured along the same tube path from the same end.',
      };
    },
  },
  traceBalance: {
    product: 'heating-cables',
    title: 'Cable output at maintenance temperature',
    button: 'Check steady heat balance',
    fields: [
      ['length', 'Heated pipe length (m)', 30, 0.001, 100000],
      ['run', 'Installed heated cable length (m)', 30, 0.001, 100000],
      ['loss', 'Pipe heat loss (W/m)', 15, 0.001, 100000],
      ['rate', 'Cable output at maintenance (W/m)', 12, 0.001, 100000],
      ['extra', 'Additional fitting losses (W)', 0, 0, 100000],
    ],
    calculate({ length, run, loss, rate, extra }) {
      const milli = n => BigInt(Math.round(n * 1000));
      const heat = milli(run) * milli(rate);
      const demand = milli(length) * milli(loss) + 1000n * milli(extra);
      const margin = Number(heat - demand) / 1e6;
      return {
        margin,
        message: `Cable ≈ ${format(Number(heat) / 1e6)} W. Loss ≈ ${format(Number(demand) / 1e6)} W. ${format(Math.abs(margin))} W ${margin < 0 ? 'shortfall' : 'surplus'}.`,
        note: 'Uniform steady conditions only. Check local fitting coverage, circuit length and startup current separately.',
      };
    },
  },
  kettleStages: {
    product: 'brew-kettle-heating-elements',
    title: 'Water heat-up and evaporation',
    button: 'Compare sequential loads',
    fields: [
      ['mass', 'Water mass (kg)', 50, 0.001, 100000],
      ['rise', 'Rise to boiling (°C)', 80, 0.001, 100],
      ['minutes', 'Heat-up time (min)', 60, 0.001, 100000],
      ['rate', 'Evaporation (kg/h)', 5, 0, 100000],
      ['available', 'Heat supplied to kettle at full duty (kW)', 5, 0, 100000],
      ['warmLoss', 'Average heat-up losses and vessel load (kW)', 0.6, 0, 100000],
      ['boilLoss', 'Boiling losses excluding evaporation (kW)', 0.8, 0, 100000],
    ],
    calculate({ mass, rise, minutes, rate, available, warmLoss, boilLoss }) {
      const energy = mass * 4.18 * rise;
      const warm = energy / (60 * minutes);
      const boil = rate * 2257 / 3600;
      const duration = available > warmLoss ? energy / (60 * (available - warmLoss)) : null;
      const capacity = Math.max(0, available - boilLoss) * 3600 / 2257;
      return {
        warm, boil, duration, capacity,
        message: `Useful heat-up load ≈ ${format(warm)} kW. Evaporation ≈ ${format(boil)} kW. ` +
          (duration === null ? 'No net heat for warm-up. ' : `Full-duty heat-up ≈ ${format(duration)} min. `) +
          `Once boiling, full-duty evaporation ≈ ${format(capacity)} kg/h.`,
        note: 'Atmospheric water estimate. Use separate stage losses. Excludes wort properties and limits on local sheath heat flux.',
      };
    },
  },
  rackLevel: {
    product: 'ptfe-immersion-heaters',
    title: 'Bath cover after rack removal',
    button: 'Estimate remaining cover',
    fields: [
      ['area', 'Free surface area (m²)', 0.8, 0.001, 100000],
      ['volume', 'Removed displacement (L)', 24, 0, 100000],
      ['loss', 'Liquid carried out (L)', 0, 0, 100000],
      ['cover', 'Initial cover above hot zone (mm)', 25, 0, 100000],
      ['cutoff', 'Specified cutoff above hot zone (mm)', 25.4, 0.001, 100000],
    ],
    calculate({ area, volume: displacement, loss, cover: initial, cutoff }) {
      const milli = n => Math.round(n * 1000);
      const volume = milli(displacement) + milli(loss);
      const drop = volume / milli(area);
      // Compare scaled lengths before division so exact contact stays at zero.
      const afterDrop = height => Number(BigInt(height) * BigInt(milli(area)) - BigInt(volume) * 1000n) / milli(area) / 1000;
      const cover = afterDrop(milli(initial));
      const margin = afterDrop(milli(initial) - milli(cutoff));
      const status = margin === 0 ? 'At cutoff.' : margin < 0
        ? `Below cutoff by ${format(-margin)} mm.` : `Above cutoff by ${format(margin)} mm.`;
      return {
        drop, cover, margin,
        message: `Level falls ≈ ${format(drop)} mm. ${cover >= 0 ? 'Remaining cover' : 'Exposure above surface'} ≈ ${format(Math.abs(cover))} mm. ${status}`,
        note: 'Constant cross-section without refill. Use the actual cutoff. Check level fluctuations, sensor delay and independent protection. Never heat an exposed hot zone.',
      };
    },
  },
  lineInput: {
    product: 'ceramic-infrared-heating-elements',
    title: 'Ceramic emitter bank energy per metre',
    button: 'Compare conveyor speeds',
    fields: [
      ['power', 'Mean bank input (kW)', 6, 0.001, 100000],
      ['speed', 'Initial speed (m/min)', 3, 0.001, 100000],
      ['next', 'Proposed speed (m/min)', 5, 0.001, 100000],
    ],
    calculate({ power, speed, next }) {
      const initial = power * 60 / speed;
      const proposed = power * 60 / next;
      return {
        initial, proposed,
        message: `Original ≈ ${format(initial)} kJ/m. Proposed ≈ ${format(proposed)} kJ/m. Matching the original input per metre would require ≈ ${format(power * next / speed)} kW.`,
        note: 'Constant average electrical input per run. Verify emitter ratings and product absorption in a line trial.',
      };
    },
  },
  ptcLoad: {
    product: 'ptc-ceramic-heaters',
    title: 'PTC input under two mounting conditions',
    button: 'Compare DC input',
    fields: [
      ['volts', 'Common terminal voltage (V DC)', 24, 0.001, 100000],
      ['free', 'Stabilized free-air current (A)', 1.2, 0.001, 100000],
      ['mounted', 'Stabilized mounted current (A)', 2, 0.001, 100000],
    ],
    calculate({ volts, free, mounted }) {
      const air = volts * free;
      const plate = volts * mounted;
      return {
        air, plate,
        message: `Free air ≈ ${format(air)} W. Mounted ≈ ${format(plate)} W. Mounted input is ${format(100 * mounted / free)}% of free-air input.`,
        note: 'Steady DC readings only. Measure cold inrush and useful heat transfer separately.',
      };
    },
  },
  finBank: {
    product: 'finned-strip-heaters',
    title: 'Finned strip bank layout',
    button: 'Check width and duty',
    optional: ['area', 'limit'],
    fields: [
      ['width', 'Clear duct width (mm)', 300, 0.001, 100000],
      ['fin', 'Maximum fin width (mm)', 52, 0.001, 100000],
      ['gap', 'Required gap (mm)', 18, 0.001, 100000],
      ['edge', 'Required space at each wall (mm)', 15, 0, 100000],
      ['units', 'Strips in the proposed row', 4, 1, 10000],
      ['watts', 'Required power per strip (W)', 350, 0.001, 1e7],
      ['area', 'Rated area per strip (in², if known)', '', 0.001, 100000],
      ['limit', 'Supplier limit at operating conditions (W/in², if known)', '', 0.001, 10000],
    ],
    calculate({ width, fin, gap, edge, units, watts, area, limit }) {
      if (!Number.isInteger(units)) throw new RangeError('Enter a whole number of strips.');
      const usable = micrometres(width) - 2 * micrometres(edge);
      const pitch = micrometres(fin) + micrometres(gap);
      const count = Math.max(0, Math.floor((usable + micrometres(gap)) / pitch));
      const short = ((count + 1) * pitch - micrometres(gap) - usable) / 1000;
      const spare = (usable - units * pitch + micrometres(gap)) / 1000;
      const required = (micrometres(width) - Math.round(spare * 1000)) / 1000;
      const target = units * Math.round(watts * 1000) / 1000;
      const layout = spare < 0 ? `${-spare} mm short.` : spare === 0 ? 'No spare width.' : `${spare} mm spare.`;
      let message = `Width accommodates ${count} strips. Proposed row needs ${required} mm. ${layout} Target = ${formatLength(target)} W.`;
      if (area != null) message += ` Load ≈ ${format(watts / area)} W/in².`;
      let ceiling = null, margin = null;
      if (area == null || limit == null) {
        message += ' Thermal check pending. Confirm the rated area and hot-air limit for this model.';
      } else {
        // Compare per strip in microwatts before scaling to the row.
        const cap = Math.round(area * 1000) * Math.round(limit * 1000);
        const reserve = cap - Math.round(watts * 1000) * 1000;
        ceiling = units * cap / 1e6;
        margin = units * reserve / 1e6;
        message += ` Rating calculation: ${formatWatts(cap / 1e6)} W per strip, ${formatWatts(ceiling)} W for ${units}.`;
        message += reserve === 0 ? ' At the entered limit.' :
          ` ${reserve < 0 ? 'Shortfall' : 'Margin'} ≈ ${format(Math.abs(margin))} W.`;
      }
      return {
        count, short, spare, required, ceiling, margin, message,
        note: 'One row of identical strips. Send the duct section, hottest entering air, lowest local air speed and supply voltage. Verify terminal space, airflow interlock and independent overtemperature protection.',
      };
    },
  },
  scrTransfer: {
    product: 'scr-power-controllers',
    title: 'SCR command and resistive load power',
    button: 'Compare control modes',
    fields: [
      ['power', 'Full load (kW)', 8, 0.001, 100000],
      ['signal', 'Input current (mA)', 12, 4, 20],
    ],
    calculate({ power, signal }) {
      const fraction = (Math.round(signal * 1000) - 4000) / 16000;
      const linear = power * fraction;
      const squared = linear * fraction;
      return {
        linear, squared,
        message: `Power-linear ≈ ${format(linear)} kW. RMS-voltage-linear ≈ ${format(squared)} kW.`,
        note: 'Fixed resistance and no output limits. Confirm the configured transfer function.',
      };
    },
  },
  coilEntry: {
    product: 'coil-immersion-heaters',
    title: 'Coil assembly through a round neck',
    button: 'Check clearance',
    fields: [
      ['neck', 'Clear neck ID (mm)', 220, 0.001, 100000],
      ['coil', 'Coil OD (mm)', 200, 0.001, 100000],
      ['support', 'Support envelope diameter (mm)', 228, 0.001, 100000],
    ],
    calculate({ neck, coil, support }) {
      const margin = (micrometres(neck) - Math.max(micrometres(coil), micrometres(support))) / 1000;
      return {
        margin,
        message: margin < 0 ? `Diameter exceeds neck by ${-margin} mm.` : `Diametral clearance = ${margin} mm.`,
        note: 'Diametral difference for concentric envelopes. Check offset risers and the full insertion path.',
      };
    },
  },
  linedBore: {
    product: 'ptfe-flanged-immersion-heaters',
    title: 'PTFE nozzle radial clearance',
    button: 'Check clearance',
    fields: [
      ['bore', 'Bare bore (mm)', 100, 0.001, 100000],
      ['lining', 'Lining per side (mm)', 3, 0, 100000],
      ['part', 'Largest passing diameter (mm)', 96, 0.001, 100000],
      ['offset', 'Assembly center offset from bore axis (mm)', 0, 0, 100000],
    ],
    calculate({ bore, lining, part, offset }) {
      const finished = micrometres(bore) - 2 * micrometres(lining);
      if (finished <= 0) throw new RangeError('Lining must leave an open bore.');
      const margin = (finished - micrometres(part) - 2 * micrometres(offset)) / 2000;
      const status = margin < 0 ? `Radial interference ${-margin} mm.` :
        margin === 0 ? 'Contact at the closest point.' : `Minimum radial clearance = ${margin} mm.`;
      return {
        margin, diameter: finished / 1000,
        message: `Finished bore = ${finished / 1000} mm. ${status}`,
        note: 'Round parts, uniform lining and parallel axes. Check the narrowest finished bore, tolerances and sealing face separately.',
      };
    },
  },
  legPair: {
    product: 'mosi2-heating-elements',
    title: 'MoSi₂ paired terminal alignment',
    button: 'Check clearance',
    fields: [
      ['hole', 'Hole diameter (mm)', 20, 0.001, 100000],
      ['leg', 'Leg diameter (mm)', 18, 0.001, 100000],
      ['pitch', 'Hole spacing (mm)', 64, 0.001, 100000],
      ['centers', 'Leg spacing (mm)', 60, 0.001, 100000],
    ],
    calculate({ hole, leg, pitch, centers }) {
      if (pitch <= hole || centers <= leg) throw new RangeError('Use distinct holes and legs with center spacing greater than diameter.');
      const margin = (micrometres(hole) - micrometres(leg) - Math.abs(micrometres(pitch) - micrometres(centers))) / 2000;
      return {
        margin,
        message: margin < 0 ? `Interference per leg ${-margin} mm.` : `Closest radial clearance per leg = ${margin} mm.`,
        note: 'Closest radial gap per leg with symmetric alignment. Allow for tolerances and hot movement.',
      };
    },
  },
  tubeBottom: {
    product: 'ceramic-thermocouple-protection-tubes',
    title: 'Closed-end tube axial gap',
    button: 'Check clearance',
    fields: [
      ['reach', 'External reach (mm)', 500, 0.001, 100000],
      ['base', 'Closed end thickness (mm)', 6, 0.001, 100000],
      ['insert', 'Insert reach (mm)', 490, 0.001, 100000],
    ],
    calculate({ reach, base, insert }) {
      if (base >= reach) throw new RangeError('Bottom thickness must leave a cavity.');
      const margin = (micrometres(reach) - micrometres(base) - micrometres(insert)) / 1000;
      return {
        margin,
        message: margin < 0 ? `Insert overlength ${-margin} mm.` : `Axial gap = ${margin} mm.`,
        note: 'Common seat and flat end approximation. Confirm usable bore depth and expansion allowance.',
      };
    },
  },
  lidStack: {
    product: 'thermocouple-connection-heads',
    title: 'Head cover and wire loop',
    button: 'Check clearance',
    fields: [
      ['height', 'Seat to closed lid (mm)', 38, 0.001, 100000],
      ['body', 'Transmitter height (mm)', 30, 0.001, 100000],
      ['spacer', 'Spacer (mm)', 3, 0, 100000],
      ['wire', 'Wire projection above body (mm)', 7, 0, 100000],
    ],
    calculate({ height, body, spacer, wire }) {
      const margin = (micrometres(height) - micrometres(body) - micrometres(spacer) - micrometres(wire)) / 1000;
      return {
        margin,
        message: margin < 0 ? `Stack exceeds lid depth by ${-margin} mm.` : `Lid clearance = ${margin} mm.`,
        note: 'Vertical stack only. Verify screw heads, conductor bend radius and cover profile.',
      };
    },
  },
  spotMargin: {
    product: 'infrared-thermocouple-sensors',
    title: 'Moving strip optical margin',
    button: 'Check clearance',
    fields: [
      ['width', 'Minimum strip width (mm)', 20, 0.001, 100000],
      ['spot', 'Spot diameter at target (mm)', 14, 0.001, 100000],
      ['shift', 'Maximum center offset (mm)', 4, 0, 100000],
    ],
    calculate({ width, spot, shift }) {
      const margin = (micrometres(width) - micrometres(spot) - 2 * micrometres(shift)) / 2000;
      return {
        margin,
        message: margin < 0 ? `Spot extends past edge by ${-margin} mm.` : `Edge margin = ${margin} mm.`,
        note: 'Normal incidence only. Confirm the optical energy fraction.',
      };
    },
  },
  rtdMismatch: {
    product: 'rtd-connectors',
    title: 'Three-wire Pt100 connector imbalance',
    button: 'Estimate error magnitude',
    fields: [
      ['a', 'Path A contact resistance (Ω)', 0.15, 0, 1],
      ['b', 'Path B contact resistance (Ω)', 0.05, 0, 1],
    ],
    calculate({ a, b }) {
      const difference = Math.abs(Math.round(a * 1000) - Math.round(b * 1000)) / 1000;
      const error = difference / 0.39083;
      return {
        difference, error,
        message: `Mismatch = ${difference} Ω. Approximate error magnitude near 0 °C ≈ ${format(error)} °C.`,
        note: 'Local Pt100 slope of 0.39083 Ω/°C at zero. Sign and residual depend on the input circuit.',
      };
    },
  },
  castingWarmup: {
    product: 'cast-in-aluminum-heaters',
    title: 'Cast heater and attached tooling warm-up',
    button: 'Compare warm-up loads',
    fields: [
      ['casting', 'Aluminum casting mass (kg)', 8, 0.001, 100000],
      ['tool', 'Attached steel mass (kg)', 12, 0, 100000],
      ['rise', 'Common temperature rise (°C)', 100, 0.001, 500],
      ['minutes', 'Warm-up time (min)', 15, 0.001, 10000],
    ],
    calculate: castingWarmup,
  },
  cabinetLoss: {
    product: 'enclosure-heaters',
    title: 'Enclosure holding heat at two loads',
    button: 'Compare running and shutdown',
    fields: [
      ['ua', 'Cabinet heat loss per degree (W/K)', 8, 0.001, 100000],
      ['delta', 'Inside minus outside temperature (°C)', 15, 0.001, 200],
      ['running', 'Internal heat while running (W)', 90, 0, 1000000],
      ['idle', 'Internal heat during shutdown (W)', 10, 0, 1000000],
    ],
    calculate: cabinetLoss,
  },
  platenRange: {
    product: 'aluminum-platen-heaters',
    title: 'Platen face temperature limits',
    button: 'Check the measured range',
    fields: [
      ['target', 'Target temperature (°C)', 180, -273.15, 1000],
      ['band', 'Allowed deviation each way (°C)', 3, 0, 1000],
      ['low', 'Lowest measured point (°C)', 182, -273.15, 1000],
      ['high', 'Highest measured point (°C)', 186, -273.15, 1000],
    ],
    calculate: platenRange,
  },
  airPulse: {
    product: 'compressed-air-heaters',
    title: 'Intermittent compressed air demand',
    button: 'Compare peak and average duty',
    fields: [
      ['flow', 'Flow while on, at reference conditions (L/min)', 600, 0.001, 10000000],
      ['density', 'Density at the same reference (kg/m³)', 1.2, 0.001, 100],
      ['rise', 'Air temperature rise (°C)', 50, 0.001, 1000],
      ['on', 'Flow time per cycle (s)', 10, 0.001, 100000],
      ['cycle', 'Complete cycle (s)', 60, 0.001, 100000],
    ],
    calculate: airPulse,
  },
  flangePull: {
    product: 'flanged-immersion',
    title: 'Straight withdrawal from a vessel flange',
    button: 'Check withdrawal space',
    fields: [
      ['reach', 'Face to innermost tip (mm)', 1200, 0.001, 100000],
      ['head', 'Face to outermost attached part (mm)', 250, 0, 100000],
      ['extra', 'Additional handling allowance (mm)', 100, 0, 100000],
      ['space', 'Face to fixed obstruction outside (mm)', 1500, 0, 100000],
    ],
    calculate: flangePull,
  },
  oilDuty: {
    product: 'inline-oil-heaters',
    title: 'Inline oil heating at a steady flow',
    button: 'Estimate useful heat',
    fields: [
      ['flow', 'Oil flow at inlet (L/min)', 30, 0.001, 100000],
      ['density', 'Inlet oil density (kg/L)', 0.85, 0.001, 10],
      ['cp', 'Mean specific heat (kJ/kg·K)', 2, 0.001, 100],
      ['rise', 'Required temperature rise (°C)', 20, 0.001, 1000],
    ],
    calculate: oilDuty,
  },
  cartridgeSegments: {
    product: 'high-density-cartridge-heaters',
    title: 'Two active sections on one cartridge',
    button: 'Compare section loading',
    fields: [
      ['od', 'Sheath diameter (mm)', 10, 0.001, 1000],
      ['first', 'First active length (mm)', 20, 0.001, 100000],
      ['wattsA', 'First section power (W)', 150, 0.001, 1000000],
      ['second', 'Second active length (mm)', 60, 0.001, 100000],
      ['wattsB', 'Second section power (W)', 150, 0.001, 1000000],
    ],
    calculate: cartridgeSegments,
  },
  boreFit: {
    product: 'cartridge-heaters',
    title: 'Cartridge heater cold fit',
    button: 'Check diametral clearance',
    fields: [
      ['boreMin', 'Smallest bore (mm)', 5.99, 0.001, 1000],
      ['boreMax', 'Largest bore (mm)', 6.01, 0.001, 1000],
      ['bodyMin', 'Smallest heater OD (mm)', 5.93, 0.001, 1000],
      ['bodyMax', 'Largest heater OD (mm)', 5.97, 0.001, 1000],
    ],
    calculate: boreFit,
  },
  ductFace: {
    product: 'duct-heaters',
    title: 'Rectangular duct face velocity',
    button: 'Compare face velocities',
    fields: [
      ['width', 'Inside width (mm)', 500, 0.001, 100000],
      ['height', 'Inside height (mm)', 400, 0.001, 100000],
      ['normal', 'Normal actual airflow (m³/h)', 1800, 0.001, 10000000],
      ['low', 'Minimum actual airflow (m³/h)', 1080, 0.001, 10000000],
    ],
    calculate: ductFace,
  },
  miElbow: {
    product: 'mineral-insulated',
    title: 'MI sheath length and 90° bend limits',
    button: 'Check both straight sections',
    fields: [
      ['first', 'Tip to virtual corner A (mm)', 150, 0.001, 100000],
      ['second', 'Virtual corner to transition B (mm)', 80, 0.001, 100000],
      ['radius', 'Centerline bend radius R (mm)', 30, 0.001, 10000],
      ['minRadius', 'Minimum approved radius (mm, optional)', 20, 0.001, 10000],
      ['tipMin', 'Required straight at tip (mm, optional)', 20, 0.001, 100000],
      ['tailMin', 'Required straight at transition (mm, optional)', 25, 0.001, 100000],
    ],
    optional: ['minRadius', 'tipMin', 'tailMin'],
    calculate: miElbow,
  },
  junctionPitch: {
    product: 'multipoint-thermocouples',
    title: 'Equal spacing between junctions',
    button: 'Check junction pitch',
    fields: [
      ['first', 'Face to first junction (mm)', 200, 0, 100000],
      ['last', 'Face to last junction (mm)', 1100, 0.001, 100000],
      ['count', 'Junctions including both ends', 4, 2, 1000],
    ],
    calculate: junctionPitch,
  },
  inlineSpace: {
    product: 'inline-duct-heaters',
    title: 'Inline duct heater installed length',
    button: 'Check axial space',
    fields: [
      ['opening', 'Between fixed duct faces (mm)', 800, 0.001, 100000],
      ['body', 'Heater face-to-face (mm)', 500, 0.001, 100000],
      ['adapters', 'Combined adapter length (mm)', 300, 0, 100000],
      ['seals', 'Total compressed gasket thickness (mm)', 8, 0, 10000],
    ],
    calculate: inlineSpace,
  },
  curingRecovery: {
    product: 'curing-tank-heaters',
    title: 'Curing tank water replacement load',
    button: 'Estimate recovery duty',
    fields: [
      ['mass', 'Replacement water mass (kg)', 60, 0.001, 1000000],
      ['rise', 'Water temperature rise (°C)', 10, 0.001, 100],
      ['minutes', 'Recovery time (min)', 30, 0.001, 100000],
      ['holding', 'Ongoing heat loss (kW)', 0.4, 0, 100000],
      ['available', 'Heat delivered to tank before holding loss (kW)', 1.6, 0, 100000],
    ],
    calculate: curingRecovery,
  },
  tapeWrap: {
    product: 'controlled-heating-tapes',
    title: 'Helical heating tape on a straight pipe',
    button: 'Check tape length and gap',
    fields: [
      ['diameter', 'Wrap diameter at tape centerline (mm)', 50, 0.001, 10000],
      ['run', 'Axial distance between ends (mm)', 500, 0.001, 100000],
      ['turns', 'Complete turns (at least two)', 10, 2, 10000],
      ['width', 'Tape width (mm)', 25, 0.001, 1000],
      ['available', 'Available heated length (mm, 0 if unknown)', 1600, 0, 1000000],
    ],
    calculate: tapeWrap,
  },
  rollSpeed: {
    product: 'roller-surface-thermocouples',
    title: 'Roll surface speed at fixed RPM',
    button: 'Compare surface speeds',
    fields: [
      ['core', 'Starting roll diameter (mm)', 120, 0.001, 10000],
      ['full', 'Full roll diameter (mm)', 360, 0.001, 10000],
      ['rpm', 'Workpiece speed (rpm)', 300, 0.001, 100000],
    ],
    calculate: rollSpeed,
  },
  ringLand: {
    product: 'ring-heaters',
    title: 'Flat ring radial clearance',
    button: 'Check both ring edges',
    fields: [
      ['outer', 'Ring outside diameter (mm)', 200, 0.001, 10000],
      ['inner', 'Center opening diameter (mm)', 100, 0.001, 10000],
      ['circle', 'Bolt circle diameter (mm)', 170, 0.001, 10000],
      ['envelope', 'Round keep-out diameter per bolt (mm)', 24, 0.001, 10000],
    ],
    calculate: ringLand,
  },
  dcLoss: {
    product: 'dc-cartridge-heaters',
    title: 'DC cartridge lead loss',
    button: 'Estimate delivered power',
    fields: [
      ['voltage', 'Rated heater voltage (V DC)', 24, 0.001, 1000],
      ['watts', 'Rated heater power (W)', 120, 0.001, 1000000],
      ['supply', 'Loaded supply voltage (V DC)', 24, 0.001, 1000],
      ['loop', 'External loop resistance (Ω)', 0.2, 0, 10000],
    ],
    calculate: dcLoss,
  },
  rtdSpan: {
    product: 'flanged-rtd-probes',
    title: 'Flanged RTD sensing span',
    button: 'Locate the active element',
    fields: [
      ['reach', 'Sealing face to probe tip (mm)', 180, 0.001, 100000],
      ['wall', 'Sealing face to inner wall (mm)', 150, 0, 100000],
      ['setback', 'Tip to nearest active edge (mm)', 8, 0, 100000],
      ['span', 'Active element length (mm)', 25, 0.001, 100000],
    ],
    calculate: rtdSpan,
  },
  bathLevel: {
    product: 'immersion-thermocouples',
    title: 'Vertical immersion probe at two liquid levels',
    button: 'Check immersion and dry clearance',
    fields: [
      ['junction', 'Junction height above tank floor (mm)', 80, 0, 100000],
      ['transition', 'Bottom of dry transition above floor (mm)', 320, 0, 100000],
      ['low', 'Minimum liquid level above floor (mm)', 125, 0, 100000],
      ['high', 'Maximum liquid level above floor (mm)', 330, 0, 100000],
    ],
    calculate: bathLevel,
  },
  cartridgeZones: {
    product: 'cartridge-heaters-with-controllers',
    title: 'Identical cartridge heater zones',
    button: 'Check zone loads',
    fields: [
      ['zones', 'Independent control zones', 2, 1, 1000],
      ['count', 'Parallel cartridges per zone', 2, 1, 1000],
      ['voltage', 'Rated voltage per cartridge (V)', 120, 0.001, 10000],
      ['power', 'Rated power per cartridge (W)', 240, 0.001, 1000000],
    ],
    calculate: cartridgeZones,
  },
  loggerMemory: {
    product: 'thermocouple-data-loggers',
    title: 'Thermocouple logger memory',
    button: 'Check storage',
    channelOptions: [4, 8, 12, 16],
    fields: [
      ['channels', 'Enabled channels', 4, 1, 10000],
      ['interval', 'Recording interval per channel (s)', 5, 0.001, 86400],
      ['hours', 'Test duration (h)', 8, 0.001, 100000],
      ['capacity', 'Usable capacity in individual readings', 23040, 1, 1000000000000],
    ],
    calculate: loggerMemory,
  },
  drumCover: {
    product: 'drum-immersion-heaters',
    title: 'Liquid cover from a common drum datum',
    button: 'Check liquid cover',
    fields: [
      ['level', 'Lowest liquid level above drum floor (mm)', 230, 0, 100000],
      ['lift', 'Maximum heater bottom height above floor (mm)', 20, 0, 100000],
      ['height', 'Heater bottom to highest active point, maximum (mm)', 215.9, 0.001, 100000],
      ['required', 'Specified minimum cover above active point (mm)', 25, 0.001, 100000],
      ['variation', 'Downward travel from maximum mount height (mm)', 0, 0, 100000],
      ['sludge', 'Maximum sediment depth (mm)', 8, 0, 100000],
      ['gap', 'Required gap above sediment (mm)', 10, 0, 100000],
    ],
    calculate: drumCover,
  },
  loopDrop: {
    product: 'thermocouple-temperature-transmitters',
    title: 'Two-wire loop voltage margin',
    button: 'Check both currents',
    fields: [
      ['supply', 'Minimum supply voltage (V)', 21.6, 0.001, 1000],
      ['minimum', 'Transmitter minimum terminal voltage (V)', 10, 0.001, 1000],
      ['ohms', 'Total series resistance including both leads (Ω)', 550, 0, 100000],
      ['fixed', 'Additional fixed voltage drops (V)', 0, 0, 1000],
      ['peak', 'Highest required loop current (mA)', 21.5, 20, 100],
    ],
    calculate: loopDrop,
  },
  crankcaseBand: {
    product: 'crankcase-heaters',
    title: 'Compressor shell and belt seat',
    button: 'Check belt dimensions',
    fields: [
      ['circumference', 'Shell circumference at belt seat (mm)', 560, 0.001, 100000],
      ['low', 'Minimum shell diameter listed for belt (mm)', 170, 0.001, 50000],
      ['high', 'Maximum shell diameter listed for belt (mm)', 180, 0.001, 50000],
      ['seat', 'Clear axial seat width (mm)', 23, 0.001, 10000],
      ['belt', 'Required axial space for belt (mm)', 25, 0.001, 10000],
    ],
    calculate: crankcaseBand,
  },
  foilCycle: {
    product: 'aluminum-foil-heaters',
    title: 'Foil pad energy per defrost cycle',
    button: 'Calculate cycle energy',
    fields: [
      ['watts', 'Input per pad while energized (W)', 24, 0.001, 100000],
      ['minutes', 'Total energized minutes per cycle', 10, 0, 1440],
      ['interval', 'Minutes between cycle starts', 360, 0.001, 1440],
    ],
    calculate: foilCycle,
  },
  filmRatings: {
    product: 'polyimide-heaters',
    title: 'Original and proposed film heater ratings',
    button: 'Compare both nameplates',
    fields: [
      ['oldVolts', 'Original rated voltage (V)', 120, 0.001, 1000],
      ['oldWatts', 'Original rated power (W)', 40, 0.001, 100000],
      ['volts', 'Proposed rated voltage (V)', 240, 0.001, 1000],
      ['watts', 'Proposed rated power (W)', 40, 0.001, 100000],
    ],
    calculate({ oldVolts, oldWatts, volts, watts }) {
      const original = oldVolts ** 2 / oldWatts;
      const proposed = volts ** 2 / watts;
      const rating = oldVolts !== volts ? 'Voltage mismatch. Hold for review.'
        : oldWatts !== watts ? 'Power mismatch. Hold for review.'
          : 'Ratings match. Verify the active pattern, adhesive and lead tab.';
      return {
        original, proposed,
        message: `${rating} Nominal V²/P ≈ ${format(original)} Ω original and ${format(proposed)} Ω proposed.`,
        note: 'Compare one resistive circuit at a time. Confirm actual supply and cold resistance limits separately. Do not power a mismatched heater.',
      };
    },
  },
  filmFit: {
    product: 'polyimide-heaters',
    title: 'Rectangular film heater edge clearance',
    button: 'Check both axes',
    fields: [
      ['landWidth', 'Minimum flat width (mm)', 51, 0.001, 10000],
      ['landLength', 'Minimum flat length (mm)', 102, 0.001, 10000],
      ['width', 'Maximum film width (mm)', 50.3, 0.001, 10000],
      ['length', 'Maximum film length (mm)', 100.3, 0.001, 10000],
      ['offset', 'Maximum shift from center on each axis (mm)', 0.2, 0, 10000],
      ['edge', 'Required clearance at each edge (mm)', 0.25, 0, 10000],
    ],
    calculate: filmFit,
  },
  siliconeExit: {
    product: 'silicone-rubber-heaters',
    title: 'Cover gap above the reinforced lead exit',
    button: 'Check minimum gap',
    fields: [
      ['cover', 'Minimum surface-to-cover height (mm)', 4.7, 0.001, 10000],
      ['bond', 'Maximum installed bond layer (mm)', 0.25, 0, 10000],
      ['exit', 'Maximum total pad thickness at exit (mm)', 4, 0.001, 10000],
      ['required', 'Required clear gap (mm)', 0.5, 0, 10000],
    ],
    calculate: siliconeExit,
  },
  uBend: {
    product: 'tubular-heaters',
    title: 'U-bend length and average watt density',
    button: 'Compare heated lengths',
    optional: ['proposed'],
    fields: [
      ['width', 'Outside width across both legs (mm)', 48, 0.001, 100000],
      ['reach', 'Sheath ends to outside of bend (mm)', 174, 0.001, 100000],
      ['diameter', 'Sheath outside diameter (mm)', 8, 0.001, 1000],
      ['cold', 'Original cold length per end (mm)', 25, 0, 100000],
      ['proposed', 'Replacement cold length per end (mm, optional)', 40, 0, 100000],
      ['watts', 'Power per U-shaped element (W)', 240, 0.001, 10000000],
    ],
    calculate: uBend,
  },
  stripGrowth: {
    product: 'strip-heaters',
    title: 'Strip movement relative to its support',
    button: 'Compare expansion',
    fields: [
      ['span', 'Fixed datum to sliding point (mm)', 300, 0.001, 100000],
      ['stripRate', 'Strip expansion coefficient (µm/(m·K))', 16, 0, 1000],
      ['stripRise', 'Strip temperature rise (°C)', 200, 0, 2000],
      ['baseRate', 'Support expansion coefficient (µm/(m·K))', 12, 0, 1000],
      ['baseRise', 'Support temperature rise (°C)', 100, 0, 2000],
    ],
    calculate: stripGrowth,
  },
  infraredTime: {
    product: 'infrared-heaters',
    title: 'Exposure on a moving line',
    button: 'Compare exposure',
    fields: [
      ['length', 'First zone entry to last zone exit (mm)', 700, 0.001, 1000000],
      ['gaps', 'Total unexposed length within that span (mm)', 100, 0, 1000000],
      ['speed', 'Trial line speed (m/min)', 6, 0.001, 10000],
      ['newSpeed', 'Proposed line speed (m/min)', 12, 0.001, 10000],
    ],
    calculate: infraredTime,
  },
  coilClearance: {
    product: 'coil-heaters',
    title: 'Hot runner coil diameter and pocket clearance',
    conditions: ['Cold assembly', 'Hot operation', 'Withdrawal'],
    button: 'Check gap and maximum fitted OD',
    fields: [
      ['pocket', 'Minimum pocket inside diameter (mm)', 28, 0.001, 10000],
      ['coil', 'Maximum installed coil outside diameter (mm)', 26.8, 0.001, 10000],
      ['offset', 'Maximum radial axis offset (mm)', 0.25, 0, 10000],
      ['required', 'Required minimum radial gap (mm)', 0.4, 0, 10000],
    ],
    calculate: coilClearance,
  },
  tankDepth: {
    product: 'over-the-side-immersion',
    title: 'Vertical space below the tank rim',
    button: 'Check available depth',
    fields: [
      ['surface', 'Rim to lowest operating liquid level (mm)', 210, 0, 100000],
      ['obstruction', 'Rim to top of rack or tank floor (mm)', 420, 0.001, 100000],
      ['cover', 'Required liquid cover above active sheath (mm)', 152.4, 0.001, 100000],
      ['height', 'Highest active surface to lowest heater point (mm)', 145, 0.001, 100000],
      ['gap', 'Required gap below heater (mm)', 20, 0, 100000],
    ],
    calculate: tankDepth,
  },
  mixedWater: {
    product: 'industrial-inline-water-heaters',
    title: 'Return and makeup water at the heater inlet',
    button: 'Calculate water duty',
    fields: [
      ['returnFlow', 'Return flow before mixing (L/min)', 15, 0, 100000],
      ['returnTemp', 'Return temperature (°C)', 54, 1, 95],
      ['makeupFlow', 'Makeup flow (L/min)', 3, 0, 100000],
      ['makeupTemp', 'Makeup temperature (°C)', 18, 1, 95],
      ['target', 'Heater outlet target (°C)', 60, 1, 95],
    ],
    calculate: mixedWater,
  },
  gasVolume: {
    product: 'process-gas-heaters',
    title: 'Gas flow at heater inlet conditions',
    button: 'Convert gas flow',
    fields: [
      ['flow', 'Volume flow at reference conditions (m³/h)', 100, 0.001, 10000000],
      ['refTemp', 'Reference temperature (°C)', 0, -100, 500],
      ['refPressure', 'Reference pressure (kPa absolute)', 101.325, 0.001, 100000],
      ['inletTemp', 'Inlet temperature (°C)', 30, -100, 1000],
      ['inletPressure', 'Inlet pressure (kPa absolute)', 300, 0.001, 100000],
    ],
    calculate: gasVolume,
  },
  pt1000: {
    product: 'pt1000-sensors',
    title: 'Two-wire Pt1000 cable length',
    button: 'Check cable length',
    fields: [
      ['temperature', 'Sensor temperature (°C)', 25, -200, 850],
      ['error', 'Allowed wiring error (°C)', 0.25, 0.001, 850],
      ['rate', 'One conductor at cable temperature (Ω/km)', 50, 0.001, 100000],
      ['contacts', 'Total connection resistance (Ω)', 0.1, 0, 10000],
      ['length', 'One-way cable length (m)', 10, 0, 100000],
    ],
    calculate: cableLength,
  },
  pad: {
    product: 'flexible-heaters',
    title: 'Flexible heater active area and border revision',
    button: 'Compare surface loads',
    fields: [
      ['length', 'Pad length (mm)', 120, 0.001, 50000],
      ['width', 'Pad width (mm)', 80, 0.001, 50000],
      ['border', 'Original unheated border per edge (mm)', 5, 0, 50000],
      ['revised', 'Proposed unheated border per edge (mm)', 10, 0, 50000],
      ['excluded', 'Internal unheated area (mm²)', 600, 0, 2500000000],
      ['power', 'Power for this zone (W)', 18, 0.001, 1000000],
    ],
    calculate: padDensity,
  },
  fanPressure: {
    product: 'fan-assisted-inline-duct-heaters',
    title: 'Fan pressure at the target flow',
    button: 'Check pressure',
    fields: [
      ['flow', 'Target airflow (m³/h)', 600, 0.001, 10000000],
      ['available', 'Fan static pressure at this flow (Pa)', 320, 0, 100000],
      ['heater', 'Heater pressure drop (Pa)', 100, 0, 100000],
      ['other', 'Other losses excluding filter and heater (Pa)', 110, 0, 100000],
      ['clean', 'Clean filter drop (Pa)', 40, 0, 100000],
      ['loaded', 'Final filter drop (Pa)', 140, 0, 100000],
    ],
    calculate: fanPressure,
  },
  conditioner: {
    product: 'thermocouple-signal-conditioners',
    title: 'Conditioner and PLC scaling',
    button: 'Check scaling',
    fields: [
      ['low', 'Conditioner lower endpoint (°C)', -50, -273.15, 3000],
      ['high', 'Conditioner upper endpoint (°C)', 350, -273.15, 3000],
      ['plcLow', 'PLC lower endpoint (°C)', 0, -273.15, 3000],
      ['plcHigh', 'PLC upper endpoint (°C)', 400, -273.15, 3000],
      ['temperature', 'Conditioner reading (°C)', 150, -273.15, 3000],
    ],
    calculate: conditioner,
  },
};

// Geometry inputs have a resolution of 0.001 mm. Compare limits before display rounding.
const micrometres = mm => Math.round(mm * 1000);

function castingWarmup({ casting, tool, rise, minutes }) {
  // Illustrative average specific heats in kJ/(kg·K).
  const body = casting * 0.90 * rise / (60 * minutes);
  const load = tool * 0.50 * rise / (60 * minutes);
  return {
    body, load, total: body + load,
    message: `Casting ≈ ${format(body)} kW. Steel tooling ≈ ${format(load)} kW. Combined ideal average ≈ ${format(body + load)} kW.`,
    note: 'Assumed specific heats of 0.90 for aluminum and 0.50 kJ/(kg·K) for steel. Excludes losses and thermal lag.',
  };
}

function cabinetLoss({ ua, delta, running, idle }) {
  // Compare milliwatt inputs at the same precision as the product of the two fields.
  const loss = Math.round(ua * 1000) * Math.round(delta * 1000);
  const needed = heat => Math.max(0, loss - Math.round(heat * 1000) * 1000) / 1e6;
  return {
    gross: loss / 1e6, running: needed(running), idle: needed(idle),
    message: `Heat loss ≈ ${format(loss / 1e6)} W. Additional heat while running ≈ ${format(needed(running))} W. During shutdown ≈ ${format(needed(idle))} W.`,
    note: 'Steady state with the same heat loss coefficient in both modes. Check local cold surfaces and ventilation separately.',
  };
}

function platenRange({ target, band, low, high }) {
  if (low > high) throw new RangeError('Lowest reading cannot exceed highest reading.');
  const milli = value => Math.round(value * 1000);
  const spread = (milli(high) - milli(low)) / 1000;
  const deviation = Math.max(milli(high) - milli(target), milli(target) - milli(low));
  const over = (deviation - milli(band)) / 1000;
  const result = over > 0 ? `Outside the band by up to ${over} °C.` : 'Both extremes are within the band.';
  return {
    spread, deviation: deviation / 1000, over,
    message: `Spread = ${spread} °C. Largest absolute deviation = ${deviation / 1000} °C. ${result}`,
    note: 'Measured extremes only. Confirm map coverage, load, timing and measurement uncertainty.',
  };
}

function airPulse({ flow, density, rise, on, cycle }) {
  if (on > cycle) throw new RangeError('Flow time cannot exceed the complete cycle.');
  const kgPerSecond = flow / 60000 * density;
  const peak = kgPerSecond * 1.005 * rise;
  const energy = peak * on;
  const volume = flow * on / 60;
  const average = energy / cycle;
  return {
    peak, average, energy, volume,
    message: `Useful heat during flow ≈ ${format(peak)} kW. Cycle average ≈ ${format(average)} kW. Each pulse uses ${format(volume)} reference L and requires ${format(energy)} kJ of heat.`,
    note: 'Dry air at 1.005 kJ/(kg·K) with zero flow between pulses. Check minimum flow, interlocks and thermal response.',
  };
}

function flangePull({ reach, head, extra, space }) {
  const required = micrometres(reach) + micrometres(head) + micrometres(extra);
  const margin = (micrometres(space) - required) / 1000;
  const headBudget = (micrometres(space) - micrometres(reach) - micrometres(extra)) / 1000;
  const result = margin < 0 ? `Short by ${-margin} mm.` : `Remaining space = ${margin} mm.`;
  const budget = headBudget < 0 ? 'Reach and handling allowance alone exceed the space.'
    : `Maximum attached projection = ${headBudget} mm.`;
  return {
    required: required / 1000, margin, headBudget,
    message: `Required axial space including allowance = ${required / 1000} mm. ${result} ${budget}`,
    note: 'Straight axial withdrawal only. Verify the full removal path, supports and lifting clearances on the service drawing.',
  };
}

function oilDuty({ flow, density, cp, rise }) {
  const mass = flow * density / 60;
  const risePerKW = 1 / (mass * cp);
  const power = mass * cp * rise;
  return {
    mass, power, risePerKW,
    message: `Mass flow ≈ ${format(mass)} kg/s. Useful heat to oil ≈ ${format(power)} kW. Bulk rise at this flow ≈ ${format(risePerKW)} K per useful kW.`,
    note: 'Single-phase steady flow. Check cold viscosity, minimum flow, film temperature, heat losses and pressure drop.',
  };
}

function cartridgeSegments({ od, first, wattsA, second, wattsB }) {
  const density = (watts, mm) => watts * 100 / (Math.PI * od * mm);
  const a = density(wattsA, first);
  const b = density(wattsB, second);
  const combined = density(wattsA + wattsB, first + second);
  return {
    a, b, combined,
    message: `First ≈ ${format(a)} W/cm². Second ≈ ${format(b)} W/cm². Average over both active sections ≈ ${format(combined)} W/cm².`,
    note: 'Uniform diameter, excluding inactive gaps and ends. Verify the power split, local fit and approved sheath loading.',
  };
}

function boreFit({ boreMin, boreMax, bodyMin, bodyMax }) {
  if (boreMin > boreMax || bodyMin > bodyMax) throw new RangeError('Check the minimum and maximum of each diameter.');
  const minimum = (micrometres(boreMin) - micrometres(bodyMax)) / 1000;
  const maximum = (micrometres(boreMax) - micrometres(bodyMin)) / 1000;
  const status = maximum < 0 ? 'All combinations have interference.' : minimum < 0 ? 'Interference is possible.'
    : minimum === 0 ? 'Zero clearance is possible.' : 'All combinations have positive clearance.';
  return {
    minimum, maximum,
    message: `Bore minus heater diameter = ${minimum} to ${maximum} mm. ${status}`,
    note: 'Cold diameter limits only. Verify permitted fit, straightness, surface finish and hot conditions separately.',
  };
}

function ductFace({ width, height, normal, low }) {
  if (low > normal) throw new RangeError('Minimum flow cannot exceed normal flow.');
  const area = width * height / 1e6;
  const speed = flow => flow / 3600 / area;
  return {
    area, normalSpeed: speed(normal), lowSpeed: speed(low),
    message: `Duct area ≈ ${format(area)} m². Mean velocity ≈ ${format(speed(normal))} m/s at normal flow and ${format(speed(low))} m/s at minimum flow.`,
    note: 'Actual inlet conditions over gross duct area. Verify local flow distribution and the specified rating basis.',
  };
}

function miElbow({ first, second, radius, minRadius, tipMin, tailMin }) {
  if (radius >= Math.min(first, second)) throw new RangeError('Allow a straight section on each end of the bend.');
  const r = micrometres(radius);
  const tip = (micrometres(first) - r) / 1000;
  const tail = (micrometres(second) - r) / 1000;
  const arc = Math.PI * radius / 2;
  const total = tip + arc + tail;
  const checks = [];
  const margin = (value, min) => min === undefined ? null : (micrometres(value) - micrometres(min)) / 1000;
  const tipMargin = margin(tip, tipMin), tailMargin = margin(tail, tailMin), bendMargin = margin(radius, minRadius);
  const maxRadius = tipMargin === null || tailMargin === null ? null :
    (r + Math.min(micrometres(tipMargin), micrometres(tailMargin))) / 1000;
  for (const [label, delta] of [['Tip straight', tipMargin], ['Transition straight', tailMargin], ['Radius', bendMargin]]) {
    if (delta === 0) checks.push(label + ' at minimum. Check tolerance.');
    else if (delta < 0) checks.push(`${label} short by ${-delta} mm.`);
  }
  if (maxRadius === null || minRadius === undefined) checks.push('Limits incomplete. Confirm all three drawing limits.');
  else if (maxRadius < minRadius) checks.push('No radius meets all three limits. Revise the route.');
  else checks.push(`Nominal radius range = ${minRadius} to ${maxRadius} mm.`);
  return {
    tip, tail, arc, total, maxRadius, tipMargin, tailMargin, bendMargin,
    message: `Tip straight = ${tip} mm. Arc ≈ ${Number(arc.toFixed(3))} mm. Transition straight = ${tail} mm. Total ≈ ${Number(total.toFixed(3))} mm. ${checks.join(' ')}`,
    note: 'One right angle measured to the virtual corner. Confirm the forming allowance, actual limits and fitting position on the approved drawing.',
  };
}

function junctionPitch({ first, last, count }) {
  if (!Number.isInteger(count)) throw new RangeError('Enter a whole number of junctions.');
  if (last <= first) throw new RangeError('The last junction must be farther from the face than the first.');
  const span = (micrometres(last) - micrometres(first)) / 1000;
  const pitch = span / (count - 1);
  return {
    span, pitch,
    message: `${count} junctions give ${count - 1} intervals over ${span} mm. Pitch ≈ ${format(pitch)} mm.`,
    note: 'Equal axial spacing only. Locate each junction from the face using unrounded pitch. Verify end allowance separately.',
  };
}

function inlineSpace({ opening, body, adapters, seals }) {
  const total = micrometres(body) + micrometres(adapters) + micrometres(seals);
  const gap = (micrometres(opening) - total) / 1000;
  const status = gap < 0 ? `Short by ${-gap} mm.` : gap === 0 ? 'Exact nominal match.' : `Unfilled gap = ${gap} mm.`;
  return {
    installed: total / 1000, gap,
    message: `Installed stack = ${total / 1000} mm. ${status}`,
    note: 'Fixed mating faces. Review joint compression, tolerances, thermal movement and service access separately.',
  };
}

function curingRecovery({ mass, rise, minutes, holding, available }) {
  const energy = mass * 4.18 * rise / 3600;
  const recovery = energy * 60 / minutes;
  const total = recovery + holding;
  const net = (Math.round(available * 1000) - Math.round(holding * 1000)) / 1000;
  const duration = net > 0 ? energy * 60 / net : null;
  const timing = duration === null ? 'No heat remains for recovery.' :
    'Estimated recovery ≈ ' + format(duration) + ' min.' +
    (Math.abs(duration - minutes) < 1e-9 ? ' No time reserve.' : duration > minutes ? ' Beyond target time.' : ' Within target time.');
  return {
    energy, recovery, total, net, duration,
    message: `Water energy ≈ ${format(energy)} kWh. Recovery ≈ ${format(recovery)} kW. Including heat loss ≈ ${format(total)} kW of useful heat. ${timing}`,
    note: 'Water only at 4.18 kJ/(kg·°C), with constant heat loss. Excludes specimen and rack loads and heater efficiency.',
  };
}

function tapeWrap({ diameter, run, turns, width, available = 0 }) {
  if (!Number.isInteger(turns)) throw new RangeError('Enter a whole number of turns.');
  const circumference = Math.PI * diameter;
  const pitch = run / turns;
  const perTurn = Math.hypot(circumference, pitch);
  const length = perTurn * turns;
  // On the unrolled cylinder, project the axial pitch normal to the tape.
  const gap = circumference * pitch / perTurn - width;
  const balance = available ? available - length : null;
  const fit = balance === null ? '' : balance < 0 ? ` ${format(-balance)} mm short.`
    : balance > 0 ? ` ${format(balance)} mm excess. Do not trim or overlap.` : ' Length matches the path.';
  const spacing = gap === 0 ? 'Edges meet.' : gap < 0
    ? `${format(-gap)} mm overlap. Revise the layout.` : `${format(gap)} mm edge gap.`;
  return {
    length, pitch, gap, balance,
    message: `Centerline ≈ ${formatLength(length)} mm (${format(length / 25.4)} in).${fit} Pitch ≈ ${format(pitch)} mm. ${spacing}`,
    note: 'Uniform helix only. Exclude cold leads. Check permitted spacing, bends and sensor position against the drawing.',
  };
}

function rollSpeed({ core, full, rpm }) {
  if (core > full) throw new RangeError('Full diameter must be at least the starting diameter.');
  const speed = mm => Math.PI * mm * rpm / 1000;
  const start = speed(core);
  const finish = speed(full);
  return {
    start, finish,
    message: `Starting surface ≈ ${format(start)} m/min. Full roll ≈ ${format(finish)} m/min (${format(finish / 60)} m/s).`,
    note: 'Constant workpiece RPM. Verify actual maximum surface speed and head contact limits.',
  };
}

function ringLand({ outer, inner, circle, envelope }) {
  if (outer <= inner) throw new RangeError('Outside diameter must exceed the center opening.');
  const inside = (micrometres(circle) - micrometres(envelope) - micrometres(inner)) / 2000;
  const outside = (micrometres(outer) - micrometres(circle) - micrometres(envelope)) / 2000;
  const edge = mm => mm < 0 ? `overhang of ${-mm} mm` : `${mm} mm remaining`;
  return {
    inside, outside,
    message: `Inner edge — ${edge(inside)}. Outer edge — ${edge(outside)}.`,
    note: 'Radial geometry only. Confirm winding clearance, bolt spacing, positioning tolerances and terminal access.',
  };
}

function dcLoss({ voltage, watts, supply, loop }) {
  const resistance = voltage ** 2 / watts;
  const amps = supply / (resistance + loop);
  const delivered = amps ** 2 * resistance;
  const loss = amps ** 2 * loop;
  return {
    amps, delivered, loss,
    message: `Current ≈ ${format(amps)} A. Heater ≈ ${format(amps * resistance)} V and ${format(delivered)} W. External loss ≈ ${format(loss)} W.${delivered > watts * (1 + 1e-12) ? ' Estimated heater power exceeds the rating.' : ''}`,
    note: 'Steady DC at constant heater resistance. Check cold current, connections, wiring temperature and source limits.',
  };
}

function rtdSpan({ reach, wall, setback, span }) {
  const tip = micrometres(reach);
  const end = tip - micrometres(setback);
  const start = end - micrometres(span);
  if (start < 0) throw new RangeError('The active element must fit between the sealing face and tip.');
  const near = (start - micrometres(wall)) / 1000;
  const far = (end - micrometres(wall)) / 1000;
  const state = near > 0 ? 'Entire span beyond wall.' : far <= 0 ? 'No active length beyond wall.'
    : near === 0 ? 'Active span begins at wall.' : 'Active span crosses wall.';
  return {
    near, far,
    message: `Active span from inner wall = ${near} to ${far} mm. Positive distances extend into the vessel. ${state}`,
    note: 'Axial geometry only. Verify minimum immersion, thermal conduction and the actual sensing span.',
  };
}

function bathLevel({ junction, transition, low, high }) {
  if (high < low) throw new RangeError('Maximum level must be at least the minimum level.');
  if (transition <= junction) throw new RangeError('The dry transition must be above the junction.');
  const depth = (micrometres(low) - micrometres(junction)) / 1000;
  const gap = (micrometres(transition) - micrometres(high)) / 1000;
  const position = mm => mm === 0 ? 'at the surface' : `${Math.abs(mm)} mm ${mm > 0 ? 'above' : 'below'} the surface`;
  return {
    depth, gap,
    message: `Low level — junction ${position(-depth)}. High level — transition starts ${position(gap)}.${gap <= 0 ? ' Liquid reaches the dry section.' : ''}`,
    note: 'Static liquid levels only. Verify minimum immersion, seal limits and splash clearance separately.',
  };
}

function cartridgeZones({ zones, count, voltage, power }) {
  if (!Number.isInteger(zones) || !Number.isInteger(count)) throw new RangeError('Enter whole numbers of zones and cartridges.');
  const watts = power * count;
  const amps = watts / voltage;
  const load = `${format(watts)} W and ${format(amps)} A`;
  return {
    watts, amps,
    message: zones === 1
      ? `One zone with ${count} ${count === 1 ? 'cartridge' : 'cartridges'} draws ≈ ${load} at full power.`
      : `Per zone ≈ ${load}. Across ${zones} independent control loops, ${zones * count} cartridges draw ≈ ${format(zones * watts)} W at full power.`,
    note: 'Identical resistive heaters at rated voltage. Review sensor placement, switching and protection for each zone.',
  };
}

function loggerMemory({ channels, interval, hours, capacity }) {
  if (!Number.isInteger(channels) || !Number.isInteger(capacity)) throw new RangeError('Enter whole numbers of channels and stored readings.');
  // Count timestamps in [0, duration) and [0, duration] using integer milliseconds.
  const duration = Math.round(hours * 1000) * 3600;
  const period = Math.round(interval * 1000);
  const perChannel = Math.ceil(duration / period);
  const before = channels * perChannel;
  const onGrid = duration % period === 0;
  const inclusive = before + (onGrid ? channels : 0);
  const balance = total => total > capacity ? `short by ${total - capacity}` : `${capacity - total} spare`;
  return {
    perChannel, before, inclusive,
    message: `Before the stop time, ${perChannel} per channel, ${before} readings total (${balance(before)}). Including any scheduled reading at the stop time, ${inclusive} total (${balance(inclusive)}).`,
    note: (onGrid
      ? `The stop falls on a scheduled sample. Including it gives ${inclusive / channels} values per channel.`
      : `The final scheduled sample is ${(duration % period) / 1000} s before the stop. A forced reading at the stop would add ${channels} values.`)
      + ' Start at zero. Verify usable memory in individual readings and timing with all channels enabled.',
  };
}

function drumCover({ level, lift, height, required, variation, sludge, gap }) {
  if (variation > lift) throw new RangeError('Downward travel cannot exceed the mounting height above the floor.');
  const lowerMargin = (micrometres(lift) - micrometres(variation) - micrometres(sludge) - micrometres(gap)) / 1000;
  const top = micrometres(lift) + micrometres(height);
  const cover = (micrometres(level) - top) / 1000;
  const minimum = (top + micrometres(required)) / 1000;
  const margin = (micrometres(level) - top - micrometres(required)) / 1000;
  const status = cover < 0 ? `Highest active point is ${-cover} mm above the liquid.`
    : cover === 0 ? 'Liquid is level with the highest active point.' : `Liquid cover is ${cover} mm.`;
  return {
    cover, margin, minimum, lowerMargin,
    message: `${status} Required geometric level is ${minimum} mm above the floor. ${margin < 0 ? `Cover shortfall is ${-margin} mm.` : `Extra cover is ${margin} mm.`} Sediment gap margin = ${lowerMargin} mm.`,
    note: 'Negative margin means inadequate separation. Confirm heater-specific cover, level protection, drawdown and operating limits separately.',
  };
}

function loopDrop({ supply, minimum, ohms, fixed, peak }) {
  // Milliohms × microamps gives nanovolts. Keep exact margins at the input resolution.
  const nano = volts => Math.round(volts * 1000) * 1000000;
  const available = nano(supply) - nano(fixed);
  const point = current => {
    const left = available - Math.round(ohms * 1000) * Math.round(current * 1000);
    const margin = (left - nano(minimum)) / 1e9;
    const label = margin < 0 ? `${format(-margin)} V shortfall` : margin === 0 ? 'zero margin' : `${format(margin)} V margin`;
    return { margin, text: `At ${current} mA, ${label}.` };
  };
  const full = point(20);
  const high = point(peak);
  return {
    full, high,
    message: peak === 20 ? full.text : `${full.text} ${high.text}`,
    note: 'Voltage budget at the requested currents. Confirm actual device drops, permitted load and high-current behavior.',
  };
}

function crankcaseBand({ circumference, low, high, seat, belt }) {
  if (low > high) throw new RangeError('Maximum shell diameter must be at least the minimum.');
  const diameter = circumference / Math.PI;
  const range = diameter < low ? 'below' : diameter > high ? 'above' : 'within';
  const margin = (micrometres(seat) - micrometres(belt)) / 1000;
  const axial = margin < 0 ? `Seat is ${-margin} mm too narrow.`
    : margin === 0 ? 'No extra axial space.' : `Extra axial space is ${margin} mm.`;
  return {
    diameter, margin, range,
    message: `Equivalent shell diameter ≈ ${format(diameter)} mm, ${range} the listed range. ${axial}`,
    note: 'Round shell only. Verify tolerances, clamp space, lead route and the approved heater rating.',
  };
}

function foilCycle({ watts, minutes, interval }) {
  if (minutes > interval) throw new RangeError('Energized time cannot exceed the interval between starts.');
  const energy = watts * minutes / 60;
  const average = watts * minutes / interval;
  return {
    energy, average,
    message: `Per pad, input ≈ ${format(energy)} Wh per cycle. Average power ≈ ${format(average)} W. Equivalent energy over 24 hours ≈ ${format(average * 24)} Wh.`,
    note: 'Assumes constant on-state power and repeating cycles. Electrical input does not establish heat delivered to ice.',
  };
}

function filmFit({ landWidth, landLength, width, length, offset, edge }) {
  // Halve the difference after subtracting in micrometres to keep half steps.
  const nearest = (land, film) =>
    (micrometres(land) - micrometres(film) - 2 * micrometres(offset)) / 2000;
  const across = nearest(landWidth, width);
  const along = nearest(landLength, length);
  const bothEdges = 2 * (micrometres(offset) + micrometres(edge));
  const minWidth = (micrometres(width) + bothEdges) / 1000;
  const minLength = (micrometres(length) + bothEdges) / 1000;
  const describe = gap => gap < 0 ? `${-gap} mm overhang` :
    `${gap} mm gap (${gap < edge ? 'below' : gap === edge ? 'at' : 'above'} requirement)`;
  return {
    across, along, minWidth, minLength,
    message: `Width direction, ${describe(across)}. Length direction, ${describe(along)}. Minimum flat area dimensions: ${minWidth} × ${minLength} mm.`,
    note: 'Aligned rectangles only. Verify cutouts, lead tab and thermal contact separately.',
  };
}

function gapComparison(margin) {
  return margin < 0 ? `Short of the required gap by ${-margin} mm.`
    : margin === 0 ? 'No margin above the required gap.' : `Margin above the required gap is ${margin} mm.`;
}

function siliconeExit({ cover, bond, exit, required }) {
  const stack = micrometres(bond) + micrometres(exit);
  const space = micrometres(cover) - stack;
  const gap = space / 1000;
  const margin = (space - micrometres(required)) / 1000;
  const clearance = gap < 0 ? `Potential interference of ${-gap} mm.`
    : gap === 0 ? 'Potential contact with the cover.' : `Minimum gap is ${gap} mm.`;
  return {
    gap, margin,
    message: `Maximum installed height is ${stack / 1000} mm. ${clearance} ${gapComparison(margin)}`,
    note: 'Check the cable bend, cover deflection and temperature conditions separately.',
  };
}

function uBend({ width, reach, diameter, cold, proposed, watts }) {
  const w = micrometres(width);
  if (w <= 2 * micrometres(diameter)) throw new RangeError('Outside width must exceed twice the sheath diameter for separated legs.');
  const straight = (2 * micrometres(reach) - w) / 2000;
  if (straight <= 0) throw new RangeError('Reach must exceed half the outside width to leave straight legs.');
  if (cold > straight || proposed > straight) throw new RangeError('Each cold end must stay within its straight leg. Clear the optional replacement field to check one drawing.');
  const radius = (w - micrometres(diameter)) / 2000;
  const arc = Math.PI * radius;
  const length = end => (2 * (micrometres(reach) - micrometres(end)) - w) / 1000 + arc;
  const active = length(cold);
  const density = watts * 100 / (Math.PI * diameter * active);
  const result = {
    straight, radius, active, density,
    message: `Straight length per leg is ${straight} mm. Centerline radius is ${radius} mm. Active length ≈ ${format(active)} mm. Average load ≈ ${format(density)} W/cm².`,
    note: 'Equal legs and cold ends with a heated semicircle. Send both drawings, medium, flow and watts per circuit. Verify bend radius, cold-end clearance and allowable surface load before specifying power.',
  };
  if (proposed == null) return result;
  const newActive = length(proposed);
  const newDensity = watts * 100 / (Math.PI * diameter * newActive);
  const change = 200 * (micrometres(proposed) - micrometres(cold)) / (1000 * newActive);
  const equivalent = watts * newActive / active;
  const comparison = change === 0 ? 'unchanged' : `${format(Math.abs(change))}% ${change > 0 ? 'higher' : 'lower'}`;
  result.message += ` Replacement ≈ ${format(newActive)} mm at ${format(newDensity)} W/cm² (${comparison}). Matching the original average load would take ≈ ${equivalent < 0.001 ? format(equivalent) : formatLength(equivalent)} W. Verify process duty separately.`;
  return { ...result, newActive, newDensity, change, equivalent };
}

function stripGrowth({ span, stripRate, stripRise, baseRate, baseRise }) {
  // Compare the two strain products in thousandths of each input unit.
  const strain = (rate, rise) => Math.round(rate * 1000) * Math.round(rise * 1000);
  const strip = strain(stripRate, stripRise);
  const base = strain(baseRate, baseRise);
  const growth = value => span * value / 1e12;
  const relative = growth(strip - base);
  // The receiving form accepts thousandths of a millimetre. Round the
  // excursion upward in exact integer units to avoid understating travel.
  const scaled = BigInt(micrometres(span)) * BigInt(Math.abs(strip - base));
  const travel = Number((scaled + 999999999999n) / 1000000000000n) / 1000;
  const movement = relative === 0 ? 'No differential movement in this model.'
    : `Strip moves ≈ ${format(Math.abs(relative))} mm ${relative > 0 ? 'away from' : 'toward'} the fixed end relative to the support.`;
  return {
    relative, travel,
    message: `Strip growth ≈ ${format(growth(strip))} mm. Support growth ≈ ${format(growth(base))} mm. ${movement}`,
    note: 'Free expansion from a common datum. Compare with actual slot travel in the direction of motion.',
  };
}

function infraredTime({ length, gaps, speed, newSpeed }) {
  const lit = (micrometres(length) - micrometres(gaps)) / 1000;
  if (lit <= 0) throw new RangeError('Unexposed gaps must leave some illuminated length.');
  const trial = lit * 0.06 / speed;
  const proposed = lit * 0.06 / newSpeed;
  const needed = lit * newSpeed / speed;
  return {
    trial, proposed, needed,
    message: `Effective length is ${lit} mm. Trial exposure ≈ ${format(trial)} s. Proposed exposure ≈ ${format(proposed)} s. Matching trial time at the proposed speed takes ≈ ${format(needed)} mm of effective length.`,
    note: 'Constant speed and distinct exposure zones. Matching time alone cannot predict the final surface temperature.',
  };
}

function coilClearance({ pocket, coil, offset, required }) {
  // Keep twice the radial gap to preserve half-micrometre differences.
  const twiceGap = micrometres(pocket) - micrometres(coil) - 2 * micrometres(offset);
  const gap = twiceGap / 2000;
  const margin = (twiceGap - 2 * micrometres(required)) / 2000;
  const status = gap < 0 ? `Potential interference of ${-gap} mm.`
    : gap === 0 ? 'Potential contact at the closest point.'
    : `Minimum radial gap is ${gap} mm.`;
  const allowance = 2 * (micrometres(offset) + micrometres(required));
  const minimumPocket = (micrometres(coil) + allowance) / 1000;
  const maxOD = (micrometres(pocket) - allowance) / 1000;
  const envelope = maxOD > 0 ? `Maximum fitted OD including sleeve = ${maxOD} mm.` : 'No positive coil OD can meet this gap and offset.';
  return {
    gap, margin, minimumPocket, maxOD,
    message: `${status} ${gapComparison(margin)} ${envelope} Required pocket ID at this offset ≥ ${minimumPocket} mm.`,
    note: 'Round sections with parallel axes at one temperature condition. Send the pocket section and sleeve tolerance. Check lead relief, each step and the withdrawal path separately.',
  };
}
function tankDepth({ surface, obstruction, cover, height, gap }) {
  const shallow = micrometres(surface) + micrometres(cover);
  const deep = micrometres(obstruction) - micrometres(gap) - micrometres(height);
  const margin = (deep - shallow) / 1000;
  const message = margin < 0
    ? `No vertical fit. The cover, heater and bottom gap need ${-margin} mm more space between the liquid surface and the obstruction.`
    : margin === 0
      ? `Only one nominal depth for the highest active surface, ${shallow / 1000} mm below the rim. No tolerance margin.`
      : `Highest active surface can lie ${shallow / 1000} to ${deep / 1000} mm below the rim. Nominal adjustment window is ${margin} mm.`;
  return {
    margin, message,
    note: 'Geometry only. Verify actual mounting depth, tolerances, cover, level controls and removal path.',
  };
}

function mixedWater({ returnFlow, returnTemp, makeupFlow, makeupTemp, target }) {
  // Millilitres per minute times millidegrees keeps the energy balance exact at zero duty.
  const milli = value => Math.round(value * 1000);
  const total = milli(returnFlow) + milli(makeupFlow);
  if (!total) throw new RangeError('Supply at least one positive inlet flow.');
  const sum = milli(returnFlow) * milli(returnTemp) + milli(makeupFlow) * milli(makeupTemp);
  const demand = total * milli(target) - sum;
  if (demand < 0) throw new RangeError('Mixed inlet exceeds the outlet target. This case requires cooling.');
  const inlet = sum / total / 1000;
  // Preserve signed contributions when one stream is warmer than the target.
  const toKW = term => term === 0 ? 0 : term * 4.18 / 60000000;
  const power = toKW(demand);
  const returnDuty = toKW(milli(returnFlow) * (milli(target) - milli(returnTemp)));
  const makeupDuty = toKW(milli(makeupFlow) * (milli(target) - milli(makeupTemp)));
  return {
    inlet, power, returnDuty, makeupDuty,
    message: `Heater flow is ${total / 1000} L/min. Mixed inlet ≈ ${format(inlet)} °C. Required rise ≈ ${format(demand / total / 1000)} °C. Heat delivered to water ≈ ${format(power)} kW. Return contribution ≈ ${format(returnDuty)} kW. Makeup contribution ≈ ${format(makeupDuty)} kW.`,
    note: 'Steady liquid water at 1 kg/L and 4.18 kJ/(kg·K), excluding losses. A negative term offsets heating. Check minimum flow and electrical rating separately.',
  };
}

function gasVolume({ flow, refTemp, refPressure, inletTemp, inletPressure }) {
  const actual = flow * (refPressure / inletPressure) * ((inletTemp + 273.15) / (refTemp + 273.15));
  return {
    actual,
    message: `Estimated inlet flow ≈ ${format(actual)} actual m³/h at ${inletTemp} °C and ${inletPressure} kPa absolute. Mass flow is unchanged.`,
    note: 'Ideal gas estimate only. Verify composition, phase and real-gas properties before sizing.',
  };
}

// Compare in millipascals so decimal inputs cannot produce a spurious shortfall.
function fanPressure({ flow, available, heater, other, clean, loaded }) {
  if (loaded < clean) throw new RangeError('Final filter drop must be at least the clean drop at the same airflow.');
  const milli = value => Math.round(value * 1000);
  const fixed = milli(heater) + milli(other);
  function point(filter) {
    const total = fixed + milli(filter);
    const margin = (milli(available) - total) / 1000;
    const status = margin === 0 ? 'zero margin'
      : margin < 0 ? `${-margin} Pa shortfall` : `${margin} Pa reserve`;
    return { total: total / 1000, margin, label: `${total / 1000} Pa required, ${status}` };
  }
  const start = point(clean);
  const end = point(loaded);
  return {
    start, end,
    message: `At ${flow} m³/h with a clean filter, ${start.label}. At final filter drop, ${end.label}.`,
    note: 'Verify the installed fan curve, minimum flow and heater controls separately.',
  };
}

function conditioner({ low, high, plcLow, plcHigh, temperature }) {
  if (high <= low || plcHigh <= plcLow) throw new RangeError('Each upper endpoint must exceed its lower endpoint.');
  if (temperature < low || temperature > high) throw new RangeError('Enter a reading within the conditioner span. Check out-of-range behavior in the instrument manual.');
  const fraction = (temperature - low) / (high - low);
  const current = 4 + 16 * fraction;
  const voltage = 10 * fraction;
  const indicated = plcLow + (plcHigh - plcLow) * fraction;
  const offset = indicated - temperature;
  const display = value => Number(value.toFixed(4));
  const agreement = low === plcLow && high === plcHigh ? 'The configured endpoints match.'
    : 'The configured endpoints differ. Check both ends even if this reading agrees.';
  return {
    current, voltage, indicated, offset,
    message: `Ideal output is ${display(current)} mA on 4–20 mA or ${display(voltage)} V on 0–10 V. PLC display ≈ ${display(indicated)} °C. PLC minus conditioner ≈ ${display(offset)} °C. ${agreement}`,
    note: 'Assumes a temperature-linear output. Confirm the selected electrical signal and receiving input.',
  };
}

function cableLength({ temperature, error, rate, contacts, length }) {
  const end = (Math.round(temperature * 1000) + Math.round(error * 1000)) / 1000;
  if (end > 850) throw new RangeError('Sensor temperature plus wiring error must be at most 850 °C for this curve.');
  // IEC 60751 Pt1000 R(end) − R(start). Factor the quadratic difference for
  // small allowances. Apply the subzero term separately at each endpoint.
  const correction = t => t < 0 ? -4.183e-9 * (t - 100) * t ** 3 : 0;
  const budget = 1000 * error * (3.9083e-3 - 5.775e-7 * (temperature + end))
    + correction(end) - correction(temperature);
  const loop = contacts + 2 * length * rate / 1000;
  const maxLength = Math.max(0, (budget - contacts) * 1000 / (2 * rate));
  // Never offer a rounded-up length that would fail if entered back into the form.
  const wholeMillimeters = Math.floor(maxLength * 1000);
  const status = contacts > budget ? 'Connections alone exceed the allowance.'
    : loop > budget ? 'The run exceeds the wiring allowance.' : 'The run is within the wiring allowance.';
  // A millimeter change can cross the limit while both readings still round alike.
  const detail = format(loop) === format(budget) && loop !== budget
    ? ` ${loop > budget ? 'Excess' : 'Remaining margin'} before rounding ≈ ${format(Math.abs(loop - budget) * 1e6)} µΩ.` : '';
  const limit = contacts >= budget ? 'No allowance remains for cable.'
    : wholeMillimeters === 0 ? 'Less than 1 mm remains for the one-way run.'
    : `One-way limit rounded down to whole millimeters = ${wholeMillimeters / 1000} m.`;
  return {
    budget, loop, maxLength,
    message: `Wiring allowance ≈ ${format(budget)} Ω. Leads and connections add ${format(loop)} Ω. ${status}${detail} ${limit}`,
    note: 'For two equal, uncompensated leads. Confirm the instrument and complete error budget.',
  };
}

function padArea(length, width, border, excluded) {
  // Subtract in square micrometers to handle exact cutout boundaries.
  const innerLength = Math.round(length * 1000) - 2 * Math.round(border * 1000);
  const innerWidth = Math.round(width * 1000) - 2 * Math.round(border * 1000);
  if (innerLength <= 0 || innerWidth <= 0) throw new RangeError('The two borders must leave a positive length and width.');
  const heated = innerLength * innerWidth - Math.round(excluded * 1000) * 1000;
  if (heated <= 0) throw new RangeError('The internal exclusions must leave some active area inside the border.');
  return heated / 1e8;
}

function padDensity({ length, width, border, excluded, power, revised = border }) {
  const area = padArea(length, width, border, excluded);
  const revisedArea = padArea(length, width, revised, excluded);
  const density = power / area;
  const revisedDensity = power / revisedArea;
  const activePercent = area * 10000 / (length * width);
  const change = 100 * (area - revisedArea) / revisedArea;
  const equalLoadWatts = density * revisedArea;
  return {
    area, density, activePercent, revisedArea, revisedDensity, change, equalLoadWatts,
    message: `Original ${format(area)} cm² (${format(activePercent)}% active), ${format(density)} W/cm² (${format(density * 6.4516)} W/in²). Revised ${format(revisedArea)} cm², ${format(revisedDensity)} W/cm² (${format(revisedDensity * 6.4516)} W/in²). Change at fixed watts: ${change > 0 ? '+' : ''}${format(change)}%. Original average load on revised area: ${format(equalLoadWatts)} W.`,
    note: 'Use identical internal exclusions within both borders. Average load alone cannot establish safe power or heat-up time.',
  };
}

const formatWatts = new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 }).format;
const formatLength = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 }).format;
const format = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 4 }).format;
