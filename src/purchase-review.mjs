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
  ['threaded-thermocouple', {
    question: 'Can the cable outlet face a fixed direction after the thread is sealed?',
    answer: 'Mark the permitted outlet sector on an end view looking toward the port. A fixed head on a tapered thread can finish at a different angle after replacement. If a bracket blocks the lead route, ask whether a separately adjustable head is available for the required seal and service conditions. Never loosen a sealed joint to aim the outlet.',
    record: ['Outlet orientation drawing', 'Identify the viewing direction, port axis, permitted cable sector and bend radius. Confirm which parts may rotate independently and how the final orientation is secured.'],
  }],
  ['high-temperature', {
    question: 'Can the old ceramic protection tube be reused with a new noble-metal element?',
    answer: 'Identify the tube grade, furnace atmosphere and previous service. A tube that looks intact may carry contaminants from a prior element or process. Ask the probe designer to review deposits, bore clearance, insulator condition and compatibility before specifying an insert alone.',
    record: ['Protection tube service history', 'Match the hot-zone materials and prior exposure to the replacement element. Record any change in atmosphere, lining, support or orientation since the previous inspection.'],
  }],
  ['rtd', {
    question: 'Can two 100 Ω platinum sensors agree at zero and disagree in service?',
    answer: 'Yes. Both can read 100 Ω at 0 °C and follow different resistance curves above zero. Compare the sensor and PLC curve designations. For the IEC 60751 Pt100 curve, a second check near 100 °C should be evaluated against 138.5055 Ω nominal, with the applicable tolerances and test uncertainty.',
    record: ['Curve and channel verification', 'Record the element designation, configured curve and lead mode beside two or more applied values. Keep the resistance simulation results separate from the assembled probe comparison.'],
  }],
  ['pt1000-sensors', {
    question: 'Will a 2 kΩ input cover a Pt1000 at 300 °C?',
    answer: 'The nominal IEC 60751 resistance at 300 °C is about 2,120.5 Ω, already above 2 kΩ. Check the input’s usable resistance range, supported linearization and allowance for leads and tolerance. A room-temperature check can succeed even when the hot end is out of range.',
    record: ['Upper range check', 'Compare the highest expected resistance at the terminals with the channel specification. Include the expected fault indication and confirm the assembly temperature rating separately.'],
  }],
  ['pid-temperature-controllers', {
    question: 'Does a matching panel cutout make the replacement controller a plug-in fit?',
    answer: 'Compare the case depth including terminal cover, the retaining clip, supply voltage and terminal numbering. A relay contact, a pulse output for an SSR and a current output require different receiving circuits. Ask for the exact output option and a terminal cross-reference before reusing an existing socket.',
    record: ['Controller migration sheet', 'Map every old terminal to its new function and record units for each setting. Include sensor break action, control direction, alarm state and the authorized startup checks.'],
  }],
  ['rtd-temperature-transmitters', {
    question: 'Can I order spare transmitters with the same range but different Pt100 lead counts?',
    answer: 'Specify the input mode for each tag. A 4–20 mA output range can be identical on two units while the sensor terminals expect different lead arrangements. Compare jumpers, compensation settings and permitted lead resistance with the actual probe before releasing a common spare.',
    record: ['Tag configuration export', 'Match input curve, lead count, engineering units, lower and upper range values, damping and failure direction to the PLC channel. Save the as-left configuration with the tag.'],
  }],
  ['thermocouples', {
    question: 'Can a replacement probe use the existing extension cable after a change of thermocouple type?',
    answer: 'Trace the alloys from the junction to the point where the temperature signal is converted. Check every plug, panel jack and extension length against the proposed type and temperature range. If an installed head transmitter provides a current output, identify that transition before specifying new cable for the entire run.',
    record: ['Signal path by cable segment', 'Mark sensor type, polarity, connector material and the location of reference junction compensation. Show where the signal changes to current or digital data.'],
  }],
  ['kiln-thermocouples', {
    question: 'Why can a firing cone bend differently even when the new probe reaches the same peak?',
    answer: 'A witness cone responds to heatwork over the firing cycle. Compare the final ramp, hold time, loading pattern, cone position and probe location at the same shelf. Keep the firing trace and a photograph of the cone pack before considering a controller offset.',
    record: ['Kiln verification firing', 'Identify each shelf, cone designation, probe depth and firing program revision. Record the ramp and hold alongside the independent heatwork observation.'],
  }],
  ['type-j', {
    question: 'Should an intermittent Type J probe be replaced with its extension lead?',
    answer: 'Inspect the iron leg and mating contacts for corrosion, especially at a damp junction box. If the fault follows a specific cable section during an approved isolated check, replacing the probe alone leaves that fault in place. Confirm the extension grade, polarity and connector contact materials before ordering.',
    record: ['Junction box inspection', 'Label both sides of the transition. Document moisture entry, contact condition, cable grade and the section in which intermittent continuity was found.'],
  }],
  ['spring-loaded-rtd-probes', {
    question: 'What if the spring travel fits but the transmitter cover will not close?',
    answer: 'Check the head above the insert mounting face at maximum upward travel. A 24 mm terminal stack and 6 mm of travel occupy 30 mm before allowing for lead bends. With 28 mm beneath the lid, the assembly is already 2 mm too tall. Request a section view at both travel limits.',
    record: ['Head clearance at full travel', 'Identify the moving stack, fixed lid, terminal screws and lead path. Verify clearance throughout the specified travel and confirm that tightening the cover leaves the spring free.'],
  }],
  ['dual-element-rtd-probes', {
    question: 'Can two three-wire channels share one return conductor in a replacement cable?',
    answer: 'For two separately wired three-wire elements, specify six sensor conductors. A shared return can couple excitation currents and affect lead compensation. Use a shared connection only if the complete architecture is documented and supported by the instrument manufacturer.',
    record: ['Duplex pin allocation', 'Trace the three leads for each element through every connector. Check for common links, shield connections and the agreed separation between channels before approving the cable.'],
  }],
  ['threaded-rtd-probes', {
    question: 'Will a larger replacement tip pass through the port behind the thread?',
    answer: 'Compare the smallest through-bore with the largest diameter of every section that must pass through it. A 6.1 mm bore around a 6.0 mm tip leaves 0.1 mm diametral clearance before tolerances, deposits or misalignment. Check any transition shoulder that enters the port.',
    record: ['Port section and probe profile', 'Place the minimum bore and maximum probe envelope on the same axial drawing. Include internal steps, seat, transition location and sensitive length.'],
  }],
  ['temperature-limit-controllers', {
    question: 'Why did the recorded temperature keep rising after the limit tripped?',
    answer: 'Separate the time of the limit command, the time heater current stopped and the time of peak temperature. Stored heat can continue to move toward the sensor after power is removed. Continued current needs separate investigation by qualified personnel. Hold the equipment out of service after an unexplained overtemperature until the cause is resolved.',
    record: ['Trip and peak timeline', 'Request synchronized records of the independent temperature, limit output, final switching device and heater current. Compare the peak and reset sequence with the approved protection requirements.'],
  }],
  ['thermocouple-temperature-transmitters', {
    question: 'Why can a transmitter pass a current loop check and still shift with head temperature?',
    answer: 'Forcing the output current checks the downstream path. It bypasses the thermocouple input and its reference junction compensation. Compare a stable input using the approved thermocouple simulation method, document terminal temperature and verify where compensation is applied. Review thermal gradients across the terminals.',
    record: ['Reference junction test setup', 'Identify the simulator mode, extension alloy, connection points and compensation setting at each instrument. Keep input simulation and forced current results in separate columns.'],
  }],
  ['hot-runner-temperature-controllers', {
    question: 'How do I catch a heater and thermocouple assigned to different mold zones?',
    answer: 'Compare heater and sensor pin maps independently, including the cable’s mating view. Two connectors can carry the same zone numbers in different positions. Request a qualified commissioning record showing which sensor responded first for each commanded zone under the approved test procedure.',
    record: ['Heater-to-sensor zone map', 'For each cavity or manifold location, match controller output, cable pins, heater tag, thermocouple polarity and input channel. Flag unexpected neighboring responses for review before operation.'],
  }],
  ['thermowells', {
    question: 'Can I reuse the mechanical calculation when only the nozzle changes?',
    answer: 'Check where the original calculation places the support plane. If the nozzle extends 20 mm farther outward, the same well may project 20 mm less into the pipe. Adding 20 mm to recover that position may change the unsupported length. Ask the responsible engineer to compare both drawings and confirm the scope of the existing report.',
    record: ['Mechanical calculation and installed section', 'Match the tag and drawing revision. Mark the support plane, inner wall, exposed length and tip position. Check the evaluated operating cases against startup, normal and maximum duty, including the line conditions used for each flow value.'],
  }],
  ['threaded-thermowells', {
    question: 'Why does the new probe stop short even with positive bore clearance?',
    answer: 'Check the smallest passage through the instrument connection and any adapter. A replacement adapter that moves the probe seat 4 mm outward adds 4 mm to the required reach if the bore bottom stays fixed. Compare usable seat-to-bottom depth with probe reach and allowable spring travel before changing the probe length.',
    record: ['Paired port and insert inspection', 'Record the process and instrument thread callouts separately. Match each to its mating drawing and specified gauge result. Check the minimum clear path through the adapter, the finished bore and the seated depth of the assembled insert.'],
  }],
  ['sanitary-thermowells', {
    question: 'What should we investigate if residue appears at the clamp after a gasket change?',
    answer: 'Have the plant isolate, cool and depressurize the line under its procedures before opening the joint. Compare the old and new gasket profiles, ferrule alignment and compressed position. Look for a protruding lip or a recessed pocket. Document the location and review the cleaning cycle and inspection results with plant quality staff before returning the assembly to service.',
    record: ['Hygienic joint assembly record', 'Identify the ferrule standard, gasket compound and lot, compressed seal position, wetted finish and installed orientation. Match cleaning and sterilization conditions to the approved materials and retain the plant’s cleaning verification result.'],
  }],
]);
