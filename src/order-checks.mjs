// Scope each order check to one product and its existing engineering decision.
// These are buyer inputs, never offered ratings or example measurements.
export const orderChecks = new Map([
  ['thermocouples', {
    anchor: 'thermocouple-replacement-signal-path',
    check: 'Match the junction construction to the input isolation. A grounded replacement can introduce a second signal return through the machine.',
    record: 'Existing junction type and instrument isolation diagram',
  }],
  ['tubular-heaters', {
    anchor: 'tubular-heater-u-bend-length',
    check: 'Compare heated centerlines after deducting both cold ends. A matching outside span can hide a shorter active zone.',
    record: 'Old and proposed cold lengths, outside reach and wall section with the winding start marked',
  }],
  ['finned-tubular-heaters', {
    anchor: 'finned-heater-fit-check',
    check: 'Check the fin envelope against the entire withdrawal path. Aligned studs can still leave the last fin trapped behind a baffle.',
    record: 'Minimum opening, maximum fin OD, mounting offset and required clearance at each baffle',
  }],
  ['industrial-oven-heating-elements', {
    anchor: 'oven-element-heated-length',
    check: 'Match each branch to its actual supply and switching stage. Equal total watts can overload a single stage.',
    record: 'Old and proposed branch ratings against the oven wiring diagram',
  }],
  ['electric-grill-heating-elements', {
    anchor: 'parameter-example',
    check: 'Allow for tray travel and hot deflection before accepting a deeper tray. Cold clearance alone can miss contact during use.',
    record: 'Tray travel limits and minimum hot clearance at the supports',
  }],
  ['sauna-heating-elements', {
    anchor: 'harvia-cilindro-dual-rating-reference',
    check: 'Compare voltage across each element with its rating before specifying more watts. Changing the supply can explain slow recovery.',
    record: 'Approved element connections for the available line supply and stove revision',
  }],
  ['immersion-heaters', {
    anchor: 'immersion-makeup-duty',
    check: 'Compare start-up duty and peak continuous draw at the available voltage. Include losses and note any overlap between heating and filling.',
    record: 'Tank mass, warm-up log, makeup temperature and peak sustained flow during production',
  }],
  ['ibc-immersion-heaters', {
    anchor: 'ibc-shutdown-reserve',
    check: 'Select the active length against the level after pump run-on. Liquid remaining below the heated section cannot protect it.',
    record: 'Tank level at shutdown and after the longest transfer overrun',
  }],
  ['oil-immersion-heaters', {
    anchor: 'oil-tank-steel-duty',
    check: 'Compare starts with the same oil fill and vessel temperature. A heavier replacement tank can consume the available warm-up margin.',
    record: 'Tank wall material and mass, insulation and cold-start oil charge',
  }],
  ['diesel-fuel-tank-heaters', {
    anchor: 'parameter-example',
    check: 'Check the lowest level at the element under tilt and drawdown. A remote gauge can miss local exposure. Verify fuel service approvals separately.',
    record: 'Tank slope, pickup location, low-level trip and area classification',
  }],
  ['deep-fryer-heating-elements', {
    anchor: 'fryer-basket-recovery',
    check: 'Compare the recovery interval with the shortest basket spacing. Matching the thermostat setting can hide a shortfall under repeated loads.',
    record: 'Basket mass, food entry condition and oil recovery trace',
  }],
  ['ptfe-immersion-heaters', {
    anchor: 'ptfe-heater-drawdown',
    check: 'Locate the top of the heated section with the rack removed. A longer cold end may be needed to maintain required coverage.',
    record: 'Rim-to-liquid distance with racks out and minimum immersion marking',
  }],
  ['titanium-immersion-heaters', {
    anchor: 'titanium-active-surface-load',
    check: 'Check the shorter bundle against the allowable surface load for this bath. Keeping the same power can raise the local sheath temperature.',
    record: 'Original and proposed heated areas and bath chemistry at operating temperature',
  }],
  ['plating-tank-heaters', {
    anchor: 'plating-rack-recovery',
    check: 'Separate the heat taken by each rack from steady tank losses. A holding heater can fall behind as line speed increases.',
    record: 'Rack and workpiece masses, entry temperatures and shortest rack interval',
  }],
  ['water-boiler-heating-elements', {
    anchor: 'boiler-refill-interval',
    check: 'Check refill temperature and time between draws. A large stored volume can conceal inadequate recovery on the first draw.',
    record: 'Consecutive draw volumes, refill temperatures and heater on-time',
  }],
  ['tankless-water-heater-elements', {
    anchor: 'tankless-peak-flow',
    check: 'Compare required temperature rise at simultaneous peak flow with the approved unit rating. A single tap test can overstate capacity.',
    record: 'Combined peak flow, winter inlet temperature and outlet target',
  }],
  ['distiller-heating-elements', {
    anchor: 'distiller-residual-charge',
    check: 'Compare the active zone with the end-of-batch liquid line. Falling level and concentrated solids can overheat a partly scaled section.',
    record: 'End-of-run fill height, residue pattern and cleaning interval',
  }],
  ['coil-immersion-heaters', {
    anchor: 'coil-heater-tank-neck',
    check: 'Check whether the complete coil can turn through the opening before it seats. A large tank can still have an unusable entry path.',
    record: 'Neck depth, clear opening and internal obstructions along the insertion path',
  }],
  ['radiator-heating-elements', {
    anchor: 'radiator-hot-clearance',
    check: 'Allow for hot growth toward the nearest divider. A tip that clears during assembly can load the joint when hot.',
    record: 'Port-to-divider distance, installed reach and allowable thermal movement',
  }],
  ['autoclave-heating-elements', {
    anchor: 'autoclave-pressure-reference',
    check: 'Reconcile gauge and absolute pressures before comparing ratings. Refer pressure-boundary changes to the responsible vessel engineer.',
    record: 'Design pressure basis, design temperature and approved vessel connection drawing',
  }],
  ['thermostatic-immersion-heaters', {
    anchor: 'thermostat-liquid-swing',
    check: 'Compare temperature rise after switch-off with the process ceiling. A different sensing position can change the overshoot.',
    record: 'Sensor location and time trace from cutout to peak temperature',
  }],
  ['cartridge-heaters', {
    anchor: 'custom-cartridge-heater-bore-limits',
    check: 'Compare the full heater diameter tolerance with both the tightest and loosest bore. One sample fit can conceal a poor heat path elsewhere.',
    record: 'Bore survey by position and proposed heater diameter limits',
  }],
  ['square-cartridge-heaters', {
    anchor: 'square-pocket-corners',
    check: 'Compare corner radii as well as flats. Sharp heater corners can bind in a pocket with generous face clearance.',
    record: 'Pocket corner profile and heater corner limits at maximum size',
  }],
  ['ceramic-cartridge-heaters', {
    anchor: 'ceramic-cartridge-shoulder',
    check: 'Confirm that the seating shoulder stops the body before the housing contacts the transition. Otherwise the lead joint can take the insertion load.',
    record: 'Shoulder-to-transition distance and housing recess depth',
  }],
  ['finned-cartridge-heaters', {
    anchor: 'cartridge-fin-stack',
    check: 'Check the last fin and both end margins after rounding to a whole fin count. Extra fins can obstruct the support.',
    record: 'Fin pitch, thickness and support locations along the shaft',
  }],
  ['right-angle-cartridge-heaters', {
    anchor: 'right-angle-lead-turn',
    check: 'Check the elbow orientation with the cover closed. Leave room for the specified lead bend beyond the rigid exit.',
    record: 'Clocked exit view, wall offsets and minimum lead bend radius',
  }],
  ['high-density-cartridge-heaters', {
    anchor: 'cartridge-heater-local-density',
    check: 'Compare zone watts against each zone’s active area. Overall watt density can mask an overloaded short end.',
    record: 'Winding lengths and power allocation by axial zone',
  }],
  ['split-sheath-cartridge-heaters', {
    anchor: 'split-sheath-withdrawal',
    check: 'Reserve a straight withdrawal path for the cooled assembly and extraction tool. A frame crossmember can block a full pull.',
    record: 'Free pull distance and extraction tool envelope',
  }],
  ['miniature-cartridge-heaters', {
    anchor: 'miniature-bore-limits',
    check: 'Compare maximum heater diameter with the smallest finished bore in the lot. Rounded inch conversions can hide interference.',
    record: 'Unrounded bore limits and heater tolerances in the same units',
  }],
  ['3d-printer-cartridge-heaters', {
    anchor: 'hotend-harness-loss',
    check: 'Check the voltage available at the cartridge under load. Lead and connector losses can make a correct hotend rating appear undersized.',
    record: 'Approved harness ratings and loaded voltage drop across the feed and return',
  }],
  ['cartridge-heaters-with-thermocouple', {
    anchor: 'cartridge-junction-depth',
    check: 'Locate the junction from the installed stop at both tolerance limits. A different tip offset can put it outside the control zone.',
    record: 'Junction offset tolerance and permitted sensing interval from the stop',
  }],
  ['band-heaters', {
    anchor: 'custom-band-heater-cutout-layout',
    check: 'Use one viewing direction for exits and cutouts. A mirrored clock position can put a terminal against a machine guard.',
    record: 'End view with viewing direction, zero mark, fixed port and clamp arcs, plus a side view showing guard and wrench clearance',
  }],
  ['band-heaters-with-thermocouples', {
    anchor: 'band-barrel-temperature-offset',
    check: 'Mark the junction on the section drawing. If the controller needs barrel feedback, confirm the installed contact depth before accepting an embedded sensor.',
    record: 'Section through the junction and paired band and barrel readings at warm-up, steady production and restart, if available',
  }],
  ['extruder-barrel-heaters', {
    anchor: 'extruder-band-clamp-style-and-zone-width',
    check: 'Check the clamp with its tool in place. A new buckle can fit the barrel but prevent tightening beside the adjacent zone.',
    record: 'Minimum shoulder span, maximum body width, side allowances and wrench swing by zone',
  }],
  ['nozzle-band-heaters', {
    anchor: 'nozzle-seat-window',
    check: 'Keep the entire band on the cylindrical seat through the tolerance range. Overhang at a taper can leave a hot edge.',
    record: 'Minimum straight land, end clearances, maximum finished width, placement tolerance and lead exit near the clamp',
  }],
  ['cast-in-aluminum-heaters', {
    anchor: 'cast-in-heater-tooling-mass',
    check: 'Include the attached tool in the cold-start duty. A cast heater tested alone may miss the assembled warm-up time.',
    record: 'Tool material, mass, contact area and permitted assembly warm-up time',
  }],
  ['cast-iron-plate-heaters', {
    anchor: 'parameter-example',
    check: 'Compare exposed edges and underside ventilation. A recessed mounting can trap heat even at the original plate wattage.',
    record: 'Recess depth, ventilation openings and underside temperature limit',
  }],
  ['mica-band-heaters', {
    anchor: 'mica-band-developed-arc',
    check: 'Subtract unwound margins and the terminal gap before comparing loading. Equal band widths can conceal different heated areas.',
    record: 'Original and proposed winding layouts with inactive arc, active width and watts per section',
  }],
  ['ceramic-band-heaters', {
    anchor: 'ceramic-energy-per-kg',
    check: 'Match the cooling path to the zone’s heat rejection at production speed. An insulated replacement can trap shear heat.',
    record: 'Temperature trend, heater and fan energy, accepted kg and time outside limits for each run',
  }],
  ['type-k', {
    anchor: 'type-k-dwell',
    check: 'Specify the time allowed to enter the control band. A response test in stirred water may overstate performance in still air.',
    record: 'Step size, medium, flow, dwell, lag allowance and response curves for both probes',
  }],
  ['waterproof-thermocouples', {
    anchor: 'waterproof-probe-m12-and-wet-boundary',
    check: 'Verify the assembled seal at the required immersion depth and duration. A connector rating may depend on a specific mating half.',
    record: 'Mated connector code, seal arrangement and actual exposure duration',
  }],
  ['type-k-exhaust-gas-thermocouples', {
    anchor: 'selection-checklist',
    check: 'Subtract the boss and wall from the installed reach. A matching thread can leave the tip inside the boss.',
    record: 'Boss projection, pipe wall and required penetration into the exhaust stream',
  }],
  ['needle-thermocouples', {
    anchor: 'testo-needle-tip-dimensions-reference',
    check: 'Check the largest shoulder against the guide bore. A narrow tip can enter while the shoulder stops short of the sample.',
    record: 'Guide exit to sample distance and maximum shoulder travel',
  }],
  ['type-j', {
    anchor: 'type-j-reference-test',
    check: 'Agree on the reference junction treatment at both ends of the test. Applying compensation twice shifts the apparent Type J error.',
    record: 'Simulator mode, terminal temperature and instrument compensation setting',
  }],
  ['type-t', {
    anchor: 'type-t-paired-check',
    check: 'Compare readings with the same cable route and immersion. Heat conducted along a warm lead can bias the freezer reading.',
    record: 'Freezer pass-through layout and comparison readings at two insertion depths',
  }],
  ['type-s', {
    anchor: 'type-s-zone',
    check: 'Check junction position within the mapped zone after assembly. A new ceramic tube can move the junction despite matching overall length.',
    record: 'Furnace uniformity map and junction depth from the furnace wall',
  }],
  ['type-e', {
    anchor: 'type-e-output-and-interval-sensitivity',
    check: 'Check Type E output at the actual range endpoints. A fixed slope can distort a wide-span conversion.',
    record: 'Required calibration points and reference temperature for the voltage table',
  }],
  ['type-n', {
    anchor: 'type-n-drift-trial',
    check: 'Compare drift at equal exposure using a traceable reference. A new probe and an aged one cannot isolate the effect of alloy choice.',
    record: 'Paired before-and-after readings, hours at temperature and atmosphere',
  }],
  ['type-r', {
    anchor: 'reference-output',
    check: 'Account for reference-junction voltage before converting the Type R signal. Adding terminal temperature directly can bias the result.',
    record: 'Terminal block temperature, raw millivolts and compensation configuration',
  }],
  ['type-b', {
    anchor: 'reference-output',
    check: 'Use Type B reference values over the operating interval. Low-temperature output can be ambiguous when checking polarity or conversion.',
    record: 'Furnace check points and the instrument’s supported Type B range',
  }],
  ['threaded-thermocouple', {
    anchor: 'threaded-head-clearance',
    check: 'Check the swept radius of the head during installation. The final cable position can clear even when the head cannot turn.',
    record: 'Photo marking process thread and cable entry separately, with clearance from the thread axis throughout a full turn',
  }],
  ['compression-fitting-thermocouples', {
    anchor: 'compression-fitting-ferrule-adjustment-and-pressure',
    check: 'Verify whether the existing ferrule can be repositioned. A set ferrule may fix the depth and compromise sealing if moved.',
    record: 'Fitting series, ferrule material and current and required grip positions',
  }],
  ['spring-loaded-thermocouple', {
    anchor: 'bayonet-probe-adjustment-and-catalog-length',
    check: 'Match the locked bayonet position to the probe’s working spring travel. Cable length cannot establish tip contact.',
    record: 'Adapter depth, locked pin position and permitted spring compression',
  }],
  ['surface-mount-thermocouple', {
    anchor: 'stationary-surface-mount-choice',
    check: 'Locate the junction relative to a fixed feature. A wider pad can shift it across a steep surface gradient.',
    record: 'Spot check or continuous duty, contact footprint, junction coordinates and surface speed if moving',
  }],
  ['handheld-thermocouple-probes', {
    anchor: 'handheld-probe-meter-match',
    check: 'Match the plug alloys and polarity to the meter setting. A mechanically compatible plug can connect the wrong thermocouple type.',
    record: 'Meter input menu, plug markings and pin polarity',
  }],
  ['roller-surface-thermocouples', {
    anchor: 'roller-speed-at-full-roll',
    check: 'Rate the contact wheel for the highest simultaneous diameter and speed combination. Maximum rpm alone can miss the fastest surface.',
    record: 'Paired roll diameters and rotational speeds across the winding cycle',
  }],
  ['bolt-on-thermocouples', {
    anchor: 'bolt-seat-stack',
    check: 'Recheck thread engagement with the lug and washers installed. A longer bolt can bottom in a blind hole before clamping.',
    record: 'Full fastener stack, tapped depth and required thread engagement',
  }],
  ['pipe-clamp-thermocouples', {
    anchor: 'clamp-pipe-insulation',
    check: 'Size the clamp from the bare pipe where it bears. Including insulation can leave the sensor loose.',
    record: 'Bare pipe circumference and insulation cutback at the contact point',
  }],
  ['magnetic-thermocouples', {
    anchor: 'magnetic-shoe-curvature',
    check: 'Check the contact patch on the actual curvature and coating. Magnetic attraction can hold the edges while the junction floats.',
    record: 'Pipe material, curvature, coating thickness and magnet face profile',
  }],
  ['flanged-thermocouple', {
    anchor: 'flanged-thermocouple-insert-depth',
    check: 'Measure the insert from its own seat to the well bottom. Flange projection omits the head and internal stack.',
    record: 'Insert seating datum, internal depth and spring allowance',
  }],
  ['mineral-insulated', {
    anchor: 'mi-sheath-right-angle-length',
    check: 'Compare developed centerline lengths using the specified bend radius. Outside leg dimensions can shift the transition after forming.',
    record: 'Centerline leg dimensions, minimum radius and required straight sections at both ends',
  }],
  ['dual-element-thermocouples', {
    anchor: 'dual-junction-disagreement',
    check: 'Verify the channels separately before rejecting the duplex probe. An offset that follows the input can persist after replacement.',
    record: 'Element-to-channel map and comparison readings against a common reference',
  }],
  ['explosion-proof-thermocouples', {
    anchor: 'assembly-approval-review',
    check: 'Have the complete assembly checked against its approval documents. A matching head thread cannot establish hazardous-area suitability.',
    record: 'Approved assembly schedule identifying the retained head and permitted entries',
  }],
  ['melt-bolt-thermocouples', {
    anchor: 'tempco-fixed-melt-bolt-projection',
    check: 'Compare projection from the tightened seat with the barrel wall. A longer tip can intrude into the screw path.',
    record: 'Seat depth, barrel section and approved screw clearance',
  }],
  ['autoclave-thermocouples', {
    anchor: 'autoclave-feedthrough-reach',
    check: 'Trace the lead around the loaded rack. A straight-line length can strain the feedthrough or pull the tip off the cold spot.',
    record: 'Loaded chamber routing, feedthrough position and required slack',
  }],
  ['connection-head-thermocouples', {
    anchor: 'complete-head-probe-extension',
    check: 'Increase the external extension while preserving the seat-to-tip dimension. Changing overall length alone can move the junction.',
    record: 'Separate head elevation and fixed immersion dimensions',
  }],
  ['fine-wire-thermocouples', {
    anchor: 'omega-5tc-conductor-diameter-reference',
    check: 'Compare pulse duration with the response of the mounted junction. A large weld bead can cancel the benefit of finer wires.',
    record: 'Pulse width, required peak capture, junction size and sampling interval',
  }],
  ['type-c', {
    anchor: 'type-c-atmosphere-cycle',
    check: 'Review venting with the furnace engineer. Air admitted while the tungsten-rhenium pair is hot can damage the sensor.',
    record: 'Atmosphere sequence, vent temperature and protection arrangement',
  }],
  ['high-temperature', {
    anchor: 'furnace-cycle-review',
    check: 'Check the duration allowed at the actual peak, the gas composition and the support span for the offered tube.',
    record: 'Furnace cycle trace, peak hold allowance and tube support drawing',
  }],
  ['kiln-thermocouples', {
    anchor: 'kiln-thermocouple-length-reference-and-projection',
    check: 'Compare internal tube depth and insert reach together. A longer closed end can increase the gap without moving the junction.',
    record: 'Tube bottom thickness, insert stop and junction setback',
  }],
  ['rtd', {
    anchor: 'rtd-input-signal-identification',
    check: 'Identify the receiving terminals before choosing the assembly. Two conductors can carry a passive resistance or a powered loop signal.',
    record: 'Input module code, configured signal and loop supply details',
  }],
  ['rtd-connectors', {
    anchor: 'rtd-connector-lead-imbalance',
    check: 'Match the pin assignments and resistance of all three paths. Unequal contacts can defeat lead compensation.',
    record: 'Mating pin diagram and contact resistance by circuit',
  }],
  ['thin-film-rtd-elements', {
    anchor: 'thin-film-rtd-excitation-power',
    check: 'Compare self-heating under the board’s actual excitation. At equal current a higher resistance dissipates more power.',
    record: 'Excitation circuit, measurement duty and installed dissipation data',
  }],
  ['spring-loaded-rtd-probes', {
    anchor: 'spring-rtd-depth-window',
    check: 'Check spring travel at both depth limits. Excess preload can bottom the spring while too little loses thermal contact.',
    record: 'Minimum and maximum well depth and usable compression range',
  }],
  ['dual-element-rtd-probes', {
    anchor: 'duplex-pt100-channel-agreement',
    check: 'Specify an allowable pair difference at common test points. Individual class limits alone do not guarantee matched outputs.',
    record: 'Paired element readings at the same immersion and excitation',
  }],
  ['threaded-rtd-probes', {
    anchor: 'threaded-rtd-sensitive-zone',
    check: 'Allow for the full sensing length behind the tip. A short threaded assembly can leave the active element in the fitting.',
    record: 'Port section and both ends of the active element from the seat',
  }],
  ['flanged-rtd-probes', {
    anchor: 'flanged-rtd-active-span',
    check: 'Subtract the nozzle and gasket stack from flange reach. The rear of a long element can remain in stagnant fluid.',
    record: 'Distance to the inner vessel wall and worst-case location of the rear sensing edge',
  }],
  ['surface-mount-rtd-probes', {
    anchor: 'rtd-tolerance-classes',
    check: 'Check the heat path through the mount before specifying a tighter class. A poorly coupled pad can read low in moving air.',
    record: 'Paired pipe and pad readings with the usual insulation and airflow in place',
  }],
  ['bearing-rtd-probes', {
    anchor: 'bearing-rtd-pocket-depth',
    check: 'Check differential expansion between the housing and probe. A cold fit can unload the bearing contact at running temperature.',
    record: 'Cold and hot seat distances and available preload travel',
  }],
  ['sanitary-rtd-probes', {
    anchor: 'sanitary-rtd-wika-tr21a-dimensions',
    check: 'Measure through the assembled sanitary fitting. Nominal insertion may start at a different face from the insert seat.',
    record: 'Assembled pocket depth, seal stack and probe length datum',
  }],
  ['pt1000-sensors', {
    anchor: 'pt1000-cable-length',
    check: 'Compare total loop resistance at operating temperature with the lead error budget. Count a quoted round-trip value only once.',
    record: 'Cable resistance basis, one-way route length and allowable lead error',
  }],
  ['ds18b20-sensors', {
    anchor: 'ds18b20-ic-specifications',
    check: 'Match conversion time to firmware timing at the selected resolution. Reading too soon can return the previous sample.',
    record: 'Resolution setting, power mode and conversion-to-read timing',
  }],
  ['ntc-thermistor-probes', {
    anchor: 'ntc-replacement-window',
    check: 'Compare resistance limits at both control thresholds. Matching nominal resistance at room temperature can leave a large endpoint error.',
    record: 'Controller resistance window and probe curve tolerances at each trip point',
  }],
  ['sensor-accessories', {
    anchor: 'identify-thermocouple-accessory',
    check: 'Locate the failed interface before replacing the lead assembly. A new extension cannot correct a loose probe mount.',
    record: 'Marked photo of the failed joint and parts that must remain',
  }],
  ['thermocouple-feedthroughs', {
    anchor: 'vacuum-feedthrough-pin-view',
    check: 'Reconcile both connector views by pin number. Copying positions from the opposite face can reverse polarity.',
    record: 'Air-side and vacuum-side views with numbered pins and alloy assignments',
  }],
  ['thermocouple-vacuum-gauge-tubes', {
    anchor: 'vacuum-gauge-pressure-units',
    check: 'Convert both absolute pressure ranges to the same units. Range overlap alone cannot establish controller compatibility.',
    record: 'Controller model, approved tube code and gas used for the reading',
  }],
  ['thermocouple-connection-heads', {
    anchor: 'connection-head-cover-clearance',
    check: 'Allow for terminated wires under the closed lid. A bare transmitter can fit where a wired assembly cannot.',
    record: 'Terminal height, conductor bend space and inside lid profile',
  }],
  ['thermocouple-extension-wire', {
    anchor: 'wire-grade-selection',
    check: 'Match the extension grade to the thermocouple and cable temperature. The probe’s hot-end limit does not apply to the extension run.',
    record: 'Alloy designation and hottest and coldest points along the cable run',
  }],
  ['thermocouple-connectors', {
    anchor: 'connector-pair-survey',
    check: 'Identify the retained half from its mating face. Matching body color can still leave the wrong pin size or alloy.',
    record: 'Retained connector face, pin dimensions and polarity marks',
  }],
  ['thermocouple-terminal-blocks', {
    anchor: 'thermocouple-block-gradient',
    check: 'Check temperature differences across dissimilar-metal transitions. Changing the block alone may leave an error near a cabinet heat source.',
    record: 'Terminal materials and temperature distribution across both signal legs',
  }],
  ['ceramic-thermocouple-protection-tubes', {
    anchor: 'ceramic-tube-closed-end-depth',
    check: 'Compare usable internal depth with the insert stops. A thick ceramic end can cause interference or alter the tip gap.',
    record: 'Section showing internal bottom shape and minimum remaining gap after hot growth',
  }],
  ['silicon-carbide-thermocouple-protection-tubes', {
    anchor: 'sic-protection-tube-grade-and-test-conditions',
    check: 'Confirm material grade against atmosphere and cycling. Similar tube dimensions say little about resistance to chemical attack.',
    record: 'Existing grade, process vapors, heating rate and observed failure pattern',
  }],
  ['thermowells', {
    anchor: 'well-tip-position',
    check: 'Compare unsupported length and flow conditions as well as tip reach. A new profile may need a fresh vibration assessment.',
    record: 'Root and tip diameters, support plane and maximum flow case with fluid properties',
  }],
  ['threaded-thermowells', {
    anchor: 'threaded-well-seal-identification',
    check: 'Identify the mating thread standard before accepting a substitute. Equal pitch does not make BSPT and NPT sealing profiles interchangeable.',
    record: 'Port designation and thread gauge identification from the mating connection',
  }],
  ['flanged-thermowells', {
    anchor: 'flanged-thermowell-nominal-size-and-stem-diameters',
    check: 'Check the entire shank against the narrowest nozzle section. A flange match cannot rule out root interference.',
    record: 'Nozzle bore profile, alignment allowance and maximum shank envelope',
  }],
  ['bimetal-thermometers', {
    anchor: 'wika-bimetal-dial-range-and-error',
    check: 'Place the normal reading inside the specified usable range. A printed scale endpoint may exceed the continuous operating limit.',
    record: 'Normal and excursion temperatures and specified accuracy interval',
  }],
  ['flanged-immersion', {
    anchor: 'flanged-heater-withdrawal-space',
    check: 'Reserve the extraction length plus rigging space. A bundle can fit in service yet require removal of adjacent equipment for maintenance.',
    record: 'Flange-to-obstruction distance and proposed lifting and withdrawal route',
  }],
  ['tri-clamp-immersion-heaters', {
    anchor: 'clamp-gasket-passage',
    check: 'Compare the largest returning bend with the installed throat. A matching clamp size can hide a narrow gasket opening.',
    record: 'Minimum assembled bore and bundle envelope through the fitting',
  }],
  ['steam-table-heating-elements', {
    anchor: 'wet-well-refill',
    check: 'Set the water check interval against the fastest observed loss. A deeper pan can reduce the usable reserve before refill.',
    record: 'Starting and refill marks, loaded pan displacement and water loss per shift',
  }],
  ['commercial-dishwasher-heating-elements', {
    anchor: 'dishwasher-rinse-window',
    check: 'Compare useful heating time between racks. A charged booster can mask a deficit on the first rinse.',
    record: 'Rinse water per rack, inlet temperature and shortest recovery interval',
  }],
  ['washing-machine-heating-elements', {
    anchor: 'washer-heat-window',
    check: 'Check the available heating window with the coldest fill. Extra installed watts may exceed the machine circuit rating.',
    record: 'Seasonal inlet temperatures, actual fill mass and energized portion of the wash step',
  }],
  ['food-steamer-heating-elements', {
    anchor: 'steamer-makeup-duty',
    check: 'Include the heat needed to bring replacement water to boiling. A steady evaporation test without refill can overstate steam delivery.',
    record: 'Makeup water temperature and rate, steam demand and measured standing losses',
  }],
  ['screw-plug-immersion', {
    anchor: 'plug-seat-variation',
    check: 'Check both extremes of thread engagement. A deeper seat can cause bottom contact while a shallow seat can expose the heated section.',
    record: 'Minimum and maximum installed projection and position of the first heated turn',
  }],
  ['over-the-side-immersion', {
    anchor: 'over-the-side-heater-depth-window',
    check: 'Check both vertical reach and lateral offset from the rim. A longer riser can put the bundle in the moving rack path.',
    record: 'Rim section, rack travel, guarded reach and narrowest lift opening from the riser axis',
  }],
  ['drum-immersion-heaters', {
    anchor: 'drum-bung-clear-bore',
    check: 'Check the narrowest adapter passage against the complete bundle. Then add the stand height to the heated height when checking minimum fill.',
    record: 'Minimum clear bore through the adapter, largest passing profile, stand height and lowest liquid depth at the heater',
  }],
  ['circulation-heaters', {
    anchor: 'circulation-heater-peak-duty',
    check: 'Compare paired flow and temperature rise for each operating mode. The coldest inlet can move peak duty away from maximum flow.',
    record: 'Simultaneous flow and inlet and outlet temperatures for each load case',
  }],
  ['compressed-air-heaters', {
    anchor: 'compressed-air-heater-pulse-duty',
    check: 'Size the burst and recovery periods separately. Average airflow can hide an outlet temperature drop during a pulse.',
    record: 'Peak air mass flow, reference conditions, pulse length and pause',
  }],
  ['inline-oil-heaters', {
    anchor: 'inline-oil-heater-flow-duty',
    check: 'Use flow and oil properties at a consistent reference temperature. Water properties can misstate the required inline duty.',
    record: 'Oil density and specific heat data over the proposed heating interval',
  }],
  ['flexible-heaters', {
    anchor: 'flexible-heater-material-selection',
    check: 'Choose a construction that fits at the lead exit. Check the load on the remaining active area when a clamp or cutout moves.',
    record: 'Dimensioned plate, no-heat areas, maximum installed height and prototype quantity',
  }],
  ['controlled-heating-tapes', {
    anchor: 'heating-tape-wrap-length',
    check: 'Compare the fixed heated length to the path between fittings. Check the approved spacing and whether the sensor can reach the control point.',
    record: 'Wrap diameter, clear run, heated length, sensor location and control mode',
  }],
  ['heated-hoses', {
    anchor: 'graco-power-lock-fts-bend-reference',
    check: 'Keep the rigid sensor section and strain relief outside the bend. Starting the curve early can load the fitting.',
    record: 'Straight outlet allowance, first bend location and moving bend radius',
  }],
  ['aluminum-foil-heaters', {
    anchor: 'foil-heater-defrost-cycle-energy',
    check: 'Compare energy per defrost cycle and total cycles per day. Continuous nameplate watts can overstate daily consumption.',
    record: 'Energized intervals, termination logic and number of daily defrosts',
  }],
  ['polyimide-heaters', {
    anchor: 'polyimide-heater-catalog-same-size-ratings',
    check: 'Compare the old and proposed voltage and wattage first. Check that the bonding area still supports the film after placement shift.',
    record: 'Both nameplates, minimum bonding area, placement tolerance and lead-tab orientation',
  }],
  ['silicone-rubber-heaters', {
    anchor: 'silicone-switch-off-peak',
    check: 'Check local peaks after power switches off. A loose corner can run hotter than the control sensor indicates.',
    record: 'Mounting photo, sensor positions, local limit, switch-off readings and recorded peaks',
  }],
  ['silicone-drum-heaters', {
    anchor: 'briskheat-drum-band-material-reference',
    check: 'Confirm the drum maker’s wall temperature limit and heater suitability. A matching circumference cannot establish safe use on plastic.',
    record: 'Drum maker’s written heating restrictions and location of the wall temperature limiter',
  }],
  ['metal-jacketed-drum-heaters', {
    anchor: 'metal-drum-heater-legacy-fit-and-three-heat-control',
    check: 'Compare heat-up curves at equal fill, insulation and starting temperature. A smaller batch can mimic a more efficient jacket.',
    record: 'Drum contents, starting mass and temperature history with jacket coverage',
  }],
  ['strip-heaters', {
    anchor: 'strip-heater-relative-expansion',
    check: 'Allow for relative growth between strip and plate. A slot already near its end at assembly can bind during warm-up.',
    record: 'Fixed datum, slotted part, both cold gaps and simultaneous strip and plate temperatures',
  }],
  ['mica-strip-heaters', {
    anchor: 'mica-strip-cutouts',
    check: 'Compare net heated area around mounting slots. Moving a slot can concentrate power near a narrow edge.',
    record: 'Dimensioned slot map over the proposed winding pattern',
  }],
  ['ceramic-strip-heaters', {
    anchor: 'ceramic-strip-slide',
    check: 'Check movement from the fixed end to the last fastener. An aligned cold bolt pattern can restrain the hot assembly.',
    record: 'Fastener locations and free movement at both temperature extremes',
  }],
  ['finned-strip-heaters', {
    anchor: 'finned-strip-heater-bank-width',
    check: 'Reserve side clearances and space between fin tips. A count based on bare strip width can obstruct airflow.',
    record: 'Duct section, maximum fin width, clear gaps, hottest entering air, minimum local velocity and rating sheet',
  }],
  ['coil-heaters', {
    anchor: 'coil-heater-pocket-clearance',
    check: 'Ask for the largest fitted diameter including the sleeve. Confirm the minimum radial gap at each pocket step and the separate relief at the lead exit.',
    record: 'Pocket ID, axis offset, required gap and maximum sleeved OD by condition, with gate end and withdrawal path marked',
  }],
  ['silicon-carbide-heating-elements', {
    anchor: 'sic-hot-resistance',
    check: 'Compare operating resistance across the bank before mixing new and aged rods. Unequal resistance can redistribute load.',
    record: 'Hot resistance by rod, circuit arrangement and available transformer taps',
  }],
  ['mosi2-heating-elements', {
    anchor: 'mosi2-terminal-hole-pitch',
    check: 'Check terminal pitch and parallelism as a pair. Forcing both legs into misaligned holes risks fracturing the element.',
    record: 'Hole centers, cold-end diameters and support alignment tolerances',
  }],
  ['infrared-heaters', {
    anchor: 'infrared-heater-conveyor-time',
    check: 'Count only the illuminated lengths for direct exposure. Treat travel between banks separately when predicting cooling.',
    record: 'Illuminated length per bank, gap distances and operating line speeds',
  }],
  ['infrared-heating-panels', {
    anchor: 'panel-product-area',
    check: 'Check edge coverage with the widest sheet in place. More total power can worsen center heating without correcting cold edges.',
    record: 'Cross-web temperature profile and panel layout at maximum width',
  }],
  ['quartz-infrared-heating-elements', {
    anchor: 'quartz-working-distance',
    check: 'Compare center and edge readings at the same line speed before changing standoff. A wider footprint can reduce peak intensity.',
    record: 'Emitter pitch, reflector geometry and transverse readings at each test distance',
  }],
  ['carbon-fiber-infrared-heating-elements', {
    anchor: 'carbon-web-absorption',
    check: 'Use absorptance for the coating and emitter spectrum. Electrical energy at the terminals overstates the energy absorbed by the web.',
    record: 'Coating condition, spectral data, irradiance at the web and residence time',
  }],
  ['halogen-infrared-heating-elements', {
    anchor: 'halogen-lamp-cold-start',
    check: 'Compare the cold-start current trace with the approved switching and protection curves. Warm current misses the initial surge.',
    record: 'Lamp bank grouping, starting sequence and inrush duration',
  }],
  ['ceramic-infrared-heating-elements', {
    anchor: 'ceramic-emitter-line-energy',
    check: 'Compare residence time with the required process endpoint. A hotter surface may still leave the coating undercured at speed.',
    record: 'Line speed range, active length and cure result at the fastest pass',
  }],
  ['ptc-ceramic-heaters', {
    anchor: 'ptc-heater-mounted-output',
    check: 'Compare electrical input under the installed cooling conditions. A free-air bench reading can misrepresent equilibrium power.',
    record: 'Installed airflow or contact pressure and stabilized input at the specified voltage',
  }],
  ['pellet-stove-igniters', {
    anchor: 'pellet-igniter-mounting-and-resistance',
    check: 'Verify the hot zone relative to the air port. Equal cold resistance can conceal a tip that ends behind the ignition passage.',
    record: 'Holder stop, outlet location and approved igniter projection',
  }],
  ['open-coil-heaters', {
    anchor: 'open-coil-wire-surface-load',
    check: 'Compare exposed wire area at the specified resistance. A thinner, shorter winding can carry more heat per unit area.',
    record: 'Alloy, wire diameter, developed wire length and available cooling',
  }],
  ['nichrome-heating-elements', {
    anchor: 'nichrome-wire-calculator',
    check: 'Compare cold and operating resistance using the proposed alloy curve. Sizing from cold ohms alone can overstate hot power.',
    record: 'Alloy resistance factor at the predicted wire temperature and target hot power',
  }],
  ['heating-cables', {
    anchor: 'heat-trace-output-at-maintain-temperature',
    check: 'Compare cable output and pipe loss at the same maintain temperature. A catalog value at a colder pipe may overstate useful output.',
    record: 'Output curve, insulation details and design heat loss at the target temperature',
  }],
  ['self-regulating-heating-cables', {
    anchor: 'self-regulating-cable-raychem-btv-reference',
    check: 'Check the permitted circuit length at the minimum startup temperature. A run that holds temperature can still trip on cold restart.',
    record: 'Cable model, cold-start temperature and branch protection type and rating',
  }],
  ['constant-wattage-heating-cables', {
    anchor: 'thermon-fp-circuit-length-reference',
    check: 'Verify the cutting interval and terminal allowance for the exact construction. A short branch may contain too little active cable.',
    record: 'Heated branch length, cut positions and unheated termination allowances',
  }],
  ['high-temperature-lead-wire', {
    anchor: 'heater-lead-terminal-temperature',
    check: 'Review the complete termination at local temperature. Hot-rated insulation cannot compensate for contact heating in a poorly matched lug.',
    record: 'Conductor size, lug and crimp specification and terminal temperature under load',
  }],
  ['duct-heaters', {
    anchor: 'duct-heater-face-velocity',
    check: 'Check the slowest part of the heater face at minimum flow. An adequate duct average can hide a stagnant corner.',
    record: 'Velocity traverse at minimum fan setting and airflow proving arrangement',
  }],
  ['enclosure-heaters', {
    anchor: 'cabinet-shutdown-heat-loss',
    check: 'Recalculate the idle heat balance with internal equipment off. A running cabinet can mask condensation risk overnight.',
    record: 'Shutdown heat sources, lowest ambient and expected dew point',
  }],
  ['crankcase-heaters', {
    anchor: 'crankcase-belt-seat-width',
    check: 'Verify the clear cylindrical land between seams and fittings. Matching shell diameter can leave the belt riding on a weld.',
    record: 'Compressor model and approved belt location with usable axial width',
  }],
  ['defrost-heaters', {
    anchor: 'defrost-heater-batch-order',
    check: 'Count elements by appliance revision and circuit position. A single model name can cover different quantities or connector variants.',
    record: 'Installed unit counts, element positions per revision and agreed spare quantity',
  }],
  ['pid-temperature-controllers', {
    anchor: 'pid-cycle-resolution',
    check: 'Compare minimum output pulse with the switching device’s permitted cycle. Shortening the period can accelerate mechanical relay wear.',
    record: 'Output type, cycle setting, minimum pulse and low-demand trend',
  }],
  ['heater-control-panels', {
    anchor: 'panel-filter-airflow',
    check: 'Base cooling on internal losses at simultaneous load. A free-air fan rating can overstate flow through a dirty filter.',
    record: 'Component loss schedule and fan curve at the expected filter pressure drop',
  }],
  ['temperature-limit-controllers', {
    anchor: 'limit-peak-after-cutoff',
    check: 'Account for stored heat after power removal. A correct trip point can still permit an excessive peak.',
    record: 'Limit sensor position and temperature trace through trip, isolation and peak',
  }],
  ['ceramic-power-terminal-blocks', {
    anchor: 'ceramic-terminal-path-loss',
    check: 'Compare terminations at the same load. Higher resistance at one joint can overheat it despite identical block ratings.',
    record: 'Conductor and ferrule details, specified tightening torque and loaded temperature comparison',
  }],
  ['solid-state-relays', {
    anchor: 'ssr-high-line-current',
    check: 'Check cold current at maximum supply separately from continuous current at panel temperature. A different heat sink can reduce allowable load.',
    record: 'Minimum cold resistance, high-line voltage, heat sink and enclosure derating curve',
  }],
  ['scr-power-controllers', {
    anchor: 'scr-heater-command-scaling',
    check: 'Verify the command mapping before reusing controller settings. Half voltage produces only a quarter of full power at fixed resistance.',
    record: 'Input span, controlled variable and measured output at the command midpoint',
  }],
  ['rtd-temperature-transmitters', {
    anchor: 'rtd-loop-span-error',
    check: 'Convert current error using the configured span. A wider replacement range can consume more of the temperature error budget.',
    record: 'Configured endpoints and allowable loop error in temperature units',
  }],
  ['thermocouple-temperature-transmitters', {
    anchor: 'thermocouple-transmitter-alarm-margin',
    check: 'Check loop voltage at the highest required alarm current. A loop that reaches full scale can still clip the fault signal.',
    record: 'Minimum supply, cable and receiver drops and configured alarm current',
  }],
  ['wireless-thermocouple-systems', {
    anchor: 'wireless-thermocouple-short-excursion',
    check: 'Review the sensor scan and transmission intervals separately. Faster radio updates cannot restore an excursion missed between samples.',
    record: 'Shortest excursion, sampling interval, reporting mode and local buffering',
  }],
  ['thermocouple-data-loggers', {
    anchor: 'thermocouple-logger-memory-endpoint',
    check: 'Count stored records across all enabled channels. A per-reading capacity can run out before the last test cycle.',
    record: 'First and last required samples, usable memory units, overwrite policy and behavior if the host or network disconnects',
  }],
  ['handheld-thermocouple-readers', {
    anchor: 'handheld-type-k-reader-comparison',
    check: 'Match sampling times to the rate of process change. Sequential measurements can create an apparent supply-to-return difference.',
    record: 'Channel timing, common reference check and allowable time skew',
  }],
  ['thermocouple-calibrators', {
    anchor: 'thermocouple-calibrator-reference-junction-accuracy',
    check: 'Combine the source specification and applicable reference-junction contribution without double counting. A basic voltage accuracy figure can omit a relevant term.',
    record: 'Source error allocation at each test point and reference-junction terms already included',
  }],
  ['capillary-thermostats', {
    anchor: 'capillary-route-length',
    check: 'Trace the capillary around actual obstacles. A direct end-to-end dimension can force a damaging kink at the bulb.',
    record: 'Routed distance, protected bends and required bulb insertion',
  }],
  ['bimetal-temperature-switches', {
    anchor: 'bimetal-reclosure-range',
    check: 'Compare the warmest possible reset with the permitted restart temperature. Nominal opening temperature alone cannot establish safe restart.',
    record: 'Highest permissible restart temperature and reset test conditions under load',
  }],
  ['industrial-convection-heaters', {
    anchor: 'convector-wall-bay',
    check: 'Allow for cover removal and terminal access between columns. A flush fit can block servicing or convection.',
    record: 'Column spacing, required air gaps and service access direction',
  }],
  ['dry-block-calibrators', {
    anchor: 'dry-block-common-zone',
    check: 'Align the sensing regions within the characterized zone. Equal tip depths can put a long element across a block gradient.',
    record: 'Insert bore drawing, sensor offsets and axial uniformity data for the load',
  }],
  ['handheld-infrared-pyrometers', {
    anchor: 'handheld-target-fill',
    check: 'Check the measurement spot at the actual stand-off. A laser dot on the housing can still leave background in the reading.',
    record: 'Target width, viewing distance and spot diagram for the proposed optics',
  }],
  ['pvc-conduit-heaters', {
    anchor: 'conduit-bend-coverage',
    check: 'Compare the active wrap with the developed bend arc. Cold ends can leave a stiff section near a tangent.',
    record: 'Bend angle, centerline radius, conduit size and usable heated span',
  }],
  ['copper-immersion-heaters', {
    anchor: 'copper-water-heater-wetted-materials',
    check: 'Recheck all wetted materials for the new water quality. A previously acceptable copper surface may compromise the purity target.',
    record: 'Water treatment specification, contamination limits and allowable wetted metals',
  }],
  ['sanitary-thermowells', {
    anchor: 'sanitary-gasket-datum',
    check: 'Compare compressed gasket thicknesses from the same clamp datum. A different seal can shift projection despite matching ferrules.',
    record: 'Old and new seal sections under assembly conditions and permitted tip position',
  }],
  ['coffee-machine-heating-elements', {
    anchor: 'coffee-flush-duty',
    check: 'Include the flush in the recovery duty. Replacing the coffee boiler element by total machine wattage can exceed the branch rating.',
    record: 'Brew boiler marking, flush volume and actual heating interval between shots',
  }],
  ['temperature-calibration-baths', {
    anchor: 'calibration-bath-probe-alignment',
    check: 'Place both active regions inside the mapped bath volume. Equal tip depths can sample different layers in a loaded rack.',
    record: 'Sensor lengths and offsets, rack layout and loaded uniformity record',
  }],
  ['rtd-calibrators', {
    anchor: 'rtd-calibrator-span-and-excitation-current',
    check: 'Check the highest required resistance against the simulator range at the reader’s excitation. A successful low point proves only part of the span.',
    record: 'Available simulation limits at the actual excitation current and pulse width',
  }],
  ['multipoint-thermocouples', {
    anchor: 'multipoint-thermocouple-junction-pitch',
    check: 'Specify whether the endpoints are measuring stations. Counting points as intervals can shift every intermediate junction.',
    record: 'Station coordinates from one datum and channel numbering from the connector',
  }],
  ['silicon-nitride-thermocouple-protection-tubes', {
    anchor: 'silicon-nitride-tube-minimum-bore-fit',
    check: 'Check minimum clear bore over the full insertion path. Tube bow can consume a nominal diameter allowance.',
    record: 'Minimum bore, straightness over length and largest insert feature',
  }],
  ['industrial-unit-heaters', {
    anchor: 'parameter-example',
    check: 'Check temperature rise at each permitted speed and heat stage. Full heat at low flow can exceed a discharge limit.',
    record: 'Approved speed and stage combinations with delivered airflow at each speed',
  }],
  ['heat-trace-controllers', {
    anchor: 'heat-trace-controller-two-branches',
    check: 'Compare both branches at the extremes of ambient and flow. A sensor on the sheltered line can leave the exposed one cold.',
    record: 'Separate line losses, cable outputs and sensor placement for each branch',
  }],
  ['thermocouple-welders', {
    anchor: 'thermocouple-welder-wire-and-envelope',
    check: 'Verify both alloy diameters against the welder’s qualified combinations. A range quoted for equal wires may exclude a mixed pair.',
    record: 'Wire sizes by alloy and acceptance criteria for a sample junction',
  }],
  ['hot-runner-temperature-controllers', {
    anchor: 'runner-card-loading',
    check: 'Sum simultaneous currents by feed and return path. Individual zone limits can leave a common connector overloaded.',
    record: 'Pin-to-zone schedule, phase allocation and simultaneous startup loads',
  }],
  ['brew-kettle-heating-elements', {
    anchor: 'brew-kettle-hold-and-boil',
    check: 'Check boil-off capacity after reaching boiling temperature. Sensible heat-up time alone says little about sustained vapor production.',
    record: 'Required mass loss per hour, lid position and estimated kettle losses',
  }],
  ['ceramic-fiber-heaters', {
    anchor: 'ceramic-fiber-heater-kanthal-flat-panel-reference',
    check: 'Check backing, anchors and terminal depth above the hot face. A thin panel can still leave insufficient roof space.',
    record: 'Complete roof stack, support arrangement and terminal access envelope',
  }],
  ['quartz-immersion-heaters', {
    anchor: 'quartz-rack-approach',
    check: 'Compare rack sweep with the outer guard under full load. A static gap can disappear during lifting.',
    record: 'Maximum rack swing, guard envelope and loading path',
  }],
  ['miniature-rtd-probes', {
    anchor: 'wika-tr33-tapered-neck-reference',
    check: 'Confirm the shortest permitted neck against the thermal gradient. Moving the joint toward the hot surface can exceed its limit.',
    record: 'Cover clearance, neck exposure and transition temperature limit',
  }],
  ['industrial-digital-thermometers', {
    anchor: 'digital-thermometer-resolution-and-accuracy',
    check: 'Compare total measurement uncertainty with the decision rule. Display resolution alone can conceal a reading too close to call.',
    record: 'Required acceptance limits and uncertainty of the complete probe and reader',
  }],
  ['micro-thermocouples', {
    anchor: 'miniature-sheath-diameter-and-connector-envelope',
    check: 'Compare maximum finished sheath size with the minimum guide opening. A weld or local bend can prevent passage.',
    record: 'Minimum guide diameter, guide length and maximum tip profile',
  }],
  ['duct-temperature-sensors', {
    anchor: 'duct-sensor-catalog-lengths',
    check: 'Deduct the mounting stack before choosing probe length. An active section inside the insulation can bias the air reading.',
    record: 'Outside mount to inner duct wall distance and intended sampling position',
  }],
  ['industrial-radiant-heaters', {
    anchor: 'radiant-zone-shadow',
    check: 'Check sight lines from the emitter to the occupied position. A nearby obstruction can block radiant heat despite adequate installed watts.',
    record: 'Mounting angle, occupied area and section through intervening equipment',
  }],
  ['vacuum-chamber-heaters', {
    anchor: 'parameter-example',
    check: 'Reserve port and fastener access before approving the wrap pattern. A cutout around the flange alone may trap its bolts.',
    record: 'Developed chamber drawing with flange positions and tool clearance circles',
  }],
  ['miniature-thermocouple-connectors', {
    anchor: 'mini-plug-panel-pitch',
    check: 'Check plug extraction with adjacent cables installed. Tight socket pitch can prevent gripping a single wired plug.',
    record: 'Socket spacing, wired body width and removal clearance',
  }],
  ['thermocouple-bayonet-adapters', {
    anchor: 'bayonet-adapter-length-and-probe-lookup',
    check: 'Compare the locked adapter height with available probe travel. A longer adapter can lift the rigid tip off its seat.',
    record: 'Bayonet locking plane, hole depth and probe reach when locked',
  }],
  ['quartz-thermocouple-protection-tubes', {
    anchor: 'quartz-tube-softening-and-service-conditions',
    check: 'Confirm sustained service for the specific quartz grade and support arrangement. A short exposure value can mask sag during long holds.',
    record: 'Grade, dwell time, atmosphere and unsupported hot length',
  }],
  ['hydraulic-tank-immersion-heaters', {
    anchor: 'hydraulic-cylinder-drawdown',
    check: 'Base heater coverage on the lowest reservoir level during motion. Net oil displaced into actuators can uncover the upper turn.',
    record: 'Cylinder bore and rod sizes, strokes, simultaneous positions and reservoir geometry',
  }],
  ['aluminum-platen-heaters', {
    anchor: 'platen-spread-and-setpoint',
    check: 'Compare every surface point with both target limits. A narrow spread can still sit entirely above the allowed band.',
    record: 'Point-by-point temperatures under the specified platen load and dwell',
  }],
  ['wire-wound-rtd-elements', {
    anchor: 'wire-wound-excitation',
    check: 'Check excitation against heat dissipation in the installed medium. A current acceptable in liquid can warm a wire-wound element in still air.',
    record: 'Excitation current, sensing resistance and dissipation constant for the actual mounting',
  }],
  ['thermocouple-crimp-connectors', {
    anchor: 'crimp-pair-offset',
    check: 'Compare the insulated splice envelope with the boot throat. Side-by-side sleeves can jam even when each fits alone.',
    record: 'Crimped dimensions, insulation build and available length for staggering',
  }],
  ['evaporator-defrost-heaters', {
    anchor: 'defrost-heater-active-position',
    check: 'Align heated ends with the frost-prone coil face. Equal overall length can hide an extended cold tail.',
    record: 'Evaporator frost map and active endpoints relative to the clips',
  }],
  ['process-gas-heaters', {
    anchor: 'process-gas-reference-flow',
    check: 'Convert the stated gas flow to a common mass basis. Treating normalized volume as actual inlet volume can distort both duty and velocity.',
    record: 'Flow meter reference basis and inlet conditions expressed on an absolute scale',
  }],
  ['panel-mount-thermometers', {
    anchor: 'panel-thermometer-depth',
    check: 'Check rear depth to the first permissible cable bend. A matching front cutout can still leave the plug against the enclosure wall.',
    record: 'Panel section with connector projection and cable bend clearance',
  }],
  ['retractable-melt-bolt-thermocouples', {
    anchor: 'melt-bolt-seat-to-channel',
    check: 'Establish zero projection from the flow wall before comparing strokes. Part of the travel may only take up a recess.',
    record: 'Retracted offset, travel stops and permissible projection into the melt',
  }],
  ['self-adhesive-thermocouples', {
    anchor: 'adhesive-thermocouple-junction-offset',
    check: 'Locate the junction inside the patch before centering it. An asymmetric pad can put the sensing point beside the feature.',
    record: 'Target boundaries and bondable length from one datum, pad orientation, junction offset and placement tolerance',
  }],
  ['reference-thermometers', {
    anchor: 'reference-comparison-guard-band',
    check: 'Agree on the conformity rule before ordering calibration. A small indicated error may leave too little margin for uncertainty.',
    record: 'Permitted error, expanded uncertainty and agreed acceptance rule at each point',
  }],
  ['incubator-heating-elements', {
    anchor: 'shelf-temperature-spread',
    check: 'Compare the shelf spread with the entire allowed band. A common offset cannot correct excessive variation between shelves.',
    record: 'Loaded shelf map at equilibrium and recovery after door opening',
  }],
  ['gas-turbine-exhaust-thermocouples', {
    anchor: 'exhaust-channel-comparison',
    check: 'Verify channel identity and insertion against the approved installation before attributing a hot reading to the probe. Follow turbine alarm procedures.',
    record: 'Approved probe revision, station map and comparable pre-change exhaust data',
  }],
  ['bearing-metal-thermocouples', {
    anchor: 'parameter-example',
    check: 'Recheck contact at the new pocket bottom. Added depth can consume the available follow-up travel.',
    record: 'Post-machining depth and required bearing contact over the working stroke',
  }],
  ['drain-pan-heating-elements', {
    anchor: 'runoff-timing',
    check: 'Match pan heat duration to the last meltwater arrival. Stopping with the evaporator can leave water freezing near the drain.',
    record: 'Defrost end time, final drainage time and coldest drain location',
  }],
  ['impulse-sealer-heating-elements', {
    anchor: 'seal-pulse-energy',
    check: 'Compare pulse and cooling intervals at full production speed. Residual heat can change seal quality without a change in impulse settings.',
    record: 'Seal strip section, pulse duration, cooling dwell and seals per minute',
  }],
  ['infrared-thermocouple-sensors', {
    anchor: 'infrared-target-motion',
    check: 'Keep the full sensing spot on the web at both travel limits. Seeing the backing can shift the apparent temperature.',
    record: 'Maximum lateral wander, narrowest web width and optical working distance',
  }],
  ['heat-gun-heating-elements', {
    anchor: 'heat-gun-air-rise',
    check: 'Confirm airflow through the replacement core and nozzle. A more restrictive winding can trip the cutout at the original wattage.',
    record: 'Fan setting, core passage geometry, nozzle restriction and trip history',
  }],
  ['vacuum-furnace-heating-elements', {
    anchor: 'hot-zone-support-travel',
    check: 'Allow for element movement relative to the support. A slider near its cold stop can bind before the furnace reaches temperature.',
    record: 'Fixed support location, free sliding distance and expected hot growth',
  }],
  ['heat-treatment-furnace-elements', {
    anchor: 'nicr-fecral',
    check: 'Select the alloy against the furnace atmosphere and element temperature. Matching cold resistance alone can change loading and oxidation behavior.',
    record: 'Atmosphere cycle, support design and proposed wire loading at operating temperature',
  }],
  ['garment-steamer-heating-elements', {
    anchor: 'continuous-steam-rate',
    check: 'Compare sustained steam delivery after warm-up. A short burst can draw on stored heat that is unavailable during continuous use.',
    record: 'Feed temperature, collected steam mass over time and heater duty cycle',
  }],
  ['muffle-furnace-thermocouples', {
    anchor: 'lining-junction-projection',
    check: 'Re-establish the measurement point from the new chamber wall. A thicker lining can move the junction out of the mapped region.',
    record: 'Old and new junction setbacks, seat-to-hot-face distances and tip reach limit',
  }],
  ['hot-tub-heating-elements', {
    anchor: 'spa-heat-window',
    check: 'Compare heat delivered to the whole water volume with cover and ambient losses. A warm outlet can also indicate low flow.',
    record: 'Circulating flow, inlet and outlet readings and covered tub warm-up log',
  }],
  ['air-fryer-heating-elements', {
    anchor: 'fan-sweep-clearance',
    check: 'Include fan runout and hot tube movement in the clearance check. A centered cold assembly can rub at speed.',
    record: 'Blade sweep, support tolerances and hot tube envelope',
  }],
  ['electric-dryer-heating-elements', {
    anchor: 'dryer-branch-power',
    check: 'Match each coil to its switched stage. Partial heat can mask a failed branch or an incorrect replacement connection.',
    record: 'Dryer revision, branch wiring and individual coil ratings',
  }],
  ['baseboard-heating-elements', {
    anchor: 'parameter-example',
    check: 'Check which clips permit axial sliding. A tight replacement support can restrain the core and cause noise or distortion.',
    record: 'Core length, fixed clip position and free space at both ends',
  }],
  ['exposed-junction-thermocouples', {
    anchor: 'exposed-junction-type-code-and-transition',
    check: 'Decode the junction style and alloy separately using the maker’s order key. A suffix for exposure can be mistaken for the input type.',
    record: 'Complete ordering code and separate alloy and junction designations',
  }],
  ['hot-plate-heating-elements', {
    anchor: 'hot-plate-replacement-hole-layout',
    check: 'Measure mounting centers from a common edge. Equal plate dimensions can place the terminals or studs over a chassis obstruction.',
    record: 'Stud coordinates, fastener projection and terminal orientation',
  }],
  ['remote-reading-digital-thermometers', {
    anchor: 'remote-digital-thermometer-length-codes',
    check: 'Select stem reach independently of cable length. Extra lead cannot move a short sensing region into the medium.',
    record: 'Pocket depth, sensing length and routed distance to the display',
  }],
  ['din-rail-temperature-transmitters', {
    anchor: 'din-rail-transmitter-width-and-channels',
    check: 'Count independent analog outputs and verify isolation. A second sensor input may provide backup for only one output.',
    record: 'Required input-to-output mapping, loop supplies and fault behavior',
  }],
  ['gas-actuated-thermometers', {
    anchor: 'wika-f73-capillary-bend',
    check: 'Check armor diameter and permitted bend radius at every turn. A longer capillary may still fail to pass a tight entry.',
    record: 'Minimum opening, elbow radii and routed length including service slack',
  }],
  ['ceramic-thermocouple-insulators', {
    anchor: 'ceramic-insulator-bore-length-and-pitch',
    check: 'Review the joints between beads. Gaps or rotation can expose conductors and reduce separation inside the tube.',
    record: 'Bore pitch, bead end geometry and method of retaining the stack',
  }],
  ['cf-thermocouple-feedthroughs', {
    anchor: 'cf-feedthrough-flange-seal-and-connector-temperature',
    check: 'Check bake exposure for each installed component. The flange temperature limit may exceed the rating of the air-side plug.',
    record: 'Bake profile and list of connectors, seals and cables left in place',
  }],
  ['steam-iron-heating-elements', {
    anchor: 'soleplate-channel-web',
    check: 'Check minimum metal thickness at the worst casting and machining offsets. A nominal section can miss local breakthrough.',
    record: 'Section through the nearest channel with casting and machining tolerances',
  }],
  ['low-watt-density-water-heating-elements', {
    anchor: 'water-element-voltage-and-loading',
    check: 'Check maximum immersed length from the installed fitting, then compare delivered power at the actual supply. Lower voltage can extend recovery time.',
    record: 'Nameplate, actual supply voltage, folded width and installed distance to the first baffle or tank wall',
  }],
  ['electric-stove-coil-heating-elements', {
    anchor: 'parameter-example',
    check: 'Check the coil center from the seated receptacle. A changed terminal offset can push a matching coil against the bowl.',
    record: 'Bowl opening and coil center relative to the fully seated plug',
  }],
  ['steam-humidifier-heating-elements', {
    anchor: 'humidifier-air-load',
    check: 'Base vapor demand on dry-air mass and humidity ratio change. Include distribution losses before sizing generator output.',
    record: 'Peak dry-air flow, entering and target humidity ratios and condensate loss',
  }],
  ['quick-disconnect-thermocouples', {
    anchor: 'parameter-example',
    check: 'Allow room for the full disengagement stroke before bending the cable. A connected plug can fit but remain trapped.',
    record: 'Backshell length, straight disconnect travel and rear access depth',
  }],
  ['tube-skin-thermocouples', {
    anchor: 'tube-skin-contact-clock-position',
    check: 'Record viewing direction and circumferential position. A small clock change can move the junction onto a different heat flux region.',
    record: 'Tube diameter, viewing end and old and new attachment angles',
  }],
  ['molten-metal-thermocouples', {
    anchor: 'parameter-example',
    check: 'Locate the junction below the lowest metal surface taking slag thickness into account. A covered tip can still read the slag layer.',
    record: 'Minimum metal depth, slag range, immersion angle and junction setback',
  }],
  ['washer-thermocouples', {
    anchor: 'washer-thermocouple-omega-wt-reference',
    check: 'Check flat seating around the hole. A raised boss or fillet can tilt the washer and break contact near the junction.',
    record: 'Section through the bolt fillet showing the flat support under the sensing area',
  }],
  ['bare-wire-thermocouples', {
    anchor: 'bare-wire-response-time',
    check: 'Compare installed response with the shortest event and logger interval. Faster wire alone cannot compensate for slow acquisition.',
    record: 'Junction bead size, event duration, gas velocity and required peak accuracy',
  }],
  ['industrial-oven-thermocouples', {
    anchor: 'parameter-example',
    check: 'Locate the junction inside the surveyed air zone for the loaded oven. A longer probe may approach a radiant wall or a moving rack.',
    record: 'Loaded oven map, rack travel and permitted junction coordinates',
  }],
  ['toaster-oven-heating-elements', {
    anchor: 'parameter-example',
    check: 'Use the approved appliance circuit and matched element set. Adding two voltage markings cannot establish voltage sharing across switching modes.',
    record: 'OEM parts list and connection diagram for each heat setting',
  }],
  ['straight-tubular-heating-elements', {
    anchor: 'tempco-straight-tubular-lengths',
    check: 'Compare the guaranteed active interval with the load position. Long end seals can leave a cold section inside the workpiece.',
    record: 'Heated start and stop tolerances measured from the mounting end',
  }],
  ['parts-washer-heating-elements', {
    anchor: 'parts-washer-basket-load',
    check: 'Include the heaviest repeated basket and parts load. A successful empty wash test can conceal cumulative cooling.',
    record: 'Basket and parts masses, incoming temperature and shortest cycle interval',
  }],
  ['shielded-thermocouples', {
    anchor: 'parameter-example',
    check: 'Trace the return path as well as the shield. Replacing a cable can leave interference from a shared ground or drive route.',
    record: 'Shield termination sketch, input isolation and noise timing against drive operation',
  }],
  ['food-thermocouple-probes', {
    anchor: 'parameter-example',
    check: 'Set the depth stop from the sensing junction. A different point length can shift the sampled location away from the food center.',
    record: 'Stop-to-junction tolerance and actual product thickness range',
  }],
  ['thermocouple-panel-jacks', {
    anchor: 'panel-jack-array',
    check: 'Check cumulative socket spacing and panel edge margins. Individual cutouts can fit while the last bezel overlaps a fixing.',
    record: 'Jack count, centers, bezel widths and mounting plate edge distances',
  }],
  ['convection-oven-heating-elements', {
    anchor: 'parameter-example',
    check: 'Compare minimum inner ring clearance with the complete fan sweep. Offset studs can put the tube inside the blade path.',
    record: 'Blade radius, ring inner limits and mounting center offsets',
  }],
  ['u-shaped-tubular-heating-elements', {
    anchor: 'tempco-u-shaped-bend',
    check: 'Confirm the permitted forming method before ordering straight stock. A tight return can damage the sheath or internal insulation.',
    record: 'Tube diameter, bend datum, active zone and supplier-approved forming radius',
  }],
  ['water-dispenser-heating-elements', {
    anchor: 'dispenser-three-draws',
    check: 'Compare refill mixing and heat recovery over consecutive draws. A single full tank test can hide the third-cup temperature drop.',
    record: 'Cup volume, time between draws and refill temperature at each draw',
  }],
  ['flexible-sheathed-thermocouples', {
    anchor: 'formed-thermocouple-centerline-and-developed-length',
    check: 'Specify bend tangencies as well as end offsets. Changing the radius alters developed length and the remaining straight sections.',
    record: 'Formed centerline drawing with tangent points and transition keep-out length',
  }],
  ['pizza-oven-thermocouples', {
    anchor: 'parameter-example',
    check: 'Locate the junction from the new baking surface. Matching the old stem depth can leave more stone between the sensor and the product.',
    record: 'Stone thickness change and section showing the deck sensing plane',
  }],
  ['high-temperature-thermocouple-wire', {
    anchor: 'high-temperature-wire-model-and-insulation-limit',
    check: 'Verify conductor life and insulation suitability independently. A tighter braid cannot establish the oxidation life of a finer wire.',
    record: 'Bare conductor diameter, exposure hours, atmosphere and insulation grade',
  }],
  ['ice-maker-heating-elements', {
    anchor: 'parameter-example',
    check: 'Compare actual on-time per release. A delayed termination signal can raise energy per harvest despite unchanged heater power.',
    record: 'Release time, cutoff signal and measured energy across successive harvests',
  }],
  ['water-bath-heating-elements', {
    anchor: 'bath-sample-recovery',
    check: 'Include sample containers and racks in the thermal load. Sizing for the liquid samples alone can understate recovery time.',
    record: 'Sample and rack heat capacities, initial temperatures and allowed recovery band',
  }],
  ['pizza-oven-heating-elements', {
    anchor: 'parameter-example',
    check: 'Compare top and deck circuits individually. Moving power between banks can alter browning even with the original total rating.',
    record: 'Upper and lower bank wattages, switching sequence and distance to the product',
  }],
  ['vacuum-chamber-thermocouples', {
    anchor: 'parameter-example',
    check: 'Check both travel limits and the return path. A service loop can pull on the feedthrough at one end and snag at the other.',
    record: 'Moving stage extremes, cable anchor points and allowable flex radius',
  }],
  ['retort-thermocouples', {
    anchor: 'retort-sample-time',
    check: 'Align timestamps before judging probe agreement. During a rapid ramp a small logging delay can look like a calibration error.',
    record: 'Synchronized channel records, sampling offsets and local ramp rate',
  }],
  ['platinum-thermocouple-wire', {
    anchor: 'noble-wire-cut-list',
    check: 'Count each alloy leg separately with its own termination allowance. Ordering by assembled length alone can leave one spool short.',
    record: 'Pair count, leg cut lengths, alloy designations and joining allowances',
  }],
  ['air-handler-heating-elements', {
    anchor: 'ahu-mixed-air-duty',
    check: 'Compare the heating duty at maximum outdoor air admission. A return-air test can understate the cold mixed-air load.',
    record: 'Simultaneous outdoor and return flows, temperatures and discharge requirement',
  }],
  ['curing-tank-heaters', {
    anchor: 'curing-tank-water-recovery',
    check: 'Reserve power for holding losses before calculating recovery. A cold top-up can use the entire gap between curing cycles.',
    record: 'Added water mass and temperature, measured holding load and next cycle time',
  }],
  ['steam-generator-heating-elements', {
    anchor: 'generator-enthalpy-duty',
    check: 'Include cold feed heating before vaporization. A bank rated with preheated water may miss the winter steam rate.',
    record: 'Minimum feed temperature, steam pressure basis, blowdown and delivery rate',
  }],
  ['ceramic-sheathed-thermocouples', {
    anchor: 'ceramic-thermocouple-support-and-passage',
    check: 'Check the narrowest support and any collars along the full route. A long rigid ceramic sheath can fracture if forced past misalignment.',
    record: 'Support bore sizes, center offsets and largest ceramic section',
  }],
  ['stranded-thermocouple-wire', {
    anchor: 'stranded-thermocouple-strand-count',
    check: 'Distinguish strand count and individual diameter from total metal area. Treating the strand bundle as solid can misstate loop resistance.',
    record: 'Strand construction, conductor resistance per length and finished cable diameter',
  }],
  ['high-pressure-thermocouples', {
    anchor: 'high-pressure-thermocouple-seal-test-basis',
    check: 'Require pressure-boundary review of the complete seal at temperature. Matching the pipe thread cannot establish pressure retention.',
    record: 'Pressure-boundary assembly drawing, applicable test procedure and acceptance criteria',
  }],
  ['washdown-unit-heaters', {
    anchor: 'washdown-unit-heater-mounting-and-cleaning',
    check: 'Confirm permitted mounting orientations for the exact model. Rotation can change drainage, airflow and exposure of electrical entries.',
    record: 'Approved orientation drawing, discharge path and washdown directions',
  }],
  ['stock-tank-heating-elements', {
    anchor: 'parameter-example',
    check: 'Set the low-level safeguard against the highest active point. A nominally full tank can lose cover between refills.',
    record: 'Mount height, lowest expected waterline and independent low-level protection',
  }],
  ['ultrasonic-cleaner-heating-elements', {
    anchor: 'parameter-example',
    check: 'Verify a continuous mounting area between transducers. Bonding over a transducer or weld can create poor heat transfer.',
    record: 'Underside layout showing transducer footprints, welds and available flat area',
  }],
  ['dc-cartridge-heaters', {
    anchor: 'dc-cartridge-cable-loss',
    check: 'Check voltage at the cartridge terminals during peak load. Cable and return losses can leave the heater below its rated output.',
    record: 'Source regulation, full circuit resistance and loaded cartridge terminal voltage',
  }],
  ['electric-smoker-heating-elements', {
    anchor: 'electric-smoker-element-drawing',
    check: 'Identify the approved assembly from the equipment revision. A matching shape or cold resistance cannot establish a safe electrical match.',
    record: 'Smoker data plate, serial range, parts diagram and mounting photos',
  }],
  ['stainless-steel-immersion-heaters', {
    anchor: 'stainless-chloride-concentration',
    check: 'Compare water chemistry at the heated surface with the incoming sample. Evaporation and deposits can concentrate corrosive species.',
    record: 'Operating water analysis, cleaning chemicals and photographs of pit locations',
  }],
  ['shielded-thermocouple-wire', {
    anchor: 'kx-cable-shield-at-connector',
    check: 'Trace shield continuity independently of the thermocouple contacts. Two signal pins alone provide no dedicated shield path.',
    record: 'Connector shell design, drain wire termination and grounding plan',
  }],
  ['kiln-heating-elements', {
    anchor: 'kiln-series-power',
    check: 'Compare hot resistance in each series position. At common current the higher resistance element dissipates more power.',
    record: 'Individual hot element readings or zone power split during the same firing stage',
  }],
  ['fast-response-thermocouples', {
    anchor: 'omega-fast-thermocouple-time-constant',
    check: 'Define the acceptable residual error before comparing response times. One time constant leaves a substantial part of the step unresolved.',
    record: 'Step amplitude, allowed residual error and response test conditions',
  }],
  ['immersion-thermocouples', {
    anchor: 'immersion-thermocouple-level-window',
    check: 'Check the lowest and highest levels against separate immersion and transition limits. More reach can put the cable joint in the splash zone.',
    record: 'Liquid extremes, splash height and distances to the junction and first seal',
  }],
  ['incoloy-tubular-heating-elements', {
    anchor: 'incoloy-heater-replacement-diameter',
    check: 'Compare heated circumference times active length. A smaller diameter needs more active length to maintain the same surface loading at equal power.',
    record: 'Comparison of original and proposed heated areas at the specified duty',
  }],
  ['multipair-thermocouple-extension-cable', {
    anchor: 'multipair-cable-duplex-spares',
    check: 'Count every independently wired junction. A spare pair covers one circuit and may not cover a complete duplex assembly.',
    record: 'Junction count, spare policy and pair-to-terminal schedule',
  }],
  ['chemical-immersion-heaters', {
    anchor: 'chemical-heater-cleaning-cycle',
    check: 'Verify the cleaning solution separately from the process fluid. A compatible process sheath may be attacked during a hot cleaning soak.',
    record: 'Cleaning concentration, temperature, duration and whether the heater remains energized',
  }],
  ['high-temperature-cartridge-heaters', {
    anchor: 'hot-cartridge-cross-hole',
    check: 'Locate each cross-hole under the winding. A short unsupported region can overheat even if the rest of the bore fits well.',
    record: 'Axial map of bore interruptions and proposed unheated sections',
  }],
  ['flexible-tubular-heaters', {
    anchor: 'formed-tube-centerline',
    check: 'Allow for the bend arc between tangent points. Adding the outside legs directly can leave the formed heater ends misplaced.',
    record: 'Straight tangent lengths, bend radii and required terminal orientation',
  }],
  ['type-j-thermocouple-wire', {
    anchor: 'type-j-wire-replacement-fit',
    check: 'Verify Type J conductor grades and polarity independently of wire size. Matching gauge cannot establish the correct thermoelectric output.',
    record: 'Positive and negative conductor identification, grade and splice temperature',
  }],
  ['soldering-iron-heating-elements', {
    anchor: 'hakko-heating-element-parts-reference',
    check: 'Match the handpiece revision and sensor circuit together. Similar cores can use different feedback signals or pin assignments.',
    record: 'Station and handle codes, heater rating and connector pin functions',
  }],
  ['ceramic-heating-element-insulators', {
    anchor: 'parameter-example',
    check: 'Compare the tightest ceramic passage with the largest wire at service conditions. A tight guide can restrain the winding during expansion.',
    record: 'Minimum passage after firing and free travel at peak element temperature',
  }],
  ['industrial-inline-water-heaters', {
    anchor: 'inline-water-mixed-inlet',
    check: 'Use the mixed stream at the heater inlet. Return temperature alone can understate the load during a cold makeup surge.',
    record: 'Simultaneous makeup and return temperatures and mass flows',
  }],
  ['inconel-thermocouples', {
    anchor: 'inconel-600-material-identity-and-probe-temperature',
    check: 'Identify the conductors separately from the sheath. The same outer alloy can enclose a different thermocouple pair.',
    record: 'Separate sheath and braid callouts, tip-to-transition length and hot zone beyond the mounting face',
  }],
  ['low-density-cartridge-heaters', {
    anchor: 'low-density-cartridge-cold-ends',
    check: 'Compare watts over the remaining heated length. Extending cold ends at fixed total length and power increases surface loading.',
    record: 'Body diameter, total length, cold lengths at each end and operating watts',
  }],
  ['type-k-thermocouple-wire', {
    anchor: 'kx-extension-loop-resistance',
    check: 'Check the meter’s permitted source resistance for the complete loop. The probe and terminations can use part of the cable allowance.',
    record: 'Input resistance limit for the source, probe resistance and KX loop resistance per length',
  }],
  ['type-t-thermocouple-wire', {
    anchor: 'tx-route-limits',
    check: 'Check the declared thermoelectric tolerance interval as well as the jacket rating. A flexible cold-rated jacket cannot establish TX accuracy.',
    record: 'Minimum conductor temperature, splice locations and applicable cable tolerance interval',
  }],
  ['type-n-thermocouple-wire', {
    anchor: 'type-n-probe-existing-cable',
    check: 'Match the extension circuit to Type N from probe to instrument. Retained KX cable can introduce an error across a temperature gradient.',
    record: 'Proposed splice locations and identification of any retained conductors',
  }],
  ['inline-duct-heaters', {
    anchor: 'inline-duct-heater-replacement-space',
    check: 'Add both adapters at their installed lengths. Nominal duct opening length may leave no room for flange joints or removal.',
    record: 'Available face-to-face length and installed adapter and joint dimensions',
  }],
  ['finned-ceramic-strip-heaters', {
    anchor: 'finned-ceramic-strip-velocity',
    check: 'Review local velocity along the fin bank. Air bypass at one end can leave part of the strip without adequate cooling.',
    record: 'Velocity profile at the strip, end gaps and nearest upstream obstruction',
  }],
  ['stainless-steel-tubular-heaters', {
    anchor: 'tempco-tubular-stainless-sheath',
    check: 'Verify the complete element’s allowable sheath temperature for the medium. A change to 316 alone does not establish a higher rating.',
    record: 'Proposed grade, local heat transfer conditions and limiting sheath temperature',
  }],
  ['cartridge-heaters-with-controllers', {
    anchor: 'cartridge-heater-zone-count',
    check: 'Group only heaters that can share a measurement and control action. A common sensor can miss a locally unloaded cartridge.',
    record: 'Zone map with branch loads, separate protection and a list of existing parts versus parts to quote',
  }],
  ['type-s-thermocouple-compensating-wire', {
    anchor: 'type-s-transition-limit',
    check: 'Check the compensation grade’s permitted junction temperature at the head. Hot terminals can take the transition outside its qualified range.',
    record: 'Cable grade data showing the permitted compensation interval at the hot end',
  }],
  ['ring-heaters', {
    anchor: 'ring-heater-bolt-clearance',
    check: 'Check the washer outline against the inner and outer ring edges. An offset fastening hole can leave one side unsupported.',
    record: 'Bolt circle, hole clearance, washer diameter and usable annular width',
  }],
  ['immersion-cartridge-heaters', {
    anchor: 'immersion-cartridge-cover',
    check: 'Confirm coverage of the entire active length at minimum fill. A submerged tip can conceal a dry section near the mounting end.',
    record: 'Mount angle, heated boundaries and lowest liquid line at the cartridge',
  }],
  ['type-e-thermocouple-wire', {
    anchor: 'type-e-extension-wire-red-white',
    check: 'Identify the marking convention before assigning polarity. Mixing IEC and ANSI color conventions can reverse an extension pair.',
    record: 'Cable standard, jacket legend and terminal polarity at both ends',
  }],
  ['ptfe-flanged-immersion-heaters', {
    anchor: 'ptfe-flange-lined-nozzle',
    check: 'Check the lined bore after fabrication. A nominal nozzle size can hide a restriction that damages the PTFE during insertion.',
    record: 'As-lined minimum opening, entry radius and protected bundle dimensions',
  }],
  ['armored-thermocouples', {
    anchor: 'armor-travel-coverage',
    check: 'Check the first unsupported bend beyond the armor. A stiff replacement can move repeated flexing to the cable joint.',
    record: 'Armor termination detail, clamp spacing and moving lead path',
  }],
  ['drum-base-heaters', {
    anchor: 'drum-base-heater-platen-and-overall-envelope',
    check: 'Include controls and the power exit in the floor plan. A drum that fits the bay may still block handling or cable access.',
    record: 'Bay width and depth, base projections and drum loading route',
  }],
  ['type-c-thermocouple-wire', {
    anchor: 'type-c-wire-alloy-and-hot-zone',
    check: 'Verify each alloy and its polarity against the lot documents. Two tungsten-rhenium spools can have the wrong pairing.',
    record: 'Alloy composition, lot numbers and polarity records for both reels',
  }],
  ['pcb-thermocouple-connectors', {
    anchor: 'pcb-connector-cold-junction-location',
    check: 'Compare socket and compensation sensor temperatures under board load. Heat from a regulator can bias the reference junction.',
    record: 'Board layout and temperature differences across the socket and reference sensor',
  }],
  ['cast-barrel-extrusion-heaters', {
    anchor: 'extruder-barrel-zone-sensor-pocket',
    check: 'Locate the pocket from a fixed barrel shoulder. Centering a wider casting can shift the bore away from the existing sensor.',
    record: 'Shoulder datum, upstream edge, pocket offset, permitted window, angle and depth',
  }],
  ['thermostatic-silicone-pad-heaters', {
    anchor: 'thermostat-pad-cycle-range',
    check: 'Check the hottest and coldest plate points through a complete thermostat cycle. A local cutout setting cannot guarantee the entire plate band.',
    record: 'Trip and reset limits, thermostat position and loaded plate temperature map',
  }],
  ['thermocouple-selector-switches', {
    anchor: 'thermocouple-selector-switch-channel-mapping',
    check: 'Allow for manual switching and meter settling. A selector can leave other channels unobserved during a critical event.',
    record: 'Maximum time per round, switching and recording time per point, meter settling time and independent alarm needs',
  }],
  ['ceramic-plate-heaters', {
    anchor: 'parameter-example',
    check: 'Compare heat input with the supported contact footprint. Average loading over the plate can conceal a hot unsupported region.',
    record: 'Contact and cutout drawing with clamp locations and surface temperature readings',
  }],
  ['thermocouple-signal-conditioners', {
    anchor: 'thermocouple-conditioner-plc-scaling',
    check: 'Compare both endpoint mappings before replacing the conditioner. A correct current can display the wrong temperature under a different PLC span.',
    record: 'Conditioner output limits, PLC raw counts and engineering units at both endpoints',
  }],
  ['bayonet-tank-heaters', {
    anchor: 'bayonet-tip-and-removal',
    check: 'Verify that an intact closed pocket retains the liquid independently of the insert. Confirm the approved isolation procedure before planning removal.',
    record: 'Section showing the pressure boundary, retaining hardware and maintenance instructions',
  }],
  ['mineral-insulated-thermocouple-cables', {
    anchor: 'mi-cable-cut-yield',
    check: 'Deduct unusable ends and processing losses before rounding down to whole leads. A nominal coil length can overstate yield.',
    record: 'Usable continuous stock lengths, cut allowance and termination loss per lead',
  }],
  ['composite-repair-heating-blankets', {
    anchor: 'composite-curing-blanket-heated-area-and-seal',
    check: 'Locate the active perimeter against the approved cure area. A blanket can cover the patch while leaving its edges beneath cold margins.',
    record: 'Repair boundary, required heated overlap and edge thermocouple plan',
  }],
  ['thermocouple-multiplexers', {
    anchor: 'thermocouple-multiplexer-channel-and-scan',
    check: 'Include channel settling and conversion overhead in the full scan. A fast switching rate alone cannot guarantee fresh readings on every channel.',
    record: 'Readout model, maximum time difference across channels and scan breakdown including settling, conversion and transfer',
  }],
  ['dc-immersion-heaters', {
    anchor: 'dc-immersion-heater-relay-input-and-load',
    check: 'Check loaded voltage at the immersed element and source current limit. A nominally correct supply can sag enough to slow recovery.',
    record: 'Loaded supply and heater voltages, return path and source current limit',
  }],
  ['fan-assisted-inline-duct-heaters', {
    anchor: 'fan-heater-filter-pressure',
    check: 'Compare the fan operating point at the loaded filter pressure drop with minimum heater airflow. Free-air delivery can overstate the margin.',
    record: 'Dirty-filter pressure loss, fan curve and airflow measurement uncertainty',
  }],
  ['uhv-loop-thermocouple-feedthroughs', {
    anchor: 'uhv-pressure-rise',
    check: 'Separate gas release from leakage before replacing a flange. A pressure rise alone cannot locate the source.',
    record: 'Bake history, isolated volume, pressure trace and localized leak test record',
  }],
  ['high-temperature-thermocouple-connectors', {
    anchor: 'high-temperature-connector-mating-half-and-cable-limits',
    check: 'Check both mating halves, terminations and cable insulation. A ceramic body does not raise the temperature limit of the retained parts.',
    record: 'Component ratings and local temperature at the plug, socket and cable entry',
  }],
  ['ptc-air-heating-elements', {
    anchor: 'ptc-core-bypass-airflow',
    check: 'Estimate airflow through the core separately from bypass flow. A high fan rating can conceal poor cooling of the PTC assembly.',
    record: 'Core pressure drop, bypass openings and measured flow split at the installed fan speed',
  }],
]);

export function orderFields(product) {
  const { record } = orderChecks.get(product.id);
  return [...product.specs, record];
}
