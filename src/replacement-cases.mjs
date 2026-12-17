export const replacementCases = [
  ['explosion-proof-thermocouples', [
    'Can a replacement thermocouple use the same explosion-proof head?',
    'Consider two Type K probes with the same sheath diameter and insertion depth. The original drawing shows a direct cable entry. The proposed replacement adds a thread adapter and a transmitter inside the head. Both changes need a documented review even if the probes fit the same port.',
    {
      anchor: 'assembly-approval-review',
      answer: 'Start with the complete equipment marking and the approval documents applicable at the site. A marking on the head alone cannot confirm that a different probe, transmitter or cable entry is covered.',
      table: [
        ['Change found during comparison', 'Record to check', 'Unresolved question'],
        ['Different cable gland or adapter', 'Entry designation, cable construction and diameter, approved entry arrangement and installation instructions', 'Does the documented protection method cover this exact combination and sealing arrangement?'],
        ['Transmitter added inside the head', 'Permitted internal components, power dissipation, wiring drawing and ambient range', 'Does the assembly documentation address the new heat source and circuit?'],
        ['Shorter neck near a hot vessel', 'Process temperature, thermal isolation length and permitted ambient conditions at the head', 'Can heat conducted from the process put the termination outside its documented conditions?'],
      ],
      selectionCase: 'For a retrofit, send the complete nameplate record, certificate reference and revision, site classification and both assembly drawings. Highlight each changed part. If the approval schedule covers only the original arrangement, refer the change to the manufacturer and responsible site specialist before installation.',
      tableNote: 'Do not infer hazardous-area suitability from an IP rating, a matching thread or a component certificate. The example makes no certification claim for a supplied assembly.',
      links: [['Compare complete head and probe dimensions', '/thermocouples/connection-head/'], ['Identify the process mounting reference', '/thermocouples/threaded-probes/#threaded-probe-measurements']],
    },
  ]],
  ['gas-turbine-exhaust-thermocouples', [
    'What should I check when one exhaust channel reads hotter after replacement?',
    'At a stable operating point, two equally spaced neighbors read 498 and 502 °C. Their mean is 500 °C. A center probe at 515 °C reads 15 °C above that mean. The adjacent readings differ by 4 °C.',
    {
      anchor: 'exhaust-channel-comparison', sizingTool: 'exhaustTrend',
      answer: 'Compare simultaneous readings with the pre-service record at the same load. Check probe location, channel mapping and measurement configuration before attributing the difference to the new probe.',
      table: [
        ['Observed pattern', 'Next record to inspect'],
        ['Two neighboring profiles appear exchanged after service', 'Trace each physical station through the connector pin, extension pair and instrument tag. Confirm the viewing direction used for clock positions.'],
        ['A difference appears only during a load change', 'Compare time stamps, input filtering, sheath diameter, junction construction and response specifications.'],
        ['A difference persists at steady load', 'Compare installed depth and junction setback with the original drawing. Review the local exhaust pattern and instrument checks with the equipment specialist.'],
      ],
      selectionCase: 'Neighbors at 480 and 520 °C give the same mean but differ by 40 °C. Averaging alone hides that gradient. Include the full circumferential trend and operating state with a replacement inquiry.',
      tableNote: 'A local comparison cannot distinguish a real hot region from measurement error. Follow turbine manufacturer procedures for protection and service decisions.',
      links: [['Check thermocouple polarity and response', '/guides/how-to-test-a-thermocouple/#check-millivolt-polarity-and-response']],
    },
  ]],
  ['impulse-sealer-heating-elements', [
    'Why does an impulse seal change as production speeds up?',
    'A 300 mm active ribbon receiving 600 W for 0.4 seconds takes 240 J per seal, or 0.8 J/mm. A four-second cycle leaves 3.6 seconds without power and averages 60 W.',
    {
      anchor: 'seal-pulse-energy', sizingTool: 'sealPulse',
      answer: 'Separate energy per seal from average heating over repeated cycles. Multiply mean pulse power by energized seconds for joules. Divide by the start-to-start cycle time for average watts.',
      selectionCase: 'At a two-second cycle the pulse still delivers 240 J but the average doubles to 120 W. Only 1.6 seconds remain without power. If the first seals look good and later seals distort, compare jaw temperature, cooling dwell and cover wear over the run.',
      table: [
        ['Seal defect', 'What to compare with the original jaw'],
        ['Weak only at one end', 'Active span relative to the terminal clamps, jaw alignment and pressure along the strip.'],
        ['Repeated narrow burn line', 'Ribbon width, local kinks, insulating tape and the condition of the matching pressure pad.'],
        ['Weak across the whole width', 'Film specification, recorded pulse energy and the cold resistance between the specified measurement points.'],
      ],
      tableNote: 'Use measured real power over the pulse. A cold ohmmeter value and transformer nameplate voltage alone cannot establish delivered pulse energy.',
      links: [['Review cold resistance measurement', '/guides/heating-element-resistance/#cold-and-insulation-resistance']],
    },
  ]],
  ['heat-gun-heating-elements', [
    'Why does a replacement heat gun core trip the thermal cutout?',
    'At an actual inlet flow of 500 L/min and density of 1.2 kg/m³, air mass flow is 0.010 kg/s. With 1,020 W reaching the air and mean specific heat of 1.02 kJ/(kg·K), bulk temperature rises 100 °C.',
    {
      anchor: 'heat-gun-air-rise', sizingTool: 'gunFlow',
      answer: 'Check the fan and heater stage together. A nozzle restriction or a different ceramic core can change installed airflow even when the electrical rating matches.',
      selectionCase: 'At 400 L/min with the same heat transfer, the calculated rise becomes 125 °C. With a 20 °C inlet, the bulk outlet moves from 120 to 145 °C. These figures illustrate sensitivity to flow and do not predict the cutout temperature.',
      table: [
        ['When trips occur', 'What to compare under the service procedure'],
        ['Only with one nozzle', 'Installed flow with that nozzle, outlet restriction and the replacement core passage area. A free-air fan rating excludes nozzle resistance.'],
        ['Only on the high setting', 'Fan speed command, energized stage combination and recorded input power for that setting.'],
        ['Immediately after core replacement', 'Sleeve seating, air bypass, cutout location and sensor contact against the original drawing.'],
      ],
      tableNote: 'Use approved service records. Keep the thermal protection in place and investigate repeated trips before returning the unit to service.',
      links: [['Compare heater circuit resistance', '/guides/heating-element-resistance/#heater-resistance-calculator']],
    },
  ]],
  ['vacuum-furnace-heating-elements', [
    'Will a vacuum furnace element bind at its sliding support?',
    'A 600 mm free span with an illustrative 0.8% integrated expansion grows by 4.8 mm. If the support moves outward by 1.2 mm from the same datum, the element moves 3.6 mm relative to that support. A 3 mm slot allowance falls short by 0.6 mm.',
    {
      anchor: 'hot-zone-support-travel', sizingTool: 'vacuumTravel',
      answer: 'Subtract support movement from free element growth along the same axis. Use the material supplier’s total expansion for the actual temperature interval and orientation. Measure available movement from the installed cold position.',
      table: [
        ['Cycle condition', 'What to capture on the drawing or trend'],
        ['Heat-up', 'Element and frame temperatures at the same instant. Their largest relative movement may occur before the soak.'],
        ['Vacuum hold', 'Support contact, unsupported span and minimum clearance to shields or fixtures. Review sag and long-term deformation separately.'],
        ['Backfill and cooling', 'Gas, pressure and cooling sequence. The element can contract while the frame remains expanded, reversing the travel direction.'],
      ],
      selectionCase: 'During cooling, suppose the element is still 0.1% longer than cold while the support remains 1.8 mm outward. Relative movement is now −1.2 mm. A 1 mm reverse allowance misses by 0.2 mm even if the forward slot has been enlarged.',
      tableNote: 'The model assumes free axial motion and a uniform element temperature. It cannot predict stress in a restrained span or establish material compatibility with the furnace atmosphere.',
      links: [['Check furnace heater materials by process', '/guides/choose-a-heating-element/#furnace-heater-materials']],
    },
  ]],
  ['panel-mount-thermometers', [
    'Will the panel thermometer fit with its probe connector attached?',
    'A 58 mm rear body, a plug adding 14 mm and a cable route needing another 22 mm require 94 mm. A cabinet with 90 mm to the first obstruction is 4 mm short even if the front cutout matches.',
    {
      anchor: 'panel-thermometer-depth', sizingTool: 'panelDepth',
      answer: 'Measure from the rear panel face to the closest obstruction. Add only the part of the mated connector projecting beyond the case and the extra space occupied by the routed cable.',
      selectionCase: 'If an approved right-angle connector changes the added projection to 10 mm and routing depth to 12 mm, the total falls to 80 mm. Check lateral clearance to the neighboring instrument and access to the release latch before selecting it.',
      table: [
        ['Replacement symptom', 'Check before changing the instrument'],
        ['Bezel covers the opening but clips do not engage', 'Compare the cutout tolerance, panel thickness and clip range. Front bezel dimensions alone cannot establish retention.'],
        ['Display changes when the door closes', 'Inspect the cable sweep and connector strain under the approved isolation procedure. Check for an intermittent connection.'],
        ['Reading is stable but offset', 'Compare input type, units, probe curve and lead configuration against a known reference. Display resolution alone cannot establish accuracy.'],
      ],
      tableNote: 'Use a cable routing envelope from the actual connector and strain-relief drawing. A minimum cable bend radius by itself does not include the straight exit length.',
      links: [['Verify the instrument input against a reference', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input']],
    },
  ]],
];
