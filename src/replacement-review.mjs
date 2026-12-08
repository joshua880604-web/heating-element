// Inquiry prompts describe information to obtain, not product ratings or approvals.
export const replacementChecklists = [
  {
    id: 'replacement-fitting-checklist',
    title: 'Compression Fitting Replacement Checklist',
    products: ['compression-fitting-thermocouples'],
    intro: 'Keep the sheath gripping size and equipment-side thread separate. Identify which existing components must remain in place.',
    rows: [
      ['Original parts', 'Existing probe and fitting references, markings or photos; state whether the body, nut or ferrule must be retained.'],
      ['Two interfaces', 'Actual probe outside diameter and tolerance; full process-thread designation and mating-port drawing.'],
      ['Installed position', 'Seated reference-to-tip length, straight gripping length, sealing face, nozzle or wall dimensions and removal space.'],
      ['Service', 'Medium, normal and peak temperature, pressure where applicable, adjustment need and required verification records.'],
    ],
    prompt: 'Compression fitting replacement\nOriginal probe/fitting reference and retained parts:\nProbe diameter and tolerance:\nComplete equipment-port thread and sealing face:\nSeated reference-to-tip length and gripping position:\nMedium, temperature, pressure if applicable and adjustment need:\nDrawings, photos and details still to confirm:',
    guide: ['/guides/thermocouple-compression-fitting-size/#probe-size-versus-process-thread', 'Separate probe diameter from process thread'],
  },
  {
    id: 'replacement-input-checklist',
    title: 'Sensor and Controller Input Replacement Checklist',
    products: ['rtd', 'pid-temperature-controllers'],
    intro: 'Use the actual sensor designation and installed instrument version. A shared connector, wire count or product-family title does not establish electrical compatibility.',
    rows: [
      ['Original identification', 'Sensor markings, equipment and controller or input-module order code, and the applicable terminal diagram.'],
      ['Sensor and input', 'Specified thermocouple type or RTD curve, actual supported input mode, lead assignments and any transmitter output and span.'],
      ['Physical installation', 'Probe diameter, installed depth from the seating reference, thread or mounting, lead length and connector pinout.'],
      ['Observed issue', 'Displayed fault or reading, when it occurs, recent sensor or wiring changes, and any documented checks already performed.'],
    ],
    prompt: 'Sensor/controller replacement\nOriginal sensor marking and controller/input-module order code:\nSupported input mode and terminal diagram:\nSensor type/curve, wire assignments and transmitter output if fitted:\nProbe dimensions, seated insertion depth, mount and connector:\nObserved issue, when it occurs and recent changes:\nDrawings, photos and details still to confirm:',
    guide: ['/guides/thermocouple-vs-rtd/#pt100-replacement-thermocouple-input', 'Check Pt100 and thermocouple input compatibility'],
  },
  {
    id: 'replacement-heater-checklist',
    title: 'Heater Replacement and No-Heat Checklist',
    products: ['tubular-heaters', 'flanged-immersion', 'screw-plug-immersion'],
    intro: 'Identify the element, branch or complete bank covered by each rating and reading. Include existing records; measurements require the equipment service procedure.',
    rows: [
      ['Identification and circuit', 'Original part or drawing revision, nameplate photo, wiring diagram, phase and separately controlled zones.'],
      ['Rating and existing checks', 'Voltage and watts for the same identified circuit; numerical cold-resistance readings, tested terminal pairs and measurement temperature if available.'],
      ['Installation and duty', 'Body or bundle dimensions, mount, active and cold lengths, installed depth, withdrawal space, medium and operating temperature. For liquid service, include lowest and highest levels and terminal-side exposure.'],
      ['Observed issue', 'Whole unit or one group not heating, controller demand and fault indication, timing, recent changes and any existing operating or insulation-test records.'],
    ],
    prompt: 'Heater replacement/no-heat review\nOriginal part/drawing reference and nameplate:\nWiring diagram, phase and affected element/branch/zone:\nVoltage and watts for that same circuit:\nExisting cold-resistance reading, tested terminals and temperature:\nMount, dimensions, active/cold lengths and removal space:\nFor liquid service: lowest/highest levels and terminal-side exposure:\nMedium, operating temperature, observed issue and recent changes:\nExisting service records, photos and details still to confirm:',
    guide: ['/guides/heating-element-resistance/#heater-continuity-but-no-heat', 'Check continuity without assuming every branch heats'],
  },
  {
    id: 'replacement-threaded-probe-checklist',
    title: 'Threaded Thermocouple and RTD Replacement Checklist',
    products: ['threaded-thermocouple', 'threaded-rtd-probes'],
    intro: 'Identify the process mount and electrical connection separately. State whether the assembly has a fixed thread or an adjustable fitting, then locate the measuring tip from the installed reference.',
    rows: [
      ['Original assembly', 'Original probe and equipment reference, markings and drawing revision; fixed threaded body or adjustable fitting, and which parts must be retained.'],
      ['Process connection', 'Full thread designation, pitch, usable engagement, sealing face and mating-port drawing. Connector coupling details do not define this interface.'],
      ['Installed measuring point', 'Sheath diameter, seated reference-to-tip length, nozzle or wall stack, required sensing position and space for tightening, wiring and removal.'],
      ['Electrical connection', 'Thermocouple type or RTD curve and wire mode, actual instrument input or transmitter output, connector reference and keying, contact count, male/female halves and pinout with viewing direction.'],
      ['Service and existing issue', 'Medium, operating temperatures and pressure where applicable, cable/connector exposure, observed fault and documented checks already available.'],
    ],
    prompt: 'Threaded probe replacement\nOriginal probe/equipment reference and drawing revision:\nFixed thread or adjustable fitting; retained parts:\nComplete process thread, sealing face and mating port:\nSheath diameter, installed reference-to-tip length and wall/nozzle stack:\nRequired sensing position and installation/removal clearance:\nSensor type/curve, wire mode and actual instrument input/output:\nConnector reference, keying, mating halves and pinout viewing direction:\nMedium, temperatures, pressure if applicable and connector exposure:\nObserved issue, existing records and details still to confirm:',
    guide: ['/guides/thermocouple-vs-rtd/#identify-three-wire-replacement-probe', 'Identify the sensor type and actual instrument input'],
  },
  {
    id: 'replacement-cartridge-checklist',
    title: 'Cartridge Heater Bore-Fit Replacement Checklist',
    products: ['cartridge-heaters'],
    intro: 'For a cartridge installed in a tool bore, identify the heater and bore as two separately specified parts. State a different mounting or construction if applicable. Compare diameter limits in consistent units at a common reference temperature. Use approved part limits and clean bore measurements; a damaged old heater is not the dimensional specification for its replacement. Mark inaccessible dimensions as unverified.',
    rows: [
      ['Original heater and circuit', 'Original part or drawing revision, voltage and watts per cartridge, heater count and connection in each zone. Include existing cold-resistance readings only with tested terminals and measurement temperature.'],
      ['Bore and heater diameters', 'Finished bore limits, usable depth, surface condition and measurements along the bore; actual heater outside-diameter limits, units and the applicable reference temperature. Distinguish nominal sizes, drawing limits and measured values.'],
      ['Length and heating zone', 'Overall body length, installed insertion and the first and last heated points from the bore-mouth reference. Locate cold sections, the sensing point if fitted and the lead transition.'],
      ['Removal and lead access', 'Blind or through bore, retainers, available straight withdrawal travel and gripping-tool space. Give lead exit direction, connector and bend clearance.'],
      ['Tool and operating duty', 'Tool material, normal and peak temperature, operating cycle, heating target and sensor location. Identify changes from the original installation and any acceptance records required.'],
    ],
    prompt: 'Cartridge heater bore-fit replacement\nOriginal part/drawing revision, voltage and watts per cartridge:\nHeater count, zone connection and existing electrical records:\nFinished bore limits, units, condition, usable depth and measurement temperature:\nActual heater diameter limits, units and reference temperature:\nBody length, installed insertion, active/cold sections and common reference:\nBlind/through bore, retainers and straight withdrawal/tool space:\nLead exit, connector, sensor if fitted and routing clearance:\nTool material, temperatures, operating duty and changes from the original:\nPhotos, drawings and dimensions still to confirm:',
    guide: ['/guides/choose-a-heating-element/#cartridge-heater-bore-and-diameter-tolerance-stack', 'Compare bore and heater diameter limits before specifying the fit'],
  },
];

export const replacementProductRoutes = [
  {
    id: 'compression-fitting-thermocouples',
    guide: ['thermocouple-compression-fitting-size', 'probe-size-versus-process-thread', 'Does a quarter-inch fitting fit a 6 mm probe?'],
    question: ['Does a quarter-inch compression fitting fit a 6 mm thermocouple probe?', 'Check which interface the quarter-inch dimension describes. A 1/4 NPT process connection can be separate from a 6 mm probe gripping size. A quarter-inch probe is nominally 6.35 mm. Confirm the actual sheath, ferrule and mating-port drawing before reusing a fitting.'],
  },
  {
    id: 'rtd',
    replaceGuide: 'thermocouple-vs-rtd',
    guide: ['thermocouple-vs-rtd', 'identify-three-wire-replacement-probe', 'Identify a three-wire replacement probe before ordering'],
    replaceQuestion: 'What should I check before connecting a replacement Pt100 to a PLC?',
    question: ['What should I check before connecting a replacement Pt100 to a PLC?', 'Confirm the actual input module and terminal diagram. A Pt100 requires a compatible RTD input with excitation, the correct curve and supported wire mode. It cannot connect directly to a thermocouple-only input. If a transmitter supplies a 4–20 mA input, match its output and temperature span. Check the installed probe dimensions separately.'],
  },
  {
    id: 'threaded-rtd-probes',
    replaceGuide: 'thermocouple-vs-rtd',
    guide: ['thermocouple-vs-rtd', 'pt100-replacement-thermocouple-input', 'Check the input before replacing a threaded sensor'],
  },
  {
    id: 'pid-temperature-controllers',
    replaceGuide: 'thermocouple-vs-rtd',
    guide: ['thermocouple-vs-rtd', 'pt100-replacement-thermocouple-input', 'Can a Pt100 connect to the installed thermocouple input?'],
    replaceQuestion: 'Can a PID controller work with both a thermocouple and an RTD?',
    question: ['Can a PID controller work with both a thermocouple and an RTD?', 'Check the complete order code and terminal diagram for the installed controller. Some inputs are configurable; other models use different input hardware. Confirm the supported thermocouple type or RTD curve and lead mode. Keep sensor input, controller supply and control output as separate selection fields.'],
  },
  {
    id: 'tubular-heaters',
    guide: ['heating-element-resistance', 'heater-continuity-but-no-heat', 'Why can a tubular heater have continuity but no heat?'],
    question: ['Does continuity at the terminals prove every tubular heater branch is working?', 'No. A connected bank can conduct through intact branches even when another element is open. Identify the circuit and compare isolated numerical cold-resistance readings with its specification. A conducting element still needs the correct power input during a heat demand; controller indication alone does not establish this.'],
  },
  {
    id: 'cartridge-heaters',
    guide: ['heating-element-resistance', 'heater-continuity-but-no-heat', 'Check the cartridge circuit when continuity is present but heating is poor'],
    question: ['What if a cartridge heater has continuity but the tool is not heating?', 'Verify which cartridge was measured and compare its isolated numerical resistance with the specified cold value. Have the actual supply and control duty checked under the equipment procedure. If power reaches the cartridge, review bore fit, active length, insertion and sensor position before attributing a low tool reading to an open heater.'],
  },
  {
    id: 'flanged-immersion',
    guide: ['heating-element-resistance', 'heater-continuity-but-no-heat', 'Check individual branches when a flanged heater bank still has continuity'],
    question: ['Can a flanged heater bank have continuity while one group stays cold?', 'Yes. Other elements or branches can retain a conducting path. Identify each bank, stage and terminal pair on the actual circuit drawing. Compare isolated branch readings with the specified cold resistance, and have supply and power-stage operation checked for the affected group. A whole-bank reading does not prove every element is intact.'],
  },
  {
    id: 'screw-plug-immersion',
    guide: ['heating-element-resistance', 'heater-continuity-but-no-heat', 'Why can an immersion heater have continuity but fail to heat the tank?'],
    question: ['Does a thermostat light and heater continuity prove that a screw plug heater is heating?', 'No. An indicator does not establish power reaching each heater circuit, and connected branches can mask an open element. Use the actual wiring diagram and specified service checks. If power is available but tank heating is poor, review control duty, liquid conditions, active-span submergence and deposits separately.'],
  },
];
