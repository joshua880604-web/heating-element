export const cartridgeCases = [
  ['square-cartridge-heaters', [
    'Why does a square cartridge bind when both face dimensions fit?',
    ['A cutter leaves a radius in an internal corner. A sharper heater corner can reach that arc before the flats seat. The ', ['Backer Hotwatt square cartridge table, page 20', 'https://www.hotwatt.com/download/18.5191821516de2b54437fa4a/1751567061486/Hotwatt-2020-Catalog.pdf'],
      ' lists limits across opposing faces. Request the corner profiles on both drawings to complete the fit check.'],
    {
      anchor: 'square-pocket-corners', sizingTool: 'squareCorner',
      answer: 'Compare the largest heater with the smallest pocket at the same temperature. For centered, aligned squares with circular fillets, check the gap normal to each flat and along the 45° corner bisector. A negative value in either direction means the profiles overlap.',
      table: [
        ['Illustrative cold cross-section', 'What a receiving check would find'],
        ['10.00 mm pocket and 9.90 mm heater', 'Across the flats there is 0.10 mm total clearance. Centering the heater leaves 0.05 mm on each face.'],
        ['Pocket radius 0.60 mm and heater radius 0.20 mm', 'The signed diagonal gap is about −0.095 mm. Even a centered heater would catch at the corners. A width check alone misses this.'],
        ['Same flats, revised pocket radius 0.30 mm', 'The diagonal gap becomes about +0.029 mm. Ask tooling engineering to review the remaining corner stock, machining tolerance and thermal contact before any change.'],
      ],
      selectionCase: 'When the first sample stops partway down a slot, stop insertion. With the tooling isolated and cold, inspect for burrs and witness marks at the entry and along the slot. Compare the cutter radius and the heater profile at several depths. For a chamfer, relieved corner or open slot, overlay the actual sections and clamping direction instead of assuming a closed square.',
      tableNote: 'For side s and radius r, the distance from the center to the corner along the diagonal is (s/2 − r) × √2 + r. Subtract the heater distance from the pocket distance. This example assumes four identical tangent arcs on each part. Bow, twist and thermal expansion require separate checks.',
      links: [['Check the two face tolerances in the SS25 example', '#square-cartridge-heater-face-and-pocket-fit']],
    },
  ]],
  ['finned-cartridge-heaters', [
    'How many separate fins fit between a cartridge support and the air duct wall?',
    ['The ', ['Tempco cartridge catalog, page 2-8', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'],
      ' shows custom fins for natural convection. For a forced-air replacement, specify the window exposed to moving air and the location of the first fin. Check the stack against both supports before comparing heat output.'],
    {
      anchor: 'cartridge-fin-stack', sizingTool: 'cartridgeFinStack',
      answer: 'For N identical discs, there are N − 1 center intervals. Multiply that count by the largest pitch and add one full fin thickness for the two outer half-fins. Compare this span with the usable axial window after reserving end clearances and seating movement.',
      table: [
        ['Illustrative cartridge drawing', 'Replacement decision'],
        ['21 fins, 5.0–5.2 mm pitch, 0.8 mm maximum thickness', 'At 5.0 mm pitch the stack spans 100.8 mm and fits a 102 mm window. At 5.2 mm it reaches 104.8 mm and overruns the window by 2.8 mm.'],
        ['Keep the 102 mm usable window', 'At the upper pitch limit, 20 fins occupy 99.6 mm. To fit 21, the maximum pitch would have to be 5.06 mm or less. Ask the supplier to review heat transfer and pressure drop before changing the count.'],
        ['Check the tightest separate air passage', 'At 5.0 mm pitch, two facing deposits of 1 mm each leave 2.2 mm between 0.8 mm fins. Use the lower pitch for this check and the upper pitch for the stack length.'],
      ],
      selectionCase: 'In a compact dryer, an end fin hidden behind a support can divert air. With 600 W net to air, 0.040 kg/s total and 1,000 J/(kg·K) specific heat, the mixed rise is 15 K. If half the air bypasses the stack unheated, the stream through the fins rises 30 K before mixing. Check local velocity, flow proving and independent overtemperature protection.',
      tableNote: 'Use the specified overall stack tolerance when it controls instead of accumulating pitch limits. Verify both end positions against the installed shoulder. This model excludes continuous helical fins. Neither fin count nor open gap establishes an airflow rating.',
      links: [['Compare fin diameter and medium', '#finned-cartridge-air-and-liquid-duty'], ['Review the airflow switch limitation in Greenheck manual 478052', 'https://content.greenheck.com/public/DAMProd/Original/10001/478052ductheaters_iom.pdf']],
    },
  ]],
  ['right-angle-cartridge-heaters', [
    'Can the elbow fit under the cover while the leads still hit the side wall?',
    ['The ', ['Tempco R1 and R2 termination drawings, page 2-44', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'],
      ' distinguish a copper elbow from an internal right-angle lead exit. Locate the actual cable outlet on the installed drawing and obtain the bend limit for the specified cable assembly.'],
    {
      anchor: 'right-angle-lead-turn', sizingTool: 'elbowRoute',
      answer: 'Check two spaces independently. Measure axial clearance from the tool face to the cover. Then measure from the cable outlet toward the side wall. For a quarter turn parallel to the cover, allow for the straight section, centerline bend radius and half the cable diameter.',
      table: [
        ['Example with a fixed cable route', 'Dimension to verify'],
        ['35 mm cover space, 31 mm installed axial envelope', 'The 4 mm axial margin includes the full installed projection used in this sketch. Confirm the elbow, cable and fasteners all fit beneath the cover.'],
        ['14 mm straight run, 25 mm centerline radius, 6 mm cable OD', 'The outside of the turn reaches 14 + 25 + 3 = 42 mm from the outlet. If a drawing gives a 22 mm inside radius, add the 3 mm cable radius once to obtain the 25 mm centerline value.'],
        ['40 mm from outlet to wall', 'The cable would need 2 mm more space. Ask for an alternate outlet orientation or a revised cable channel. Leave the specified strain relief and minimum radius intact.'],
      ],
      selectionCase: 'For a sealing jaw that cuts leads at the cover seam, send an end view looking from the lead end toward the tip. Mark the outlet clock position against a fixed bolt, the clamp location and the closed-cover outline. On a moving tool, verify the complete stroke with the specified dynamic bend radius and flex-rated cable.',
      tableNote: 'Use maximum installed dimensions and minimum clear spaces. The side calculation starts at the outlet, so the elbow width is already accounted for. This model covers one circular 90° turn in a single plane. Verify clearance to the next obstruction and the removal path on the assembly drawing.',
      links: [['Identify the R1 insertion and elbow datums', '#tempco-r1-copper-elbow-reference'], ['Review lead exit and service access', '#right-angle-cartridge-elbow-clearance']],
    },
  ]],
  ['3d-printer-cartridge-heaters', [
    'How much hotend heater power is lost in the wiring and connectors?',
    ['Start with the voltage marking and the resistance check in the ', ['E3D V6 assembly guide', 'https://e3d-online.com/pages/e3d-classics-support-v6-hotend'],
      '. Once the heater matches the printer, compare the cartridge resistance with the additional resistance of both conductors and their contacts.'],
    {
      anchor: 'hotend-harness-loss', sizingTool: 'hotendLoop',
      answer: 'At full output the same current flows through the heater and the round-trip harness. Only the power dissipated in the cartridge heats the block directly. Even a small total wiring loss deserves attention if it occurs at one loose connector.',
      table: [
        ['Two separate matched 40 W examples', 'Effect of an assumed 0.15 Ω round-trip harness'],
        ['12 V system with a nominal 3.6 Ω cartridge', 'Full-on current is 3.20 A. The cartridge receives 11.52 V and 36.864 W. The remaining 1.536 W heats the harness and contacts.'],
        ['24 V system with a nominal 14.4 Ω cartridge', 'Full-on current is about 1.65 A. The cartridge receives about 39.18 W and the harness dissipates about 0.41 W. Each example uses its own correctly rated heater.'],
        ['Resistance reading includes the extension leads', 'Count each section once. Use the connector at the end of the supplied heater leads as the boundary if that is where the cartridge resistance was measured. Include only the remaining path in the extra loop value.'],
      ],
      selectionCase: 'If heat-up slows after a toolhead harness change, power down, disconnect and let the printer cool. Check connector seating, discoloration and damaged crimps. For small resistances, use a suitable four-wire measurement on isolated parts or obtain harness data. Have damaged parts replaced before powering up. Confirm board output limits and keep thermal runaway protection enabled.',
      tableNote: 'For a fully on ideal switch, I = V ÷ (R heater + R loop). Each loss is I² times that section’s resistance. The examples use nominal values from V²/P. Cold measurements describe startup only. PWM duty, temperature-dependent resistance and heat loss from the block affect actual warm-up.',
      links: [['Verify E3D 12 V and 24 V resistance ranges', '#e3d-v6-cartridge-resistance-reference'], ['Compare the hotend bore and lead route', '#hotend-heater-cartridge-resistance-check']],
    },
  ]],
];
