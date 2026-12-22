export const insertCases = [
  ['high-temperature-cartridge-heaters', [
    'Why can the lead exit overheat after a high-temperature cartridge switches off?',
    ['Heat stored in a hot block can travel toward the termination after power stops, especially if local airflow also stops. ', ['Tempco’s Hi-Density installation guide', 'https://www.tempco.com/wp-content/uploads/Resources/02-Cartridge-Resources/HiDensityCartridgeInstall.pdf'],
      ' distinguishes sheath and lead-end ratings and describes an unheated extension for moving the termination away from the hot zone.'],
    {
      anchor: 'cartridge-shutdown-peaks', sizingTool: 'terminationPeaks',
      answer: 'Log the sheath, splice sleeve and lead insulation separately through heat-up, production and cool-down. Use the highest reading at each location, even when the peaks occur at different times. A controller reading inside the block cannot establish the splice temperature.',
      table: [
        ['Illustrative cycle record', 'Decision against assumed component limits'],
        ['Sheath peaks at 655 °C during warm-up', 'A 700 °C sheath limit leaves 45 K. Check the hottest supported winding location and record the power ramp.'],
        ['Sleeve rises from 190 °C in production to 208 °C after stop', 'The apparent 10 K reserve at steady state becomes an 8 K excess over a 200 °C sleeve limit. Record when airflow ended and when the sleeve peaked.'],
        ['Lead insulation peaks at 219 °C', 'The 250 °C lead limit leaves 31 K. Upgrading only the cable would leave the sleeve problem unresolved.'],
      ],
      selectionCase: 'For a mold with a recessed termination, mark the pocket depth and the first point where the cable clears the insulation. Ask the supplier to locate the splice outside that pocket. If total length must stay fixed, a longer cold end shortens the winding and raises surface load at the same power. Recheck the active span and repeat the instrumented cycle before release.',
      tableNote: 'Signed margin in kelvins equals the local limit minus the local peak in °C. Use the applicable ratings for the actual exposure duration. Allow for uncertainty, sensor placement and required design reserve. Never average margins across components.',
      links: [['Check a splice sleeve against its lead rating', '#tempco-high-temp-cartridge-lead-limits'], ['Locate unsupported windings at a cross-hole', '#hot-cartridge-cross-hole']],
    },
  ]],
  ['low-density-cartridge-heaters', [
    'How much active length does a low-density cartridge need at full power?',
    ['The ', ['Tempco low-density specification sheet', 'https://www.tempco.com/wp-content/uploads/Resources/02-Cartridge-Resources/LowDensityCartridgeCatalogPages.pdf'],
      ' gives a size- and temperature-dependent maximum of 20–45 W/in² for that series. Obtain the allowed value for the actual fit, material and temperature before sizing. One W/cm² equals 6.4516 W/in².'],
    {
      anchor: 'low-density-active-length', sizingTool: 'activeLengthNeeded',
      answer: 'Divide maximum full-on watts by the allowable watts per millimetre of active sheath. Compare the result with the shortest supported winding span. Include both cold ends only once. A low average duty cycle still exposes the winding to full power during a cold start.',
      table: [
        ['Illustrative design constraint', 'What it means for the order'],
        ['150 W, minimum OD 10 mm, project ceiling 5 W/cm²', 'Each active millimetre can carry about 1.571 W on this basis. The minimum active length is about 95.49 mm, or 96 mm if ordering in whole millimetres.'],
        ['100 mm minimum body, 20 mm maximum total inactive', 'Only 80 mm remains. At 150 W the average load is about 5.97 W/cm². At the assumed ceiling that span allows about 125.66 W.'],
        ['Keep 150 W or keep the existing pocket', 'For 150 W with 20 mm inactive, check whether a 116 mm minimum body and its entire active span can be supported. For an unchanged pocket, review the heat-up time and heat losses at reduced power.'],
      ],
      selectionCase: 'If the tool drawing says 100 mm deep, check how much is straight full-diameter bore before the drill point. Overlay both winding ends on that section. A heater that bottoms on the cone or projects into a relief can fail the support check even if its calculated length fits.',
      tableNote: 'For uniform heating, lateral area in cm² equals π × OD in mm × active length in mm ÷ 100. Exclude the end faces. Use worst-case dimensions and full-on watts including tolerance. Review each section separately for zoned windings.',
      links: [['Identify both cold ends', '#low-density-cartridge-cold-ends'], ['Check actual OD against nominal size', '#low-density-cartridge-nominal-and-actual-diameter']],
    },
  ]],
  ['split-sheath-cartridge-heaters', [
    'Will a cooled split-sheath cartridge clear the machine frame during removal?',
    ['The ', ['Dalton Watt-Flex product guide', 'https://daltonelectric.com/hubfs/Dalton%20Product%20Guide.pdf?hsLang=en'],
      ' describes how the two legs contract on cooling to reduce seizure risk. Check the axial path separately. A cartridge can release in the bore and still be trapped by a guard, platen or tie bar.'],
    {
      anchor: 'split-sheath-withdrawal', sizingTool: 'withdrawalSpace',
      answer: 'Measure from the bore entrance to the nearest obstruction along the removal axis. At the point where the tip clears the tool, the entire rigid assembly and any attached extraction tool must fit in that space. Count only the tool length extending beyond the existing fitting.',
      table: [
        ['Example service drawing', 'Axial space used'],
        ['120 mm from face to tip, 15 mm exposed fitting', 'The rigid assembly spans 135 mm. Starting from the fitting instead of the tool face would change the available-distance datum.'],
        ['30 mm extra grip reach, 5 mm tip clearance', 'Allow 170 mm from the face at release. Check the largest envelope over the full stroke if the puller changes length.'],
        ['Frame only 160 mm from the face', 'The path is 10 mm short. Review a removable service panel or an approved shorter extraction arrangement before ordering.'],
      ],
      selectionCase: 'On a blind bore, identify the approved lead-end removal feature and room to engage it. On a through bore, show any rear obstruction and ask whether rear access is permitted. If a cooled heater binds despite adequate space, check bore deposits, scoring and alignment under the machine service procedure. Never pull on the lead wires.',
      tableNote: 'Isolate and lock out the machine, verify safe conditions and allow cooling before service. This straight-line check assumes a fixed grip moving with the heater. It excludes removal force, cable bend radius and radial clearance. Use the actual manufacturer procedure.',
      links: [['Check the Watt-Flex bore specification', '#dalton-watt-flex-bore-reference'], ['Compare cold bore and sheath dimensions', '#split-sheath-cartridge-cold-bore-fit']],
    },
  ]],
  ['cartridge-heaters-with-thermocouple', [
    'Will the built-in thermocouple land inside the required sensing zone?',
    ['The ', ['Tempco junction drawings on page 2-58', 'https://www.tempco.com/wp-content/uploads/Resources/Individual-Catalog-Pages/2-58.pdf'],
      ' place the ungrounded TJ2 and TK2 junctions 1/8 inch (3.175 mm) behind the end disc. They provide a reference reading. The grounded disc and internal core arrangements sense different locations.'],
    {
      anchor: 'cartridge-junction-depth', sizingTool: 'junctionWindow',
      answer: 'Measure installed disc depth inward from the tool face and junction setback from the disc toward the leads. Subtract the largest setback from the shallowest disc depth and the smallest setback from the deepest disc depth. Both extremes must fall inside the specified zone.',
      table: [
        ['Illustrative replacement drawing', 'Junction position from the tool face'],
        ['Nominal disc depth 100 mm, nominal setback 3.175 mm', 'The nominal junction at 96.825 mm sits inside a target of 96.5–98 mm.'],
        ['Installed disc at 99.5–100.5 mm, assumed setback 3–3.35 mm', 'The junction can land at 96.15–97.5 mm. The shallow extreme misses by 0.35 mm. These example tolerances must be confirmed on the order drawing.'],
        ['Retain that setback and the same target', 'Disc depth must stay between 99.85 and 101 mm. Review the locating shoulder, seating tolerance and available bottom clearance before changing the stop.'],
      ],
      selectionCase: 'When a replacement reaches setpoint sooner but the mold runs cold, compare the old and new junction drawings first. Check grounding, input isolation, thermocouple type and polarity. Compare warm-up and steady readings against an independent sensor at the process point before changing controller settings.',
      tableNote: 'Use independent worst-case limits at a common thermal condition. Include seating variation and thermal movement where relevant. The axial range cannot predict temperature error, response time or suitability for overtemperature protection.',
      links: [['Compare disc and core junction designs', '#cartridge-heater-tempco-junction-reference'], ['Confirm what the junction measures', '#cartridge-heater-thermocouple-junction-location']],
    },
  ]],
];
