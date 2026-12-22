// One decision before ordering and one item of evidence to request at acceptance.
// These are buyer checks, independent of factory capability or certification claims.
export const purchaseReview = new Map([
  ['industrial-oven-heating-elements', {
    question: 'Can I order just one failed element from a multi-element oven bank?',
    answer: 'Identify its zone and position on the circuit drawing. A 12 kW oven with six elements only implies 2 kW per element if the six loads are identical and fully energized together. Ask for the voltage across that branch, the support pattern and the heated span of the matching position.',
    record: ['Zone and branch schedule', 'Match the part tag to a specific bank position. Compare the proposed terminal orientation with a photo from the wiring side and verify the agreed resistance range at its stated test temperature.'],
  }],
  ['type-k', {
    question: 'What should I request if two Type K probes must track each other closely?',
    answer: 'Specify the permitted difference between the pair at the temperatures that matter. Two probes with errors of +1.2 °C and −1.1 °C at one point differ by 2.3 °C even if each meets its individual tolerance. Request paired readings at the same depth and record which serial number goes to each channel.',
    record: ['Matched-pair report', 'Check both serial numbers, common reference, test points, immersion depth, stabilization criterion and reported uncertainty. Agree how uncertainty affects the allowed difference before accepting the pair.'],
  }],
  ['fan-assisted-inline-duct-heaters', {
    question: 'What must the fan package include if the site already has a control panel?',
    answer: 'Send the panel interface drawing and list who supplies the fan starter, airflow proving device, high limit and reset circuit. Ask the supplier to identify the terminals for run permission and fault feedback. Record what must happen after a fan fault or loss of power.',
    record: ['Interlock test sheet', 'Request the documented response to loss of proven airflow and the restart conditions for the installed control revision. Keep the fan command and the airflow proof as separate signals.'],
  }],
  ['duct-heaters', {
    question: 'Will a duct heater that fits the opening also fit the service aisle?',
    answer: 'Check the withdrawal direction from the flange face. A 650 mm slide-out assembly in an aisle with 580 mm clear to a pipe lacks 70 mm before any handling allowance. Send a side view with the pipe, cable tray, door swing and access side marked.',
    record: ['Service clearance drawing', 'Compare the maximum withdrawal envelope and access to each limit reset with the as-built duct. Include the cover, glands and nearby supports in the clearance check.'],
  }],
  ['infrared-heaters', {
    question: 'Can I qualify a replacement emitter using the controller temperature alone?',
    answer: 'Keep a reference part and agree on a measurable finish or cure criterion. Compare edge and center samples at the same line speed and working distance. If the controller measures the emitter, its setpoint describes a different surface from the part being processed.',
    record: ['Trial coupon record', 'Identify coating, thickness, starting temperature, standoff, reflector geometry and line speed. Keep the center and edge results separate and record the agreed method for evaluating cure.'],
  }],
  ['temperature-calibration-baths', {
    question: 'What does a stable display miss when I calibrate a full rack of probes?',
    answer: 'A stable controller can coexist with a temperature gradient across the rack. If a reference reads 99.96 °C at the center and 100.08 °C near the wall under comparable steady conditions, the observed spread is 0.12 °C. Ask for a loaded map at your actual immersion depth before assigning a uniformity allowance.',
    record: ['Loaded working-volume map', 'Request positions, depths, fluid, lid, rack loading and time series at the required setpoints. Check temporal stability at a fixed position separately from spatial variation across positions.'],
  }],
  ['mineral-insulated', {
    question: 'Can the compression fitting compensate for an MI probe that is slightly short?',
    answer: 'Only the usable clamping range counts. If a seat-to-tip dimension of 185 mm is required and the straight clamping zone permits 160–180 mm, the probe falls short by at least 5 mm. Check the ferrule location, bend tangent and transition exclusion zone before changing the drawing.',
    record: ['Installed ferrule position', 'Show the seat, ferrule engagement length and usable straight section at both adjustment extremes. Confirm whether the specified ferrule locks permanently after the first installation.'],
  }],
  ['type-b', {
    question: 'Why is a room-temperature check inconclusive for a Type B replacement?',
    answer: 'Type B generates very little voltage near room temperature. A low reading there gives weak evidence about the alloy pair or high-temperature accuracy. Agree on comparison points in the intended furnace range and confirm that the readout supports Type B at those points.',
    record: ['High-temperature comparison record', 'Match the assembly identifier, reference junction treatment, comparison temperatures and immersion conditions. Record the ceramic tube grade and any separate acceptance requirement for the assembled probe.'],
  }],
  ['process-gas-heaters', {
    question: 'What if the gas flow drops while the same heater stage stays on?',
    answer: 'With fixed heat transfer and nearly constant specific heat, halving mass flow doubles the estimated bulk temperature rise. A 40 °C rise could become 80 °C. Supply the minimum mass flow for each permitted stage, including start-up and turndown, for a separate element temperature and protection review.',
    record: ['Permitted operating envelope', 'Match gas composition, flow basis, pressure and inlet temperature to each approved stage. Request the documented low-flow response and confirm any required area classification with the equipment designer.'],
  }],
  ['dual-element-thermocouples', {
    question: 'Can one duplex probe satisfy a requirement for two independent temperature measurements?',
    answer: 'Two separate circuits can still share a sheath, insertion point and failure modes. If the specification demands independent protection, have the responsible designer review common mechanical damage, grounding and the complete signal paths before accepting a single assembly.',
    record: ['Circuit separation diagram', 'Trace both positive and negative legs to their channels. Check the documented relationship of each junction to the sheath and to the other circuit against the isolation requirement.'],
  }],
  ['multipoint-thermocouples', {
    question: 'How do I prevent the junction order from being reversed on a replacement?',
    answer: 'Specify the zero point and direction on both drawings. A junction 200 mm back from the tip of a 1,200 mm straight assembly lies 1,000 mm from the mounting face. Label each point by its installed position and terminal ID so a change in numbering cannot invert the recorded profile.',
    record: ['Point-by-point channel map', 'Compare the as-built distance of each junction from the mounting datum with the agreed tolerance. Match the cable tag, terminal and recorder channel for each position.'],
  }],
  ['ceramic-power-terminal-blocks', {
    question: 'Should I order a two-pole block for two wires on each side of a heater connection?',
    answer: 'Count electrically separate paths first. Then check how many conductors each clamp is approved to hold. Two independent paths may need two poles, but a two-pole designation alone tells you nothing about double termination, ferrules or conductor combinations.',
    record: ['Termination schedule', 'Check the number, material, cross-section and preparation of conductors at each clamp. Match the hardware and specified tightening torque to the selected terminal rather than a similar ceramic body.'],
  }],
  ['type-t-thermocouple-wire', {
    question: 'Can a Type T cable be accepted by insulation color alone?',
    answer: 'Specify the color standard and polarity on the order. In Type T wire, copper is the positive leg and the copper-nickel alloy is negative. A jacket color or connector shape alone cannot confirm the conductor pair. Ask for the grade and applicable temperature interval for each cable section.',
    record: ['Reel and termination traceability', 'Match reel lot and grade to the supplied cable. Review the polarity map through connectors and terminal strips, including where the cable leaves the cold zone.'],
  }],
  ['flexible-heaters', {
    question: 'What should a first sample prove before I release a larger order?',
    answer: 'Apply the sample to a representative substrate with the production finish, surface preparation and cable routing. Mark a sensor near the cutout and another on the main plate. Compare both temperatures during warm-up and after stabilization, then inspect edge lift after the agreed cycles.',
    record: ['Bonded sample inspection', 'Retain the outline revision, adhesive identification, application conditions and sensor locations. Compare peak edge temperature, settled plate spread and any lifting against the agreed sample criteria.'],
  }],
  ['immersion-heaters', {
    question: 'Can I specify 316L from the liquid name alone?',
    answer: 'Send the composition and concentration range, including cleaning chemicals, chlorides where relevant, operating temperature and stagnant periods. Ask for a compatibility review of the sheath, welds, plug and seals. A compatible vessel wall may run much cooler than a heated sheath.',
    record: ['Wetted-parts list', 'Check each material against the agreed process and cleaning cycles. Identify the grade and location of any proposed substitution and request the specified traceability documents before release.'],
  }],
  ['finned-tubular-heaters', {
    question: 'Can a replacement with the same fin diameter change the fan duty?',
    answer: 'Yes. Fin pitch, row spacing and bank depth can alter resistance to airflow. Ask for pressure drop across the same assembly boundaries at the same actual flow and inlet density. Compare that duty with the fan curve and the pressure available after other system losses.',
    record: ['Bank pressure-drop comparison', 'Identify pressure tap locations and whether the frame, guards and filters are included. Record face dimensions, row count and flow direction on both the existing and proposed bank.'],
  }],
  ['over-the-side-immersion', {
    question: 'Can a replacement heater be removed without moving the tank hood?',
    answer: 'Sketch the entire removal path with the terminal box, hook, guard and fixed hood. A unit needing 720 mm of straight lift has a 40 mm shortfall under a hood with 680 mm available. Ask for a reviewed removal sequence before assuming the assembly can tilt past the liner.',
    record: ['Removal envelope', 'Check the permitted lift direction and the highest point of the terminal enclosure throughout withdrawal. Include the rim lip, fume duct, cable bend and guard on the installed view.'],
  }],
  ['tubular-heaters', {
    question: 'Can I specify a discontinued tubular element from a photograph and an old part number?',
    answer: 'Use the old number to identify the equipment revision. Add a scaled front and side view, terminal spacing, bend planes and support locations. Mark any distorted section on the failed part. Ask the supplier to flag unconfirmed cold ends and winding details before accepting the replacement drawing.',
    record: ['Replacement deviation list', 'Keep a side-by-side list of old and proposed dimensions, rated circuit and terminal orientation. Identify which dimensions came from an undamaged reference and which still need approval.'],
  }],
  ['cartridge-heaters', {
    question: 'How do I compare a replacement cartridge with a worn bore?',
    answer: 'Use the extreme measured bore diameters and the proposed heater tolerance. A 10.02–10.07 mm bore and a 9.96–9.99 mm cartridge give 0.03–0.11 mm diametral clearance. Compare both ends of that interval with the heater designer’s fit requirement at the specified load.',
    record: ['Bore survey and heater inspection', 'Record bore diameters at several depths in two directions, measurement temperature and usable depth. Distinguish radial gap from diametral clearance and check that the active section remains supported.'],
  }],
]);
