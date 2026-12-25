// Historical catalog dimensions identify the parts. The two calculation inputs
// per part are hypothetical. See docs/heater-order-examples.md for provenance.
export const heaterOrderExamples = new Map([
  ['cartridge-heaters', {
    title: 'What is missing from a 10 × 100 mm, 220 V cartridge order?',
    intro: 'The 10 mm marking gives the nominal diameter. Ask for the finished sheath limits before machining the block. Two 100 mm bodies can have different winding lengths and sensor positions.',
    table: [
      ['Catalog example', 'Still needed for a replacement'],
      ['Ø10 × 100 mm, 220 V', 'Read the watts from the label. Mark the lead exit, cold sections and heated span from one end of the sheath.'],
      ['Ø6 × 47.5 mm, 120 W', 'Confirm the rated voltage and the stop face. Measure the available insertion depth separately from the lead space.'],
    ],
    caseText: 'Suppose an inspection sheet gives a 9.96–9.99 mm body and the bore measures 10.01–10.04 mm at the entrance. The diametral clearance there is 0.02–0.08 mm. A 9.98 mm reading deeper in the bore changes the tightest fit to −0.01 mm. Stop and check for taper or a burr before inserting the heater.',
    next: 'Send the smallest and largest readings at several depths and in two directions. Have engineering check hot clearance and heat transfer before accepting the fit.',
    source: ['Tempco guide to cartridge heater hole sizing', 'https://www.tempco.com/wp-content/uploads/2026/05/DE16.HDCHoleSize.pdf'],
    tool: 'boreFit',
    presets: [
      ['Bore entrance', {boreMin:10.01, boreMax:10.04, bodyMin:9.96, bodyMax:9.99}],
      ['Full bore', {boreMin:9.98, boreMax:10.04, bodyMin:9.96, bodyMax:9.99}],
    ],
  }],
  ['tubular-heaters', {
    title: 'Can a longer cold end overload the rest of the tube?',
    intro: 'Yes. Extending the cold ends to protect a terminal reduces the area carrying the same watts. Take a straight finned element listed at 220 V, 800 W, Ø12 mm and 800 mm overall. To check the tube under the fins, locate both ends of the winding on the drawing.',
    table: [
      ['Cold length at each end', 'Heated length', 'Average sheath load'],
      ['40 mm', '720 mm', '2.95 W/cm²'],
      ['60 mm', '680 mm', '3.12 W/cm²'],
    ],
    caseText: 'Assume the drawing confirms 800 mm of metal sheath excluding pins. Use the cylindrical sheath area under the fins. Divide 800 W by (π × 1.2 cm × heated length in cm). At an illustrative project limit of 3.00 W/cm² the winding needs about 707.36 mm of active length. The longer cold ends leave a 27.36 mm shortfall.',
    next: 'Mark the wall, seals and supports on the side view. If the cold ends must stay long, review a longer sheath or lower power. Confirm the actual load limit for the medium and cooling conditions. For a formed part, measure along the tube centerline.',
    source: ['Tempco sheath and heated length tolerances, Table 2', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularsSpecsTolrncs.pdf'],
    tool: 'sheathLength',
    presets: [
      ['40 mm cold ends', {watts:800, diameter:12, limit:3, available:720}],
      ['60 mm cold ends', {watts:800, diameter:12, limit:3, available:680}],
    ],
  }],
  ['finned-tubular-heaters', {
    title: 'Which fin spacing should I specify for a dusty duct?',
    intro: 'A U-shaped air heater listed at 220 V, 2 kW, Ø12 mm tube, M18 and 500 mm overall can fit the mounting holes while leaving too little room for cleaning. Ask for the outside fin diameter, turns per inch and clear passage between turns.',
    table: [
      ['Fin winding', 'Axial pitch', 'Clean gap', 'Fouled gap'],
      ['4 turns/in', '6.35 mm', '5.85 mm', '4.45 mm'],
      ['5 turns/in', '5.08 mm', '4.58 mm', '3.18 mm'],
    ],
    caseText: 'Divide 25.4 mm by the turns per inch. For this example deduct 0.50 mm of axial fin thickness and 0.70 mm of deposit on each facing surface. The coarser winding leaves 1.27 mm more space. The change in free gap alone cannot predict airflow or allowable watts.',
    next: 'Send a fin close-up with a scale and the minimum airflow with loaded filters. Confirm the cleaning interval, pressure drop, fin diameter and tube loading together. Specify the thread pitch and leg centers separately.',
    source: ['Tempco fin dimensions and loading conditions', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularSpecsTolrncs.pdf'],
    tool: 'finPassage',
    presets: [
      ['4 turns/in', {pitch:6.35, width:0.5, layer:0.7}],
      ['5 turns/in', {pitch:5.08, width:0.5, layer:0.7}],
    ],
  }],
  ['immersion-heaters', {
    title: 'Will a 6 kW or 9 kW heater meet a one-hour batch target?',
    intro: 'Check both warm-up time and room for the bundle. These two 220 V catalog examples list tube length. Ask for a dimensioned drawing from the sealing face to the tip before checking tank clearance.',
    table: [
      ['Rated power', 'Listed tube length', 'Estimated warm-up'],
      ['6 kW', '250 mm', '80.5 min'],
      ['9 kW', '300 mm', '51.7 min'],
    ],
    caseText: 'For 120 kg of mixed water rising from 20 to 70 °C, use 4.18 kJ/kg·K for water and 20 kJ/K for the vessel. The batch needs 26,080 kJ. With 0.60 kW average losses and no refill, the one-hour target requires about 7.84 kW of heat input. Only the 9 kW case meets it if the full rated power reaches the tank.',
    next: 'Check supply voltage and phase, the internal obstruction distance and the lowest operating level. Verify sheath compatibility, watt density, full coverage of the heated section and independent low-level protection before choosing the larger unit.',
    source: ['Chromalox immersion heater specification sheet, items 7 and 8', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/sds/sds-pd310.ashx?rev=3ae5e669398e4d2ea98695ef045c3a12'],
    tool: 'coldTank',
    presets: [
      ['6 kW batch', {mass:120, cp:4.18, vessel:20, rise:50, loss:0.6, minutes:60, power:6}],
      ['9 kW batch', {mass:120, cp:4.18, vessel:20, rise:50, loss:0.6, minutes:60, power:9}],
    ],
  }],
]);
