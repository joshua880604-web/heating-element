// Form inputs allow three decimal places. Compare boundary values as scaled integers.
const milli = value => Math.round(value * 1000);
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;

export const heaterFit = {
  drumWrap: {
    product: 'silicone-drum-heaters', title: 'Drum band closure gap', button: 'Check wrap and closure',
    fields: [
      ['small', 'Smallest measured circumference (mm)', 1780, 0.001, 1e5],
      ['large', 'Largest measured circumference (mm)', 1800, 0.001, 1e5],
      ['body', 'Nominal band body length without closure (mm)', 1710, 0.001, 1e5],
      ['tolerance', 'Body length tolerance (±mm)', 5, 0, 1e5],
      ['minGap', 'Minimum permitted end gap (mm)', 60, 0.001, 1e5],
      ['maxGap', 'Maximum permitted end gap (mm)', 100, 0.001, 1e5],
    ],
    calculate({small, large, body, tolerance, minGap, maxGap}) {
      if (small > large) throw new RangeError('Check the order of the two circumferences.');
      if (minGap > maxGap) throw new RangeError('Check the order of the closure limits.');
      if (tolerance >= body) throw new RangeError('The shortest band body must have a positive length.');
      const least = (milli(small) - milli(body) - milli(tolerance)) / 1000;
      const most = (milli(large) - milli(body) + milli(tolerance)) / 1000;
      const checks = [];
      if (least < 0) checks.push(`Possible overlap up to ${-least} mm. Do not overlap the heater.`);
      else if (least < minGap) checks.push('Insufficient gap for the closure at the tightest fit.');
      if (most > maxGap) checks.push('Gap exceeds closure reach at the loosest fit.');
      return {least, most,
        message: `End gap range = ${least} to ${most} mm. ${checks.join(' ') || 'Within the stated closure limits.'}`,
        note: 'Use installed dimensions along the same wrap path. A negative gap means overlap. Verify full contact, wall material, fill level and thermal limits separately.'};
    },
  },
  padZones: {
    product: 'flexible-heaters', title: 'Flexible heater zone loads', button: 'Compare zone loads',
    fields: [
      ['a', 'Zone A active area (cm²)', 45, 0.001, 1e6],
      ['b', 'Zone B active area (cm²)', 26, 0.001, 1e6],
      ['wa', 'Zone A power (W)', 9, 0, 1e6],
      ['wb', 'Zone B power (W)', 9, 0, 1e6],
    ],
    calculate({a, b, wa, wb}) {
      if (wa + wb === 0) throw new RangeError('Enter positive power for at least one zone.');
      const loadA = wa/a, loadB = wb/b;
      const mean = (wa + wb)/(a + b);
      const wattsA = mean*a, wattsB = mean*b;
      return {loadA, loadB, mean, wattsA, wattsB,
        message: `A ≈ ${fmt(loadA)} W/cm². B ≈ ${fmt(loadB)} W/cm². Combined ≈ ${fmt(mean)} W/cm². At equal surface load, A ≈ ${fmt(wattsA)} W and B ≈ ${fmt(wattsB)} W.`,
        note: 'Two non-overlapping active areas at the same total power. Equal surface load does not guarantee equal plate temperatures.'};
    },
  },
  coldTank: {
    product: 'immersion-heaters', title: 'Immersion heater cold start', button: 'Check start-up time',
    fields: [
      ['mass', 'Liquid mass (kg)', 200, 0.001, 1e7],
      ['cp', 'Mean liquid specific heat (kJ/kg·K)', 4.18, 0.001, 100],
      ['vessel', 'Tank and fittings heat capacity (kJ/K)', 25, 0, 1e7],
      ['rise', 'Temperature rise (°C)', 40, 0.001, 2000],
      ['loss', 'Average loss to surroundings (kW)', 0.8, 0, 1e6],
      ['minutes', 'Available time (min)', 60, 0.001, 1e5],
      ['power', 'Power transferred into the tank (kW)', 12, 0, 1e6],
    ],
    calculate({mass, cp, vessel, rise, loss, minutes, power}) {
      const energy = (mass*cp + vessel)*rise;
      const required = energy/(60*minutes) + loss;
      const duration = power > loss ? energy/(60*(power - loss)) : null;
      return {energy, required, duration,
        message: `Stored energy ≈ ${fmt(energy)} kJ. Required heat transfer ≈ ${fmt(required)} kW. ${duration === null ? 'No net heating at this loss rate.' : 'Estimated warm-up ≈ ' + fmt(duration) + ' min.'}`,
        note: 'Mixed batch and vessel with the same temperature rise. No refill or phase change. Verify coverage, sheath load and supply voltage separately.'};
    },
  },
  finPassage: {
    product: 'finned-tubular-heaters', title: 'Clear gap between fin turns', button: 'Check remaining gap',
    fields: [
      ['pitch', 'Axial pitch, center to center (mm)', 6, 0.001, 1000],
      ['width', 'Fin thickness along the axis (mm)', 0.5, 0.001, 1000],
      ['layer', 'Deposit on each facing surface (mm)', 1, 0, 1000],
    ],
    calculate({pitch, width, layer}) {
      const clean = (milli(pitch) - milli(width))/1000;
      if (clean <= 0) throw new RangeError('Pitch must exceed the axial thickness of one fin.');
      const gap = Math.max(0, milli(clean) - 2*milli(layer))/1000;
      const reduction = 100*(1 - gap/clean);
      return {clean, gap, reduction,
        message: `Clean gap ${fmt(clean)} mm. ${gap ? 'Remaining gap ' + fmt(gap) + ' mm.' : 'Deposits bridge the gap.'} Gap reduction ≈ ${fmt(reduction)}%.`,
        note: 'Uniform deposits on opposite fin faces. Gap reduction is not airflow reduction. Check actual flow and pressure drop across the bank.'};
    },
  },
  rimDrawdown: {
    product: 'over-the-side-immersion', title: 'Liquid cover during pump-down', button: 'Check cover after withdrawal',
    fields: [
      ['cover', 'Initial cover above highest active point (mm)', 172.4, 0, 1e5],
      ['minimum', 'Required cover from approved drawing (mm)', 152.4, 0.001, 1e5],
      ['area', 'Free horizontal liquid area (m²)', 0.6, 0.001, 1000],
      ['flow', 'Net withdrawal (L/min)', 36, 0, 1e5],
      ['seconds', 'Withdrawal duration (s)', 25, 0, 86400],
    ],
    calculate({cover, minimum, area, flow, seconds}) {
      // 1 L / m² = 1 mm. Compare before rounding, including exact contact.
      const drop = flow*seconds/(60*area);
      const section = 60*milli(area);
      const withdrawn = milli(flow)*milli(seconds);
      const end = (milli(cover)*section - withdrawn)/(section*1000);
      const margin = ((milli(cover)-milli(minimum))*section - withdrawn)/(section*1000);
      return {drop, end, margin,
        message: `Level drop ≈ ${fmt(drop)} mm. ${end < 0 ? 'Active section exposed.' : 'Final cover ≈ ' + fmt(end) + ' mm.'} ${margin < 0 ? 'Cover shortfall ≈ ' + fmt(-margin) + ' mm.' : margin ? 'Cover above minimum ≈ ' + fmt(margin) + ' mm.' : 'At minimum cover with no reserve.'}`,
        note: 'Constant tank section and net flow. Stop applying the model if the tank empties. Never use the result to set a trip delay. Verify independent low-level protection.'};
    },
  },
  coldEndStack: {
    product: 'tubular-heaters', title: 'Cold end at the mounting wall', button: 'Check first heated point',
    fields: [
      ['cold', 'Nominal distance to first heated point (mm)', 32, 0.001, 1e5],
      ['short', 'Maximum shift toward terminal (mm)', 2, 0, 1e5],
      ['wall', 'Farthest edge of mounting stack (mm)', 29, 0, 1e5],
      ['clearance', 'Required setback beyond stack (mm)', 3, 0, 1e5],
    ],
    calculate({cold, short, wall, clearance}) {
      if (short > cold) throw new RangeError('The shift cannot exceed the nominal cold length.');
      const nearest = (milli(cold) - milli(short))/1000;
      const required = (milli(wall) + milli(clearance) + milli(short))/1000;
      const margin = (milli(cold) - milli(required))/1000;
      return {nearest, required, margin,
        message: `Earliest heated point ${fmt(nearest)} mm. Minimum nominal cold length ${fmt(required)} mm. ${margin < 0 ? 'Shortfall ' + fmt(-margin) + ' mm.' : 'Remaining margin ' + fmt(margin) + ' mm.'}`,
        note: 'One straight leg from a common terminal-side datum. Repeat at the other end and recheck active length and sheath loading.'};
    },
  },
};
