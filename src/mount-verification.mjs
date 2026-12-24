export const mountVerification = [
  ['flanged-immersion', [
    'Can a replacement flange match the bolt pattern and still fail the installation review?',
    ['The scope of ', ['ASME B16.5', 'https://www.asme.org/codes-standards/find-codes-standards/b16-5-pipe-flanges-flanged-fittings-nps-1-2-nps-24-metric-inch-standard'],
      ' covers pressure–temperature ratings, materials, dimensions, tolerances and marking for specified flanges and fittings. Identify the applicable standard and edition on the vessel drawing. Verify the complete heater assembly rating with its supplier.'],
    {
      anchor: 'flange-rating-removal',
      answer: 'Yes. Check the mating joint, the clear opening inside the vessel and the space to remove the heater as three separate dimensions on the drawing. A matching bolt circle alone cannot establish the face type, the pressure rating at temperature or the removal path.',
      table: [
        ['Replacement review', 'Evidence to compare before release'],
        ['Mating joint', 'Match nominal size, standard, class, material group, facing, bolt count, hole diameter and bolt circle. Confirm the gasket seating band and bolting. A Class 150 marking alone does not give an allowable pressure in psi.'],
        ['Inside the nozzle', 'Compare the smallest finished bore with the widest support or spacer that must pass through it. Mark the first heated point relative to the inside wall and the lowest operating level.'],
        ['Outside the vessel', 'With 1,500 mm to a fixed wall, 1,200 mm reach and 100 mm for handling, only 200 mm remains for the attached head. A 250 mm housing leaves a 50 mm shortfall.'],
      ],
      selectionCase: 'A proposed 190 mm terminal housing would leave 10 mm beyond the example handling allowance. Ask for a revised drawing showing the cable entry, lid travel, lifting points and supports. Check the electrical enclosure requirements again before accepting the shorter housing.',
      tableNote: 'Measure from the same mating face for both the outside obstruction and the insert reach. The axial estimate assumes a straight pull. It cannot qualify the pressure boundary or a lifting plan.',
      links: [['Check the maximum attached projection', '#flanged-heater-withdrawal-space'], ['Review the lined nozzle opening', '#flanged-heater-reduced-nozzle-clearance']],
    },
  ]],
  ['screw-plug-immersion', [
    'Can the element position change without changing how the screw plug seals?',
    ['Use the ', ['Swagelok thread and end connection identification guide', 'https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf'],
      ' to distinguish the thread form from the seal location. NPT seals on the tapered threads with an appropriate sealant. A parallel G thread needs the specified mating seal geometry. Confirm the complete end connection on the drawing.'],
    {
      anchor: 'plug-seal-fixed-seat',
      answer: 'Ask the manufacturer to review the element dimensions from the approved plug seat. Keep the required thread engagement and sealing method fixed. Backing out a plug to gain tip clearance can compromise the seal.',
      table: [
        ['Illustrative fixed-seat drawing', 'Check both extremes against 20 mm minima'],
        ['Nominal first heat and tip gap both 25 mm', 'With 3 mm outward and 6 mm inward seating variation, the first heated point can approach to 22 mm past the wall. The smallest tip gap is 19 mm.'],
        ['Move both element features on a revised drawing', 'The wall allows up to 2 mm outward movement. The tip needs at least 1 mm outward movement. The common design range is 1 to 2 mm outward, shown as −2 to −1 mm with inward positive.'],
        ['Choose 1.5 mm outward for review', 'The new nominal distances are 23.5 mm past the wall and 26.5 mm to the obstruction. Both worst-case distances become 20.5 mm, leaving 0.5 mm at each end.'],
      ],
      selectionCase: 'If the port drawing is missing, record the marking, thread taper, pitch and any shoulder, spotface or seal recess. A 14-thread-per-inch reading occurs on both ½ NPT and G ½. Request positive identification before selecting a mating plug or seal.',
      tableNote: 'The range describes a change to the element drawing with the same seating tolerances. If the range is empty, review the active span and available depth. Use the joint manufacturer’s assembly procedure and specified leak test.',
      links: [['Check the drawing shift range', '#plug-seat-variation'], ['Compare the NPT and BSPP pitch table', '#pipe-thread-pitch']],
    },
  ]],
  ['tri-clamp-immersion-heaters', [
    'Will a Tri-Clamp heater clear the ferrule, compressed gasket and vessel nozzle?',
    ['The ', ['L.J. Star sanitary clamp guidance', 'https://www.ljstar.com/three-steps-reliable-sanitary-clamp-connections/'],
      ' calls for aligned ferrules, a correctly seated gasket bead and inspection for damage. Excessive tightening can push the gasket into the flow path. Use the installed gasket profile and the actual ferrule bore for the clearance check.'],
    {
      anchor: 'clamp-gasket-passage', sizingTool: 'clampPassage',
      answer: 'Compare the heater envelope with the smallest opening at each interface. For a constant round envelope centered in the joint, the radial gap is half the difference between the limiting diameter and the heater diameter. Verify the assembled joint as well as the insertion path.',
      table: [
        ['Illustrative joint around a 32 mm heater envelope', 'Drawing requires a 1 mm radial gap'],
        ['35 mm ferrule bore and 36 mm nozzle', 'The smaller metal bore alone would give 1.5 mm per side. Neither the nominal clamp size nor the outside flange diameter gives this dimension.'],
        ['33 mm minimum installed gasket opening', 'The gasket sets the limiting diameter. Only 0.5 mm remains per side, leaving a 0.5 mm shortfall against the example drawing.'],
        ['34 mm minimum opening after a joint review', 'The radial gap is exactly 1 mm. There is no spare clearance for offset or further variation. Verify the approved seal profile and dimensional tolerances.'],
      ],
      selectionCase: 'If product collects at the ferrule after cleaning, review gasket alignment, damage, compression and any step at the bore. Check drainage and cleaning coverage around the heater supports in the installed orientation. Obtain the approved seal material for both the process and the cleaning cycle.',
      tableNote: 'The example gap is a mechanical drawing requirement. It does not establish hygienic acceptance. For stepped parts check each local diameter separately. Confirm joint pressure and temperature limits, cleanability and any required certification for the complete assembly.',
      links: [['Review clamp flange sizes', '#tri-clamp-flange-and-clear-passage'], ['Check ferrule and tank details', '#selection-checklist']],
    },
  ]],
  ['thermostatic-immersion-heaters', [
    'Why does the liquid keep warming after the immersion thermostat switches off?',
    ['In ', ['Chromalox PIT instructions PK428-6, pages 2–3', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pk428.ashx?rev=6a51195fa966436e8d41a7bd25ab3b1f'],
      ', the PIT-15 nominal differential is 5 °F (about 2.78 K) with direct bulb immersion at the stated test rate. The instructions say a bulb well widens the differential and exclude this control from temperature limiting duty. Check the actual thermostat and mounting on your heater.'],
    {
      anchor: 'thermostat-liquid-swing', sizingTool: 'thermostatCycle',
      answer: 'Stored heat in the element can continue to reach the liquid after power stops. Mixing and sensor response also affect the reading. Record the switching instants and the highest and lowest liquid temperatures on one synchronized trace to separate switching differential from the full process swing.',
      table: [
        ['Example process band of 57 to 64 °C', 'Observed at a single measurement point'],
        ['Power off at 62 °C and back on at 58 °C', 'The observed switching differential is 4 K. The measured temperature at these instants can differ from the dial marking.'],
        ['Peak of 64.5 °C and minimum of 57.5 °C', 'The liquid gains another 2.5 K after switch-off and drops 0.5 K after restart. The total swing is 7 K.'],
        ['Compare both ends of the process band', 'The minimum has 0.5 K to spare. The peak exceeds the upper bound by 0.5 K despite both switching temperatures being inside the band.'],
      ],
      selectionCase: 'For a small batch that overshoots after a larger heater is fitted, compare the power trace, fill level, sensor depth and circulation with the original setup. Repeat the measurement at the lowest permitted fill. Ask whether the smallest power stage and sensor location suit that load.',
      tableNote: 'Use measured temperatures from a stable on/off heating cycle. Check the hottest process location separately. Specify independent overtemperature protection and low-level protection for the installation. Verify their shutdown and reset behavior using the approved test procedure.',
      links: [['Review contact ratings at the supply voltage', '#immersion-thermostat-contact-rating-and-load'], ['Specify sensing and protection', '#selection-checklist']],
    },
  ]],
];
