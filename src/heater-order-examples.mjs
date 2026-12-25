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
  ['flexible-heaters', {
    title: 'Can a replacement draw the same current and still create a hot spot?',
    intro: 'Yes. A 12 V, 18 W heater draws 1.5 A at its rated operating point. Two proposed circuit layouts can both measure 8 Ω across the supply yet put different amounts of heat beside a cutout.',
    table: [
      ['Parallel branches A / B', 'Power A / B', 'Load A / B (W/cm²)'],
      ['16 Ω / 16 Ω', '9 W / 9 W', '0.1875 / 0.375'],
      ['12 Ω / 24 Ω', '12 W / 6 W', '0.25 / 0.25'],
    ],
    caseText: 'Take the 12 V, 18 W catalog rating as the total design budget. Assume two resistive branches each see 12 V, with 48 cm² active in A and 24 cm² in B. Use V²/R for each branch. Equal watts double the load per unit area in B. The second design distributes power in proportion to active area.',
    next: 'For a replacement, send the zone boundaries and individual circuit ratings along with total watts. Mark heat sinks and insulated areas. Compare temperatures at both zones under load before specifying a uniform or a deliberately uneven power split.',
    source: ['Tempco flexible heater design guide · distributed wattage and separate circuits', 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf'],
    tool: 'padZones',
    presets: [
      ['Equal watts', {a:48, b:24, wa:9, wb:9}],
      ['Equal surface load', {a:48, b:24, wa:12, wb:6}],
    ],
  }],
  ['silicone-rubber-heaters', {
    title: 'What should a first-article test record for a bonded 12 V, 60 W pad?',
    intro: 'Record the local peak after cutoff as well as the controller reading. At 12 V the 60 W catalog pad draws a nominal 5 A. That electrical check cannot reveal a hot spot under a poorly bonded corner.',
    table: [
      ['Trial', 'Local peak', 'Peak + 2 °C', 'Margin'],
      ['A', '76 °C', '78 °C', '+2 °C'],
      ['B', '81 °C', '83 °C', '−3 °C'],
    ],
    caseText: 'Suppose a sensor at the same marked corner reads 70 °C at switch-off in both trials. Allow 2 °C on the high side and assume an 80 °C project limit at that point. Trial B exceeds the limit even though power was removed at the same local temperature. These sample readings apply only to this test. Confirm the pad and adhesive ratings separately.',
    next: 'Hold the failed assembly for review. With power isolated and the plate cool, check for lifted edges, trapped air and sensor movement. Send the bond material, mounting photo, plate load and time traces for the corner and control sensor. Confirm the independent overtemperature protection before retesting.',
    source: ['Tempco mounting procedure for silicone heaters with pressure-sensitive adhesive', 'https://www.tempco.com/Tempco/Resources/User-Manuals/SIliRubber_PSA_SHS.pdf'],
    tool: 'siliconePeak',
    presets: [
      ['Trial A', {off:70, peak:76, allowance:2, limit:80}],
      ['Trial B', {off:70, peak:81, allowance:2, limit:80}],
    ],
  }],
  ['polyimide-heaters', {
    title: 'Will a 10 × 40 mm polyimide heater fit beside a cable slot?',
    intro: 'A slot can remove the last strip of flat bonding surface beside the film. Start with the 12 V, 10 × 40 mm catalog outline. On the assembly drawing measure to the start of the slot chamfer, even if the recess looks wider from above.',
    table: [
      ['Usable flat area', 'Side gap', 'End gap'],
      ['11 × 42 mm', '0.30 mm', '0.80 mm'],
      ['10.6 × 42 mm', '0.10 mm', '0.80 mm'],
    ],
    caseText: 'Assume a maximum film size of 10.10 × 40.10 mm, a placement shift of 0.15 mm on each axis and a required edge gap of 0.20 mm. Center the film on each usable rectangle. The minimum required flat width is 10.10 + 2 × (0.15 + 0.20) = 10.80 mm. Losing 0.40 mm to the chamfer leaves the second layout 0.20 mm too narrow.',
    next: 'Move the slot or request a revised film outline. Keep the foil circuit intact. Send the flat-area dimensions, locating datum, tail direction and separate clearance for the reinforced connection. Check rotation and irregular corners on the drawing.',
    source: ['ASME Y14.5 · dimensioning and tolerancing principles', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    tool: 'filmFit',
    presets: [
      ['Full flat width', {landWidth:11, landLength:42, width:10.1, length:40.1, offset:0.15, edge:0.2}],
      ['Beside chamfer', {landWidth:10.6, landLength:42, width:10.1, length:40.1, offset:0.15, edge:0.2}],
    ],
  }],
  ['silicone-drum-heaters', {
    title: 'Which 2 kW band will close around a 200 L oil drum?',
    intro: 'Measure the circumference between the ribs. Two catalog bands have the same width and power but differ by 100 mm in length. Even a band listed for 200 L can overlap on a particular drum.',
    table: [
      ['Band size (mm)', 'Power', 'Calculated end gap'],
      ['250 × 1,740', '2 kW', '45 to 75 mm'],
      ['250 × 1,840', '2 kW', '−55 to −25 mm'],
    ],
    caseText: 'Suppose the drum batch measures 1,790–1,810 mm around at the mounting height. For this comparison assume the listed length is the installed silicone body length with ±5 mm tolerance and the closure needs 40–80 mm between ends. Only the shorter band meets that gap range. The longer one would overlap by 25–55 mm.',
    next: 'Never overlap a heater. Verify body length and closure travel on the drawing and check that the full 250 mm width sits flat below the lowest liquid level. Confirm that the drum wall, oil, area classification and overtemperature controls permit the proposed heater and power.',
    source: ['BriskHeat silicone drum heater installation instructions', 'https://www.briskheat.com/cdn/shop/files/11663-silicone-drum-heater-instructions-reve.pdf?v=7573215167374863513'],
    tool: 'drumWrap',
    presets: [
      ['1,740 mm band', {small:1790, large:1810, body:1740, tolerance:5, minGap:40, maxGap:80}],
      ['1,840 mm band', {small:1790, large:1810, body:1840, tolerance:5, minGap:40, maxGap:80}],
    ],
  }],
]);
