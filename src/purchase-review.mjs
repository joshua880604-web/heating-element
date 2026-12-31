// One decision before ordering and one item of evidence to request at acceptance.
// These are buyer checks, independent of factory capability or certification claims.
export const purchaseReview = new Map([
  ['coffee-machine-heating-elements', {
    question: 'Can I use the total machine wattage to order a coffee boiler element?',
    answer: 'Identify the boiler on the parts diagram and match the branch voltage, element marking and terminal links. A dual-boiler machine can split power between coffee and steam, and its controller may give one circuit priority. Include the machine revision and a photo of the mounting face.',
    record: ['Brew and flush recovery log', 'List the brew and flush water masses, boiler inlet temperature, interval between shots and actual heater on-time. Mark any simultaneous steam draw and identify the temperature measurement point.'],
  }],
  ['brew-kettle-heating-elements', {
    question: 'What should I compare if two kettle elements have the same kW rating?',
    answer: 'Compare heated sheath area, cold ends and installed clearance under the basket or false bottom. Ask for a drawing that shows which sections generate heat. A shorter heated path at the same diameter increases local surface loading even if batch heat-up time is unchanged.',
    record: ['Kettle ramp and evaporation trial', 'Record initial mass, temperature rise, elapsed time, power setting at the boil, mass removed as samples and final mass. Note the liquid level over the highest heated section and any deposits after cooldown.'],
  }],
  ['garment-steamer-heating-elements', {
    question: 'How can I compare two steam output claims stated in g/min?',
    answer: 'Ask for the collection interval, initial boiler condition and pause between draws. A rate extrapolated from a short trigger pull can exceed steady output. Agree on how the test accounts for liquid droplets, condensate and changes in boiler inventory.',
    record: ['Repeated steam draw record', 'Log feed temperature, seconds of draw per minute, refill events and measured output over several cycles. Record visible droplets separately and state how steam was collected.'],
  }],
  ['hot-tub-heating-elements', {
    question: 'Can I reuse the old spa heater tube with a replacement element?',
    answer: 'Check whether the equipment maker permits a separate element for the exact pack and tube revision. Match sensor positions, terminal spacing, gasket seats and internal clearances. If the parts list specifies a complete assembly, quote that assembly with its original protection arrangement.',
    record: ['Spa pack and circulation record', 'Match pack and heater part numbers to the service drawing. Record the heater branch flow, inlet and outlet readings, pump mode, heater on-time and any flow or high-limit faults during the approved service test.'],
  }],
  ['parts-washer-heating-elements', {
    question: 'Should I specify the cleaner concentrate or the solution used in the sump?',
    answer: 'Provide the product name and safety data sheet together with the working dilution, temperature and concentration limits during service. Include any separate descaler and a photo of deposits on the old sheath. The seal can face a different exposure during cleaning.',
    record: ['Loaded basket and sump log', 'Record the part and carrier masses, entry and exit temperatures, interval between loads, running liquid level and sump temperature over consecutive baskets. Identify the wash solution and its measured concentration.'],
  }],
  ['washing-machine-heating-elements', {
    question: 'Which wash program should I use to compare a replacement heater?',
    answer: 'Use the same manufacturer-approved heated program with the same options and load. Record inlet temperature and each fill event. Compare the heated step separately from rinsing, spinning and any pauses for load balancing.',
    record: ['Heated wash step trace', 'Keep the program name, fill mass, mixed starting temperature, heater on-time and sensor readings together. Match the sensor pocket depth and heater support position to the approved tub drawing.'],
  }],
  ['water-bath-heating-elements', {
    question: 'Should I test the bath empty or with the production rack installed?',
    answer: 'Use the agreed working load for acceptance. A separate run without the rack can help locate flow restrictions. Keep probe locations, depth, fill level and circulation settings consistent so that changing the rack is the main difference.',
    record: ['Loaded bath probe map', 'Label the reference and outer probes on a plan view, record immersion depths and corrections, and retain the synchronized readings with the rack layout and averaging windows.'],
  }],
  ['curing-tank-heaters', {
    question: 'What refill data should accompany the concrete tank drawing?',
    answer: 'Give the largest routine replacement mass, inlet temperature, refill duration and interval between additions. Mark the inlet and monitoring points relative to the specimen rack. Identify full water changes separately from routine top-ups.',
    record: ['Curing tank refill trace', 'Keep the pre-fill temperature, minimum reading, return time and stabilized reference reading for each monitored position. Record rack loading, lid position and room conditions with the applicable temperature limits.'],
  }],
  ['steam-generator-heating-elements', {
    question: 'Which steam demand should I use when condensate return varies by shift?',
    answer: 'Pair the steam flow and feed temperature measured during the same interval. Compare a normal return period with a cold makeup period and record the available heater stages in both. Identify whether each quoted kW figure is electrical input or useful heat.',
    record: ['Generator duty comparison', 'Log feed temperature, outlet pressure with its reference, steam demand, enabled circuits, measured power and blowdown for the two operating periods. Identify the steam table used for both enthalpies.'],
  }],
  ['steam-humidifier-heating-elements', {
    question: 'Can I order a heater bank from a duct airflow figure in m³/h?',
    answer: 'Supply the inlet air temperature, humidity and pressure as well as the measured volume flow. The designer needs specific volume per kilogram of dry air to convert that flow into dry air mass. Identify the outdoor air fraction and the steam distribution route.',
    record: ['Humidifier moisture balance', 'Record the air measurement locations, dry air mass flow, humidity ratios, condensate loss and measured chamber output. Attach the element stage diagram and identify any high-limit interruptions.'],
  }],
  ['autoclave-heating-elements', {
    question: 'Does a pressure reading on the front panel identify the heater flange rating?',
    answer: 'Trace that display to its transmitter. The heater may sit in a separate generator with a different pressure boundary. Request the generator drawing, approved design conditions and mating flange data for the exact part revision.',
    record: ['Pressure instrument and flange cross-check', 'Match the element tag to its vessel and nozzle. Record the transmitter tag, pressure reference, units and measurement location alongside the design limits, facing and seal details.'],
  }],
  ['distiller-heating-elements', {
    question: 'Why can two replacement tubes leave different scale patterns at the same batch volume?',
    answer: 'Compare the elevation and length of each active leg, its clearance from the chamber floor and the actual water level at the end of the batch. A change in displacement or active span can move the heated surface relative to the final waterline.',
    record: ['Distiller end-of-batch record', 'Document the initial charge, cooled residual mass, collected distillate and any known losses. Attach the installed tube profile and a photograph of the deposit pattern before approved cleaning.'],
  }],
  ['deep-fryer-heating-elements', {
    question: 'Can I compare recovery logs from two fryers with different sensor positions?',
    answer: 'Identify both sensing points on the oil well drawing. Repeat the same approved batch test with a reference probe at a common position clear of the tube and basket. Keep the control probe and safety limit in their original positions.',
    record: ['Basket recovery trace', 'Record basket mass, starting product temperature, oil fill, probe position, loading time, lowest oil reading and time back to the agreed temperature. Include stage power and the next planned load time.'],
  }],
  ['steam-table-heating-elements', {
    question: 'Can a replacement wet-well element be used dry if the control has a low setting?',
    answer: 'A low setting can cycle the element at full input. Specify wet operation for an immersed replacement. Require documented approval for the complete well, heater and controls before considering any dry mode.',
    record: ['Pan and refill level survey', 'Show the refill mark, uppermost active bend, guard and pan bottom from one datum. Record the installed pans, operating mode, timed level readings and the specified low-water response.'],
  }],
  ['commercial-dishwasher-heating-elements', {
    question: 'Does the wash tank run at the same time as the rinse booster?',
    answer: 'Check the machine wiring diagram for a priority relay or shared power limit. Ask for a time trace of both heater commands and actual current during consecutive racks. Use the observed booster availability when comparing replacements.',
    record: ['Consecutive rack test sheet', 'Identify the wash and booster circuits separately. Record fresh water per rinse, inlet and manifold readings, rack spacing, enabled stages and time without booster heat for each cycle.'],
  }],
  ['food-steamer-heating-elements', {
    question: 'Can a supply meter reading tell me how much steam reaches the cabinet?',
    answer: 'Trace which branches the meter serves. Some machines also use water to cool the drain. Separate that use and any hot liquid discharged from the well. Record starting and ending water levels and any condensate that returns during the run.',
    record: ['Steamer fill and drain balance', 'Record well makeup mass and temperature, hot liquid losses, heating time, low-water events and timer pauses for a known load. Identify manual or automatic fill and show the level sensor on the well drawing.'],
  }],
  ['water-boiler-heating-elements', {
    question: 'How should I specify a boiler that serves a queue during one short break?',
    answer: 'Give the first draw volume, cup size, number of cups per interval and the minimum acceptable temperature at the tap. Include the coldest feed temperature and the refill sequence. Ask for the first draw and the repeated service test to be recorded separately.',
    record: ['Boiler draw and refill log', 'Record the starting water mass, timed withdrawals, refill valve operation, heat-enable delay and outlet temperature at the end of each draw. Note any steam loss.'],
  }],
  ['tankless-water-heater-elements', {
    question: 'Should my RFQ use the flow printed on the shower head?',
    answer: 'A mixed outlet includes water that may bypass the heater. Measure the hot side through the chamber at simultaneous demand and give the corresponding pressure and temperatures. Identify any automatic flow restriction and the supply voltage during the test.',
    record: ['Concurrent flow and stage test', 'Record single and combined hot flows, inlet and outlet temperatures, active circuits and measured input power after stabilization. Note whether the controller reduced flow or limited power.'],
  }],
  ['low-watt-density-water-heating-elements', {
    question: 'Which measurements from a scaled element are worth keeping before cleaning?',
    answer: 'Mark the top of the installed fitting and photograph the tube against a scale. Record local deposit thickness at the bend and on a straight leg, the tank sediment depth and the operating hours since the last cleaning. Use the bare tube diameter for the loading calculation.',
    record: ['Deposit and clearance map', 'Locate each deposit reading and damage site on the element profile. Mark minimum operating level, the sediment line and the lowest return bend on the same drawing.'],
  }],
  ['water-dispenser-heating-elements', {
    question: 'How do I compare two hot reservoirs with different refill controls?',
    answer: 'Start each at the same measured water temperature. Repeat the same cup mass and spacing, then record when each pump and heater starts and stops. A long pause between cups can hide a slow restart after a short draw.',
    record: ['Three-cup delivery trace', 'Record the hot reservoir mass, inlet temperature, draw times, cup masses and actual outlet temperatures. Align the heat indicator and measured heater on-time with the refill events.'],
  }],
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
  ['flanged-immersion', {
    question: 'Which flange details should I send if the original nameplate is unreadable?',
    answer: 'Start with the vessel nozzle drawing and equipment records. Include the facing, outside diameter, thickness, bolt circle, hole size and count, plus a section showing the gasket and finished bore. Ask the vessel owner to confirm the material, standard and rating from records before approving a replacement.',
    record: ['Flange and nozzle comparison', 'Match the heater drawing to the nozzle revision. Record the applicable pressure and temperature conditions, facing, gasket seating dimensions, clearance through the nozzle and space to withdraw the complete assembly.'],
  }],
  ['screw-plug-immersion', {
    question: 'Can I specify where the terminal box faces after the plug is sealed?',
    answer: 'Mark the required cable entry direction and any obstructions on an end view. Check the range of final orientations allowed by the joint and ask whether an independently adjustable enclosure is available. Keep the sealing procedure and approved engagement unchanged.',
    record: ['Screw plug seating and orientation check', 'Verify both thread designations, seal location, seated dimensional limits and terminal access. Record the approved assembly procedure and the specified joint test result.'],
  }],
  ['tri-clamp-immersion-heaters', {
    question: 'What evidence should I request for a heater exposed to cleaning in place?',
    answer: 'Specify the product, cleaning chemicals, concentrations, temperatures, contact times and rinse sequence. Request a wetted section drawing that shows the ferrule, gasket, welds and supports. Agree how drainage and cleaning coverage will be verified in the actual tank.',
    record: ['Hygienic joint review', 'Match the delivered seal and ferrule to the approved drawing. Check the agreed surface finish records, gasket position, joint inspection and cleaning validation scope, including which parts any certificate covers.'],
  }],
  ['thermostatic-immersion-heaters', {
    question: 'How should I specify a temperature tolerance for a heater with a built-in thermostat?',
    answer: 'State the acceptable liquid temperature range, measurement location, minimum fill and agitation conditions. Define any permitted startup excursion separately from steady cycling. Request measured peaks and troughs under the agreed load and a separate review of the independent limit.',
    record: ['Thermostat cycle and safety test', 'Identify the thermostat and sensor position. Match a time-stamped temperature trace to the power switching events. Keep the independent high-limit trip and reset results separate from normal controller cycling.'],
  }],
  ['oil-immersion-heaters', {
    question: 'Can two heater banks share the same oil surface loading calculation?',
    answer: 'Only if power is distributed in proportion to active area. Request a breakdown for each independently switched bank. The first bank may be the only one energized while the oil is cold, so compare its full-on load with the permitted conditions at its own position.',
    record: ['Oil heater bank loading schedule', 'Check the voltage, full-on watts, active area and switching sequence by bank. Record the minimum oil level and circulation conditions under which each bank can operate.'],
  }],
  ['hydraulic-tank-immersion-heaters', {
    question: 'Which machine position should be shown on a hydraulic reservoir drawing?',
    answer: 'Show the parked state and the combination of actuator and accumulator positions that leaves the least oil around the heater. Include the local baffles, suction port and return entry. Mark the level at the heater if it differs from the sight glass during movement.',
    record: ['Reservoir cycle level trace', 'Match the heater elevation and falling-level trip to the actual local minimum through the permitted machine cycle. Record the fluid grade, starting temperature and positions of the actuators at that minimum.'],
  }],
  ['drum-immersion-heaters', {
    question: 'Can the same support bracket serve drums from two suppliers?',
    answer: 'Compare rim height, bottom shape, wall taper and the opening on both drawings. Measure the heater bottom relative to the local floor at the extremes of bracket travel. Include the highest deposit expected before cleaning and the lowest fill during use.',
    record: ['Drum bracket fit record', 'For each approved container, record the upper and lower installed elevations, active height, wall gap, sediment clearance and minimum liquid level. Confirm the heater stays secured through the normal transfer cycle.'],
  }],
  ['bayonet-tank-heaters', {
    question: 'What should an insert-only quotation include for an existing tank sleeve?',
    answer: 'Identify which parts remain attached to the vessel. Request the seated reach, active length, supports, terminal orientation and extraction method of the replacement. Include any platform or pipework that limits straight withdrawal or lifting access.',
    record: ['Bayonet service and fit drawing', 'Match the insert identifier to the installed sleeve. Check the common datum, hot and cold clearances, heated overlap and removal path. Confirm which seals stay in service and obtain the approved maintenance procedure.'],
  }],
  ['chemical-immersion-heaters', {
    question: 'What if the bath supplier gives a concentration range instead of one set of properties?',
    answer: 'Request density and specific heat for each intended formulation at its actual temperatures. Calculate warm-up for the cases that can occur together. The formulation requiring the most heat may differ from the one that limits corrosion resistance or allowable surface loading.',
    record: ['Bath formulation and duty sheet', 'Match each concentration basis, starting volume, property source and heat-up time to a defined operating case. Include the separate cleaning exposure and the materials reviewed for it.'],
  }],
  ['quartz-immersion-heaters', {
    question: 'Can a replacement quartz heater use the existing rack guide?',
    answer: 'Compare both guard profiles from the same tank datum. Check the widest loaded rack, protruding parts, lateral motion and guide wear at every point where the rack passes the heater. Confirm the guard material and its service temperature as well.',
    record: ['Rack travel and guard drawing', 'Show the closest loaded position and the agreed separation. Check the guard mounts, guide travel, hot-zone position and permitted liquid level before releasing the layout.'],
  }],
  ['ptfe-flanged-immersion-heaters', {
    question: 'Which sealing details belong on a lined nozzle replacement order?',
    answer: 'Identify the mating face materials, flat or raised profile, sealing band dimensions and lining termination. Ask the equipment suppliers to confirm the joint construction, gasket requirement and assembly procedure for this exact pair.',
    record: ['Lined joint inspection record', 'Identify both mating parts and the approved procedure revision. Record the preassembly face inspection, installed gasket if specified, fastener checks and documented leak test result at the agreed conditions.'],
  }],
  ['stainless-steel-immersion-heaters', {
    question: 'What evidence should accompany a request to replace a pitted stainless bundle?',
    answer: 'Mark the damage on a tube layout and show the normal waterline, supports and inlet. Include the service history, condition under deposits, chloride analyses before and after heating, and details of any idle periods with liquid trapped around the tubes.',
    record: ['Stainless bundle material and exposure record', 'Compare the agreed sheath, support and fitting grades with their material records. Include weld finishing requirements, cleaning chemistry and a baseline inspection of the locations that failed previously.'],
  }],
  ['ptfe-immersion-heaters', {
    question: 'Can a replacement use a longer cold section to avoid a low-level trip?',
    answer: 'Ask for the hot-zone limits measured from the actual mounting face. A longer cold section may move the active surface closer to settled solids or put the lower bend in the rack path. Compare the proposed position with the lowest local level and the highest expected deposit line.',
    record: ['Rack-out immersion check', 'On one section view mark the mounting datum, heated span, falling-level trip, minimum local level after withdrawal and bottom clearance. Request the level protection test record for that mounting position.'],
  }],
  ['titanium-immersion-heaters', {
    question: 'Does approval for the production bath cover an acidic cleaner as well?',
    answer: 'List each liquid that touches the heater during production, cleaning and rinsing. Identify free fluoride, pH range, concentration, temperature and exposure time. Ask for written compatibility review for each step, including any liquid trapped at supports or welds.',
    record: ['Wetted titanium and active area check', 'Match the specified grade and any agreed material certificate to the drawing. Check which lengths are heated, the diameter used for surface loading and the chemistry covered by the supplier’s review.'],
  }],
  ['plating-tank-heaters', {
    question: 'Where should temperature be checked during a plating line acceptance run?',
    answer: 'Agree on a measurement point in the work zone and record it alongside the control probe. Define the allowed dip and recovery deadline from rack entry. Use representative fixtures and the shortest agreed production interval, including the normal agitation and exhaust settings.',
    record: ['Loaded rack temperature history', 'Match the recorded mass, entry temperature, interval and power trace to the production recipe. Check the lowest work-zone reading and time back inside tolerance over consecutive cycles.'],
  }],
  ['ibc-immersion-heaters', {
    question: 'Can one immersion heater move between totes with different lids?',
    answer: 'Compare the mounting height and rigidity, clear opening, distance to the liner and liquid level at the proposed stop volume for each tote design. Confirm the approved mounting arrangement and level protection before transferring the heater.',
    record: ['Tote-specific shutdown check', 'Identify the tote and liner, installed hot-zone height and volume calibration. Record the final level after transfer stops and the independent heater cutoff test under the approved procedure.'],
  }],
  ['circulation-heaters', {
    question: 'Can I compare two heater quotes if only one includes the strainer?',
    answer: 'Define the pressure taps and the equipment between them. A chamber-only pressure drop cannot be compared directly with a skid loss that includes valves, reducers and a filter. Ask both suppliers for a common boundary and the fluid properties used at each duty point.',
    record: ['Heater pressure drop schedule', 'Mark the taps on the piping drawing. Check the quoted flow, temperature, viscosity and clean or loaded filter condition against the pump differential available at each operating point.'],
  }],
  ['compressed-air-heaters', {
    question: 'How should I specify a hot-air nozzle that runs in short bursts?',
    answer: 'Give the nozzle count, which valves open together, pulse length and shortest recovery interval. State the temperature needed at the nozzle and when it must be reached. A steady heater outlet reading can miss a cold first shot after a long pause.',
    record: ['Nozzle pulse acceptance trace', 'Use the agreed pressure and flow reference conditions. Check the first pulse after idle and repeated pulses at the shortest cycle. Record nozzle temperature and pressure against valve position on a common time scale.'],
  }],
  ['inline-oil-heaters', {
    question: 'Can the pump discharge meter prove flow through the oil heater?',
    answer: 'Trace the bypass and relief returns. A meter upstream of a split can still show pump delivery when little oil crosses the element bundle. Ask how the proposed flow device detects low heater flow with the bypass open and at the coldest oil viscosity.',
    record: ['Cold oil flow permissive record', 'Identify the oil grade and start temperature, meter position, bypass arrangement and verified flow through the chamber. Match the heat enable and trip results to the approved power schedule.'],
  }],
  ['industrial-inline-water-heaters', {
    question: 'What should I specify if the process draws water only during a fill?',
    answer: 'State whether a return pump maintains circulation between fills. Provide the lowest return flow, the warmest inlet and the maximum draw with cold makeup. Include the allowed outlet temperature variation and recovery time after a valve closes.',
    record: ['Water draw and recovery test', 'Compare measured outlet peaks and recovery times with the agreed limits at the point of use. Include the smallest draw, maximum fill, return-only mode and the documented loss-of-flow response.'],
  }],
  ['air-handler-heating-elements', {
    question: 'Can the new heater use our existing AHU stage commands?',
    answer: 'Compare the controller outputs with the proposed bank sequence. A matching total kW can conceal a larger first step that causes temperature swings at minimum supply flow. Ask which stages can run in each fan mode and how loss of airflow removes heat.',
    record: ['AHU operating mode schedule', 'For each ventilation mode, record the coil inlet condition, supply mass flow, permitted stages and measured discharge temperature. Include the airflow proof and high-limit test results.'],
  }],
  ['ptc-air-heating-elements', {
    question: 'Which cold-start test should I request for a battery-powered air heater?',
    answer: 'Specify the battery voltage range, cable length, minimum soak temperature and fan sequence. Request a start at the worst agreed supply conditions with the production harness. A bench supply with short leads can hide a voltage drop at the module.',
    record: ['PTC cold-soak trace', 'Identify the module, fan and power source. Check the initial temperature, terminal voltage minimum, peak current and duration, time to proven airflow and stabilized current at the agreed flow.'],
  }],
  ['inline-duct-heaters', {
    question: 'Can the terminal box move to the other side of the duct?',
    answer: 'Send an end view looking downstream with the access aisle and nearby pipes marked. Confirm the approved orientation of the enclosure, sensing tubes and limits. Rotating a heater in the field can change how these parts operate.',
    record: ['Duct orientation drawing', 'Identify the inlet face, nearest turns and transitions, terminal door swing and withdrawal space. Check the permitted mounting position against the exact installation instructions.'],
  }],
  ['open-coil-heaters', {
    question: 'Can a replacement winding use the ceramic supports already in the frame?',
    answer: 'Check the support bore, groove profile, spacing and end restraint against the proposed coil diameter and pitch. Inspect for cracks, deposits and tracking. Agree how thermal expansion will be accommodated before reusing any supports.',
    record: ['Winding and support inspection', 'Match the alloy, wire diameter, active turns, supported spans and branch resistance at the agreed temperature to the drawing. Record the minimum clearances to adjacent turns and grounded metal under the specified operating conditions.'],
  }],
  ['quartz-infrared-heating-elements', {
    question: 'What working distance should appear on a quartz emitter replacement drawing?',
    answer: 'Define the reference face and the actual target surface. Include the closest and farthest positions as the part moves, along with the reflector position, window material and thickness. Request an irradiance map covering the full work width at those positions.',
    record: ['Quartz emitter distance trial', 'Retain the grid coordinates, irradiance readings, instrument spectral range and uncertainty for each distance. Record power, stabilization time and the reflector and window revisions with the trial.'],
  }],
  ['carbon-fiber-infrared-heating-elements', {
    question: 'Which samples should be sent for a carbon infrared coating trial?',
    answer: 'Include the carrier alone and the coated material at representative wet and dry coat weights. Identify the side facing the emitter and the acceptable backing temperature. Agree on how moisture, adhesion or cure will be assessed after exposure.',
    record: ['Carbon emitter material trial', 'Match the incident spectrum and sample state to the reflection and transmission data. Record line speed, heated length, airflow, residual moisture or cure result and backing temperature.'],
  }],
  ['halogen-infrared-heating-elements', {
    question: 'Can a replacement halogen lamp use the existing switching channel?',
    answer: 'Confirm the channel voltage, number of lamps, cold-start current waveform, warm running load and duty cycle. The controller manufacturer should confirm tungsten load compatibility and repetitive surge capability for the proposed start sequence.',
    record: ['Halogen lamp switching schedule', 'Identify each circuit and group. Retain the measured peak and first-cycle RMS current separately, with the supply voltage, starting temperature, ramp settings and time between starts.'],
  }],
  ['ceramic-infrared-heating-elements', {
    question: 'How should a ceramic heating zone be accepted after a conveyor speed change?',
    answer: 'Use the same sheet grade, thickness and starting temperature in both runs. Compare exposure length, measured bank input and temperatures across the sheet at the forming point. Include the first parts after standby as well as steady production.',
    record: ['Ceramic bank line qualification', 'Record conveyor speed, effective heated length and mean power by zone. Keep front, back and edge temperature measurements with the downstream quality result and material lot.'],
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
    record: ['Termination schedule', 'Check the number, material, cross-section and preparation of conductors at each clamp. Record the specified hardware and torque, then attach a marked photo showing the voltage sense points and the full-load temperature-rise report.'],
  }],
  ['type-t-thermocouple-wire', {
    question: 'Can a Type T cable be accepted by insulation color alone?',
    answer: 'Specify the color standard and polarity on the order. In Type T wire, copper is the positive leg and the copper-nickel alloy is negative. A jacket color or connector shape alone cannot confirm the conductor pair. Record the first transition from the sensing pair to TX. If both the positive leg and a copper field lead look alike, trace the signed pair end to end against the reel documentation.',
    record: ['Reel and termination traceability', 'Match reel lot and grade to the supplied cable. Review the polarity map through connectors and terminal strips. Match the lowest recorded contact temperature at the freezer exit to the documented TX interval.'],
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
  ['high-density-cartridge-heaters', {
    question: 'Can a lower controller duty setting protect an existing bore after a wattage increase?',
    answer: 'Check what the controller actually limits. Whole-cycle switching changes the number of energized cycles. The cartridge still sees full supply voltage during each on cycle. Ask for the maximum on-time during cold startup, the protection settings and a review of the shortest active section at the highest supply voltage.',
    record: ['High-density winding and voltage review', 'Ask for active lengths and power by section, the voltage and resistance basis, power tolerance and permitted loading for the tool material and measured bore. Mark the control sensor distance on the drawing.'],
  }],
  ['mica-band-heaters', {
    question: 'Can one half of a split mica band be replaced on its own?',
    answer: 'Confirm that the manufacturer permits separate replacement and that both halves share the intended width, clamp geometry and rating basis. An identical diameter and total wattage can hide unequal sections. Check the remaining half for heat damage and compare the two circuit records before ordering.',
    record: ['Mica band half identification', 'Mark A and B on the end view. Match each nameplate, terminal pair and resistance at the specified test temperature with the approved diagram. Record the gap at both edges of the cooled assembly.'],
  }],
  ['ceramic-band-heaters', {
    question: 'Will the existing cooling fan work after switching to a ceramic band?',
    answer: 'Ask for the required flow through the actual shroud and the available pressure at that flow. Check inlet restrictions, outlet direction and any openings hidden by insulation. A fan rating in free air cannot predict cooling through a populated guard. Compare the zone recovery time at representative screw speed.',
    record: ['Ceramic zone cooling trial', 'Record blower state, inlet air temperature, barrel temperature, output rate and recovery time after a load change. Match the test to the installed shell, insulation and shroud arrangement.'],
  }],
  ['extruder-barrel-heaters', {
    question: 'Can a technician remove this zone without moving the next heater?',
    answer: 'Check the removal sequence on an end view with the machine isolated and cool. Mark the space to withdraw each screw, open the split and lift the band clear. Ask for a split arrangement if a fixed flange blocks axial removal. Verify access with the guard and adjacent wiring shown.',
    record: ['Extruder zone service clearance', 'Identify both shoulders, the maximum body width, side allowances and tool path. Mark which components must come off first and match the zone number to its cable and sensor.'],
  }],
  ['cast-barrel-extrusion-heaters', {
    question: 'What if the pocket lines up axially but the probe still misses the port?',
    answer: 'Compare both end views from the feed end. Mark the split, direction of rotation used for dimensioning and the angle to the pocket centerline. A mirrored view can reverse the hole location. Confirm bore diameter, insertion depth and the available probe withdrawal space.',
    record: ['Casting pair and probe alignment', 'Match both half IDs and nameplates to the drawing revision. Record pocket center, angle and depth from the stated datums, plus the installed split and cooling connections.'],
  }],
  ['nozzle-band-heaters', {
    question: 'What should I photograph if the nozzle lead fails at the same point?',
    answer: 'With the machine isolated and cool, show the lead exit relative to the clamp and shoulder, the first cable support and any resin trail. Add an end view from the tip and mark the direction of travel. Provide the motion envelope from the machine drawing so strain relief and bend space can be reviewed.',
    record: ['Nozzle seat and cable envelope', 'Give the minimum straight land, maximum heater width and distance from the rear datum to the lead exit. Confirm cable clearance through the complete machine travel and identify any recurring leak path.'],
  }],
  ['band-heaters-with-thermocouples', {
    question: 'What should I check if the temperature jumps whenever heater power switches?',
    answer: 'Compare the timestamp of each jump with the switching command and an independent reference. An immediate step with no corresponding barrel change warrants an electrical review. Have qualified personnel check junction isolation, input compatibility, compensation cable and routing beside power leads before applying any temperature offset.',
    record: ['Paired sensor trend and junction drawing', 'Mark both junction locations, contact depth, thermocouple type, grounding and input channel. Provide synchronized temperature, heater command and current records through warm-up and steady production.'],
  }],
  ['mica-strip-heaters', {
    question: 'Do the rounded slots on the tool drawing define the entire cold area of the mica strip?',
    answer: 'Ask for the winding exclusion around each slot and its position relative to the clamped face. Confirm whether the stated length is overall or between end centers. A clearance around the opening can leave a larger inactive region than the visible slot.',
    record: ['Mica contact and winding overlay', 'Retain the cutout profile, winding boundaries and clamp positions on one dimensioned view. Record which exclusions were included in the rating area and confirm that both edges seat on the platen.'],
  }],
  ['ceramic-strip-heaters', {
    question: 'What should be measured before reusing a ceramic strip mounting pattern?',
    answer: 'Identify the fixed end first. At the other end measure the slot length, bolt shank and cold position within the slot. Mark the movement direction and the temperatures of the channel and its support during the same part of the cycle.',
    record: ['Channel strip movement allowance', 'Record clearance to both slot ends at assembly, the predicted travel in each direction and the remaining washer support. Verify the approved retention method and flexibility of terminal connections.'],
  }],
  ['finned-strip-heaters', {
    question: 'What should the supplier check before quoting higher wattage in the existing duct?',
    answer: 'Send the maximum strip envelope, row spacing, temperature entering each row and lowest measured airflow with heating enabled. Request the permissible loading at those conditions and the pressure drop at the required flow.',
    record: ['Finned bank operating conditions', 'Record the allowable rating area and load for each row alongside its inlet temperature, fan setting and filter condition. Match the individual voltages and wattages to the approved circuit schedule.'],
  }],
  ['finned-ceramic-strip-heaters', {
    question: 'Can the fan nameplate verify cooling along the entire finned ceramic strip?',
    answer: 'Obtain the installed velocity profile and identify the plane used for the heater rating. Mark the lowest readings relative to the fin channels, supports and terminal end. Verify the worst operating condition with the equipment designer.',
    record: ['Ceramic fin airflow traverse', 'Attach the measurement grid, represented areas, individual readings and section means. Record filter condition, damper position, fan speed and the approved results of airflow and high-limit protection tests.'],
  }],
  ['ceramic-cartridge-heaters', {
    question: 'Can we reuse the existing ceramic cartridge end cap?',
    answer: 'Compare the shoulder-to-end dimension with the installed stop position. Identify whether the design requires free travel or a controlled spring load. Include gasket compression and the expected temperatures of the cap, housing and insert.',
    record: ['Ceramic retention and travel', 'Record the cold seating dimensions, retainer revision and available movement. For a spring retainer, verify the approved load and travel over the operating range. Inspect edges for chips before installation.'],
  }],
  ['miniature-cartridge-heaters', {
    question: 'Which bore inspection report should accompany a plated miniature tool?',
    answer: 'Request final diameters after all coating and finishing operations. Identify the measurement temperature, gauge uncertainty and sampling depths. Include the largest and smallest acceptable heater diameters in the same units.',
    record: ['Finished miniature bore limits', 'Keep the final bore measurements and sheath inspection results by lot. Record the minimum clearance and maximum gap before rounding, then check both against the approved fit range.'],
  }],
  ['dc-cartridge-heaters', {
    question: 'What power supply information is needed when substituting a DC cartridge?',
    answer: 'Send the supply model, output setting, limiting behavior and other loads that start at the same time. Include the cold resistance tolerance and the required heating power at the cartridge terminals. Verify startup and continuous demand independently.',
    record: ['DC source operating point', 'At the stated load and temperature, record supply mode, output voltage, heater terminal voltage and branch current together. Identify which leads and connectors lie between the two voltage readings.'],
  }],
  ['cartridge-heaters-with-controllers', {
    question: 'Will the proposed controller package detect one failed heater in a parallel zone?',
    answer: 'Ask for the exact controller suffix, current transformer range, routing diagram and minimum sensing interval. Compare the normal on-state current range with the one-branch-open range, including supply variation and measurement error. Overlapping ranges may require individual branch monitoring.',
    record: ['Parallel zone alarm coverage', 'Match each CT to its heater branches and verify the alarm destination. Retain the normal current baseline and the result of an approved fault simulation for each zone.'],
  }],
  ['immersion-cartridge-heaters', {
    question: 'What liquid level should we specify if a pump keeps drawing after shutdown?',
    answer: 'Provide the lowest liquid surface at the cartridge through the complete shutdown and cooldown sequence. Include the level switch position, tank geometry, delay and continued flow. Identify the minimum cover required by the approved heater design.',
    record: ['Immersion shutdown level trace', 'Show the mounting datum, start of heating, falling-level trip and lowest local surface on one drawing. Retain the approved cutoff test record and the conditions required for a safe restart.'],
  }],
  ['square-cartridge-heaters', {
    question: 'Which corner details should be approved before machining a square heater pocket?',
    answer: 'Request the minimum external corner radius or the complete chamfer profile, including transitions near the cold ends. Compare it with the largest permitted internal corner and any cutter runout. Mark the faces intended to carry heat under the clamp.',
    record: ['Square pocket profile inspection', 'Record both flat dimensions and corner profiles at the entrance and working depth. Retain an overlay at the limiting dimensions and the seating check with the specified clamp.'],
  }],
  ['finned-cartridge-heaters', {
    question: 'What air data should accompany a finned replacement order?',
    answer: 'Specify the inlet temperature and actual flow through the heated passage at the lowest operating fan setting. Include the filter condition, available static pressure, fin pitch, duct section and any gaps that allow air around the stack.',
    record: ['Fin passage airflow record', 'Mark the measurement planes and sensor positions on the duct section. Record the local velocity distribution, inlet density, pressure drop and approved low-flow shutdown check.'],
  }],
  ['right-angle-cartridge-heaters', {
    question: 'How do we keep a right-angle replacement from pointing toward the wrong side?',
    answer: 'Name the viewing direction and use a fixed feature as the zero-angle datum. Specify where the outlet should point, its allowed rotation and whether the heater can turn after installation. Include the lead clamp on the same view.',
    record: ['Elbow orientation and lead clearance', 'Record the installed axial projection and side distance from the outlet to the nearest wall. Verify the straight section and bend at the closest approach through the full machine stroke.'],
  }],
  ['3d-printer-cartridge-heaters', {
    question: 'What should be checked when a hotend replacement uses a different connector?',
    answer: 'Confirm the voltage and heater rating, mating part numbers, contact rating at the local temperature, wire size and crimp specification. Check the heater output and sensor wiring against the board diagram before connecting either pair.',
    record: ['Hotend harness acceptance record', 'Record the heater resistance, test temperature and measurement endpoints. List the extension and connector pairs separately. Verify the board current limit and protection settings for the approved assembly.'],
  }],
  ['high-temperature-cartridge-heaters', {
    question: 'Which temperature record should accompany a heat-damaged cartridge termination?',
    answer: 'Send a time trace covering the heaviest heating run and the period after the last power pulse. Mark any cooling shutdown and identify where each temperature was measured. Include the position of the failed sleeve relative to the hot block and insulation.',
    record: ['Lead-end thermal exposure', 'Match the sleeve, seal and wire materials to the approved drawing. Record peak temperature and duration at each location and verify the cold extension after installation.'],
  }],
  ['low-density-cartridge-heaters', {
    question: 'Can a shorter low-density cartridge keep the old wattage?',
    answer: 'Request the minimum active span and maximum delivered watts at your supply voltage. Compare the resulting load with the application limit and check support along the whole winding. A shorter inactive end also moves the lead transition closer to heat.',
    record: ['Low-density winding envelope', 'Show both winding boundaries, minimum sheath diameter and the full-diameter bore depth. Record the accepted surface load and its operating temperature basis.'],
  }],
  ['split-sheath-cartridge-heaters', {
    question: 'What must the maintenance team be able to reach on a split-sheath replacement?',
    answer: 'Identify the approved extraction feature, tool engagement and withdrawal direction. Include any moving machine parts or guards that restrict access in the isolated service position. Check the tool can engage before relying on the available straight length.',
    record: ['Split-sheath service envelope', 'Attach a side view with the tip just clear of the tool, the removal fixture in position and the nearest obstruction marked. Identify the approved service procedure.'],
  }],
  ['cartridge-heaters-with-thermocouple', {
    question: 'How can receiving verify a hidden junction on a replacement cartridge?',
    answer: 'Require a revision-controlled section drawing with the junction datum and tolerance linked to the supplied part. An electrical check can identify an open circuit or unexpected sheath connection. It cannot locate the junction along the heater.',
    record: ['Cartridge junction location and wiring', 'Match the part revision, sensor pair, grounded or isolated construction and disc setback to the drawing. Verify the seating datum and record the installed depth range.'],
  }],
  ['band-heaters', {
    question: 'Can a two-piece band replace a one-piece band at the same total wattage?',
    answer: 'Confirm how the power is divided between halves and what voltage each half sees in the proposed wiring. The extra split and terminals can reduce active area. Compare both developed layouts and check that each half can be installed and clamped around the existing obstructions.',
    record: ['Band flat pattern and circuit schedule', 'Mark gaps, unheated margins, holes, terminal pads and viewing direction on the approved pattern. Record watts and volts for each circuit and the specified clamp procedure for that construction.'],
  }],
  ['coil-heaters', {
    question: 'How do I prevent a replacement coil from putting the dense turns at the wrong end?',
    answer: 'Mark the gate end and a fixed nozzle shoulder on both drawings. Give the axial distance to the first active turn and each pitch change from that shoulder. Identify winding hand, lead exit and junction position separately. A photo without a marked viewing end can reverse the interpretation.',
    record: ['Gate-to-shoulder winding map', 'Request a dimensioned winding drawing showing cable section, centerline diameter, active revolutions by zone and cold tails. Compare it with the installed nozzle and record the gate temperature response during a representative molding cycle.'],
  }],
  ['cartridge-heaters', {
    question: 'How do I compare a replacement cartridge with a worn bore?',
    answer: 'Use the extreme measured bore diameters and the proposed heater tolerance. A 10.02–10.07 mm bore and a 9.96–9.99 mm cartridge give 0.03–0.11 mm diametral clearance. Compare both ends of that interval with the heater designer’s fit requirement at the specified load.',
    record: ['Bore survey and heater inspection', 'Record bore diameters at several depths in two directions, measurement temperature and usable depth. Identify every unsupported section. Attach tool and sheath temperatures from the same position and operating stage for the hot fit review.'],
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
    record: ['Controller migration sheet', 'Map every old terminal to its new function and record units for each setting. Include sensor break action, control direction, alarm state, approved startup checks and a trend of output pulses at light load.'],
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
    question: 'Can resetting the limit immediately restart the heater?',
    answer: 'It can if a heat demand is still present and the circuit restores power on reset. Review the approved sequence for cooling, clearing faults, acknowledging the trip and issuing a separate start where required. Verify behavior after a power interruption and an open sensor. Keep equipment isolated after an unexplained trip until the cause is resolved.',
    record: ['Trip and peak timeline', 'Request synchronized records of the independent temperature, limit output, final switching device and heater current. Compare the peak, reset permissives and behavior on power restoration with the approved protection requirements.'],
  }],
  ['thermocouple-temperature-transmitters', {
    question: 'Why can a transmitter pass a current loop check and still shift with head temperature?',
    answer: 'Forcing the output current checks the downstream path. It bypasses the thermocouple input and its reference junction compensation. Compare a stable input using the approved thermocouple simulation method, document terminal temperature and verify where compensation is applied. Review thermal gradients across the terminals.',
    record: ['Reference junction test setup', 'Identify the simulator mode, extension alloy, connection points and compensation setting at each instrument. Keep input simulation and forced current results in separate columns.'],
  }],
  ['heat-trace-controllers', {
    question: 'Which temperatures should I put on a heat trace controller inquiry?',
    answer: 'List the pipe maintenance band, minimum cable startup temperature after an outage and highest ambient at the controller separately. Include the maximum pipe exposure during cleaning or steam-out, whether tracing is energized then and the required sensor fault response. A cabinet in a warm room can supply a much colder outdoor circuit.',
    record: ['Trace circuit startup schedule', 'For each breaker, record the cable code, voltage, total heating length, cold-start table row, switch rating and protection details. Mark sensor locations on the pipe drawing and request the approved alarm and restart test record.'],
  }],
  ['hot-runner-temperature-controllers', {
    question: 'How do I catch a heater and thermocouple assigned to different mold zones?',
    answer: 'Compare heater and sensor pin maps independently, including the cable’s mating view. Two connectors can carry the same zone numbers in different positions. Request a qualified commissioning record showing which sensor responded first for each commanded zone under the approved test procedure.',
    record: ['Heater-to-sensor zone map', 'For each cavity or manifold location, match controller output, cable pins, heater tag, thermocouple polarity and input channel. Keep a full-on voltage and current baseline for each zone with the mold revision. Flag unexpected neighboring responses before operation.'],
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
  ['thermocouple-extension-wire', {
    question: 'What should I request when several extension cable reels will be used on one project?',
    answer: 'Define the cable designation, tolerance class, applicable standard and transition temperatures on the purchase order. Request evidence for each reel lot and keep a cut schedule by instrument tag. If one run spans two reels, identify the additional junction and its expected temperature before accepting the joint.',
    record: ['Cable lot and cut schedule', 'Match both ends of every cut to the reel identifier. Record any intermediate splice, conductor polarity and the reference used to verify the thermoelectric tolerance.'],
  }],
  ['type-s-thermocouple-compensating-wire', {
    question: 'Why can the reading shift when one Type S terminal sits closer to the furnace wall?',
    answer: 'The compensating pair approximates the behavior of the platinum pair over a stated range. Individual conductors can behave differently from the platinum legs they join. If the two transitions sit at different temperatures, a pair tolerance alone cannot predict the error. Mark both terminals and compare their temperatures during heat-up.',
    record: ['Compensating junction temperature record', 'Record positive and negative transition temperatures separately, together with the matching cable certificate and terminal block layout. Include any changes in radiant shielding or airflow.'],
  }],
  ['thermocouple-connectors', {
    question: 'Can a cable-side polarity drawing be used directly when looking into the socket?',
    answer: 'First establish the viewing direction. A rear termination view can mirror the contact positions seen from the mating face. Mark the key or wide blade, identify each contact by its symbol or number and trace each alloy through the assembled pair before releasing the harness.',
    record: ['Mated polarity drawing', 'Require a labeled view of both mating faces and both cable entries. Trace the positive and negative contacts through the plug and socket to the actual instrument terminals.'],
  }],
  ['thermocouple-panel-jacks', {
    question: 'Will the retaining clip still engage after we add an engraved panel overlay?',
    answer: 'Identify the layers trapped between the front shoulder and rear retainer. If a 1.5 mm panel and a 0.8 mm overlay are both captured, the nominal grip is 2.3 mm before adhesive or finish. Compare the full thickness range with the selected retainer drawing.',
    record: ['Panel stack and retention trial', 'Record finished thickness, cutout corner radii and rear clip clearance. Check a sample in the finished panel with the terminal cover and neighboring cables in place.'],
  }],
  ['rtd-connectors', {
    question: 'Can a four-pin connector preserve a four-wire measurement through an adapter?',
    answer: 'Trace the current and sense paths all the way to each end of the element. If an adapter bridges them before a two-wire pigtail, the resistance beyond the bridge remains in the measurement. Mark the actual joining point on the drawing before ordering a new cordset.',
    record: ['Current and sense pin map', 'Match each contact to its function from sensor to instrument, including internal bridges. Have the isolated adapter checked against the pin map and document where the paths join.'],
  }],
  ['miniature-thermocouple-connectors', {
    question: 'Can the plug seat fully in a recessed instrument socket?',
    answer: 'Compare the distance from the socket face to the enclosure lip with the usable nose length ahead of the plug shoulder. A 7 mm recess and a 6 mm nose can leave a 1 mm seating deficit if the shoulder cannot enter the recess. Check the full mating profile before ordering by blade pitch.',
    record: ['Recessed socket fit trial', 'Record the seated gap on a known matching pair and on the replacement. Verify housing clearance, full engagement and a usable grip for withdrawal without pulling the leads.'],
  }],
  ['thermocouple-crimp-connectors', {
    question: 'Can one crimp setup qualify both legs of a thermocouple splice?',
    answer: 'Check both conductor materials, strand constructions and the exact barrel options. Equal wire gauge alone does not show that the same die setting gives an acceptable joint on both alloys. Request first-piece samples for each leg under the specified crimp procedure.',
    record: ['Paired crimp qualification', 'Trace each splice to the barrel, tool, die and conductor lot. Compare the specified inspection and pull-test results by leg and verify polarity after the insulating cover is installed.'],
  }],
  ['high-temperature-thermocouple-wire', {
    question: 'Can I extend the hot section if only the last few inches see furnace temperature?',
    answer: 'Mark where the conductor, inner insulation, outer braid and first termination each enter the heated area. A short exposed length still reaches the local temperature during a long soak. Compare continuous exposure and brief excursions separately for every layer.',
    record: ['Hot-zone route drawing', 'Mark support points, feedthroughs and the first cooler transition. Record local temperatures at steady duty and during the hottest transient with duration and atmosphere.'],
  }],
  ['platinum-thermocouple-wire', {
    question: 'What if only one leg of an existing platinum pair needs replacement?',
    answer: 'Identify the retained leg, its alloy and service history. A new spool certificate covers the supplied material. Ask the calibration provider what comparison is needed for the newly assembled pair before relying on the former pair’s correction values.',
    record: ['Repaired noble-metal pair history', 'Identify the retained and new legs by lot. Match the replacement junction and comparison report to the revised assembly identifier and preserve the old readings for comparison.'],
  }],
  ['stranded-thermocouple-wire', {
    question: 'Why can a wire fit the terminal before stripping but lose strands during assembly?',
    answer: 'Compare the individual strand diameter with the stripping tool setup and the permitted strip length. Losing one of seven equal strands removes about 14.3% of the metal area at the nick. Ask for an assembled sample using the actual conductor and terminal.',
    record: ['Stripped end inspection', 'Record strand count, strip length and preparation method. Inspect both legs for missing strands, insulation under the clamp and unsupported wire beyond the strain relief.'],
  }],
  ['shielded-thermocouple-wire', {
    question: 'Why did adding a metal connector change the shield connection?',
    answer: 'A conductive backshell or gland can connect the shield to the enclosure even when the drain lead is insulated. Trace screen, shell and panel contacts through the assembled route. Compare the actual bonds with the instrument grounding plan before changing a termination.',
    record: ['Shield continuity and isolation map', 'Identify intentional bonds and insulated breaks at each gland, plug and cabinet. Have the disconnected assembly checked against the grounding drawing and record any unintended path.'],
  }],
  ['multipair-thermocouple-extension-cable', {
    question: 'Can a harness pass continuity checks but still assign temperatures to the wrong zones?',
    answer: 'Yes. Swapping two complete pairs preserves continuity while moving both readings to different inputs. A split pair can also hide when all channels are near ambient. Verify one identified pair at a time with a suitable isolated test source and record the responding channel and polarity.',
    record: ['End-to-end pair schedule', 'Map pair number, conductor polarity, field tag, terminal strip and controller channel. Include spare pairs and screen continuity. Record which neighboring channels stayed unchanged during each test.'],
  }],
  ['type-j-thermocouple-wire', {
    question: 'Should I reuse a Type J cable with corrosion at the stripped end?',
    answer: 'Determine whether contamination has traveled under the insulation and document the condition of the iron leg. If an approved repair removes the affected length, check remaining slack, strain relief and the new transition location. Verify the repaired circuit against a reference before reuse.',
    record: ['Type J end condition', 'Identify the affected leg and record exposed length, available service loop, junction box sealing and the result of the post-repair comparison.'],
  }],
  ['type-k-thermocouple-wire', {
    question: 'Can a spare labeled KCB replace an older KCB reel by designation alone?',
    answer: 'Check the standard and edition on both records. In Yamari’s JIS comparison, the 1995 KCB row maps to KCA in 2012, while the 2012 KCB row corresponds to the older KCC. Compare both conductor materials and the transition interval before substituting.',
    record: ['K cable designation cross-check', 'Record the original designation and edition, proposed replacement, conductor alloys and temperature interval. Require the supplier to identify any change of grade or tolerance.'],
  }],
  ['type-n-thermocouple-wire', {
    question: 'Can I substitute NC compensating cable for NX if the furnace head stays cool?',
    answer: 'Check the coldest shutdown condition as well as normal operation. In the cited Yamari table, a contact at −10 °C falls within the NX interval and below the NC lower limit. Verify conductor grade and insulation separately for the complete route.',
    record: ['Type N transition survey', 'Capture shutdown, startup and soak temperatures at both terminations. Match them to the specified NX or NC documentation and confirm the grade accepted by the project.'],
  }],
  ['type-e-thermocouple-wire', {
    question: 'Does a Type E label on a replacement reel establish the error allowance?',
    answer: 'Confirm whether the order calls for measuring wire or EX extension cable and request the applicable tolerance class. For a cable budget of ±150 µV, a documented ±120 µV limit leaves 30 µV, while a ±200 µV limit exceeds the allocation by 50 µV. Apply these examples only within the specified interval.',
    record: ['EX cable error allocation', 'Match the reel certificate to the stated grade and test interval. Record the allowable contribution in microvolts separately from the instrument accuracy in degrees.'],
  }],
  ['type-c-thermocouple-wire', {
    question: 'What should the order say about startup and shutdown in a vacuum furnace?',
    answer: 'Give the pressure, gas composition and temperature together through pump-down, heating, cooling and venting. Specify when the tungsten–rhenium pair may encounter oxygen while still hot. Ask the furnace designer to review the exposure and protection arrangement before accepting a substitute.',
    record: ['Type C atmosphere sequence', 'Pair the alloy designations and polarity with the furnace cycle, insulation material, feedthrough details and any recorded loss of vacuum or purge.'],
  }],
  ['pcb-thermocouple-connectors', {
    question: 'Why can two identical PCB inputs disagree only after the enclosure warms up?',
    answer: 'Compare the copper transitions and reference sensor locations with nearby regulators, airflow and mounting hardware. A local gradient can change one channel while both inputs agree on a cold board. Compare channels with the same stable source under representative operating loads.',
    record: ['Board thermal comparison', 'Identify the board revision and connector orientation. Record terminal and reference sensor temperatures, enclosure condition, load and channel readings after warm-up.'],
  }],
  ['mineral-insulated-thermocouple-cables', {
    question: 'Does an insulation reading on a full coil cover the finished short assemblies?',
    answer: 'Cutting creates new ends and changes the tested length. Moisture exposure, sealing and junction construction can change the result. Agree on separate checks for stock and finished assemblies, with the prescribed voltage, temperature and length basis for each.',
    record: ['MI cut and seal history', 'Trace cut lengths to the parent coil. Record time to end protection, seal method, test connections, applied voltage and the relevant acceptance criterion at each stage.'],
  }],
  ['high-temperature-thermocouple-connectors', {
    question: 'Can a ceramic plug crack during a heat cycle even when the measured temperature is within rating?',
    answer: 'Inspect cable restraint, unsupported cable weight and alignment through the full cycle. A rigid cable route can load the housing as the assembly expands. Ask for the mounting and support arrangement to be reviewed with the actual mating pair and temperature cycle.',
    record: ['Hot connector support inspection', 'Record cable support distance, bend clearance and relative movement at the mating face. Review the isolated, cooled sample for cracking and contact damage before approving repeated service.'],
  }],
  ['solid-state-relays', {
    question: 'Can I replace a failed SSR with a higher ampere model on the existing heat sink?',
    answer: 'Compare loss in watts at the actual current for both models. Check mounting footprint, flatness, interface material, specified torque and spacing. A higher current label can still leave a hotter case on the same sink. Confirm input drive, output voltage and fuse coordination again.',
    record: ['Relay mounting and cold start', 'Request the marked derating curve, exact sink part and measured cold-start duration. Pair the local inlet and case temperatures with the load current after thermal stabilization.'],
  }],
  ['scr-power-controllers', {
    question: 'Why does a replacement SCR controller give less heat on the same 4–20 mA loop?',
    answer: 'Compare the old and proposed transfer functions at 4, 12 and 20 mA. A midpoint scaled to RMS voltage gives a different wattage from a midpoint scaled to power. Check current limiting, soft start and the resistance at operating temperature before changing the process tuning.',
    record: ['Command and measured watts', 'Request matched command, line voltage, load RMS voltage, real watts and limiting status at three points under the same load. Record the firing mode and analyzer integration window.'],
  }],
  ['heater-control-panels', {
    question: 'How should two control panel quotes handle a dirty filter?',
    answer: 'Ask each supplier to identify the pressure drop allowed at the maintenance threshold and the delivered flow at that point. Compare expected temperatures near the hottest device, access for filter changes and the specified alarm or shutdown response if cooling fails.',
    record: ['Closed-door thermal run', 'Record installed filter type, simultaneous zone schedule, run duration and temperature trend at the air inlet and uppermost heat sink. Compare each device with its own local ambient limit.'],
  }],
  ['capillary-thermostats', {
    question: 'Does a leaking capillary always switch the heater off?',
    answer: 'Failure action depends on the mechanism. Obtain the manufacturer’s documented response to loss of fill and identify which contact controls heat. Where independent overtemperature protection is required, verify that path separately. Never puncture a tube to check its response.',
    record: ['Bulb and capillary installation', 'Mark bulb seating depth, tube exit direction, bend radius and service travel on the as-installed drawing. Inspect routing with the equipment isolated and compare the installed switching test with the agreed ramp.'],
  }],
  ['bimetal-temperature-switches', {
    question: 'Why can a switch pass a bath test yet open late on a motor housing?',
    answer: 'A surface switch follows the temperature at its contact face. Curvature, a paint layer, clamp force and airflow can change heat transfer. Compare a reference next to the switch with the protected winding or component during the same load cycle. Confirm the approved mounting method.',
    record: ['Paired heating and cooling readings', 'Keep opening and reclosure readings together by sample and cycle. Record fixture, contact load, reference location and ramp in each direction so a slow reset can be investigated.'],
  }],
]);
