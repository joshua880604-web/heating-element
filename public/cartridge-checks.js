const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const milli = value => Math.round(value * 1000);
const mm = (name, label, value, min = 0) => [name, label + ' (mm)', value, min, 10000];

export const cartridgeChecks = {
  squareCorner: {
    product: 'square-cartridge-heaters', title: 'Centered square cartridge corner clearance',
    button: 'Compare flats and rounded corners',
    fields: [
      mm('slot', 'Minimum pocket side', 10, 0.001),
      mm('body', 'Maximum heater side', 9.9, 0.001),
      mm('inside', 'Maximum pocket corner radius', 0.6),
      mm('outside', 'Minimum heater corner radius', 0.2),
    ],
    calculate({ slot, body, inside, outside }) {
      if (2 * inside > slot || 2 * outside > body) throw new RangeError('A corner radius cannot exceed half its square side.');
      const face = (milli(slot) - milli(body)) / 2000;
      const radiusDiff = (milli(inside) - milli(outside)) / 1000;
      // Support distance of a rounded square at 45° is (side/2 − radius)√2 + radius.
      const diagonal = Math.SQRT2 * face - (Math.SQRT2 - 1) * radiusDiff;
      const margin = Math.min(face, diagonal);
      const status = margin < 0 ? 'Profile interference.' : margin === 0 ? 'Zero clearance.' : 'Positive geometric clearance.';
      return { face, diagonal, margin,
        message: `${status} Centered gap per flat ${fmt(face)} mm. Signed gap at 45° ${fmt(diagonal)} mm.`,
        note: 'Aligned, concentric square profiles with tangent circular corners at one temperature. Verify seating, contact and hot fit separately.' };
    },
  },
  cartridgeFinStack: {
    product: 'finned-cartridge-heaters', title: 'Discrete fin stack length in a cartridge air window',
    button: 'Check span and fin count',
    fields: [
      mm('window', 'Minimum usable axial window', 102, 0.001),
      ['count', 'Number of separate fins', 21, 2, 10000],
      mm('low', 'Minimum center pitch', 5, 0.001),
      mm('high', 'Maximum center pitch', 5.2, 0.001),
      mm('thick', 'Maximum axial fin thickness', 0.8, 0.001),
      mm('layer', 'Assumed deposit per facing side', 1),
    ],
    calculate({ window, count, low, high, thick, layer }) {
      if (!Number.isInteger(count)) throw new RangeError('Enter a whole number of fins.');
      if (low > high || low <= thick) throw new RangeError('Minimum pitch must exceed fin thickness and cannot exceed maximum pitch.');
      const span = (count - 1) * milli(high) + milli(thick);
      const margin = (milli(window) - span) / 1000;
      const capacity = Math.max(0, 1 + Math.floor((milli(window) - milli(thick)) / milli(high)));
      const gap = Math.max(0, milli(low) - milli(thick) - 2 * milli(layer)) / 1000;
      const passage = gap ? `Minimum gap with deposits ${fmt(gap)} mm.` : 'Deposits bridge the gap.';
      return { span: span / 1000, margin, capacity, gap,
        message: `Maximum span ${fmt(span / 1000)} mm. Window margin ${fmt(margin)} mm. Up to ${fmt(capacity)} fins by length. ${passage}`,
        note: 'Equal separate fins, independent pitch limits. Confirm stack position, end allowances, actual flow and temperature before choosing the fin count.' };
    },
  },
  elbowRoute: {
    product: 'right-angle-cartridge-heaters', title: 'Right-angle cartridge lead turn under a cover',
    button: 'Check both clearances',
    fields: [
      mm('cover', 'Tool face to cover', 35),
      mm('elbow', 'Installed axial envelope from face', 31, 0.001),
      mm('wall', 'Outlet to side wall along lead', 40),
      mm('straight', 'Required straight run after outlet', 14),
      mm('radius', 'Minimum cable centerline bend radius', 25, 0.001),
      mm('diameter', 'Cable outside diameter', 6, 0.001),
    ],
    calculate({ cover, elbow, wall, straight, radius, diameter }) {
      if (radius * 2 < diameter) throw new RangeError('Check the centerline radius. It cannot be less than half the cable diameter.');
      const axial = (milli(cover) - milli(elbow)) / 1000;
      const reach = 2 * (milli(straight) + milli(radius)) + milli(diameter);
      const side = (2 * milli(wall) - reach) / 2000;
      const status = Math.min(axial, side) < 0 ? 'Interference.' : Math.min(axial, side) === 0 ? 'Zero reserve.' : 'Space remains on both axes.';
      return { axial, reach: reach / 2000, side,
        message: `${status} Cover margin ${fmt(axial)} mm. Turn needs ${fmt(reach / 2000)} mm from outlet. Side margin ${fmt(side)} mm.`,
        note: 'One 90° cable turn parallel to the cover. Use the specified bend radius and allowance for the actual cable and motion. Check the full path separately.' };
    },
  },
  hotendLoop: {
    product: '3d-printer-cartridge-heaters', title: 'Hotend heater power after harness voltage drop',
    button: 'Calculate full-on current and losses',
    fields: [
      ['volts', 'Matched DC supply under load (V)', 12, 0.001, 100],
      ['heater', 'Cartridge resistance alone (Ω)', 3.6, 0.001, 10000],
      ['loop', 'Extra round-trip harness resistance (Ω)', 0.15, 0, 1000],
    ],
    calculate({ volts, heater, loop }) {
      const current = volts / (heater + loop);
      const terminal = current * heater;
      const power = current ** 2 * heater;
      const loss = current ** 2 * loop;
      return { current, terminal, power, loss,
        message: `Full-on current ≈ ${fmt(current)} A. Cartridge ≈ ${fmt(terminal)} V and ${fmt(power)} W. Harness loss ≈ ${fmt(loss)} W.`,
        note: 'Fixed resistances at the stated condition with an ideal switch fully on. Check supply, board, wiring and connector ratings separately. Never energize a mismatched cartridge.' };
    },
  },
};
