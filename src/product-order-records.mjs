const recordProfiles = [
  [
    ['thermocouples', 'rtd', 'ntc-thermistor-probes', 'duct-temperature-sensors'],
    [
      ['Probe assembly drawing', 'Match the seating face, sensing point, insertion length, sheath material, lead exit and connector or terminal assignment.'],
      ['Sensor specification or inspection record', 'Match the sensing type and curve to the input. Confirm the stated tolerance across the required temperature interval, including the lead transition conditions.'],
    ],
  ],
  [
    ['thin-film-rtd-elements', 'wire-wound-rtd-elements'],
    [
      ['Element and lead drawing', 'Confirm the element envelope, lead layout, attachment method and allowable assembly exposure.'],
      ['Element data or inspection record', 'Match the nominal resistance, curve, class and applicable class interval. Specify the excitation current and test temperature when comparing readings.'],
    ],
  ],
  [
    ['explosion-proof-thermocouples'],
    [
      ['Assembly marking and connection drawing', 'Match the complete probe or head marking and installed connection, including gland, process port and sensor construction.'],
      ['Approval documents for the ordered assembly', 'Check the specified protection marking, approval scope, required ambient and process conditions, and applicable drawing or certificate revision.'],
    ],
  ],
  [
    ['fast-response-thermocouples'],
    [
      ['Tip and installation drawing', 'Locate the junction relative to the probe tip and mounting face. Check the sheath or bead size and installed depth.'],
      ['Response test record', 'Use the same medium, flow or contact, temperature step and response criterion when comparing two probes. Record the instrument sample rate.'],
    ],
  ],
  [
    ['ds18b20-sensors'],
    [
      ['Probe drawing and pinout', 'Match the sensing IC, sheath length and diameter, cable material and pin assignments at the 1-Wire host.'],
      ['Assembly limits and sealing record', 'Check the probe, lead and connector limits. For a required ingress rating, verify which sections were tested, at what depth and for how long.'],
    ],
  ],
  [
    ['bimetal-thermometers', 'gas-actuated-thermometers'],
    [
      ['Dial and stem drawing', 'Check the dial range and units, mounting orientation, process connection, sensing depth and capillary route where applicable.'],
      ['Instrument specification or calibration record', 'Check the accuracy basis, calibrated interval and test conditions for the installed sensing arrangement.'],
    ],
  ],
  [
    ['handheld-infrared-pyrometers', 'infrared-thermocouple-sensors'],
    [
      ['Optical layout and output details', 'Confirm the working distance, target spot size, viewing angle and receiver or display configuration.'],
      ['Instrument specification or test record', 'Check the stated temperature range and accuracy against target emissivity, background conditions and the optical path used in service.'],
    ],
  ],
  [
    ['industrial-digital-thermometers', 'handheld-thermocouple-readers', 'thermocouple-data-loggers', 'wireless-thermocouple-systems'],
    [
      ['Instrument and probe interface', 'Match the complete instrument version, channel count, sensor type and the connector or terminal assignments.'],
      ['Instrument data and accuracy conditions', 'Check the input range, resolution and accuracy basis. Specify sampling or reporting interval and the probe accuracy when comparing a complete channel.'],
    ],
  ],
  [
    ['sensor-accessories', 'thermocouple-connection-heads', 'thermocouple-bayonet-adapters',
      'thermocouple-connectors', 'thermocouple-terminal-blocks', 'rtd-connectors', 'thermocouple-selector-switches'],
    [
      ['Mating interface drawing', 'Match the parts on both sides of the interface, the mounting dimensions, contact or pin assignments where applicable, and cable or tool clearance.'],
      ['Component specification', 'Check materials and temperature limits at the installed interface. Match the pinout and signal contact material where the component carries a sensor signal.'],
    ],
  ],
  [
    ['thermowells', 'ceramic-thermocouple-protection-tubes', 'quartz-thermocouple-protection-tubes'],
    [
      ['Protection tube or thermowell drawing', 'Verify material grade, outside profile, usable bore depth, probe seating reference and installed insertion length.'],
      ['Service or material documentation', 'Check the process environment and temperature for the specified material. For a pressure boundary, review the rated service conditions and required evidence for the complete assembly.'],
    ],
  ],
  [
    ['thermocouple-feedthroughs'],
    [
      ['Feedthrough interface drawing', 'Match the flange and gasket or seal, pole count and pinout, signal alloys and access on each side of the chamber.'],
      ['Vacuum and thermal test record', 'Verify the specified leak rate, test method and bakeout conditions for the same seal and electrical configuration.'],
    ],
  ],
  [
    ['thermocouple-vacuum-gauge-tubes'],
    [
      ['Gauge tube and connection drawing', 'Confirm the gauge controller, tube model, process fitting and terminal functions.'],
      ['Gauge specification or calibration record', 'Check the pressure range with the specified controller and calibration gas. Confirm any gas correction needed for the process.'],
    ],
  ],
  [
    ['thermocouple-extension-wire', 'fine-wire-thermocouples'],
    [
      ['Conductor and termination specification', 'Verify the wire or probe designation, alloy of each leg, conductor sizes, insulation and termination for the drawing revision.'],
      ['Tolerance and temperature documentation', 'Match the declared sensing, extension or compensating grade to its stated conditions. Check continuous and peak exposure separately at the wire and terminations.'],
    ],
  ],
  [
    ['ceramic-thermocouple-insulators'],
    [
      ['Ceramic profile drawing', 'Check the number, diameter and spacing of the bores, the body dimensions, edge finish and fit with the wire or support.'],
      ['Material specification', 'Confirm the ceramic grade and the allowable atmosphere and temperature at the installed position.'],
    ],
  ],
  [
    ['thermocouple-welders'],
    [
      ['Welder and tooling identification', 'Match the power supply, electrode or fixture, supported wire sizes and the intended junction geometry.'],
      ['Weld acceptance record', 'Document the wire alloys, settings and inspection method for the junction samples used to qualify the setup.'],
    ],
  ],
  [
    ['tubular-heaters', 'defrost-heaters'],
    [
      ['Formed element drawing', 'Confirm the tube centerline profile, sheath diameter and alloy, active span, cold ends, supports and terminal orientation.'],
      ['Rating and circuit documentation', 'Match voltage, phase and watts per circuit to the same drawing revision. Verify the intended medium, mounting and limits during the operating cycle.'],
    ],
  ],
  [
    ['immersion-heaters'],
    [
      ['Wetted assembly drawing', 'Mark the mounting face, seal, wetted materials, active zone, minimum liquid level and bundle withdrawal path.'],
      ['Rating and operating conditions', 'Match voltage and power per circuit with the approved fluid, operating temperature and minimum heat removal conditions. For an assembly that retains pressure, confirm the rated conditions and test documentation.'],
    ],
  ],
  [
    ['circulation-heaters'],
    [
      ['Vessel, port and wiring drawings', 'Locate inlet, outlet, heated section, flow and temperature sensing points, and the electrical zones.'],
      ['Thermal duty and acceptance record', 'Tie power and phase to the minimum flow, inlet and outlet targets, design pressure and fluid. Confirm any required flow and over-temperature interlocks.'],
    ],
  ],
  [
    ['duct-heaters', 'industrial-unit-heaters'],
    [
      ['Air path and mounting drawing', 'Check the opening, element or unit envelope, flow direction, supports, service clearance and installed temperature sensor position.'],
      ['Duty and electrical documentation', 'Match voltage, phase and staged load to the minimum airflow and target temperature rise. Review the temperature protection and airflow provisions with the equipment drawing.'],
    ],
  ],
  [
    ['cartridge-heaters', 'hot-plate-heating-elements', 'coil-heaters', 'strip-heaters'],
    [
      ['Heater and tool drawings', 'Check the heater envelope and tolerances, contact or insertion geometry, active span and cold end, retaining features and cable or terminal access.'],
      ['Electrical rating and test conditions', 'Verify rated voltage and watts for the defined active area. Check the stated cold resistance at its reference temperature and record any required insulation test conditions.'],
    ],
  ],
  [
    ['cast-in-aluminum-heaters', 'cast-iron-plate-heaters'],
    [
      ['Casting, heater and machining drawings', 'Match the contact surface, embedded-element position, hole depths and locations, and terminal and sensor access.'],
      ['Rating and surface test conditions', 'Verify the voltage and power of each zone. If surface uniformity or flatness is specified, record test temperature, support conditions and measurement positions.'],
    ],
  ],
  [
    ['band-heaters', 'metal-jacketed-drum-heaters', 'crankcase-heaters'],
    [
      ['Heater and mating surface drawings', 'Match the installed contact diameter or mounting interface, active width, fasteners and orientation of terminals or leads.'],
      ['Rating and contact conditions', 'Confirm voltage and watts, operating surface temperature and duty cycle. Review the sensor location and the allowable temperature at the leads and connections.'],
    ],
  ],
  [
    ['flexible-heaters', 'drum-base-heaters'],
    [
      ['Outline and heating-zone drawing', 'Mark the active area, cutouts, attachment method, lead exit and temperature sensor position. Include curvature or mounted footprint and the finished thickness.'],
      ['Rating and installation conditions', 'Match voltage and watts to the mounting surface and thermal duty. Check the limits for the heater, attachment materials and lead transition at their installed positions.'],
    ],
  ],
  [
    ['heated-hoses'],
    [
      ['Hose assembly drawing', 'Verify hose length, end fittings, heating-zone limits, insulation, installed bend radius and temperature-sensor position.'],
      ['Operating and electrical limits', 'Match fluid, operating temperature and pressure to the hose and fittings. Confirm voltage, watts and protective controls for the same assembly.'],
    ],
  ],
  [
    ['infrared-heaters'],
    [
      ['Emitter and reflector drawing', 'Match the active radiating span, end clearances, mounting orientation and working distance to the target.'],
      ['Rating and operating conditions', 'Verify rated voltage and power and the emitter specification. Review the switching, enclosure ventilation and test conditions against the required heat pattern.'],
    ],
  ],
  [
    ['silicon-carbide-heating-elements', 'mosi2-heating-elements', 'open-coil-heaters', 'ceramic-fiber-heaters', 'vacuum-chamber-heaters'],
    [
      ['Hot-zone and termination drawings', 'Check the active and terminal sections, supports, installation clearance, furnace or chamber atmosphere and expansion space.'],
      ['Element grade and circuit documentation', 'Confirm the material and allowable duty. Compare resistance only at the specified reference conditions and match the supply and control arrangement to the approved design.'],
    ],
  ],
  [
    ['ptc-ceramic-heaters', 'enclosure-heaters', 'industrial-convection-heaters'],
    [
      ['Heater and enclosure layout', 'Check mounting points, orientation, heat transfer path, clearance around terminals and the position of any thermostat or sensor.'],
      ['Rating and load conditions', 'Match voltage and thermal output to the published temperature or airflow conditions. Check startup current and over-temperature protection as specified for the equipment.'],
    ],
  ],
  [
    ['pellet-stove-igniters'],
    [
      ['Installed igniter and holder drawing', 'Match the locating collar or flange, heated tip position, clearance to the air passage and lead connector.'],
      ['Igniter and equipment electrical data', 'Verify rated voltage and power against the original part and controller. Include the intended ignition cycle and airflow when comparing test results.'],
    ],
  ],
  [
    ['heating-cables'],
    [
      ['Route and termination schedule', 'Mark the heated length, supply end, joints, bends, insulation and supports. Match the connection and end-seal specifications.'],
      ['Cable rating and design conditions', 'Confirm voltage and whether the rating is stated per length or per circuit. Check installation and exposure limits, cold-start conditions and the controller requirements for the selected cable.'],
    ],
  ],
  [
    ['high-temperature-lead-wire'],
    [
      ['Lead construction and end drawing', 'Check conductor gauge or area, strand and insulation construction, jacket diameter, and terminal or lug dimensions.'],
      ['Wire and terminal data', 'Match voltage, current and temperature limits for the installed environment, including bundling and the temperature at the termination.'],
    ],
  ],
  [
    ['pid-temperature-controllers', 'heater-control-panels', 'temperature-limit-controllers',
      'hot-runner-temperature-controllers', 'heat-trace-controllers'],
    [
      ['Order code and wiring drawings', 'Match supply, input types, output and alarm options, panel fit and terminal assignments for the required configuration.'],
      ['Control and safety function requirements', 'Verify the load, switching interface, setpoints and independent limits required by the equipment. Include the specified trip and reset behavior in acceptance checks.'],
    ],
  ],
  [
    ['solid-state-relays', 'scr-power-controllers', 'ceramic-power-terminal-blocks'],
    [
      ['Mounting and terminal drawings', 'Check the equipment interface, channel layout, wire sizes, terminal clearance and cooling arrangement.'],
      ['Electrical ratings for the installed conditions', 'Match the rated circuit voltage and load current to the device and ambient conditions. Include the applicable heat sink, ventilation and any required switching or insulation characteristics.'],
    ],
  ],
  [
    ['rtd-temperature-transmitters', 'thermocouple-temperature-transmitters', 'din-rail-temperature-transmitters',
      'thermocouple-signal-conditioners', 'thermocouple-multiplexers'],
    [
      ['Order code and terminal diagram', 'Confirm the sensor input, channel or wiring arrangement, supply and output for the required version.'],
      ['Input and output acceptance checks', 'Specify the configured range, reference signal and corresponding output at each test point. Include the receiver load and any required isolation or fault behavior.'],
    ],
  ],
  [
    ['capillary-thermostats', 'bimetal-temperature-switches'],
    [
      ['Mount, sensor and contact drawings', 'Match the sensing location, travel or bulb and capillary routing, terminal positions and original switch contact arrangement.'],
      ['Switching and load specification', 'Check the actuation and reset temperatures, permitted deviation, cycle conditions and load rating for the specified contacts.'],
    ],
  ],
  [
    ['thermocouple-calibrators', 'rtd-calibrators'],
    [
      ['Instrument configuration and connection diagram', 'Verify the supported input or output modes, sensor curves, terminal assignments and reference-junction or excitation conditions.'],
      ['Calibration specification or record', 'Match resolution and accuracy to the required points, ranges and ambient conditions. Identify the reference and test date if a calibration record is needed.'],
    ],
  ],
  [
    ['dry-block-calibrators', 'temperature-calibration-baths'],
    [
      ['Working zone and probe layout', 'Confirm the insert or bath dimensions, usable immersion depth, probe spacing and reference probe position.'],
      ['Calibration performance conditions', 'Check setpoints, stability and uniformity under the actual loading and settling conditions. Specify the reference and measurement uncertainty for acceptance.'],
    ],
  ],
];

const recordsByProduct = new Map(recordProfiles.flatMap(([ids, records]) => ids.map(id => [id, records])));
const generalRecords = [
  ['Part or assembly drawing', 'Confirm the identification, installed dimensions, mating components and applicable drawing revision.'],
  ['Specification or inspection record', 'Match the required ratings, measurement conditions and acceptance limits to the same configuration.'],
];

// These checks describe a particular installation. A child product may use a
// different mount or duty, so only apply them to the listed product IDs.
const installationProfiles = [
  [
    ['surface-mount-thermocouple', 'bolt-on-thermocouples', 'pipe-clamp-thermocouples',
      'magnetic-thermocouples', 'surface-mount-rtd-probes', 'self-adhesive-thermocouples',
      'tube-skin-thermocouples', 'washer-thermocouples'],
    [
      ['Contact footprint', 'Locate the sensing point on the actual flat or curved surface. Show how the pad, lug or clamp stays seated without tension from the lead.'],
      ['Installed response check', 'Match the sensor and wiring to the input. Compare readings at the same surface point with the production attachment, insulation and airflow.'],
    ],
  ],
  [
    ['roller-surface-thermocouples'],
    [
      ['Roller and contact head', 'Check the roll profile, contact angle, tracking range and lead restraint through the full change in roll diameter.'],
      ['Contact wheel limits', 'Match the wheel to peak surface speed and temperature together. Verify the allowable load and wear inspection interval.'],
    ],
  ],
  [
    ['spring-loaded-thermocouple', 'spring-loaded-rtd-probes', 'bearing-rtd-probes',
      'bearing-metal-thermocouples'],
    [
      ['Seat and spring stack', 'Compare the pocket depth with the probe’s free reach from the locked position. Check both contact force and remaining travel at the hot and cold limits.'],
      ['Installed sensor record', 'Verify the element type, terminal assignments and temperature range at the spring and leads. Record the reference reading with the probe seated.'],
    ],
  ],
  [
    ['needle-thermocouples', 'micro-thermocouples', 'food-thermocouple-probes'],
    [
      ['Tip and guide profile', 'Show the point, sensing region, shoulder and any fixed stop on a single drawing. Check the largest section that must pass through the guide or sample holder.'],
      ['Probe response record', 'Compare the same alloy pair and tip construction at the required depth. Record the medium, reference reading and time allowed to settle.'],
    ],
  ],
  [
    ['dual-element-thermocouples', 'dual-element-rtd-probes', 'multipoint-thermocouples'],
    [
      ['Circuit identification', 'Map each sensing element to a terminal pair or lead set and its physical measuring point. Identify any shared connections.'],
      ['Channel comparison', 'Keep the element code and wiring with each result. Compare channels at a common reference temperature before attributing differences to the process.'],
    ],
  ],
  [
    ['type-s', 'type-r', 'type-b', 'type-c', 'high-temperature', 'kiln-thermocouples',
      'muffle-furnace-thermocouples', 'industrial-oven-thermocouples', 'ceramic-sheathed-thermocouples'],
    [
      ['Hot-zone section', 'Place the junction relative to the finished wall and mapped working zone. Check tube support, insertion and clearance for thermal movement.'],
      ['Furnace cycle and input', 'Match the alloy and extension circuit to the instrument. Verify protection materials against the atmosphere during heating, holds and cooldown.'],
    ],
  ],
  [
    ['melt-bolt-thermocouples', 'retractable-melt-bolt-thermocouples'],
    [
      ['Melt passage section', 'Dimension the sensing tip from the sealed seat to the flow wall. Verify screw clearance at maximum reach and identify any travel stops.'],
      ['Pressure seal and signal', 'Check the approved seal and pressure rating at melt temperature. Match sensor polarity and termination to the machine input.'],
    ],
  ],
  [
    ['autoclave-thermocouples', 'retort-thermocouples'],
    [
      ['Load and cable map', 'Match probe identity to the load position, cable route and chamber penetration. Check the feedthrough seal through the pressure and temperature cycle.'],
      ['Validation record', 'Retain the calibration results and time base for each logger channel. Record load arrangement and exposure interval with the run.'],
    ],
  ],
  [
    ['waterproof-thermocouples', 'immersion-thermocouples'],
    [
      ['Wet boundary drawing', 'Locate the junction, transition, mating connector and cable entry relative to maximum and minimum liquid levels. Include washdown exposure.'],
      ['Seal qualification', 'Match the tested cable and mating parts to the order. Compare medium, depth, duration and temperature with the required service.'],
    ],
  ],
  [
    ['type-j', 'type-t', 'type-e', 'type-n', 'inconel-thermocouples'],
    [
      ['Probe and extension circuit', 'Identify the thermocouple pair, polarity and extension grade independently of the sheath alloy. Locate splices and the reference junction.'],
      ['Temperature range and tolerance', 'Match the junction and sheath to the medium and depth. Check the declared tolerance interval separately from the assembly service limit.'],
    ],
  ],
  [
    ['rtd', 'threaded-rtd-probes', 'flanged-rtd-probes', 'sanitary-rtd-probes', 'pt1000-sensors',
      'miniature-rtd-probes'],
    [
      ['Element location and fitting', 'Check the full active length against the installed fitting or pocket. Confirm the seal, transition position and removal clearance.'],
      ['RTD input and error budget', 'Verify nominal resistance, curve, wire count and excitation. Include the applicable tolerance interval and any residual lead error in the acceptance check.'],
    ],
  ],
  [
    ['ntc-thermistor-probes'],
    [
      ['Probe and cable drawing', 'Check the capsule, mounting face, cable exit and connector against the sensor location. Confirm the temperature limits of the encapsulation and leads.'],
      ['Resistance table', 'Compare the resistance band at the controller’s actual trip points. Match the curve or specified beta interval and test current to the selected part.'],
    ],
  ],
  [
    ['shielded-thermocouples', 'vacuum-chamber-thermocouples', 'armored-thermocouples'],
    [
      ['Installed cable route', 'Trace movement, bend limits and strain relief from the probe transition to the fixed termination. Identify shielding or armor connections separately from signal conductors.'],
      ['Continuity and isolation', 'Verify alloy polarity and junction grounding against the instrument. Define the cable position and termination state used for inspection.'],
    ],
  ],
  [
    ['type-k-exhaust-gas-thermocouples', 'gas-turbine-exhaust-thermocouples'],
    [
      ['Exhaust section and support', 'Show probe penetration past the boss and wall. Check support, flow exposure, vibration and lead routing against the approved installation.'],
      ['Station record', 'Tie the probe and connector code to the correct input. Keep insertion, channel assignment and exhaust load with the comparison reading.'],
    ],
  ],
  [
    ['ibc-immersion-heaters', 'diesel-fuel-tank-heaters', 'drum-immersion-heaters',
      'hydraulic-tank-immersion-heaters', 'stock-tank-heating-elements'],
    [
      ['Low-level drawing', 'Locate the highest active point from the installed support. Show the lowest local liquid line after drawdown and the specified minimum cover.'],
      ['Protection and duty', 'Confirm fluid compatibility and electrical rating. Verify the approved low-level shutdown and restart behavior under the worst operating condition.'],
    ],
  ],
  [
    ['ptfe-immersion-heaters', 'titanium-immersion-heaters', 'plating-tank-heaters',
      'copper-immersion-heaters', 'quartz-immersion-heaters', 'stainless-steel-immersion-heaters',
      'chemical-immersion-heaters', 'ptfe-flanged-immersion-heaters'],
    [
      ['Wetted material schedule', 'Identify every exposed sheath, weld, joint, guard and seal. Review the process bath and cleaning chemicals separately at their highest concentrations and temperatures.'],
      ['Layout and heat removal', 'Mark active length, rack clearance and minimum cover. Match circuit watts and local surface loading to the available circulation and protection.'],
    ],
  ],
  [
    ['water-boiler-heating-elements', 'steam-table-heating-elements',
      'commercial-dishwasher-heating-elements', 'washing-machine-heating-elements',
      'coffee-machine-heating-elements', 'parts-washer-heating-elements', 'water-dispenser-heating-elements',
      'water-bath-heating-elements', 'curing-tank-heaters'],
    [
      ['Installed heating section', 'Match the mounting and seal to the vessel. Check active coverage at the lowest fill and clearance to baskets, moving parts or racks.'],
      ['Recovery record', 'Compare circuit power and available on-time at the coldest refill or load. Record the temperature just before the next cycle as well as after initial warm-up.'],
    ],
  ],
  [
    ['distiller-heating-elements', 'autoclave-heating-elements', 'food-steamer-heating-elements',
      'brew-kettle-heating-elements', 'garment-steamer-heating-elements',
      'steam-humidifier-heating-elements', 'steam-generator-heating-elements'],
    [
      ['Liquid and vapor boundary', 'Locate the heated section against the minimum operating level. Identify feed, cutoff, seals and any pressure-retaining parts on the approved assembly.'],
      ['Sustained output', 'Check supply and stage ratings against feed temperature, evaporation rate and losses during a full run. Verify applicable pressure test and low-water protection records.'],
    ],
  ],
  [
    ['tankless-water-heater-elements', 'hot-tub-heating-elements'],
    [
      ['Water circuit drawing', 'Check the flow passage, element position, connections and sensor locations. Identify the approved minimum flow and isolation provisions.'],
      ['Loaded temperature rise', 'Match element voltage and staging to inlet temperature and measured flow. Confirm the required flow interlock and high-limit response.'],
    ],
  ],
  [
    ['bayonet-tank-heaters'],
    [
      ['Pocket and insert section', 'Identify which component retains the process fluid. Compare pocket depth and bore with the active insert length and space needed for withdrawal.'],
      ['Service procedure', 'Verify the pocket integrity requirements, electrical isolation and approved removal method. Confirm heat transfer through the pocket at rated power.'],
    ],
  ],
  [
    ['defrost-heaters', 'evaporator-defrost-heaters', 'drain-pan-heating-elements',
      'ice-maker-heating-elements'],
    [
      ['Defrost routing', 'Locate the heated span and cold ends relative to the frozen area, drain and clips. Check lead protection along the wet path.'],
      ['Cycle and termination', 'Match voltage and watts by circuit. Record heater on-time, termination condition and drainage interval under the specified frost load.'],
    ],
  ],
  [
    ['industrial-oven-heating-elements', 'electric-grill-heating-elements', 'air-fryer-heating-elements',
      'electric-stove-coil-heating-elements', 'toaster-oven-heating-elements',
      'convection-oven-heating-elements', 'pizza-oven-heating-elements', 'electric-smoker-heating-elements'],
    [
      ['Appliance fit drawing', 'Match the appliance revision, supports, terminals and hot element envelope. Check the nearest tray, fan or guard through its full movement.'],
      ['Circuit and switching schedule', 'Identify the approved element code and voltage for each switch position. Compare power per branch and retain all specified protective devices.'],
    ],
  ],
  [
    ['finned-cartridge-heaters', 'finned-strip-heaters', 'finned-ceramic-strip-heaters'],
    [
      ['Fin bank drawing', 'Check the maximum fin envelope, mounting clearances and support locations in the direction of airflow. Confirm the removal path.'],
      ['Air distribution and rating', 'Match the circuit watts to the minimum local airflow along the full heated length. Check airflow loss protection against the equipment design.'],
    ],
  ],
  [
    ['ceramic-heating-element-insulators'],
    [
      ['Ceramic guide drawing', 'Check the minimum fired bore, edge profile and support spacing against the winding dimensions. Allow for movement as the wire expands.'],
      ['Material and inspection record', 'Verify ceramic grade, atmosphere and service temperature. Agree on the bore gauge and rejection criteria for cracks or chipped edges.'],
    ],
  ],
  [
    ['thermocouple-selector-switches'],
    [
      ['Selector contact diagram', 'Trace both thermocouple legs through each switch position. Identify the contact materials, common output and any unused poles.'],
      ['Measurement sequence', 'Confirm reader input type and settling time after switching. Check whether any channel needs continuous independent monitoring.'],
    ],
  ],
];

// These exact-page checklists tie an order to its own assembly evidence.
// Descendant configurations retain their existing, separately selected profiles.
const assemblyRecordsByProduct = new Map([
  ...installationProfiles.flatMap(([ids, rows]) => ids.map(id => [id, rows])),
  ['threaded-thermocouple', [
    ['Probe and mating-port drawings', 'Keep the probe order code and drawing revision with the port drawing. Match the full thread designation, seal, installed reference face, sheath diameter and reference-to-tip length. Locate the sensing junction when its position is specified separately from the tip.'],
    ['Assembly range and calibration record', 'Match the actual probe identification, thermocouple type, declared tolerance and applicable temperature interval. For required calibration points, retain the results and reference information, with uncertainty and the acceptance rule where specified. A class interval alone does not rate the complete assembly.'],
    ['Termination and service layout', 'Show lead and connector assignments, temperatures at the head and cable transition, wrench access and the withdrawal path. For a process seal, obtain the rated pressure and temperature conditions for the complete selected connection.'],
  ]],
  ['type-k', [
    ['Sheath, transition and installation drawing', 'Match the Type K order code and drawing revision. Check the maximum sheath and transition diameters against every opening they must pass through. Keep insertion, junction position, cold transition and lead exit on the same assembly drawing.'],
    ['Complete assembly temperature limits', 'Confirm continuous and peak exposure at the sheath, transition, lead and connector separately. Retain the limits for the selected construction; a Type K reference curve or tolerance-class interval does not set the working range of the complete probe.'],
    ['Calibration and input configuration', 'Tie the probe identification to the required calibration points, declared class and applicable interval. Match Type K polarity, extension wiring, connector assignments and the instrument input with its reference-junction configuration. Keep the required result, reference and uncertainty information together.'],
  ]],
  ['cartridge-heaters', [
    ['Heater and finished-tool drawings', 'Use the same heater order code and revision for body diameter and tolerances, active length, cold ends, retention and lead exit. Compare those limits with the finished bore drawing and measured condition; an oxidized or distorted removed heater does not establish the original fit.'],
    ['Nameplate and circuit assignment', 'Match rated voltage and watts per cartridge to the actual zone wiring. Identify any built-in thermocouple separately from the power leads, including its type, junction position and terminal assignment.'],
    ['Cold resistance and insulation acceptance', 'Obtain the selected heater’s permitted cold-resistance range and reference temperature. Keep insulation test voltage, duration, acceptance limit and test connections with the inspection record. Resistance calculated from rated voltage and power is not automatically a cold acceptance limit.'],
    ['Installed duty and replacement access', 'Record tool material, operating temperature, contact and retention conditions, lead-transition exposure and room to withdraw the cartridge. Compare life or heat-up results only with their actual mounting, control and test conditions.'],
  ]],
  ['flanged-immersion', [
    ['Flange and complete withdrawal-path drawings', 'Match the flange standard and edition, size, pressure class, face, bolt pattern, hole sizes and seal. Compare the largest passing feature, including support plates, with the smallest installed opening, including liners or reducers. Retain dimensions and tolerances for the same assembly revision.'],
    ['Active zone and installed liquid-level drawing', 'Mark the sealing-face datum, insertion length, cold section, active span and support positions. Show the highest active point and lowest permitted liquid surface from a common installed datum. Verify orientation and the full withdrawal space; a tip or total-length field alone does not establish active-section coverage.'],
    ['Nameplate and approved circuit diagram', 'Match total and per-element voltage and power, phase, frequency, stage assignment and star or delta links to the actual terminals. Separate individual-element, phase-bank and line-terminal values, and obtain cold-resistance limits at the stated reference conditions.'],
    ['Materials, service limits and assembly records', 'Tie wetted materials and seals to the actual liquid, concentration, temperatures and heat-removal conditions. Obtain the required pressure, enclosure and electrical inspection evidence for the same assembly. Keep low-level and independent temperature-limit functions with the equipment’s approved control documentation.'],
  ]],
  ['screw-plug-immersion', [
    ['Selected plug and mating-seal drawing', 'Retain the full thread designation and selected option, not only nominal inch size or pitch. Match the port, engagement, seating face, seal material and seal dimensions. An alternate connection in a catalog needs its own selected-option drawing.'],
    ['Installed position and active-section coverage', 'From the approved installed datum, show tip projection, cold section and the first and last heated points. Locate the lowest permitted liquid level on that same installed view. Include the narrowest nozzle opening, wrench access and withdrawal path.'],
    ['Rating and liquid-service conditions', 'Match voltage, watts and circuit arrangement to the selected wetted materials, actual liquid, concentration, operating temperature and heat-removal conditions. Check the complete plug, seal, enclosure and lead limits separately from any one material-temperature field.'],
    ['Acceptance record for the selected assembly', 'Keep the order code and revision with the specified cold-resistance range and reference temperature, insulation test conditions and any required pressure or leak-test record. A nominal thread size or a calculated resistance alone does not qualify the complete assembly.'],
  ]],
]);

export function productModelRecords(product, productsById) {
  const assemblyRecords = assemblyRecordsByProduct.get(product.id);
  if (assemblyRecords) return assemblyRecords;
  for (let current = product; current; current = productsById.get(current.parent)) {
    const records = recordsByProduct.get(current.id);
    if (records) return records;
  }
  return generalRecords;
}
