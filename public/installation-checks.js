// Work in thousandths of the input unit so exact fit and interference stay distinct.
const ticks = x => Math.round(x * 1000);
const mm = (name, label, value, min = 0) => [name, label + ' (mm)', value, min, 100000];
const metres = (name, label, value, min = 0) => [name, label + ' (m)', value, min, 1000];
const temp = (name, label, value) => [name, label + ' (°C)', value, -273, 1800];
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const margin = (n, unit = 'mm') => n === 0 ? 'Exactly at the limit.' :
  (n < 0 ? 'Short by ' : 'Reserve = ') + Math.abs(n) + ' ' + unit + '.';

const clearance = (label, n, unit = 'mm') => label + (n === 0 ? ' is exactly at the limit.' :
  (n < 0 ? ' falls short by ' : ' has a reserve of ') + Math.abs(n) + ' ' + unit + '.');

export const installationChecks = {
  lugEngagement: {
    product: 'bolt-on-thermocouples', title: 'Bolt-on lug engagement and blind-hole clearance',
    button: 'Check both bolt limits',
    fields: [
      mm('bolt', 'Bolt length under head', 16, 0.001), mm('stack', 'Total clamped stack', 7),
      mm('loss', 'Combined non-engaging length', 0.5),
      mm('required', 'Required full engagement', 10, 0.001),
      mm('depth', 'Depth to first obstruction', 14, 0.001), mm('gap', 'Required bottom gap', 1),
    ],
    calculate({ bolt, stack, loss, required, depth, gap }) {
      const reach = ticks(bolt) - ticks(stack);
      if (reach <= 0) throw new RangeError('The bolt does not reach beyond the stack.');
      const min = ticks(stack) + ticks(loss) + ticks(required);
      const max = ticks(stack) + ticks(depth) - ticks(gap);
      const window = min > max ? 'No feasible length.' : `Length window = ${min / 1000}–${max / 1000} mm.`;
      const engagement = Math.max(0, Math.min(reach, ticks(depth)) - ticks(loss)) / 1000;
      const clearance = (ticks(depth) - reach) / 1000;
      return { engagement, clearance, min: min / 1000, max: max / 1000,
        message: `${window} ${clearance < 0 ? 'Bolt bottoms before seating.' : 'Estimated full engagement = ' + engagement + ' mm.'} Bottom gap = ${clearance} mm. ${reach < ticks(loss) + ticks(required) ? 'Insufficient reach.' : ''}${clearance < gap ? ' Bottom clearance below requirement.' : ''}`.trim(),
        note: 'Assumes a fully threaded bolt and continuous usable threads after the stated losses. Verify actual thread limits, torque and joint strength separately.' };
    },
  },
  clampRange: {
    product: 'pipe-clamp-thermocouples', title: 'Pipe clamp fit with uncertain insulation thickness',
    button: 'Estimate pipe OD range',
    fields: [
      mm('jacket', 'Jacket outside diameter', 110, 0.001),
      mm('thin', 'Minimum radial build', 24), mm('thick', 'Maximum radial build', 27),
      mm('min', 'Minimum clamp OD', 58, 0.001), mm('max', 'Maximum clamp OD', 65, 0.001),
    ],
    calculate({ jacket, thin, thick, min, max }) {
      if (thin > thick || min > max) throw new RangeError('Check the order of both minimum and maximum values.');
      const low = (ticks(jacket) - 2 * ticks(thick)) / 1000;
      const high = (ticks(jacket) - 2 * ticks(thin)) / 1000;
      if (low <= 0) throw new RangeError('The maximum radial build leaves no positive pipe diameter.');
      const covered = low >= min && high <= max;
      const status = covered ? 'Entire estimate within clamp range.' :
        high < min || low > max ? 'No overlap with clamp range.' : 'Only part of the estimate fits.';
      return { low, high, covered, message: `Estimated bare OD = ${low}–${high} mm. ${status}`,
        note: 'Assumes a circular jacket and concentric build. Confirm the exposed pipe diameter and seating surface before ordering.' };
    },
  },
  magneticGap: {
    product: 'magnetic-thermocouples', title: 'Magnetic shoe gap at the thermocouple junction',
    button: 'Estimate curvature gap',
    fields: [
      mm('od', 'Pipe outside diameter', 100, 0.001), mm('width', 'Shoe width across curve', 20, 0.001),
      mm('offset', 'Junction distance from center', 8),
    ],
    calculate({ od, width, offset }) {
      if (width > od || 2 * ticks(offset) > ticks(width)) throw new RangeError('Check that the shoe spans no more than the OD and the junction lies on the shoe.');
      const r = od / 2;
      // Rationalized sagitta avoids loss of precision at very small offsets.
      const gap = x => x * x / (r + Math.sqrt((r - x) * (r + x)));
      const edge = gap(width / 2), junction = gap(offset);
      return { edge, junction, message: `Edge gap ≈ ${fmt(edge)} mm. Gap at junction ≈ ${fmt(junction)} mm.`,
        note: 'Flat rigid shoe tangent to a round pipe at its center. Gap alone cannot predict temperature error or holding force.' };
    },
  },
  sanitaryReach: {
    product: 'sanitary-thermowells', title: 'Sanitary thermowell reach at both gasket limits',
    button: 'Check projection range',
    fields: [
      mm('reach', 'Well face to tip', 75, 0.001), mm('setback', 'Ferrule face to inside wall', 50),
      mm('thin', 'Minimum compressed seal', 2), mm('thick', 'Maximum compressed seal', 3),
      mm('required', 'Required minimum projection', 23),
    ],
    calculate({ reach, setback, thin, thick, required }) {
      if (thin > thick) throw new RangeError('Check the minimum and maximum compressed thickness.');
      const base = ticks(reach) - ticks(setback);
      const low = (base - ticks(thick)) / 1000, high = (base - ticks(thin)) / 1000;
      const reserve = (base - ticks(thick) - ticks(required)) / 1000;
      return { low, high, reserve, message: `Projection = ${low} to ${high} mm. ${clearance('Minimum projection', reserve)}${low < 0 ? ' Negative projection means a recessed tip.' : ''}`,
        note: 'One axial seal stack between the stated faces. Check clearance at maximum insertion, drainability and connection approval separately.' };
    },
  },
  plugPitch: {
    product: 'miniature-thermocouple-connectors', title: 'Miniature plug spacing for mixed grip widths',
    button: 'Check extraction space',
    fields: [
      mm('pitch', 'Socket center spacing', 18, 0.001), mm('left', 'Left grip width', 16, 0.001),
      mm('right', 'Right grip width', 19, 0.001), mm('access', 'Required gap between grips', 2),
    ],
    calculate({ pitch, left, right, access }) {
      const widths = ticks(left) + ticks(right);
      const gap = (2 * ticks(pitch) - widths) / 2000;
      const required = (widths + 2 * ticks(access)) / 2000;
      const reserve = (2 * ticks(pitch) - widths - 2 * ticks(access)) / 2000;
      return { gap, required, reserve,
        message: `${gap < 0 ? 'Grip overlap' : 'Free gap'} = ${Math.abs(gap)} mm. Minimum pitch = ${required} mm. ${margin(reserve)}`,
        note: 'Assumes centered, coplanar grips. Check boot width, socket flanges and the extraction tool along its full path.' };
    },
  },
  spliceCover: {
    product: 'thermocouple-crimp-connectors', title: 'Thermocouple splice overlap and boot coverage',
    button: 'Check splice envelope',
    fields: [
      mm('first', 'First insulated sleeve length', 22, 0.001), mm('second', 'Second insulated sleeve length', 22, 0.001),
      mm('offset', 'Second sleeve start from first start', 16),
      mm('boot', 'Total boot length', 45, 0.001), mm('end', 'Required coverage beyond each end', 5),
    ],
    calculate({ first, second, offset, boot, end }) {
      const a = ticks(first), b = ticks(second), s = ticks(offset);
      const span = Math.max(a, s + b);
      const overlap = Math.max(0, Math.min(a - s, b)) / 1000;
      const needed = (span + 2 * ticks(end)) / 1000;
      const reserve = (ticks(boot) - span - 2 * ticks(end)) / 1000;
      return { span: span / 1000, overlap, needed, reserve,
        message: `Sleeve span = ${span / 1000} mm. Overlap = ${overlap} mm. Minimum boot length = ${needed} mm. ${margin(reserve)}`,
        note: 'Axial dimensions only. Check the finished diameter at overlap, strain relief and temperature at both splice locations.' };
    },
  },
  alloyOrder: {
    product: 'platinum-thermocouple-wire', title: 'Type S sensing wire by alloy and spool',
    button: 'Calculate separate alloy lengths',
    fields: [
      ['pairs', 'Number of Type S pairs', 12, 1, 100000],
      mm('path', 'Common path through ceramic', 750, 0.001),
      mm('positive', 'Positive leg total allowance', 75),
      mm('negative', 'Negative leg total allowance', 50),
    ],
    calculate({ pairs, path, positive, negative }) {
      if (!Number.isInteger(pairs)) throw new RangeError('Use a whole number of pairs.');
      const plus = ticks(path) + ticks(positive), minus = ticks(path) + ticks(negative);
      const rh = plus * pairs / 1e6, pt = minus * pairs / 1e6;
      return { rh, pt, message: `Pt–10% Rh (+) = ${pairs} × ${plus / 1000} mm = ${rh} m. Platinum (−) = ${pairs} × ${minus / 1000} mm = ${pt} m.`,
        note: 'Allowances include the tail, junction preparation and trim for each leg. Verify continuous cut lengths and lot traceability.' };
    },
  },
  compensationRange: {
    product: 'type-s-thermocouple-compensating-wire', title: 'Type S compensation limits across the operating cycle',
    button: 'Compare temperature limits',
    fields: [
      temp('min', 'Certified lower limit', 0), temp('max', 'Certified upper limit', 100),
      temp('cold', 'Coldest measured transition', 20), temp('hot', 'Hottest measured transition', 125),
      ['error', 'Temperature error allowance (K)', 2, 0, 500],
    ],
    calculate({ min, max, cold, hot, error }) {
      if (min >= max || cold > hot) throw new RangeError('Check the certificate interval and measured extremes.');
      const lower = (ticks(cold) - ticks(error) - ticks(min)) / 1000;
      const upper = (ticks(max) - ticks(hot) - ticks(error)) / 1000;
      return { lower, upper, message: `${clearance('Cold limit', lower, 'K')} ${clearance('Hot limit', upper, 'K')}`,
        note: 'Apply the measurement allowance once at each extreme. Check both alloy transitions, cable jacket, connector rating and compensation grade separately.' };
    },
  },
  autoclaveRoute: {
    product: 'autoclave-thermocouples', title: 'Autoclave probe reach on both sides of a fixed gland',
    button: 'Check both cable sections',
    fields: [
      metres('inside', 'Required internal route', 1.2), metres('gland', 'Gland passage', 0.15),
      metres('outside', 'Required external route', 1.8), metres('loop', 'Required external service loop', 0.25),
      metres('available', 'Available total length', 3.4, 0.001),
      metres('fixed', 'Available length inside chamber to gland face', 1.1),
    ],
    calculate({ inside, gland, outside, loop, available, fixed }) {
      const outer = ticks(available) - ticks(fixed) - ticks(gland);
      if (outer < 0) throw new RangeError('Internal length and gland exceed the available assembly length.');
      const total = (ticks(inside) + ticks(gland) + ticks(outside) + ticks(loop)) / 1000;
      const internal = (ticks(fixed) - ticks(inside)) / 1000;
      const external = (outer - ticks(outside) - ticks(loop)) / 1000;
      return { total, internal, external,
        message: `Required total = ${total} m. ${clearance('Internal route', internal, 'm')} ${clearance('External route', external, 'm')}`,
        note: 'A fixed seal prevents transferring spare cable between sides. Verify loaded routing, feedthrough rating and fixture position under the approved protocol.' };
    },
  },
  cabinetAccess: {
    product: 'industrial-convection-heaters', title: 'Convector service access on each end',
    button: 'Check wall bay and access',
    fields: [
      mm('bay', 'Clear wall bay', 1400, 0.001), mm('body', 'Cabinet excluding box', 1200, 0.001),
      mm('box', 'Additional connection box width', 90), mm('left', 'Installed gap at left end', 20),
      mm('leftMin', 'Required left access', 0), mm('rightMin', 'Required right access', 150),
    ],
    calculate({ bay, body, box, left, leftMin, rightMin }) {
      const free = ticks(bay) - ticks(body) - ticks(box);
      const right = (free - ticks(left)) / 1000;
      const minimum = (ticks(body) + ticks(box) + ticks(leftMin) + ticks(rightMin)) / 1000;
      const l = (ticks(left) - ticks(leftMin)) / 1000;
      const r = (free - ticks(left) - ticks(rightMin)) / 1000;
      return { minimum, right, l, r,
        message: `Minimum bay = ${minimum} mm. ${clearance('Left access', l)} ${clearance('Right access', r)}${right < 0 ? ' Cabinet projects beyond the bay.' : ''}`,
        note: 'Include the connection box once. Also check inlet, outlet, front and combustible clearances against the installation instructions.' };
    },
  },
  radiantSightline: {
    product: 'industrial-radiant-heaters', title: 'Radiant heater sightline past a rack',
    button: 'Check the center ray',
    fields: [
      metres('source', 'Emitter center height', 4), metres('target', 'Target height', 1),
      metres('run', 'Horizontal distance to target', 6, 0.001),
      metres('near', 'Distance to near rack edge', 2.5), metres('far', 'Distance to far rack edge', 3),
      metres('height', 'Rack top height', 2.8),
    ],
    calculate({ source, target, run, near, far, height }) {
      if (near > far || far > run) throw new RangeError('Place both rack edges in order between the emitter and target.');
      const edge = source >= target ? far : near;
      const den = ticks(run) * 1000;
      const num = ticks(source) * ticks(run) + (ticks(target) - ticks(source)) * ticks(edge);
      const level = num / den;
      const gap = (num - ticks(height) * ticks(run)) / den;
      return { edge, level, gap,
        message: `Lowest ray over rack ≈ ${fmt(level)} m at ${edge} m. ${gap === 0 ? 'Ray touches the rack.' : (gap < 0 ? 'Blocked by ' : 'Ray clears by ') + fmt(Math.abs(gap)) + ' m.'}`,
        note: 'Side view of a solid, floor-standing obstruction. One ray cannot establish heat flux, comfort or safe installation clearances.' };
    },
  },
  leadTransition: {
    product: 'ceramic-cartridge-heaters', title: 'Ceramic cartridge transition and first bend clearance',
    button: 'Check lead routing',
    fields: [
      mm('housing', 'Seat to housing exit', 32), mm('transition', 'Seat to start of flexible lead', 38),
      mm('straight', 'Minimum straight lead before bend', 12), mm('radius', 'Minimum bend radius at centerline', 10, 0.001),
      mm('route', 'Seat to outgoing cable centerline', 55),
    ],
    calculate({ housing, transition, straight, radius, route }) {
      const exit = (ticks(transition) - ticks(housing)) / 1000;
      const min = ticks(transition) + ticks(straight) + ticks(radius);
      const reserve = (ticks(route) - min) / 1000;
      return { exit, minimum: min / 1000, reserve,
        message: `Transition ${Math.abs(exit)} mm ${exit < 0 ? 'inside' : 'beyond'} housing exit. Earliest outgoing centerline = ${min / 1000} mm. ${margin(reserve)}`,
        note: 'Single 90° turn from an axial lead. Check the transition location separately and allow space for cable thickness, sleeve and tooling.' };
    },
  },
};
