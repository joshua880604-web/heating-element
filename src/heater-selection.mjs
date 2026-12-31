export const heaterSelectionCases = [
  ['cartridge-heaters', [
    'Could a cross-hole explain repeated cartridge failures at one spot?',
    'Measure from the seated end face. A winding starting at 15 mm and running for 80 mm ends at 95 mm. A cross-hole opening from 88 to 100 mm removes some bore contact over the last 7 mm of that heated span.',
    {
      anchor: 'cartridge-opening-overlap', sizingTool: 'cartridgeOpening',
      answer: 'Compare the failed location with the winding drawing and the bore profile. A cross-hole can interrupt heat transfer even when the measured bore diameter is correct on both sides.',
      selectionCase: 'Ending the winding at 85 mm leaves 3 mm before the opening. With the same 15 mm start, a 6 mm cartridge at 300 W would go from 19.89 to 22.74 W/cm² of active cylindrical surface. Review that higher load before specifying a shorter winding.',
      tableNote: 'Check seating depth and winding tolerances. Confirm actual voltage, control behavior and lead condition before attributing a failure to local contact loss.',
      links: [['Review cartridge fit and power', '#cartridge-heater-fit-and-power']],
    },
  ]],
  ['band-heaters', [
    'Will the clamp clear a cutout across the zero-degree line?',
    'Viewed from the same end of a 100 mm barrel, centers at 350° and 20° are 30° apart. The center arc is 26.18 mm. A 24 mm clamp and a 16 mm opening leave 6.18 mm between edges, short of an example 8 mm requirement.',
    {
      anchor: 'band-clamp-arc-spacing', sizingTool: 'bandLayout',
      answer: 'Where the two footprints share an axial position, measure the shorter arc around the barrel. Subtract half of each developed width. A straight chord gives a different distance.',
      selectionCase: 'The port must stay at 20°. The required center arc is (24 + 16) ÷ 2 + 8 = 28 mm. That takes 32.086° of separation rounded up to 0.001°. A clamp at 347° gives 33° and about 0.80 mm of reserve. If the wrench needs more room, request a different clamp layout before ordering.',
      tableNote: 'Minimum angle in degrees = 360 × required center arc ÷ (π × barrel diameter). The 8 mm clearance is an example drawing requirement. A negative edge gap means the footprints overlap. Transfer only the diameter to the area check and enter the extra unheated area from the supplier’s flat pattern.',
      links: [['Specify the cutout layout', '#custom-band-heater-cutout-layout'], ['Check the active winding area', '#band-active-area'], ['Check ceramic band clearance under a guard', '/heating-elements/band-heaters/ceramic/#ceramic-guard-gap']],
    },
  ]],
  ['ceramic-band-heaters', [
    'Will a thicker ceramic band fit inside the existing guard?',
    'A 174 mm guard around a 120 mm barrel gives 27 mm per side when centered. Deduct 14 mm of build, a 10 mm terminal projection and 2 mm of offset. The remaining 1 mm misses an example 3 mm gap by 2 mm.',
    {
      anchor: 'ceramic-guard-gap', sizingTool: 'ceramicGuard',
      answer: 'Check the tallest local feature against the closest guard surface. Half the diameter difference is the starting radial space. Axis offset consumes that space directly.',
      selectionCase: 'Another 3 mm of insulation with the same terminal projection would cause 2 mm of interference. With the original build, a 178 mm guard bore gives exactly 3 mm of clearance and no additional tolerance reserve.',
      tableNote: 'Use dimensions at operating temperature or account for thermal growth separately. Obtain the required gaps from the machine and electrical design review.',
      links: [['Compare radial build dimensions', '#tempco-ceramic-band-radial-build']],
    },
  ]],
  ['flexible-heaters', [
    'How much hotter could the heater side of the adhesive run?',
    'Assume 18 W crosses 71 cm² of bonded area. That is about 2,535 W/m². At 0.20 mm installed thickness and 0.20 W/(m·K) conductivity, the temperature difference across the adhesive alone is about 2.54 °C.',
    {
      anchor: 'flexible-bond-drop', sizingTool: 'bondDrop',
      answer: 'Multiply heat flux by installed adhesive thickness in metres and divide by through-thickness conductivity. Use the heat entering the part. Rated input only applies if all of it crosses the bond.',
      selectionCase: 'Changing to a 0.40 mm layer of the same material doubles the estimated drop to 5.07 °C at the same flux. If the part reaches its target while the heater runs unusually hot, check for voids and edge lift before increasing power.',
      tableNote: 'Use conductivity at the working temperature and verify the hottest bond location on an assembled sample.',
      links: [['Establish the flexible heater active area', '#flexible-heater-active-area'], ['Measure silicone pad overshoot', '/heating-elements/flexible-heaters/silicone-rubber/#silicone-switch-off-peak']],
    },
  ]],
  ['silicone-rubber-heaters', [
    'How do I check a silicone rubber heater pad for hot spots after mounting?',
    'During a first-article check, the same corner reads 70 °C at switch-off in both trials. Trial A peaks at 76 °C. Trial B reaches 81 °C. With a 2 °C allowance against an 80 °C local limit, A has 2 °C to spare and B exceeds the limit by 3 °C.',
    {
      anchor: 'silicone-switch-off-peak', sizingTool: 'siliconePeak',
      quickAnswer: true, sizingAfter: true,
      answer: 'Check the contact surface and clearance over the reinforced lead exit. Record the temperature at the same critical point through switch-off until it begins to fall. Compare the highest reading plus the agreed measurement allowance with the local limit. A normal controller reading can miss an overheated corner.',
      drawing: {
        src: '/assets/flex-pad-peak.svg', width: 840, height: 480,
        alt: 'Two trials at the same corner of a bonded pad start at 70 °C at switch-off. Peaks of 76 and 81 °C fall on opposite sides of the 78 °C acceptance threshold.',
        caption: 'First-article example for silicone heater pads. With an 80 °C local limit and a 2 °C allowance, the highest acceptable reading is 78 °C. The calculator starts with trial B. Change the peak to 76 °C for trial A.',
      },
      selectionCase: 'Hold trial B for review. Isolate the supply and let the assembly cool before inspecting for a lifted edge, trapped air or pressure from the cover. Correct the cause and retest under the same load.',
      tableNote: 'Document mounting, sensor position and sampling interval. Check the lowest applicable component limit at each location and repeat at the lightest permitted load. These readings do not establish a controller setpoint.',
      links: [
        ['Load both first-article trials', '#order-example'],
        ['Check the gap above the lead exit', '#silicone-heater-cover-gap'],
        ['Review loaded pad temperature', '#silicone-heater-pad-area-basis-and-loaded-temperature'],
      ],
    },
  ]],
  ['strip-heaters', [
    'Why can a strip bind even with enough total slot travel?',
    'A cold gap of 0.45 mm on the near side and 1.55 mm on the far side gives 2 mm total travel. With 0.60 mm of outward movement, the near edge would interfere by 0.15 mm. A separate 0.25 mm reverse excursion leaves 1.30 mm on the far side.',
    {
      anchor: 'strip-slot-travel', sizingTool: 'stripTravel',
      answer: 'Check both sides of the fastener from the cold position. When the slot moves with the heater and the shank stays fixed, expansion away from the fixed end closes the gap at the edge nearest that end.',
      selectionCase: 'If the approved mounting layout allows 1 mm on each side when cold, the same movements leave minimum gaps of 0.40 and 0.75 mm respectively. Check positioning tolerances before accepting the layout.',
      tableNote: 'For a slot in the strip only. Measure near and far gaps from the shank toward and away from the fixed end. Check both movements after a transfer, including the direction you did not import. Confirm that the mounting permits sliding under the specified clamping force.',
      links: [['Estimate relative thermal expansion', '#strip-heater-relative-expansion']],
    },
  ]],
];
