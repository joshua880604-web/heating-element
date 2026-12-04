// Source examples explain fit and measurement conditions. They are not ratings
// or available model dimensions for a Lichengda assembly.
const drumCatalog = 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/DrumImmrsnHtrCatalogPages.pdf';
const cartridgeCatalog = 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf';
const surfaceRtdSheet = 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6050_en_co.pdf';
const dualRtdSheet = 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6001_en_co.pdf';
const thermowellSheet = 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9515_en_co.pdf';

export const productFitEvidence = [
  ['ibc-immersion-heaters', [
    'IBC Immersion Heater: Check Container Material and the Lowest Liquid Level',
    [
      'An opening that admits the heater does not establish that the tote can withstand direct immersion heating. As a separate equipment example, ',
      ['Tempco’s drum immersion heater instructions, p. 11-123', drumCatalog],
      ', require the heated section to remain immersed and restrict use to metal drums, containers or heat-resistant tanks. Those instructions do not establish approval for a plastic IBC. Check the actual tote, liquid and heater configuration together.',
    ], {
      anchor: 'ibc-material-and-minimum-level',
      answer: 'An opening that admits the heater and an external metal cage do not establish approval for direct immersion heating in a plastic IBC liner. Check the actual tote, liner, liquid and heater together. In this page’s separate geometry example, 180 − 140 = 40 mm of cover only describes the height difference; it does not establish container suitability, required submergence or a low-level cutoff setting.',
      table: [
        ['Installation question', 'How to check it'],
        ['Is this container suitable?', 'Identify the tote, liner and seal materials and their permitted service conditions. Review the local heated-sheath exposure and installed separation from the wall, not only the target bulk-liquid temperature. A metal cage does not change the liner material.'],
        ['Will the active section stay covered?', 'On an installed section view, measure the lowest operating liquid level and highest heated point from the same datum. Include level changes during draining, circulation and tilt where relevant. A cold riser is not part of the active section.'],
        ['Geometric example, not a minimum operating margin', 'If the lowest liquid surface is 180 mm above a common datum and the highest heated point is 140 mm above it, the nominal cover is 180 − 140 = 40 mm. This hypothetical distance does not establish the required submergence, liquid motion allowance or cutoff setting.'],
        ['Can the support and removal path accommodate the heater?', 'Check the full tube envelope through the opening and its installed position relative to the liner, outlet and sludge. Support the assembly at its specified points. Confirm the withdrawal path with the heater and tote drawings.'],
        ['What must be verified before selecting a rating?', 'Use the liquid, heat-up duty and available supply to review power and sheath loading. Verify the container limits and the level and temperature protection arrangement for that configuration.'],
      ],
      tableNote: 'The source describes a drum heater, not an IBC approval or a HeatThermo model. The 180 mm, 140 mm and 40 mm values are a geometric teaching example. Supply the actual container drawing, active-zone dimensions and specified protection settings for review.',
      links: [
        ['Check the heated zone against minimum liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
        ['Compare an external drum heater when liquid contact is unsuitable', '/heating-elements/flexible-heaters/silicone-rubber/drum-heaters/'],
      ],
    },
  ]],
  ['finned-cartridge-heaters', [
    'Finned Cartridge Heater: Match the Fin Envelope and Air or Liquid Duty',
    [
      'Fins do not identify the intended heat-transfer medium. The ',
      ['Tempco Hi-Density cartridge heater catalog, p. 2-8', cartridgeCatalog],
      ', shows both a finned oil-immersion cartridge with a liquid-tight termination and a custom-finned air heater for natural convection. Treat them as distinct application examples when comparing a replacement.',
    ], {
      anchor: 'finned-cartridge-air-and-liquid-duty',
      answer: 'A similar fin shape does not establish interchangeable air and oil service. The cited Tempco examples show a custom-finned natural-convection air heater and a separate oil-immersion cartridge with a liquid-tight termination. Verify the actual medium, sheath and seal, flow or convection conditions and the complete fin envelope. In the existing hypothetical fit example, 32 mm fins exceed a 25 mm round opening by 7 mm in diameter for straight axial passage, even though the 12 mm core is smaller than the opening.',
      table: [
        ['Replacement check', 'What changes the fit or duty'],
        ['Air heating example in the source', 'The catalog describes natural convection around custom-designed fins. For an actual air heater, identify natural or forced convection, orientation, airflow path and the hottest expected air and termination conditions. Do not assume a fan-cooled design has the same duty when the fan stops.'],
        ['Oil immersion example in the source', 'The catalog identifies a liquid-tight termination. A similar fin shape does not establish liquid suitability: confirm sheath and seal compatibility, active-zone submergence, oil properties and the permitted duty of the complete assembly.'],
        ['The fin envelope must pass through the opening', 'Measure maximum fin diameter, finned length, pitch and any end flange separately from the core diameter. In a hypothetical example, a 12 mm core with 32 mm fins cannot pass through a 25 mm round opening even though the core fits.'],
        ['Calculate the fin-envelope difference at the opening', 'For the existing hypothetical dimensions, 32 − 25 = 7 mm of diametral excess at a straight axial passage. Comparing only the 12 mm core with the opening misses the fin interference. This is an envelope check, not a per-side gap, a fin deformation allowance or permission to modify the heater; verify the actual fin geometry and full service path.'],
        ['Fin direction and service access', 'Show the installed fin arrangement, neighbouring surfaces and the heat-transfer path. Include access to remove deposits and withdraw the heater without loading or crushing the fins.'],
        ['Do not mix surface-area definitions', 'When comparing a quoted surface loading, identify whether its area refers to the heated core sheath or a specified finned surface. The same wattage divided by different areas produces different values; it does not demonstrate equivalent cooling.'],
      ],
      tableNote: 'The source examples do not publish an interchangeable air/oil rating for this product page. The 12 mm, 32 mm and 25 mm dimensions are hypothetical fit checks, not available sizes or recommended clearances. Confirm power, materials and test conditions for the requested assembly.',
      links: [
        ['Review heat-transfer medium and surface loading', '/guides/heating-element-watt-density/'],
        ['Compare formed finned tubular elements', '/heating-elements/tubular-heaters/finned/'],
      ],
    },
  ]],
  ['surface-mount-rtd-probes', [
    'Surface RTD: Match the Contact Footprint and Control Heat Loss',
    [
      'The ',
      ['WIKA TR50 data sheet TE 60.50, pp. 6 and 11', surfaceRtdSheet],
      ', gives different mounting footprints and calls for firm metallic contact and suitable insulation at the measuring point. The dimensions below identify its published mounting examples; they are not dimensions of a Lichengda probe.',
    ], {
      anchor: 'surface-rtd-contact-block-and-heat-loss',
      table: [
        ['Published TR50 mounting example', 'Dimensions and fit interpretation'],
        ['Metal contact block', 'Width × length × height: 30 × 40 × 8 mm; the source drawing marks a 6.5 mm mounting bore. Check the actual hole location, fastening clearance, contact face and lead exit on the replacement drawing.'],
        ['Washer contact', 'Outside diameter × inside diameter × thickness: 38.1 × 19.1 × 9.5 mm. A washer footprint and a rectangular contact block require different seating and fastening arrangements.'],
        ['Weld-on sheet', 'Width × length × height: 25 × 25 × 3.0 mm. Match the attachment method and contact area as well as the overall envelope.'],
        ['Installed measurement boundary', 'A surface RTD reads at its contact location. Contact resistance to heat flow, ambient airflow, radiation and heat conducted along the lead can affect its relation to the target surface or fluid. An element tolerance class alone does not specify that installed error.'],
        ['What makes an installed check comparable?', 'Record the reference sensor location, surface material and curvature, mounting force or bonding method, insulation, airflow, temperature and settling time. Compare readings under those conditions rather than assigning the element class to the entire installation.'],
      ],
      tableNote: 'TR50 dimensions are a manufacturer reference, not a universal mounting standard. Published mounting dimensions do not establish the temperature rating or installed accuracy of a different assembly. Confirm the contact piece, transition, lead and connector limits for the selected configuration.',
      links: [
        ['Check RTD element tolerance classes separately', '#rtd-tolerance-classes'],
        ['Match the installed 2-, 3- or 4-wire input', '/guides/pt100-wiring-diagram/'],
      ],
    },
  ]],
  ['dual-element-rtd-probes', [
    'Duplex RTD: Keep Both Measuring Circuits Identified',
    [
      'The ',
      ['WIKA TR10-A data sheet TE 60.01, p. 4', dualRtdSheet],
      ', shows dual Pt100 elements with two separate lead groups. Its connection options demonstrate why a duplex probe must be matched to two instrument inputs rather than treated as one resistor with extra wires.',
    ], {
      anchor: 'dual-rtd-independent-circuits',
      table: [
        ['Published dual-element connection', 'Circuit count and replacement check'],
        ['2 × 2-wire', 'Two independent two-wire elements use four signal conductors. Each input includes its own lead contribution unless the instrument provides a specified correction.'],
        ['2 × 3-wire', 'Two independent three-wire elements use six signal conductors. Keep each group together and follow the receiving input’s terminal diagram; a three-wire arrangement is not a reason to join the two elements.'],
        ['2 × 4-wire', 'Two independent four-wire elements use eight signal conductors. WIKA excludes this option at 3 mm diameter in the cited TR10-A configuration. That restriction illustrates that wire count, internal construction and sheath size must be checked together.'],
        ['Channel identity and sensing position', 'Mark element A and B at the connector and each input. Identify the active locations on the assembly drawing. Two elements in one sheath do not by themselves establish identical sensing positions or independent process locations.'],
        ['Isolation and agreement', 'Use the specified circuit-to-circuit and circuit-to-sheath acceptance conditions for the actual assembly, with connected electronics isolated as required by their procedures. Two channels agreeing is not a calibration result: both can share mounting, exposure or instrument setup errors.'],
      ],
      tableNote: 'Lead counts above are for separate signal circuits; shields and protective conductors are additional where specified. WIKA’s diameter restriction and connection drawings apply to its cited configuration. Verify the actual connector pinout and per-element curve, tolerance and working range from the same probe specification.',
      links: [
        ['Review three-wire matching and four-wire sensing', '/guides/pt100-wiring-diagram/'],
        ['Choose which part of the measurement chain to verify', '/guides/temperature-sensor-calibration/#decide-which-part-of-the-measurement-chain-to-check'],
      ],
    },
  ]],
  ['threaded-thermowells', [
    'Threaded Thermowell: Separate the Process Thread, Sensor Thread and Bore',
    [
      'The ',
      ['WIKA TW15 data sheet TW 95.15, pp. 2–4', thermowellSheet],
      ', lists the process connection, thermometer connection and bore as separate specifications. Its dimensional symbols distinguish insertion length U from connection length H and bore diameter B. Preserve those distinctions on a replacement drawing.',
    ], {
      anchor: 'threaded-thermowell-process-and-sensor-fit',
      table: [
        ['TW15 reference field', 'Published options and what to check'],
        ['Process-side connection', 'The source lists ½, ¾ and 1 NPT male process threads. Match the port thread, specified engagement and sealing arrangement. A matching nominal size alone does not establish a pressure-temperature rating.'],
        ['Thermometer-side connection', 'The source separately lists ½ NPT female and G ½ female thermometer connections. Do not substitute this instrument-side designation for the process port, or interchange NPT and G threads because their nominal sizes look similar.'],
        ['Bore diameter and probe fit', 'The source lists nominal bores of 6.6 and 8.5 mm. Ignoring tolerances, a 6.0 mm probe in a 6.6 mm bore has 0.6 mm diametral clearance, equivalent to 0.3 mm per side when centred. This arithmetic is not a recommended fit or a response-time specification.'],
        ['Length reference and bottom contact', 'Dimension the mounted outer tip, the internal bore bottom and the probe’s seating reference independently. U and H are source drawing symbols, not a universal formula for any RTD or thermocouple insertion length. Account for tip thickness and any specified spring travel.'],
        ['Pressure and flow suitability', 'The source makes operating limits dependent on dimensions, materials and process conditions, and describes a separate wake-frequency calculation. Review the actual medium, density, velocity, pressure and temperature with the complete stem geometry; thread size does not settle that review.'],
      ],
      tableNote: 'These are TW15 catalog options, not available HeatThermo model dimensions or approval of every option combination. Nominal bore arithmetic omits manufacturing tolerances and thermal expansion. Use the actual well and probe drawings and applicable engineering verification before assigning fit or operating limits.',
      links: [
        ['Locate the installed thermowell and probe tip', '/guides/thermowell-selection-guide/#thermowell-insertion'],
        ['Compare NPT and BSP thread pitch', '#pipe-thread-pitch'],
      ],
    },
  ]],
];
