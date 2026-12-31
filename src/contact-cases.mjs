const fit = 'https://www.tempco.com/wp-content/uploads/2026/05/DE16.HDCHoleSize.pdf';
const expansion = 'https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion';
const highDensity = 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf';
const electrical = 'https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/ElectricalInfo.pdf';
const miPlus = 'https://www.tempco.com/wp-content/uploads/Resources/01-Band-Resources/MiPlusCatalogPages.pdf';
const nozzle = 'https://www.tempco.com/Tempco/Blog/Heat-Where-It-Counts-How-a-Tempco-Mightyband-Coil-Heater-Stabilized-a-Demanding-Hot-Runner-Nozzle.htm';
const helix = 'https://mathworld.wolfram.com/CircularHelix.html';

export const contactCases = [
  ['cartridge-heaters', [
    'Why can a cartridge slide in cold and bind after heat-up?',
    ['The ', ['Tempco hole sizing guide', fit], ' describes the tradeoff between easy removal and heat transfer across a gap. A bore in a freely expanding, uniformly heated tool grows in diameter, as illustrated in ', ['OpenStax University Physics, section 1.3', expansion], '. The sheath may expand faster because it runs hotter or has a different expansion coefficient.'],
    {
      anchor: 'cartridge-hot-clearance', sizingTool: 'hotBore',
      answer: 'Compare diameter growth at the same position along the bore. With 40 µm of cold diametral clearance, a sheath that grows 51 µm inside a bore that grows about 22 µm leaves only about 11 µm by this estimate.',
      table: [
        ['Illustrative free expansion from 20 °C', 'Effect on diametral clearance'],
        ['10.04 mm bore at 200 °C', 'Using an assumed mean coefficient of 12 µm/(m·K) and a 180 K rise, the bore grows by 21.69 µm.'],
        ['10.00 mm sheath at 320 °C', 'At 17 µm/(m·K) and a 300 K rise, the sheath grows by 51 µm. The calculated gap falls from 40 to 10.69 µm.'],
        ['Sheath reaches 420 °C while the tool stays at 200 °C', 'At 400 K rise the sheath would grow by 68 µm. The free diameters overlap by 6.31 µm. Contact and deformation now require a mechanical review.'],
      ],
      selectionCase: 'If only the gate end binds, compare bore size in two directions at that depth and check for deposits, distortion or a burr. Request the sheath temperature estimate at the same location as the tool reading. A controller reading from another cavity cannot establish both temperatures. Follow the approved isolation and cooldown procedure before removal.',
      tableNote: 'Hot clearance = cold clearance + bore growth − sheath growth. Each diameter change in mm is cold diameter × mean coefficient × temperature rise ÷ 1,000,000 with the units shown. Use material data for the actual temperature interval. A composite heater or restrained tool can behave differently. Repeat with the tightest tolerances and review the loosest fit for heat transfer.',
      links: [['Start with cold tolerance extremes', '#custom-cartridge-heater-bore-limits'], ['Check for an interruption in bore support', '#cartridge-opening-overlap']],
    },
  ]],
  ['high-density-cartridge-heaters', [
    'How much does high supply voltage increase cartridge watt density?',
    ['The ', ['Tempco electrical reference, page 16-9', electrical], ', gives the voltage correction for a resistive heater. Its ', ['Hi-Density catalog, page 2-5, Figure 1', highDensity], ', relates surface loading to fit and operating temperature for an oxidized mild steel block with the thermocouple ½ inch from the heater. Confirm those conditions before using a curve for a different tool.'],
    {
      anchor: 'cartridge-high-line-loading', sizingTool: 'cartridgeHighLine',
      answer: 'A 5% voltage increase gives 10.25% more full-on power at constant resistance. For a 400 W, 240 V cartridge with a 10 mm sheath and 80 mm active length, the average surface load rises from 15.92 to 17.55 W/cm² at 252 V.',
      table: [
        ['Same heater and active length', 'Full-on comparison'],
        ['At 240 V', 'The nominal operating resistance is 144 Ω. The active lateral area is 25.13 cm². Exclude both cold ends and the circular end faces.'],
        ['At 252 V', '252² ÷ 144 gives 441 W, or about 113.2 W/in². Against a hypothetical project limit of 17 W/cm², the rated case is below the limit but the high-line case exceeds it.'],
        ['At half duty with whole-cycle control', 'The long-window average is 220.5 W at 252 V. Each energized cycle still delivers 441 W at the assumed resistance. Document both the firing pattern and the warm-up demand.'],
      ],
      selectionCase: 'If one tool repeatedly loses heaters during startup, compare the recorded voltage across the element with the order voltage and the winding drawing. Review the shortest active length, largest bore and smallest allowed sheath together. Ask the supplier to assess the actual tool material, sensor distance and hottest winding section.',
      tableNote: 'Full-on watts = rated watts × (applied voltage ÷ rated voltage)². Divide by π × sheath diameter × active length in consistent units. The voltage case illustrates sensitivity only. It does not authorize operation above rated voltage or account for resistance tolerance or changes with temperature.',
      links: [['Check loading in each winding section', '#cartridge-heater-local-density'], ['Identify the cold ends before measuring active length', '#high-density-cartridge-tempco-heated-length']],
    },
  ]],
  ['band-heaters', [
    'Does adding a thermocouple opening change band heater watt density?',
    ['The ', ['Tempco Mi-Plus catalog, page 1-5', miPlus], ', assigns unheated areas to different band constructions and adds an allowance for each opening. For the cited construction, the added cold area per opening is (hole size + ½ in) × band width. For example, a 16 mm hole in a 50 mm band gives (16 + 12.7) × 50 = 1,435 mm². The calculator starts with a separate assumed flat pattern below. Use the allowance for the quoted winding.'],
    {
      anchor: 'band-active-area', sizingTool: 'bandNetArea',
      answer: 'Yes, when the opening displaces active winding and power stays the same. A 900 W band on a 100 mm barrel with 50 mm width rises from about 6.02 to 6.45 W/cm² if an extra 1,000 mm² becomes unheated in this example.',
      table: [
        ['Illustrative flat pattern', 'Area used for the calculation'],
        ['Full cylinder', 'π × 100 × 50 gives 15,708 mm² before any deductions. Use the installed diameter, measured at the band location.'],
        ['Split and terminal allowance', 'A combined 750 mm² deduction leaves 149.58 cm² active. Include the split once if the supplier already counts it in a standard cold area.'],
        ['New opening and winding clearance', 'A separate 20 mm wide strip across the 50 mm band removes 1,000 mm². That leaves 139.58 cm². If the strip overlaps an existing cold area, deduct only the newly affected portion.'],
      ],
      selectionCase: 'A clamp can clear the sensor boss while the winding still crowds the edge of the opening. If discoloration follows that edge, compare the approved winding clearance, barrel roundness and contact marks on the isolated, cooled assembly. Request a revised winding layout or a wider band where space permits.',
      tableNote: 'Average W/cm² = 100 × watts ÷ (π × installed diameter × width − total unheated area) in millimetres and mm². The example uses assumed layout dimensions. Apply the selected construction’s own area and derating rules. A loose contact patch is a fit problem and should not be entered as a designed cold area.',
      links: [['Check clamp and opening positions', '#band-clamp-arc-spacing'], ['Compare one-piece and split constructions', '#band-heater-construction-fit']],
    },
  ]],
  ['coil-heaters', [
    'How can two sections of one hot runner coil deliver different watts per millimetre?',
    ['A ', ['Tempco Mightyband nozzle case study', nozzle], ' describes concentrating heating capacity near the gate to offset local losses. The example here isolates one possible design variable, the pitch of a cable with uniform power along its active length. Confirm the actual winding and resistance distribution with the supplier.'],
    {
      anchor: 'coil-axial-distribution', sizingTool: 'coilPitchPower',
      answer: 'Closer turns put more active cable into each millimetre of nozzle length. In a 360 W coil with two groups of four complete turns, a 3 mm pitch near the gate delivers about 15 W per axial mm. A 6 mm pitch on the body delivers about 7.51 W per axial mm.',
      table: [
        ['22 mm winding diameter measured at the cable centerline', 'How the two active sections compare'],
        ['Gate end, four revolutions at 3 mm pitch', 'The cable advances 12 mm along the nozzle and uses about 276.72 mm of active cable. Its share is about 179.75 W.'],
        ['Body, four revolutions at 6 mm pitch', 'The cable advances 24 mm and uses about 277.50 mm of active cable. Its share is about 180.25 W.'],
        ['Drawing with five visible turn centers', 'The first and fifth centers delimit four pitch intervals. Divide the measured span by four to obtain pitch. For the calculation count complete revolutions between the marked section boundaries.'],
      ],
      selectionCase: 'If the gate freezes after replacement, align both drawings at the nozzle shoulder and compare the first active turn, zone boundary and sensor location. Reversing a graded coil could move the dense section away from the gate. Verify orientation and cable width against the drawing before ordering. Do not stretch the coil to change pitch in the field.',
      tableNote: 'Helical cable length = revolutions × √[(π × centerline diameter)² + pitch²]. Allocate watts in proportion to active cable length, then divide by axial advance. Exclude cold tails and transition bends. This estimates axial power distribution, not contact heat flux or nozzle temperature.',
      links: [['Circular helix geometry from Wolfram MathWorld', helix], ['Check the installed envelope and pocket offset', '#coil-heater-pocket-clearance'], ['Compare nozzle drawing datums', '#hot-runner-coil-fit-and-pitch']],
    },
  ]],
];
