// Drawing checks use integer micrometres for exact contact boundaries.
const milli = value => Math.round(value * 1000);
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 5 }).format;

export const heaterSelectionTools = {
  cartridgeOpening: {
    product: 'cartridge-heaters',
    title: 'Active cartridge length alongside a bore opening',
    button: 'Check unsupported length',
    fields: [
      ['start', 'Start of heated section (mm)', 15, 0, 100000],
      ['length', 'Heated length (mm)', 80, 0.001, 100000],
      ['edge', 'Near edge of opening (mm)', 88, 0, 100000],
      ['width', 'Axial width of opening (mm)', 12, 0.001, 100000],
    ],
    calculate({ start, length, edge, width }) {
      const end = milli(start) + milli(length);
      const far = milli(edge) + milli(width);
      const distance = Math.max(milli(start), milli(edge)) - Math.min(end, far);
      const overlap = Math.max(0, -distance) / 1000;
      const gap = Math.max(0, distance) / 1000;
      return {
        overlap, gap,
        message: `Heated span = ${start}–${end / 1000} mm. Opening = ${edge}–${far / 1000} mm. ${overlap ? `Axial overlap = ${overlap} mm.` : gap ? `Axial separation = ${gap} mm.` : 'The edges coincide without clearance.'}`,
        note: 'One heated span and one opening from a common datum. Review actual circumferential support, fit and winding position.',
      };
    },
  },
  bandLayout: {
    product: 'band-heaters',
    title: 'Band clamp and cutout spacing',
    button: 'Check gap and minimum angle',
    fields: [
      ['diameter', 'Barrel diameter (mm)', 100, 0.001, 10000],
      ['clamp', 'Clamp center angle (degrees)', 350, 0, 360],
      ['hole', 'Cutout center angle (degrees)', 20, 0, 360],
      ['clampWidth', 'Clamp footprint along arc (mm)', 24, 0.001, 40000],
      ['holeWidth', 'Cutout width along arc (mm)', 16, 0.001, 40000],
      ['required', 'Required edge clearance (mm)', 8, 0, 40000],
    ],
    calculate({ diameter, clamp, hole, clampWidth, holeWidth, required }) {
      const circumference = Math.PI * diameter;
      if (Math.max(clampWidth, holeWidth) >= circumference) throw new RangeError('Each footprint must be shorter than the circumference.');
      const delta = Math.abs(milli(clamp) - milli(hole));
      const degrees = Math.min(delta, 360000 - delta) / 1000;
      const arc = circumference * degrees / 360;
      const halfWidths = (milli(clampWidth) + milli(holeWidth)) / 2000;
      const gap = arc - halfWidths;
      const margin = gap - required;
      // Round the required separation up to the next input step. Do not round the gap before comparing.
      const minimumAngle = (halfWidths + required) * 360 / circumference;
      const minTicks = Math.ceil(minimumAngle * 1000);
      const feasible = minTicks <= 180000;
      const move = feasible ? Math.max(0, minTicks - milli(degrees)) / 1000 : null;
      const action = !feasible ? 'Even 180° cannot clear this opening. Review the footprints or axial layout.'
        : `Minimum center separation at 0.001° steps = ${minTicks / 1000}°.` +
          (move ? ` Increase separation by at least ${move}° with the port fixed.` : ' The requested arc gap is available.');
      return {
        degrees, arc, gap, margin, minimumAngle, feasible, move,
        message: `Shorter angle = ${degrees}°. Center arc ≈ ${fmt(arc)} mm. Signed edge gap ≈ ${fmt(gap)} mm. ${margin < 0 ? 'Shortfall' : 'Reserve'} ≈ ${fmt(Math.abs(margin))} mm. ${action}`,
        note: 'Symmetric arc widths at overlapping axial positions. Send the marked viewing end, fixed port, tool envelope and lead exit. Confirm winding clearance separately.',
      };
    },
  },
  ceramicGuard: {
    product: 'ceramic-band-heaters',
    title: 'Ceramic band clearance inside a guard',
    button: 'Check radial margin',
    fields: [
      ['guard', 'Minimum guard inside diameter (mm)', 174, 0.001, 100000],
      ['barrel', 'Maximum barrel outside diameter (mm)', 120, 0.001, 100000],
      ['body', 'Radial build including insulation and shell (mm)', 14, 0.001, 10000],
      ['projection', 'Local projection beyond shell (mm)', 10, 0, 10000],
      ['offset', 'Axis offset toward projection (mm)', 2, 0, 10000],
      ['required', 'Required remaining gap (mm)', 3, 0, 10000],
    ],
    calculate({ guard, barrel, body, projection, offset, required }) {
      const twiceGap = milli(guard) - milli(barrel) - 2 * (milli(body) + milli(projection) + milli(offset));
      const gap = twiceGap / 2000;
      const margin = (twiceGap - 2 * milli(required)) / 2000;
      return {
        gap, margin,
        message: `Local radial gap = ${gap} mm. ${gap < 0 ? 'Physical interference. ' : ''}${margin < 0 ? 'Shortfall' : 'Reserve'} = ${Math.abs(margin)} mm against the specified gap.`,
        note: 'Circular envelopes in one cross-section at the same operating condition. Check lead bends, electrical clearances and service access separately.',
      };
    },
  },
  bondDrop: {
    product: 'flexible-heaters',
    title: 'Temperature drop through a uniform bond layer',
    button: 'Estimate bond temperature drop',
    fields: [
      ['power', 'Heat crossing this layer (W)', 18, 0, 100000],
      ['area', 'Effective heat transfer area (cm²)', 71, 0.001, 100000],
      ['thickness', 'Installed layer thickness (mm)', 0.2, 0.001, 100],
      ['conductivity', 'Through-thickness conductivity (W/(m·K))', 0.2, 0.001, 1000],
    ],
    calculate({ power, area, thickness, conductivity }) {
      const flux = power * 10000 / area;
      const drop = flux * thickness / (1000 * conductivity);
      return {
        flux, drop,
        message: `Heat flux ≈ ${fmt(flux)} W/m². Temperature drop through this layer ≈ ${fmt(drop)} °C.`,
        note: 'Steady one-dimensional conduction only. Excludes air pockets, contact resistance, other layers and spreading.',
      };
    },
  },
  siliconePeak: {
    product: 'silicone-rubber-heaters',
    title: 'Silicone pad temperature after switch-off',
    button: 'Check peak temperature margin',
    fields: [
      ['off', 'Local temperature at switch-off (°C)', 70, -273.15, 1000],
      ['peak', 'Highest local reading including switch-off (°C)', 81, -273.15, 1000],
      ['allowance', 'One-sided measurement allowance (°C)', 2, 0, 100],
      ['limit', 'Specified limit at this location (°C)', 80, -273.15, 1000],
    ],
    calculate({ off, peak, allowance, limit }) {
      if (peak < off) throw new RangeError('Include the switch-off reading when identifying the maximum.');
      const rise = (milli(peak) - milli(off)) / 1000;
      const upper = milli(peak) + milli(allowance);
      const margin = (milli(limit) - upper) / 1000;
      const maxReading = (milli(limit) - milli(allowance)) / 1000;
      return {
        rise, upper: upper / 1000, margin, maxReading,
        message: `Post-switch rise = ${rise} °C. Peak with allowance = ${upper / 1000} °C. ${margin < 0 ? 'Above limit by' : 'Remaining margin ='} ${Math.abs(margin)} °C. Maximum reading with this allowance = ${maxReading} °C.${margin === 0 ? ' At the limit.' : ''}`,
        note: 'Use a single measurement location over one recorded cycle. Verify other locations, operating loads and independent temperature protection.',
      };
    },
  },
  stripTravel: {
    product: 'strip-heaters',
    title: 'Strip slot travel in both directions',
    button: 'Check available travel',
    fields: [
      ['near', 'Shank to near slot edge when cold (mm)', 0.45, 0, 10000],
      ['far', 'Shank to far slot edge when cold (mm)', 1.55, 0, 10000],
      ['away', 'Maximum strip movement away from fixed end (mm)', 0.6, 0, 10000],
      ['toward', 'Maximum strip movement toward fixed end (mm)', 0.25, 0, 10000],
    ],
    calculate({ near, far, away, toward }) {
      const nearGap = (milli(near) - milli(away)) / 1000;
      const farGap = (milli(far) - milli(toward)) / 1000;
      const reserve = (milli(near) + milli(far) - milli(away) - milli(toward)) / 1000;
      return {
        nearGap, farGap, reserve,
        message: `Minimum near gap = ${nearGap} mm. Minimum far gap = ${farGap} mm. ${reserve < 0 ? 'Total travel is insufficient.' : Math.min(nearGap, farGap) < 0 ? 'Review the cold shank position.' : Math.min(nearGap, farGap) === 0 ? 'One edge reaches contact.' : 'Both gaps remain positive.'}`,
        note: 'Slot in moving strip, shank fixed to support. Negative gaps indicate interference. Verify tolerances and clamping.',
      };
    },
  },
};
