// Supplier documents explain evaluation inputs and control functions. They do
// not establish a HeatThermo pressure rating, allowable velocity or trip setting.
const wellSource = 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9510_en_co.pdf';
const heaterSource = 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pd495.ashx?rev=18bd86d3dfaf45cd8ce22c2804b958ba&hash=F84DB7E7CB1B6BCBBB116C58AE139B47';

export const wellAndFlowEvidence = [
  ['thermowells', [
    'Thermowell Flow Review: Convert the Actual Flow Before Checking the Stem',
    [
      'Page 4 of ', ['WIKA data sheet TW 95.10, August 2026', wellSource],
      ', separates thermowell geometry, material and flange rating from process flow and fluid density. Its optional ASME PTC 19.3 TW-2016 calculation addresses vortex-induced dynamic damage as well as static loading from lateral flow and process pressure. A flange pressure class alone does not supply an allowable flow velocity.',
    ], {
      anchor: 'thermowell-actual-flow-and-mechanical-review', sizingTool: 'wellFlowCases',
      answer: 'At 60 m³/h, reducing the pipe inside diameter from 100 to 80 mm increases the average velocity from 2.12 to 3.32 m/s, a 56.25% increase. Recheck the flow case even if the pump delivers the same volume and the tip position has not changed.',
      table: [
        ['Evaluation input', 'What to provide or calculate'],
        ['Full circular pipe', 'Use v = (Q / 3,600) / [π × (D / 2,000)²] with actual Q in m³/h and inside diameter D in mm. In this example Q / 3,600 = 0.01667 m³/s. At 100 mm the area is about 0.007854 m². At 80 mm it falls to 0.005027 m². Compare velocities before rounding.'],
        ['Flow units and reference conditions', 'State mass or volume flow and its units. For gas volume quoted at standard or normal conditions, include the reference temperature and absolute pressure and obtain the actual line-condition volume flow. A nominal pipe size does not supply its actual inside diameter.'],
        ['Installed stem and connection drawing', 'Identify the drawing revision, insertion and unsupported geometry, root and tip diameters, bore, stem profile, material and process connection. Show the nozzle and any proposed support. Do not replace the installed evaluation geometry with the exposed-tip projection alone.'],
        ['Fluid properties and operating cases', 'Give fluid composition, density and viscosity at the stated conditions, with the temperature, pressure and flow for each case to be evaluated. Include startup and operating ranges rather than a single normal-flow value. State any changes of fluid or operating duty.'],
        [['Does ASME PTC 19.3 TW cover this well?', 'https://www.asme.org/codes-standards/find-codes-standards/thermowells'], 'Check the construction first. ASME describes wells machined from bar stock. Pipe construction, welds along the shank or at the tip, and special surfaces such as spiral ridges fall outside that scope. A bar-stock well welded to a flange is a different case from a fabricated stem.'],
        [['Wake frequency calculation inputs, WIKA IN 00.15, pp. 1–2', 'https://www.wika.com/media/Technical-information/English/ds_in0015_en_co.pdf'], 'Ask for the drawing revision, calculation method and edition, process cases evaluated, and separate dynamic and static results. Review attachment details and vibration transmitted by the piping separately.'],
      ],
      selectionCase: 'After relining a pipe, use the finished inside diameter. Recheck near-wall setback and far-wall clearance on the revised section. If the well must be shortened, confirm where the active part of the probe will sit before releasing the drawing.',
      tableNote: 'This example uses actual line volume in a full circular pipe. Bulk velocity alone cannot establish local crossflow, allowable speed, wake frequency, fatigue life or pressure suitability. The ASME scope also excludes sensor thermal equilibrium. Verify temperature response independently.',
      links: [
        ['Locate the process face and probe seating face', '#thermowell-projection-and-probe-fit'],
        ['Separate well lagging from probe extension', '#thermowell-lagging-and-sensor-extension'],
        ['Review thermowell selection and flow-induced loading', '/guides/thermowell-selection-guide/#review-material-and-flow-conditions'],
      ],
    },
  ]],
  ['threaded-thermowells', [
    'Can a ½ in BSPT thermowell replace a ½ in NPT well if both measure 14 TPI?',
    [
      'The ', ['Swagelok Thread and End Connection Identification Guide, MS-13-77 Rev H', 'https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf'],
      ', pp. 13, 15, 17, 22, 26 and 28, shows why the pitch alone is ambiguous. At ½ in, all three examples below have 14 threads per inch. Even the two tapered forms can be difficult to distinguish without an optical comparator.',
    ], {
      anchor: 'threaded-well-seal-identification',
      answer: 'Do not interchange the two threads. Confirm the process port and its sealing detail first. Then match the separate instrument connection and the probe that slides through it.',
      table: [
        ['Male thread at nominal ½ in', 'Form', 'What to verify on the mating port'],
        ['NPT, ASME B1.20.1', 'Tapered, 60°', 'Confirm the matching NPT callout and approved sealing method. Record the position after assembly.'],
        ['BSPT, R ½, ISO 7-1', 'Tapered, 55°', 'Check the specified mating thread and thread-sealing arrangement. A 14 TPI gauge cannot distinguish this from ½ NPT.'],
        ['BSPP, G ½, ISO 228-1', 'Parallel, 55°', 'Locate the separate seal on the connection drawing. Confirm the seat geometry and the specified gasket, O-ring or other sealing detail.'],
      ],
      selectionCase: 'If an old tag says only “½ BSP”, request the port drawing and a view of the seal seat. On an isolated, removed part, a technician can compare diameters at two axial positions and check the thread profile. Resolve uncertain markings with the appropriate gauges before ordering.',
      tableNote: 'Never force a trial fit on the process port. Getting a few turns of engagement does not establish leak tightness or the pressure rating. A taper has no fixed shoulder datum unless the particular design provides one.',
      links: [['Compare pitches at other nominal sizes', '#pipe-thread-pitch'], ['Separate the process and instrument connections', '#threaded-thermowell-process-and-sensor-fit']],
    },
  ]],
  ['threaded-thermowells', [
    'Will the replacement probe slide into every well in the batch?',
    'A hypothetical 6.60 ±0.05 mm finished bore and a 6.00 ±0.05 mm probe give a minimum clearance of 6.55 − 6.05 = 0.50 mm and a maximum of 6.65 − 5.95 = 0.70 mm. Both are differences in diameter. A centered probe would have 0.25 to 0.35 mm per side.',
    {
      anchor: 'threaded-well-bore-limits', sizingTool: 'threadedBoreFit',
      answer: 'Compare the smallest usable bore with the largest probe over the full insertion path. Also check the largest bore against the smallest probe when response time matters.',
      selectionCase: 'Suppose a proposed replacement has a 6.50–6.60 mm sheath. In the same wells the clearance becomes −0.05 to +0.15 mm. One trial pair may slide together while another binds. Request actual limits for both parts before approving a common spare.',
      tableNote: 'These are illustrative dimensions. Positive clearance alone cannot establish full seating, spring preload or response time. Check bore straightness, deposits and any local enlargement of the probe tip. Do not enlarge a pressure-retaining well to make a probe fit.',
      links: [['Verify bore depth and the probe seat', '#threaded-thermowell-process-and-sensor-fit'], ['Check spring travel for an RTD insert', '/temperature-sensors/rtd/spring-loaded/#spring-rtd-depth-window']],
    },
  ]],
  ['sanitary-thermowells', [
    'Can a longer branch leave a hard-to-clean pocket around the stem?',
    [
      'For the illustrated connection in ', ['Endress+Hauser, Hygienic process connection types, SD03119T, January 2026, p. 5, Fig. 1', 'https://bdih-download.endress.com/file/49f0e5a5b0d26cea006b6d6465e58b93/SD03119TEN_0226-00.pdf'],
      ', measure branch length Lt from the process connection face to the pipe interior along the branch. Use the branch inside diameter Dt and the stem outside diameter dt within that branch. The main pipe diameter and the outside clamp diameter do not enter this calculation.',
    ], {
      anchor: 'sanitary-branch-cleanability', sizingTool: 'sanitaryBranch',
      answer: 'Yes. The tip may reach flowing product while the space around the stem remains difficult to clean. Compare the branch with the actual installation drawing before selecting a longer well.',
      table: [
        ['Drawing check', 'Example with Dt = 22 mm, dt = 10 mm and Lt = 15 mm'],
        ['Available space', 'Dt − dt = 12 mm. Use the full diameter difference in these expressions, even though the centered radial gap is only 6 mm.'],
        ['EHEDG instruction in this example', 'Lt ≤ Dt − dt gives a 12 mm limit. The 15 mm branch exceeds it by 3 mm.'],
        ['3-A instruction in this example', 'Lt ≤ 2 × (Dt − dt) gives a 24 mm limit. There are 9 mm left to that dimensional limit.'],
      ],
      selectionCase: 'If the project calls for the first instruction, lengthening the tip leaves the 3 mm deficit unchanged. Ask the hygienic design reviewer about a shorter branch or a flush connection. Recheck tip projection and opposite-wall clearance after changing the mounting face.',
      tableNote: 'These inequalities apply to the cited manufacturer’s illustrated geometry. Confirm which requirements apply to the specific assembly. A dimensional check cannot demonstrate EHEDG or 3-A compliance, drainability or effective cleaning in place. Review the installed slope, seal intrusion, surface condition and cleaning validation with the plant.',
      links: [['Check compressed gasket limits', '#sanitary-gasket-datum'], ['Match the clamp and seal drawing', '#wika-tw22-aseptic-seal-reference']],
    },
  ]],
  ['circulation-heaters', [
    'Circulation Heater Startup and Shutdown: Verify Flow, Process Control and Overtemperature Protection',
    [
      ['Chromalox PD495, September 2026, pages 7, 20 and 22–23', heaterSource],
      ', calls for minimum design flow before energizing, distinguishes process sensors from element overtemperature sensors, and requires commissioning checks before operation. These functions need an equipment-specific sequence: a pump command or a normal outlet-temperature display alone does not demonstrate the required flow through the heater.',
    ], {
      anchor: 'circulation-heater-flow-permissive-and-shutdown',
      table: [
        ['Operating stage or function', 'Requirement to resolve for the actual heater'],
        ['Before enabling heater power', 'Confirm commissioning is complete, the correct fluid path is established and the specified minimum design flow is present through the heater. PD495 requires flow and overtemperature protective devices to be tested before power is applied. For a liquid system, confirm filling and venting using the approved procedure.'],
        ['Process temperature control', 'The manual describes a thermocouple or RTD providing feedback from the process stream to its temperature controller. Identify the sensor location, target, range and power-control action. This control function is separate from the element overtemperature function.'],
        ['Element overtemperature protection', 'PD495 describes element-temperature sensors connected to a dedicated safety shutdown control system. Identify the supplied sensor, limit device and final power-disconnection action on the actual wiring diagram. An outlet sensor alone is not evidence that the heating-element temperature is within its limit.'],
        ['Reduced or lost flow', 'Page 20 calls for de-energizing or derating if the design flow is reduced or stopped. Use only the response permitted for the selected heater, medium and operating condition; do not interpret “derating” as permission to continue heating at zero flow. Obtain the actual flow threshold, detection method, response time and reset conditions.'],
        ['Normal shutdown and residual heat', 'Page 7 requires residual heat removal before flow is eliminated. Define the power-off sequence and any continued circulation or other approved cooling provision. Obtain the actual temperature endpoint and operating conditions; the manual does not establish a universal pump run-on time for every circulation heater.'],
        ['Commissioning record and replacement', 'Record the tested flow permissive, process-controller response, overtemperature trip and reset, and the shutdown sequence against the approved unit and control drawings. Recheck compatibility when changing the heater, fluid, pump, sensors or control system. Do not assume a replacement heater includes the complete protection system.'],
      ],
      tableNote: 'This is a specification and commissioning review based on the cited Chromalox equipment manual, not a wiring diagram or a HeatThermo trip-setting schedule. Establish minimum flow, permitted power, sensor locations, interlock logic, reset behavior and cooling requirements for the actual assembly. Hazardous-area requirements in the manual apply only to the identified installation and approvals.',
      links: [
        ['Check power at the actual flow and temperature rise', '#circulation-heater-flow-and-power'],
        ['Match the full order number and separate temperature limits', '#circulation-heater-order-and-temperature-boundaries'],
        ['Review oil viscosity and minimum flow for an oil loop', '/heating-elements/circulation-heaters/inline-oil/'],
      ],
    },
  ]],
];
