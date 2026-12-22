export const stripVerification = [
  ['mica-strip-heaters', [
    'Which area should I deduct for round-ended slots in a mica strip?',
    ['Start with the winding layout and the clamped face. The ', ['Tempco mica strip sheet, page 8-21', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/MicaStripSpecsTolrncs.pdf'],
      ' identifies holes and cutouts as cold areas and gives a separate width allowance for its watt density calculation. Ask the supplier which boundaries its rating uses.'],
    {
      anchor: 'mica-strip-slot-area',
      answer: 'For a straight slot with two semicircular ends, subtract the slot width from its overall length before calculating the rectangular middle. The two ends together form one circle. Deduct only the inactive area inside the heated footprint, counting any overlapping exclusions once.',
      table: [
        ['Illustrative single-face comparison', 'Effect on a 300 W strip'],
        ['Two round-ended slots, 30 mm overall by 10 mm wide', 'Each slot removes 20 × 10 + π × 5² ≈ 278.54 mm². Together they remove about 557.08 mm². The 30 mm dimension includes both ends.'],
        ['Heated footprint of 200 × 30 mm', 'With no additional winding setback, the net area is about 54.43 cm². Enter 557.08 mm² for the inactive cutouts to obtain about 5.512 W/cm².'],
        ['Drawing shows two full rectangular cold regions of 30 × 10 mm', 'If these regions already include the slots, deduct 600 mm² once. The net area is 54 cm² and the average rises to about 5.56 W/cm².'],
      ],
      selectionCase: 'If a replacement fits the bolts but browns at one slot, overlay the cold zones and clamp positions on the platen drawing. With the assembly isolated and cool, inspect the slot edge for a raised burr and check the backing plate for a relief directly under the winding. Ask for the as-built winding setback before changing the rating.',
      tableNote: 'This screen compares watts per projected contact area on one face. A visible opening may be smaller than the winding exclusion. Keep the manufacturer’s rating area, clamp instructions and local sheath limits with the approved drawing.',
      links: [['Compare the two inactive areas in the footprint calculator', '#mica-strip-cutouts'], ['Check clamping and surface preparation with Tempco', 'https://www.tempco.com/Tempco/Blog/Install-Mica-Strip-Heater.htm']],
    },
  ]],
  ['ceramic-strip-heaters', [
    'How do I calculate sliding-end travel when the strip heats faster than the platen?',
    ['For its tab-mounted channel strip, the ', ['Tempco catalog, page 8-3', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/ChannelStripCatalogPages.pdf'],
      ' identifies the terminal end as the fixed end and allows expansion at the other end. Confirm which end locates your assembly and which part carries the fastener.'],
    {
      anchor: 'ceramic-strip-relative-growth',
      answer: 'Measure both growth paths from the same fixed end. Subtract the platen movement at the bolt from the strip movement at the slot. If the strip grows farther, a platen-mounted bolt moves toward the fixed end as seen from inside the slot.',
      table: [
        ['Illustrative heat-up snapshot', 'Movement from the fixed terminal end'],
        ['500 mm metal channel, 300 K temperature rise', 'At an assumed mean expansion coefficient of 17 µm/(m·K), the slot center moves outward by 2.55 mm. Use the metal channel properties for this path.'],
        ['500 mm platen span, 120 K rise at the same instant', 'At an assumed 12 µm/(m·K), the bolt moves outward by 0.72 mm. Relative travel inside the slot is 2.55 − 0.72 = 1.83 mm toward the fixed end.'],
        ['11 mm slot and 7 mm shank', 'A centered bolt has 2 mm in that direction and leaves 0.17 mm. An initial offset of 0.35 mm toward the fixed end reduces travel to 1.65 mm, creating a 0.18 mm shortfall.'],
      ],
      selectionCase: 'For a polished mark at one slot end, check the cold bolt position before removing the strip. In the travel calculator enter +0.35 mm offset and 1.83 mm movement for this example. Repeat for the opposite direction if cooldown reverses the motion. Confirm that the washer, terminal strap and conduit allow the required movement.',
      tableNote: 'Free growth equals span × mean expansion coefficient × temperature rise. Use simultaneous temperatures through startup, steady operation and shutdown. For a nonuniform channel, sum the growth of individual segments. Confirm actual tolerances and retention requirements with the supplier.',
      links: [['Test the bolt offset and travel', '#ceramic-strip-slide'], ['Identify the mounting tabs and terminal style', '#ceramic-strip-catalog-voltage-and-mounting']],
    },
  ]],
  ['finned-strip-heaters', [
    'Can a finned strip bank keep the same wattage when return air gets hotter?',
    ['The ', ['Tempco finned strip specifications, page 8-13', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/FinnedStripSpecsTolrncs.pdf'],
      ' list different maximum watt densities for still and moving air. Even at the same air speed, the applicable limit changes with air temperature. These ratings apply to the cited series.'],
    {
      anchor: 'finned-strip-return-air',
      answer: 'Check the hottest air reaching each row at the lowest permitted airflow. In a recirculating oven, a downstream row can receive air already heated by the upstream strips. A bank that fits the duct and performs well at cold start can exceed its rating late in the cycle.',
      table: [
        ['Catalog condition or design example', 'Load check for a replacement strip'],
        ['Catalog speed of 600 ft/min', 'This is 3.048 m/s by conversion. At that speed the table lists 40 W/in² up to 200 °F, 30 W/in² up to 400 °F and 20 W/in² up to 600 °F.'],
        ['Assumed 350 W over a supplier-confirmed 14 in² rating area', 'The resulting 25 W/in² is below the cited 30 W/in² limit at 350 °F. At 500 °F it exceeds the cited 20 W/in² limit by 5 W/in².'],
        ['Four equal positions in one row at the hotter condition', 'At 20 W/in² the arithmetic ceiling is 280 W per position, or 1,120 W for four. Four 350 W units would total 1,400 W. Recheck the required duty and all operating limits before selecting a new bank.'],
      ],
      selectionCase: 'If a dryer trips only after the recirculation damper closes, record the air temperature immediately ahead of each row, local velocity and filter condition together. Compare fan settings and pressure drop with the original installation. Ask the supplier to check the worst combination before changing the controls or adding another row.',
      tableNote: 'Use the rating area defined for the selected construction. The total exposed fin area and the duct opening serve different purposes. Do not interpolate these catalog limits to lower airflow or assume that intermittent power permits higher instantaneous loading.',
      links: [['Check how many strips fit in one row', '#finned-strip-heater-bank-width'], ['Review air distribution and fan operation', '#finned-strip-duct-airflow']],
    },
  ]],
  ['finned-ceramic-strip-heaters', [
    'Why can one end of a finned ceramic strip overheat at normal total airflow?',
    ['A filter frame, duct bend or mounting rail can leave one end with less cooling. ', ['TSI application note AF-106', 'https://tsi.com/getmedia/1a11d344-0a58-4ca6-94fe-65721825686b/AF-106%20Traversing%20a%20Duct?ext=.pdf'],
      ' describes duct traverses and explains why individual pressure readings must be converted to velocity before averaging. Use measurements from a suitable plane for the heater evaluation.'],
    {
      anchor: 'finned-ceramic-strip-velocity', sizingTool: 'finnedStripProfile',
      answer: 'Map the velocity readings to the left, center and right sections of the heater face. Multiply each section’s mean normal velocity by its represented area. Sum the flows for the duct total and compare each section separately with the approved minimum for that plane.',
      table: [
        ['Illustrative forced-air traverse', 'Flow and cooling check'],
        ['Left 120 cm² at 2.1 m/s, center 360 cm² at 3.6 m/s, right 120 cm² at 3.3 m/s', 'The sections contribute 90.72, 466.56 and 142.56 m³/h respectively. Use the area represented by each group of readings.'],
        ['600 cm² combined area, 699.84 m³/h total', 'The area-weighted mean is 3.24 m/s. A simple average of the three means would give 3.0 m/s because it treats unequal sections as equal.'],
        ['Assumed minimum section mean of 3.0 m/s', 'The left section falls short by 0.9 m/s. Check the fin channels, nearby supports and upstream obstructions. Retain the individual traverse readings to identify smaller stagnant areas.'],
      ],
      selectionCase: 'For repeated discoloration at the same end, mark the affected fins on an inlet sketch. Compare the local profile at minimum permitted fan speed with clean and loaded filters. A pressure switch may prove flow while a section remains poorly cooled. Have the equipment designer verify airflow interlocks and independent high-limit protection before restart.',
      tableNote: 'Each section flow in m³/h equals area in cm² × velocity in m/s × 0.36. Enter representative section means from a traverse of the same plane, with no overlap or reverse flow. Three individual spot readings cannot establish uniform cooling. This check does not predict ceramic or sheath temperature.',
      links: [['Verify fin orientation and supports', '#finned-ceramic-strip-air-path'], ['Check the airflow switch limitations in Greenheck manual 478052', 'https://content.greenheck.com/public/DAMProd/Original/10001/478052ductheaters_iom.pdf'], ['Identify the ceramic-insulated construction', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/FinnedStripCatalogPages.pdf']],
    },
  ]],
];
