export const stageSelection = [
  'Should warm-up or production determine heating element power?',
  'A tool and its fixture need 5,400 kJ to reach operating temperature. Over 20 minutes that takes 4.5 kW plus 0.5 kW of average loss. A separate production stage requiring 6 kW including losses sets the larger thermal duty.',
  {
    anchor: 'heating-stage-load', sizingTool: 'heaterStages',
    answer: 'Compare the stages on the same heat balance. Sum mass × specific heat × temperature rise for each part that warms up. Divide the resulting kilojoules by available seconds and add average losses.',
    selectionCase: 'Shortening warm-up to 15 minutes raises its demand to 6.5 kW. The same machine now needs more heat during start-up. If production begins before warm-up ends, calculate the combined demand during that overlap.',
    tableNote: 'The larger stage average is a starting point. Confirm transient demand, available surface area, heat transfer and actual supply voltage.',
    links: [['Check tank recovery between draws', '/heating-elements/immersion-heaters/#tank-recovery-time'], ['Review airflow around a fin bank', '/heating-elements/tubular-heaters/finned/#fin-bank-bypass']],
  },
];

export const dutyCases = [
  ['silicone-drum-heaters', [
    'How much closure travel does a batch of drums need?',
    'Measure around the clean wall at band height on the smallest and largest drums. Subtract the longest installed band body from the smallest circumference for the minimum end gap. Subtract the shortest body from the largest circumference for the maximum gap.',
    {
      anchor: 'drum-band-closure-gap', sizingTool: 'drumWrap',
      answer: 'Compare both gaps with the permitted distance between the band ends on the closure drawing. Use the whole silicone body including cold ends, excluding the spring and buckle. Check the installed length under the specified tension.',
      tableNote: 'For a single measured drum, enter its circumference twice. If the drawing gives only the overall length including fastening hardware, request the band body dimension before using this check.',
      links: [['Review drum wall compatibility', '#briskheat-drum-band-material-reference'], ['Check coverage between ribs', '#silicone-drum-heater-metal-vs-poly']],
    },
  ]],
  ['flexible-heaters', [
    'Why does the smaller zone run hotter at the same wattage?',
    'Take the 71 cm² active footprint from the cutout example. A slot leaves 45 cm² in zone A and 26 cm² in zone B. At 9 W each, A carries 0.200 W/cm² and B carries 0.346 W/cm². The combined average of 0.254 W/cm² hides a 73% higher load in B than in A.',
    {
      kicker: 'Illustrative two-zone layout', anchor: 'flexible-zone-loads', sizingTool: 'padZones',
      answer: 'Divide the power in each circuit by its own active area. To compare layouts at equal surface load, split total watts in proportion to those areas.',
      selectionCase: 'For equal loading at 18 W total, ask the designer to evaluate 11.41 W in A and 6.59 W in B. If A sits over a heat sink and B spans an insulated corner, measure both plate temperatures under load before choosing the final split.',
      tableNote: 'Mark the two circuit boundaries, voltage per circuit, sensor positions and any gaps in the bond on one drawing. A local hot spot inside a single zone also warrants checking adhesive contact and trace spacing.',
      links: [['Subtract cutouts and cold borders', '#flexible-heater-active-area'], ['Check the adhesive layer at the higher zone load', '#flexible-bond-drop']],
    },
  ]],
  ['immersion-heaters', [
    'Will an industrial immersion heater keep up when cold water enters the tank?',
    'A 500 L tank heats from 20 to 60 °C in two hours with no draw. Once production starts, each minute 5 L of hot water leaves and 5 L at 20 °C enters. The tank volume stays constant. Assume 12 kW available to the water throughout.',
    {
      anchor: 'immersion-makeup-duty', sizingTool: 'tankMakeup', sizingAfter: true, quickAnswer: true,
      answer: 'Compare the initial warm-up with the heat needed to replace the hot water leaving the tank. Here the water needs 11.63 kW to warm up on time and 13.95 kW to hold temperature during continuous draw. With 12 kW available to the water, warm-up is on time but production falls 1.95 kW short.',
      drawing: {
        src: '/assets/immersion-water-duty.svg', width: 840, height: 480,
        alt: 'A 500 L batch warms from 20 to 60 °C in 120 minutes, followed by continuous replacement at 5 L per minute. A 12 kW supply lies between the two thermal demands.',
        caption: 'Separate stages. The 12 kW line marks available heat. At 4 L/min, the replacement water would need about 11.16 kW, leaving 0.84 kW before any losses.',
      },
      selectionCase: 'Warm-up load = 500 × 4.186 × 40 ÷ 7,200 seconds. Continuous makeup load = 5 × 4.186 × 40 ÷ 60. Use the actual inlet temperature during production if it differs from the initial fill temperature.',
      tableNote: 'For well-mixed liquid water at an assumed 1 kg/L and 4.186 kJ/(kg·K). The two loads occur at different times. Include vessel heating and losses in the final duty. If draw starts during warm-up, review the overlapping loads together.',
      links: [
        ['Choose the connection for the vessel', '#industrial-immersion-heater-tank-connection'],
        ['Include the metal tank and heat losses', '#immersion-cold-start'],
        ['Check recovery between intermittent draws', '#tank-recovery-time'],
        ['Verify power at the actual supply voltage', '#immersion-heater-rated-voltage-and-delivered-power'],
      ],
    },
  ]],
  ['immersion-heaters', [
    'Will an industrial immersion heater bring a cold tank up to temperature in one hour?',
    'Consider a 200 kg water batch heating from 20 to 60 °C. The water needs 33,440 kJ at 4.18 kJ/(kg·K). A 50 kg steel tank at an assumed 0.50 kJ/(kg·K) adds 25 kJ/K of heat capacity and another 1,000 kJ. With 0.8 kW average heat loss, the one-hour duty is about 10.37 kW.',
    {
      kicker: 'Illustrative water tank start-up', anchor: 'immersion-cold-start', sizingTool: 'coldTank',
      answer: 'Add the heat capacities of the liquid and the metal that warms with it. Multiply by the temperature rise, divide by the available seconds and add the average heat loss.',
      selectionCase: 'At 9 kW transferred into this tank, warm-up takes 70 minutes. At 12 kW it takes 51.25 minutes. If the larger unit fits the port, also verify active sheath area and minimum liquid coverage before selecting it. Compare the first batch with refill duty separately.',
      tableNote: 'Use a mixed batch without evaporation or draw-off. Provide the starting fill mass, vessel material, insulation and any measured hold power. Hold power at the final temperature may overstate the average loss during warm-up.',
      links: [['Check recovery between draws', '#tank-recovery-time'], ['Check actual terminal voltage', '#immersion-heater-rated-voltage-and-delivered-power'], ['Check pump-down on a rim-mounted heater', '/heating-elements/immersion-heaters/over-the-side/#rim-drawdown']],
    },
  ]],
  ['finned-tubular-heaters', [
    'How much space remains between fin turns after dust builds up?',
    'Two replacement elements can fit the same opening but collect dust at different rates. At a 6 mm axial pitch and 0.5 mm axial fin thickness, the clean gap is 5.5 mm. A 1 mm layer on each facing surface leaves 3.5 mm, a 36.4% reduction in clear width.',
    {
      kicker: 'Illustrative fin spacing check', anchor: 'fin-passage', sizingTool: 'finPassage',
      answer: 'Measure pitch parallel to the sheath. Subtract the axial thickness of one fin and the deposits on both opposing faces. The outer fin diameter alone cannot establish this clearance.',
      selectionCase: 'At 4 mm pitch the same deposits leave just 1.5 mm. Before choosing tighter spacing, compare pressure drop across a clean and a loaded bank at the same measured airflow. A larger gap also changes the available heat transfer area.',
      tableNote: 'Send the pitch, fin thickness, deposit pattern and cleaning interval. This geometry check cannot predict airflow, allowable wattage or sheath temperature. Verify fan performance, airflow interlock and high limit independently.',
      links: [['Check air bypass around the fin bank', '#fin-bank-bypass'], ['Review pitch and loading together', '#finned-tubular-heater-fin-width-pitch-and-loading']],
    },
  ]],
  ['over-the-side-immersion', [
    'Check Submergence and Lift-Out Clearance From the Tank Rim',
    'Use the rim or support face as the dimension reference and measure down into the tank. Check both the installed position during operation and the full path the heater takes during removal.',
    {
      anchor: 'over-the-side-rim-and-lift-clearance',
      answer: 'The rim-layout example gives 245 − 210 = 35 mm of liquid cover above the highest active sheath. This geometry example does not meet the cited PD411 manual’s 6–8 in cover guidance: 6 in is 152.4 mm, already 117.4 mm more than the example. Confirm the selected heater’s applicable requirement separately from its riser length, bottom clearance and lift-out height.',
      table: [
        ['Fit check', 'How to read the installed drawing'],
        [['Liquid cover at the highest heated point', '/guides/immersion-heater-sizing/#immersion-heater-submergence'], 'In a tank example, the lowest liquid surface while heating is 210 mm below the rim and the highest active sheath surface is 245 mm below it. The difference is 35 mm of liquid cover. Compare that value with the specified minimum.'],
        ['Compare the geometry example with the cited manual', 'PD411 gives 6–8 in above the effective heated portion, equivalent to 152.4–203.2 mm. Compared with 35 mm in this separate rim-layout example, the shortfall is 117.4 mm at the 6 in end and 168.2 mm at the 8 in end. Do not use the example’s positive cover as installation acceptance; obtain the selected unit’s required cover and operating-level protection.'],
        ['Clearance below the heater', 'If the lowest point of the sheath is 390 mm below the rim and a rack immediately beneath it is 420 mm below the rim, the vertical gap is 30 mm. Check the closest clearances to walls, racks and baskets in each operating position.'],
        ['Lift-out path above the rim', 'In the worked straight-lift example, the lowest sheath point is 390 mm below the rim and the top of the terminal enclosure starts 120 mm above it. The top reaches 510 mm above the rim when the lowest point reaches rim level. Check the opening and allow additional clearance for full withdrawal, handling and lifting equipment.'],
        ['Maximum fill and splashing', 'Check the highest liquid level and splash or cleaning exposure at the support, lead entry and terminal enclosure. Compare those conditions with the specified protection for the assembly.'],
      ],
      links: [['Compare liquid cover with the cited installation guidance', '#over-the-side-heater-catalog-tank-clearance']],
    },
  ]],
  ['over-the-side-immersion', [
    'Will the upper bend stay covered while the pump empties the tank?',
    'In a separate rim-mounted example, initial cover is 172.4 mm and the drawing requires 152.4 mm. A pump removes 36 L/min for 25 seconds. The 15 L withdrawal across 0.60 m² lowers the level by 25 mm. Cover falls to 147.4 mm, already 5 mm short even though the element is still submerged.',
    {
      kicker: 'Illustrative withdrawal cycle', anchor: 'rim-drawdown', sizingTool: 'rimDrawdown',
      answer: 'Measure cover vertically above the highest active point. Each litre removed per square metre of free horizontal area lowers the surface by one millimetre. Use the net outflow including any simultaneous refill.',
      selectionCase: 'If a rack reduces the free area to 0.50 m² throughout the same drop, the level falls 30 mm. Show the lowest level during the entire cycle on the rim drawing. Moving the heater down also reduces clearance to the rack.',
      tableNote: 'Use the approved cover for the actual assembly. This constant-area estimate excludes waves, local drawdown and changing tank cross-section. Verify independent low-level protection before operation. Never derive a trip delay from this example.',
      links: [['Check the riser and rack against the lowest level', '#over-the-side-heater-depth-window'], ['Check access for lifting out the heater', '#over-the-side-rim-and-lift-clearance']],
    },
  ]],
  ['tubular-heaters', [
    'Can the first heated section fall inside the mounting wall?',
    'Measure from the same terminal-side shoulder on both drawings. A 32 mm nominal cold end with a possible 2 mm shift toward the terminal can begin heating at 30 mm. If the mounting stack ends at 29 mm, only 1 mm remains beyond it. A specified 3 mm setback requires at least 34 mm nominal.',
    {
      kicker: 'Illustrative replacement tolerance check', anchor: 'tubular-cold-end-stack', sizingTool: 'coldEndStack',
      answer: 'Compare the earliest heated point with the farthest installed edge of the wall, bushing or insulation. Include the required setback and use the actual tolerance on the start of the winding.',
      selectionCase: 'On a U-shaped replacement with fixed developed length, extending both cold ends from 32 to 34 mm removes 4 mm of heated length. At the same watts and diameter, reducing 320 mm to 316 mm increases average sheath loading by about 1.27%.',
      tableNote: 'Send the compressed seal thickness, maximum wall stack and first heated point on each leg. Check thermal movement separately. A lead length or threaded stud length cannot establish the winding position.',
      links: [['Check active length around the return bend', '#tubular-heater-u-bend-length'], ['Recheck available sheath area at the new cold length', '#required-sheath-length']],
    },
  ]],
  ['defrost-heaters', [
    'Why is the heater on for only part of a defrost cycle?',
    'A 1,200 W heater bank scheduled for 20 minutes could use 0.40 kWh per cycle. If the termination control opens after 12 minutes and stays open, the bank uses about 0.24 kWh. Four identical cycles use 0.96 kWh per day.',
    {
      anchor: 'defrost-cycle-energy', sizingTool: 'defrostEnergy',
      answer: 'Compare the timer window with the actual heater current trace. Include only energized intervals. A temperature termination event can end heating before the timer expires.',
      table: [
        ['Observation', 'Check before replacing the element'],
        ['Ice remains around one part of the coil', 'Map the ice pattern against the heated span, clip positions and termination sensor. Check whether every branch draws its expected current.'],
        ['The evaporator clears but water refreezes below it', 'Review the drain route, pan contact and drain heater timing separately. A longer evaporator heating interval may leave the drain problem unchanged.'],
        ['The timer runs with no heater current', 'Compare the controller event log with the cutoff and branch status. Have a qualified technician verify the circuit without bypassing the protection.'],
      ],
      selectionCase: 'Two 600 W elements on the same schedule share the 1,200 W calculation. A separate 100 W pan heater energized for 18 minutes adds 0.03 kWh per cycle. The combined estimate becomes 1.08 kWh per day for four cycles.',
      tableNote: 'Electrical energy does not establish how much ice melted. Confirm termination and drainage against the equipment procedure before changing any settings.',
      links: [['Review evaporator circuit and fit', '/heating-elements/defrost-heaters/evaporators/#evaporator-defrost-coil-and-circuit'], ['Check the drain pan heater route', '/heating-elements/defrost-heaters/drain-pans/']],
    },
  ]],
  ['immersion-heaters', [
    'Can an immersion heater recover before the next tank draw?',
    'A tank at 60 °C loses 20 kg of water and receives 20 kg at 15 °C. At 4.18 kJ/(kg·K), the refill creates a 3,762 kJ deficit. With 6 kW entering the tank and 0.5 kW lost, recovery takes 11.4 minutes.',
    {
      anchor: 'tank-recovery-time', sizingTool: 'tankRecovery',
      answer: 'For a single refill, multiply the replacement mass by specific heat and the difference between target and inlet temperatures. Divide by net heating power to get seconds. For a cold start, include the full liquid inventory and the energy needed to warm the vessel.',
      table: [
        ['Change one condition', 'What a 6 kW transfer can recover in ten minutes'],
        ['15 °C inlet and 60 °C target', 'With 0.5 kW average loss, 3,300 kJ remains for the refill. That covers about 17.54 kg.'],
        ['5 °C inlet and the same target', 'The rise increases to 55 °C. Capacity falls to about 14.35 kg, so even a 15 kg refill misses the interval.'],
        ['Tank reaches temperature but the outlet runs cold', 'Compare temperatures at the control probe and outlet during the draw. Check mixing and the inlet location before increasing installed watts.'],
      ],
      selectionCase: 'A ten-minute cycle needs 6.77 kW transferred to the tank. If the installation cannot accommodate more power, reducing each refill to 15 kg cuts recovery to about 8.55 minutes at the original power.',
      tableNote: 'Check temperature uniformity and minimum liquid coverage during the draw. Verify sheath loading and actual terminal voltage before specifying a higher rating.',
      links: [['Check minimum liquid level', '#minimum-liquid-level-example'], ['Verify output at the installed voltage', '#immersion-heater-rated-voltage-and-delivered-power']],
    },
  ]],
  ['tubular-heaters', [
    'How much heated length does a tubular element need at a given watt density?',
    'For 240 W on an 8 mm sheath, an illustrative project limit of 3 W/cm² requires 80 cm² of active surface. Divide by the circumference to obtain 318.31 mm of heated length.',
    {
      anchor: 'required-sheath-length', sizingTool: 'sheathLength',
      answer: 'Calculate minimum active length in millimetres as 100 × watts / (π × diameter in mm × allowable W/cm²). Use a limit confirmed for the actual medium and installation.',
      selectionCase: 'The U-bend example with 48 mm outside width, 174 mm reach and two 25 mm cold ends provides about 312.832 mm. It falls short by 5.48 mm. Adding 3 mm of reach to both legs provides 6 mm more heated length if the bend and cold sections stay unchanged.',
      tableNote: 'That leaves only about 0.52 mm nominal reserve. Review tolerances, support positions and local heat transfer before accepting the revised drawing.',
      links: [['Calculate the active length from outside bend dimensions', '#tubular-heater-u-bend-length']],
    },
  ]],
  ['mica-band-heaters', [
    'Why does a mica band close unevenly across its width?',
    'A barrel measuring 100.0 mm at one edge and 99.6 mm at the other has a circumference difference of 1.26 mm. A 5 mm split at the larger end would correspond to about 3.74 mm at the smaller end for equal wrapped lengths.',
    {
      anchor: 'mica-band-taper', sizingTool: 'micaTaper',
      answer: 'Measure the barrel at both axial edges at the same temperature. Multiply the diameter change by π to estimate the change in available arc length. Use the split measured along the barrel surface.',
      selectionCase: 'If the observed difference is much larger, check each section at several angles for ovality and inspect for debris, raised seams or a clamp riding on a fitting. Send both edge measurements and the installed split to the supplier.',
      tableNote: 'A stiff band may bridge the smaller end. This geometry check cannot establish contact pressure or tightening torque.',
      links: [['Check clamp construction limits', '#tempco-mica-band-clamp-limits'], ['Calculate the active face load', '#mica-band-developed-arc']],
    },
  ]],
  ['finned-tubular-heaters', [
    'Can a normal duct outlet temperature hide low airflow through the fins?',
    'With 1,000 m³/h of inlet air and 25% bypass, only 750 m³/h crosses the fin bank. At 1.2 kg/m³ and 1.005 kJ/(kg·K), 6 kW delivered to that stream raises its temperature by 23.88 °C. After mixing, the rise is only 17.91 °C.',
    {
      anchor: 'fin-bank-bypass', sizingTool: 'finBypass',
      answer: 'Yes. Divide heat delivered to the air by the mass flow through the bank and the specific heat. Air passing around the bank can lower the mixed outlet reading while the heated stream runs hotter.',
      selectionCase: 'At 50% bypass and unchanged total flow and heat transfer, the heated stream rises by 35.82 °C. The mixed rise stays at 17.91 °C. Check perimeter gaps and airflow distribution across the bank before increasing power.',
      tableNote: 'Use actual inlet volume and density on the same basis. Verify minimum local velocity, pressure drop and overtemperature protection separately.',
      links: [['Review fin pitch and loading limits', '#finned-tubular-heater-fin-width-pitch-and-loading'], ['Check opening and fin clearance', '#finned-heater-fit-check']],
    },
  ]],
];
