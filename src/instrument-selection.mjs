// Catalog sources, assumptions and exclusions are documented in docs/instrument-selection.md.
export const instrumentExamples = new Map([
  ['handheld-infrared-pyrometers', {
    title: 'Can a 12-to-1 pyrometer isolate a 90 mm target from 900 mm away?',
    intro: 'Allow 5 mm for lateral aiming error on a flat target viewed straight on. That leaves an 80 mm maximum spot diameter even before reserving an extra edge margin. Compare the nominal distance ratio with the Fluke 62 MAX+ optical diagram at the same distance.',
    table: [
      ['Method', 'Spot', 'Edge margin'],
      ['Ratio alone', '75 mm', '+2.5 mm'],
      ['62 MAX+ chart', '85 mm', '−2.5 mm'],
    ],
    caseText: 'The ratio suggests the spot fits. The diagram puts 2.5 mm of the spot beyond the edge at the worst aim point. The chart defines the spot at 90% energy. Even a spot that just fits can pick up some background radiation.',
    next: 'Use the chart diameter for the actual distance. Enter zero in the chart field for a rough ratio estimate. If the safe viewing position is fixed, request optics for the available target width and send a photo showing nearby hot or reflective surfaces.',
    source: ['Fluke 62 MAX and 62 MAX+ manual, optical diagrams 12 and 13', 'https://media.fluke.com/a42b0cde-da13-4ce6-bd64-b10800c21180_original%20file.pdf'],
    tool: 'pyrometerTarget',
    presets: [
      ['Ratio estimate', {distance: 900, ratio: 12, target: 90, offset: 5, chart: 0}],
      ['62 MAX+ chart', {distance: 900, ratio: 12, target: 90, offset: 5, chart: 85}],
    ],
  }],
  ['industrial-digital-thermometers', {
    title: 'Can the same digital thermometer cover a warmer cleaning cycle?',
    intro: 'A line normally runs between −40 and +50 °C. Cleaning raises the upper check point to +60 °C. The buyer allows ±0.50 °C for the instrument alone. Both bands fit Reotemp DT range code 2, which displays tenths of a degree.',
    table: [
      ['Band (°C)', 'Worst limit', 'Reserve'],
      ['−40 to +50', '±0.50 °C', '0.00 °C'],
      ['−40 to +60', '±0.52 °C', '−0.02 °C'],
    ],
    caseText: 'Use the endpoint farthest from zero in the standard DT formula. The original band just uses the allowance. At 60 °C the limit becomes 0.40 + 0.002 × 60 = 0.52 °C. The extra display digit cannot recover the missing 0.02 °C.',
    next: 'Identify which cleaning temperatures require a recorded acceptance decision and which require survival only. Specify both ranges, the permitted error at each check and the hottest conditions at the display housing.',
    source: ['Reotemp DT range codes and accuracy, TRC-0420', 'https://reotemp.com/wp-content/uploads/2020/04/RTD-Digital-Thermometer-TRC-0420.pdf'],
    tool: 'dtBand',
    presets: [
      ['Production only', {low: -40, high: 50, budget: 0.5}],
      ['Include cleaning', {low: -40, high: 60, budget: 0.5}],
    ],
  }],
  ['panel-mount-thermometers', {
    title: 'Will the plug still fit when the cabinet and meter tolerances stack up?',
    intro: 'A replacement panel meter clears a wiring duct on the nominal drawing. Check the shallowest cabinet against the largest installed projections. In this example the cable needs 22 mm behind the mated plug in either case.',
    table: [
      ['Dimensions', 'Available', 'Required'],
      ['Nominal', '97 mm', '94 mm'],
      ['Worst case', '95 mm', '96.5 mm'],
    ],
    caseText: 'The 58 mm case and 14 mm plug leave 3 mm spare at nominal depth. With a 59 mm case and 15.5 mm plug, the assembly is 1.5 mm too deep at the minimum cabinet dimension. Count only the plug projection beyond the case. A recessed socket can otherwise be counted twice.',
    next: 'Request a side view from the rear panel face with the mating part number, maximum projections and minimum cable bend envelope. Check the space needed to release the latch and withdraw the plug before approving a substitute.',
    source: ['ASME Y14.5 dimensioning and tolerancing', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    tool: 'panelDepth',
    presets: [
      ['Nominal drawing', {space: 97, body: 58, plug: 14, route: 22}],
      ['Tolerance extremes', {space: 95, body: 59, plug: 15.5, route: 22}],
    ],
  }],
  ['reference-thermometers', {
    title: 'Does the calibration correction change a borderline acceptance decision?',
    intro: 'The reference shows 99.96 °C. Its certificate specifies a correction of +0.04 °C at this point, giving 100.00 °C after correction. Assume a ±0.25 °C tolerance and 0.05 °C expanded uncertainty for the complete comparison.',
    table: [
      ['Test reading', 'Error', 'Error magnitude + U'],
      ['100.20 °C', '+0.20 °C', '0.25 °C'],
      ['100.21 °C', '+0.21 °C', '0.26 °C'],
    ],
    caseText: 'Under the agreed inclusive rule, the first reading is exactly on the acceptance boundary. Using the raw reference would give 0.24 °C error and a guarded result of 0.29 °C, reversing that decision. The second reading needs review under this rule even after correction.',
    next: 'Confirm whether the certificate reports a correction to add or an indication error to subtract. Record the probe and readout IDs, correction status, coverage factor and agreed rule. Enter zero correction if the readout has already applied it.',
    source: ['Global ACI guidance on guard bands and conformity decisions', 'https://sys.global-aci.org/uploads/documents/TECH-1-002(G)_Guidelines_on_Decision_Rules_and_Statements_of_Conformity_v1_0.pdf'],
    tool: 'referenceDecision',
    presets: [
      ['At the boundary', {reference: 99.96, correction: 0.04, reading: 100.2, uncertainty: 0.05, tolerance: 0.25}],
      ['0.01 °C higher', {reference: 99.96, correction: 0.04, reading: 100.21, uncertainty: 0.05, tolerance: 0.25}],
    ],
  }],
  ['remote-reading-digital-thermometers', {
    title: 'Can a 10 ft remote connection reach the display with the service door open?',
    intro: 'A protected path measures 2,800 mm along its bends. The Reotemp DTR example gives 10 ft of connection, or 3,048 mm. Compare two service allowances while keeping the same 24 in stem and a 600 mm minimum reach from the specified fitting face.',
    table: [
      ['Extra lead', 'Total needed', 'Lead margin'],
      ['200 mm', '3,000 mm', '+48 mm'],
      ['350 mm', '3,150 mm', '−102 mm'],
    ],
    caseText: 'If full door travel requires 350 mm extra, the connection falls short by 102 mm. The 609.6 mm stem exceeds the minimum by 9.6 mm in both cases. That spare reach cannot be transferred to the lead. Check maximum insertion separately to avoid loading the tip.',
    next: 'Trace the route with the door fully open and closed. Count service slack once. Send both end connections, bend locations, stem datum and thermowell depth. Confirm any change to the matched RTD lead with the instrument maker before ordering.',
    source: ['Reotemp DTR connection and stem length codes, TRC-0420', 'https://reotemp.com/wp-content/uploads/2020/04/RTD-Digital-Remote-TRC-0420.pdf'],
    tool: 'remoteFit',
    presets: [
      ['200 mm extra', {lead: 10, route: 2800, loop: 200, stem: 24, required: 600}],
      ['350 mm extra', {lead: 10, route: 2800, loop: 350, stem: 24, required: 600}],
    ],
  }],
  ['gas-actuated-thermometers', {
    title: 'Can a PVC-covered capillary follow the existing tray around a tight corner?',
    intro: 'For the WIKA F73 spiral sleeve with PVC coating, the maximum length is 20 m and the minimum bend radius is 30 mm. Add 0.6 m of service length to each measured path. Include the tightest bend in the service loop when checking the radius.',
    table: [
      ['Tray path', 'Total length', 'Tightest radius'],
      ['19.6 m', '20.2 m', '28 mm'],
      ['19.1 m', '19.7 m', '35 mm'],
    ],
    caseText: 'The first path exceeds the length limit by 0.2 m and bends 2 mm too tightly. The second leaves 0.3 m of length capacity and 5 mm of radius margin. Both runs exceed 15 m, so the manufacturer still needs to confirm the minimum insertion length for the selected configuration.',
    next: 'Send a route sketch showing bend radii, abrasion points, service access and required bulb immersion. Order the sealed assembly to the confirmed length. Do not cut, splice or sharply fold the filled capillary to take up slack.',
    source: ['WIKA F73 capillary construction limits, TM 73.01', 'https://www.wika.com/media/Data-sheets/Temperature/Dial-thermometers/ds_tm7301_en_co.pdf'],
    tool: 'gasCapillaryFit',
    presets: [
      ['Existing tray', {run: 19.6, extra: 0.6, radius: 28, maximum: 20, minimum: 30}],
      ['Revised tray', {run: 19.1, extra: 0.6, radius: 35, maximum: 20, minimum: 30}],
    ],
  }],
]);
