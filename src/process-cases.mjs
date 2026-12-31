export const processCases = [
  ['air-fryer-heating-elements', [
    'Will the replacement air fryer tube clear the fan when hot?',
    'In an example section, the tube center is 19 mm from the bracket and the nearest blade face is 11 mm from it. An 8 mm tube leaves a 4 mm static gap. Allowing 0.8 mm of blade travel and 0.5 mm of tube movement reduces the gap to 2.7 mm.',
    {
      anchor: 'fan-sweep-clearance', sizingTool: 'fanEnvelope',
      answer: 'At the closest point in the blade sweep, subtract the tube radius and both movements toward each other from the axial centerline-to-blade distance. Measure both positions from one bracket face.',
      table: [
        ['Fit issue', 'What to verify on the drawing'],
        ['Gap is below a 3 mm requirement', 'This example is short by 0.3 mm. A centerline at 19.3 mm would just meet the gap. Recheck the opposite guard and chamber wall before accepting a revised bracket.'],
        ['Noise occurs only after warm-up', 'Compare the hot tube envelope and fan end play with the cold assembly. Include the return bend and unsupported spans.'],
        ['New tube has the same overall width', 'Confirm the mounting offset, tube diameter and clip locations. If the drawing already gives the nearest tube surface, do not subtract the radius again.'],
      ],
      tableNote: 'Use the appliance maker’s clearance limits and approved inspection procedure. This axial check does not cover electrical spacing or the complete fan sweep.',
      links: [['Review tube bend and cold-end dimensions', '/heating-elements/tubular-heaters/']],
    },
  ]],
  ['muffle-furnace-thermocouples', [
    'Will a replacement muffle furnace thermocouple put the junction back in the same spot?',
    'The old tip reaches 180 mm from its seat. Its junction is 8 mm behind the tip. The original hot face is 130 mm from the seat, so the junction projects 180 − 8 − 130 = 42 mm into the chamber. After relining, the hot face is 145 mm from the seat.',
    {
      anchor: 'lining-junction-projection', quickAnswer: true, sizingTool: 'furnaceLining', sizingAfter: true,
      answer: 'Use the junction position, not just the overall probe length. Measure the old projection past the hot face. Add it to the new seat-to-hot-face distance and the replacement junction setback. Compare that required tip reach with the guard limit before ordering.',
      drawing: {
        src: '/assets/muffle-probe-guard.svg', width: 840, height: 480,
        alt: 'Old and relined muffle furnace sections. Restoring 42 mm junction projection needs a 195 mm tip reach past a 190 mm limit.',
        caption: 'The dot marks the measuring junction inside the closed tip. The dashed limit already allows for clearance to the guard and load.',
      },
      table: [
        ['Replacement setback', 'Projection at old length', 'Reach for 42 mm projection', 'Against 190 mm limit'],
        ['8 mm', '27 mm', '145 + 42 + 8 = 195 mm', '5 mm over'],
        ['12 mm', '23 mm', '145 + 42 + 12 = 199 mm', '9 mm over'],
      ],
      selectionCase: 'Both proposed tips would encroach on the guard clearance. Ask the furnace designer to review the seat and junction design. If either setback is unknown, request a section drawing instead of assuming the junction sits at the tip.',
      tableNote: 'Use the same axial datum and thermal condition for both drawings. After replacement, verify the mapped temperature under load. Geometry alone cannot establish accuracy.',
      links: [['Check heat conduction and installation depth', '/guides/thermocouple-installation/'], ['Review the complete furnace cycle', '/thermocouples/high-temperature/#furnace-cycle-review']],
    },
  ]],
  ['radiator-heating-elements', [
    'Can a radiator element touch a divider after it heats up?',
    'A 600 mm rod facing a divider 606 mm from the seal has 6 mm of cold clearance. With an illustrative mean expansion coefficient of 17 µm/(m·K) and a 100 K rise, the rod grows 1.02 mm. If the divider also moves 0.5 mm toward the seal, 4.48 mm remains.',
    {
      anchor: 'radiator-hot-clearance', sizingTool: 'radiatorGrowth',
      answer: 'Start with the smallest cold gap measured from the installed sealing face. Subtract the axial growth of the rod and any divider movement toward the rod. Use the mean metal temperature rise over the expanding length.',
      selectionCase: 'For a 5 mm hot clearance requirement the example misses by 0.52 mm. A 599 mm rod under the same assumptions leaves about 5.48 mm. Before changing length, check whether the active section would still fit the permitted wetted zone at the specified rating.',
      tableNote: 'For free growth in mm, multiply cold length in mm by the mean expansion coefficient in µm/(m·K) and temperature rise in K, then divide by one million. Confirm the effective coefficient of the assembled element and any constraints at its supports.',
      links: [['Check active area at the required power', '/guides/heating-element-watt-density/']],
    },
  ]],
  ['drain-pan-heating-elements', [
    'Why does a drain pan freeze after the evaporator finishes defrosting?',
    'In one timing example the pan heater runs from minute 2 to 16. Water reaches the tray from minute 5 to 19. Both intervals last 14 minutes, yet they overlap for only 11 minutes. The final 3 minutes of runoff arrive after the heater switches off.',
    {
      anchor: 'runoff-timing', sizingTool: 'drainTiming',
      answer: 'Compare the actual pan heater current trace with the first and last water reaching the outlet. Use the same time origin for both records. The coil defrost command may end before the last water reaches the tray.',
      table: [
        ['Where ice first appears', 'What to compare before changing watts'],
        ['At the first arrival of water', 'Check the tray temperature at first runoff. Even an energized tube may need time to warm the outlet area.'],
        ['At the outlet after shutdown', 'Check late runoff, residual tray heat, outlet slope and the separate drain line heater. A clear pan can still drain into a frozen line.'],
        ['At one corner during the entire cycle', 'Inspect the installed slope and clip locations. Compare local pooling with the heated path and identify cold sections.'],
      ],
      tableNote: 'The timing result measures duration only. Use the equipment maker’s defrost sequence, fan delay and protection limits when reviewing any change.',
      links: [['Check the separate evaporator heater circuit', '/heating-elements/defrost-heaters/evaporators/']],
    },
  ]],
  ['incubator-heating-elements', [
    'Can a controller offset bring every incubator shelf into range?',
    'For a target of 37 ± 0.5 °C the allowable span is 1 K. Simultaneous readings of 36.3 and 37.5 °C already span 1.2 K. Including a 0.1 K allowance on each reading increases the span to 1.4 K. No common temperature shift can fit both extremes into the band.',
    {
      anchor: 'shelf-temperature-spread', sizingTool: 'chamberSpread',
      answer: 'Compare the coldest and warmest stabilized readings under the same load. A uniform shift moves both readings together and leaves their separation unchanged.',
      table: [
        ['Observed pattern', 'Diagnostic check'],
        ['A cold shelf follows a particular sensor', 'Cross-check the probes together at one location before changing the heater or air path.'],
        ['The same corner stays cold after exchanging probes', 'Inspect shelf blockage, fan direction and return airflow. Compare the replacement heater’s active span with the original.'],
        ['All locations read low by similar amounts', 'Compare controller and reference readings at one point. Check delivered power and duty cycle before attributing the difference to a common sensor offset.'],
      ],
      selectionCase: 'If the same setup instead measures 36.5 to 37.1 °C, the illustrative 0.1 K allowance leaves common shifts from +0.1 to +0.3 K. Verify the loaded chamber again after any approved adjustment.',
      links: [['Separate reference and instrument error', '/guides/temperature-sensor-calibration/']],
    },
  ]],
  ['distiller-heating-elements', [
    'Why does scale build up near the end of a distiller batch?',
    'A 4 kg water charge reduced by 3.2 kg of evaporation leaves 0.8 kg. If all nonvolatile salts remain dissolved, their mass concentration per kg of liquid rises to five times its starting value. With a specified minimum of 1 kg remaining, this endpoint is already 0.2 kg too low.',
    {
      anchor: 'distiller-residual-charge', sizingTool: 'stillResidue',
      answer: 'Water leaves as vapor while nonvolatile minerals remain in the boiler. For a batch without makeup water, divide the initial liquid mass by the remaining mass to estimate the concentration factor before precipitation.',
      table: [
        ['Batch observation', 'Interpretation for heater selection'],
        ['3 kg vaporized from the same charge', 'One kg remains and the ideal factor falls to four. This just reaches the example minimum with no allowance for continued boiling after switch-off.'],
        ['Collected distillate is less than water lost', 'Account for vapor losses, liquid held in the condenser and any discharge. Receiver mass alone can overstate the water still covering the heater.'],
        ['Deposit follows the upper section of the tube', 'Compare the lowest permitted liquid line with the active span. Review local loading, water chemistry and the approved cleaning method.'],
      ],
      tableNote: 'Once solids precipitate, this ratio no longer gives the actual dissolved concentration. Confirm minimum coverage from the chamber geometry and operating instructions.',
      links: [['Estimate the temperature drop through an existing scale layer', '/heating-elements/immersion-heaters/low-watt-density-water/#water-element-scale']],
    },
  ]],
  ['armored-thermocouples', [
    'Why does the thermocouple lead fail just beyond the armor?',
    'Suppose a guide rubs the cable from 100 to 470 mm along the lead during a full stroke. With 20 mm of extra coverage at both ends, protection must extend from 80 to 490 mm. A 400 mm sleeve starting at 80 mm ends 10 mm short.',
    {
      anchor: 'armor-travel-coverage', sizingTool: 'armorSweep',
      answer: 'Mark where the guide touches the cable at both ends of travel and at intermediate positions. Measure along the cable from one fixed termination. Compare that interval with the continuous protected section, excluding fittings.',
      selectionCase: 'Moving the same sleeve 10 mm toward the far end covers that end but consumes the near-end allowance. The drawing needs at least 410 mm of continuous protection for this example. Confirm whether a longer sleeve would move its termination into a flexing bend.',
      tableNote: 'Abrasion protection does not establish continuous-flex capability. For an intermittent reading at one carriage position, review strain relief, the permitted dynamic bend radius and conductor continuity with the machine isolated.',
      links: [['Trace intermittent thermocouple readings', '/guides/how-to-test-a-thermocouple/']],
    },
  ]],
  ['retort-thermocouples', [
    'How much of a retort probe difference comes from sampling time?',
    'A reference records 110 °C and then 114 °C twenty seconds later. A nearby probe reads 112.8 °C at second 15. Comparing it with the final reference reading suggests a −1.2 °C difference. Linear interpolation at second 15 gives 113 °C, reducing the difference to −0.2 °C.',
    {
      anchor: 'retort-sample-time', sizingTool: 'retortTime',
      answer: 'Align the clocks first. For a short, nearly linear ramp, multiply the reference temperature change by the fraction of the interval elapsed and add it to the first reading. Subtract this estimate from the probe reading.',
      table: [
        ['Comparison problem', 'What to record'],
        ['Both loggers show the same minute', 'Check timestamp resolution, actual scan order and whether the timestamp marks the start or end of a scan. Retain the raw records.'],
        ['The ramp changes direction between records', 'Use closer reference samples. A straight line between the endpoints can miss the peak.'],
        ['The difference persists at a stable temperature', 'Verify sensing locations, construction and the input channel against a reference. Keep the equipment sensor and load probe roles distinct.'],
      ],
      tableNote: 'This comparison is for diagnosing measurement differences. Use the approved protocol and original data for process acceptance.',
      links: [['Check lead routing through a sealed feedthrough', '/thermocouples/autoclave/#autoclave-feedthrough-reach']],
    },
  ]],
];
