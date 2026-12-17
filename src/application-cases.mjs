export const applicationCases = [
  ['steam-iron-heating-elements', [
    'How much metal remains between the steam channel and the cast-in heater?',
    'In a section through the sheath center, a 9 mm center depth and an 8 mm maximum sheath diameter put the nearest sheath surface 5 mm below the reference face. A 3.5 mm channel leaves 1.5 mm before allowing for heater movement during casting.',
    {
      anchor: 'soleplate-channel-web', sizingTool: 'soleplateWeb',
      answer: 'Subtract the deepest channel, the largest sheath radius and the maximum shift toward the channel from the nominal heater center depth. Take all depths from the same finished face.',
      selectionCase: 'With 0.4 mm of possible movement, the remaining metal falls to 1.1 mm. If the drawing calls for 1.5 mm, a nominal center depth of 9.4 mm would just meet that dimension. Check the opposite working face and thermostat pocket before accepting a deeper heater path.',
      table: [
        ['Drawing discrepancy', 'What to request'],
        ['Channel depth starts from the casting blank', 'Reconcile the machining stock with the finished datum. Do not subtract a finishing allowance twice.'],
        ['Channel turns near the heater return bend', 'Overlay the full sheath envelope and passage geometry in three dimensions. A straight section can miss the closest approach.'],
        ['First articles vary at one end', 'Compare section measurements with the locating fixture and tolerance on the heater centerline at that end.'],
      ],
      tableNote: 'The dimensions illustrate a drawing review. Required wall thickness, casting integrity and thermal protection depend on the approved soleplate design.',
      links: [['Review the cast-in assembly', '/heating-elements/cast-in-heaters/']],
    },
  ]],
  ['electric-dryer-heating-elements', [
    'Why can an electric dryer still heat with one open coil?',
    'For a dryer with two parallel branches at 240 V, a 24 Ω operating resistance gives 2,400 W and a 36 Ω branch gives 1,600 W. Together they deliver 4,000 W. If the second branch opens, the first can still deliver 60% of the original heating power.',
    {
      anchor: 'dryer-branch-power', sizingTool: 'dryerBranches',
      answer: 'Check the original circuit diagram for separately switched branches. For each energized parallel branch, divide the square of its terminal voltage by its operating resistance. Compare the result with the commanded heating stage.',
      table: [
        ['Service observation', 'How to distinguish the causes'],
        ['Reduced heat on every high-stage cycle', 'Compare the stage command with the recorded branch currents. The example draws 10 A on A and about 6.67 A on B.'],
        ['Full heat initially, then frequent cutouts', 'Review the blower, lint path, vent restriction and cutoff position. Increasing wattage can aggravate a flow problem.'],
        ['Continuity across the assembly', 'A parallel path can mask an open branch. A qualified technician should follow the isolated branch test in the appliance service procedure.'],
      ],
      selectionCase: 'With A open instead, only 1,600 W remains. Specify the rating and terminals for each stage when requesting a replacement frame. Total wattage alone cannot distinguish these two failures.',
      tableNote: 'Keep all thermal protection in service. For an isolated cold resistance check, use the manufacturer’s cold limits for the exact assembly.',
      links: [['Compare cold and operating resistance', '/guides/heating-element-resistance/#cold-and-insulation-resistance']],
    },
  ]],
  ['garment-steamer-heating-elements', [
    'Can the heater sustain the advertised steam rate after warm-up?',
    'Heating water from 20 to 100 °C takes approximately 334.4 J/g. Vaporizing it takes another 2,257 J/g. With 1,500 W reaching the water, the estimated continuous rate is 1,500 × 60 / 2,591.4 = 34.73 g/min.',
    {
      anchor: 'continuous-steam-rate', sizingTool: 'steamRate',
      answer: 'For continuous makeup, include both the heat needed to warm each gram of incoming water and the energy to vaporize it. Use average power delivered to the water over the measurement interval.',
      table: [
        ['Observed behavior', 'What to record'],
        ['Strong first burst, weaker sustained flow', 'Separate stored heat from sustained output. Log the water feed and heater duty after the boiler reaches a repeatable cycle.'],
        ['Water use exceeds collected steam', 'Check for liquid carryover, drainage and changing boiler inventory. Reservoir mass loss alone cannot establish dry steam output.'],
        ['Output falls as scale builds', 'Compare the control cycle and temperature record with the original service condition. Review water quality and approved maintenance procedures.'],
      ],
      selectionCase: 'At 20 °C feed, 35 g/min requires about 1,512 W net. A 1,500 W electrical nameplate cannot supply that continuously under these assumptions, even before thermal losses. At 60 °C feed the same 1,500 W net would yield about 37.13 g/min.',
      tableNote: 'This example uses atmospheric boiling and a mean liquid heat capacity of 4.18 J/(g·K). For a pressurized generator, use the actual feed and steam enthalpies.',
      links: [['Check minimum boiler coverage', '/guides/immersion-heater-sizing/#immersion-heater-submergence']],
    },
  ]],
  ['pvc-conduit-heaters', [
    'Will the active wrap cover the entire PVC conduit bend?',
    'For a 90° change in direction at a 150 mm centerline radius, the curved length is 235.62 mm. With an illustrative 30 mm heated allowance on each end, the required active length becomes 295.62 mm.',
    {
      anchor: 'conduit-bend-coverage', sizingTool: 'conduitArc',
      answer: 'Multiply the centerline bend radius by the angle in radians, then add the specified straight allowances. Compare that length with the heating pattern along the conduit. Closures and unheated borders can make a wrap longer than its active zone.',
      selectionCase: 'A 320 mm wrap with 20 mm inactive at each end heats only 280 mm and falls short by 15.62 mm. At a 45° bend with the same radius and allowances, the geometry requires 177.81 mm. Verify the permitted process for each bend.',
      table: [
        ['Dimension on the drawing', 'Common source of error'],
        ['Inside bend radius', 'For round conduit, add half the actual outside diameter to obtain the centerline radius. Check the drawing convention first.'],
        ['Wrap width around the conduit', 'Use actual outside diameter to check circumferential fit. Never assume the active heating surfaces can overlap.'],
        ['Two bends close together', 'Mark both tangent pairs and the straight length between them. Check whether reheating the first bend is permitted.'],
      ],
      tableNote: 'Coverage does not establish a permitted bend radius, temperature or dwell time. Use the conduit and heater manufacturers’ instructions and applicable installation requirements.',
      links: [['Review contact heater mounting', '/guides/choose-a-heating-element/#mount-contact-heaters']],
    },
  ]],
  ['uhv-loop-thermocouple-feedthroughs', [
    'Does a pressure rise after bakeout prove the UHV feedthrough leaks?',
    'A 20 L isolated volume rises from 2 to 5 µPa over 600 seconds at stable temperature. Multiplying volume by the pressure change and dividing by elapsed time gives 1 × 10⁻⁹ mbar·L/s for the entire isolated volume.',
    {
      anchor: 'uhv-pressure-rise', sizingTool: 'vacuumRise',
      answer: 'A chamber pressure rise measures net gas accumulation. Outgassing, trapped volumes, seals and the test fixture can all contribute. A component helium leak test answers a separate question.',
      table: [
        ['Record', 'Why it matters for a loop feedthrough'],
        ['Pressure and time trace', 'Include the isolated volume, gauge location, valve state and time since cooling. Compare equal intervals after the same conditioning cycle.'],
        ['Assembly during bakeout', 'Identify which leads, connectors and loop joints were present. Confirm the allowed cycle for every installed component.'],
        ['Leak-test report', 'Match the serial number, tracer gas, method, instrument sensitivity and acceptance limit to the tested boundary. Identify any fixture seals included in the result.'],
      ],
      selectionCase: 'If the next 600 seconds show a rise of only 1 µPa, the apparent gas load falls to about 3.33 × 10⁻¹⁰ mbar·L/s. That trend warrants a check of stabilization and surface gas release. It cannot locate or rule out a leak.',
      tableNote: 'Use absolute pressure in micropascals. One µPa equals 10⁻⁸ mbar. A flat trace can also reflect limited gauge resolution or residual pumping.',
      links: [['Compare CF flange and connector bakeout limits', '/temperature-sensors/accessories/vacuum-feedthroughs/cf-flange/#cf-feedthrough-flange-seal-and-connector-temperature'], ['Identify the loop side and test boundary', '#uhv-loop-feedthrough-flange-and-termination']],
    },
  ]],
];
