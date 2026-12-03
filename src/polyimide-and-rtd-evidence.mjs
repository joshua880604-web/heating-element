// These references establish supplier-specific conditions, not HeatThermo
// production tolerances or calibrator performance. Calculations are labeled.
const polyimideSource = 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf';
const calibratorSource = 'https://media.fluke.com/b48e6a74-19c1-4faf-addf-b10800c24414_original%20file.pdf';

export const polyimideAndRtdEvidence = [
  ['polyimide-heaters', [
    'Polyimide Film Heater Fit: Allow for Outline Tolerance and the Lead Exit',
    [
      'Pages 9-4 and 9-9 of the ', ['Tempco flexible-heater catalog', polyimideSource],
      ', separate the SHK heater’s dimensional tolerances from the lead-exit layout. A nominal film outline is insufficient to confirm that a replacement fits inside a recess or under a cover.',
    ], {
      anchor: 'polyimide-film-heater-outline-tolerance-and-lead-exit',
      table: [
        ['Source field or mechanical check', 'What must fit on the actual assembly drawing'],
        ['SHK outline tolerance below 6 in', 'Page 9-4 lists ±0.030 in for dimensions less than 6 in. Applying that family allowance to a nominal 2 × 4 in outline gives 1.970–2.030 in by 3.970–4.030 in. Confirm the selected part drawing, including the separately toleranced holes and other features.'],
        ['Hypothetical available land: 2.020 × 4.050 in', 'With the rectangular outlines aligned, a 2.030 × 4.030 in maximum-size heater exceeds the available width by 0.010 in, although it leaves 0.020 in total length clearance. Nominal 2 × 4 in dimensions would miss this width conflict. This is a dimensional screen, not an approved installation.'],
        ['Lead-exit reference and orientation', 'The source’s lead-location drawings orient X as the longer dimension and Y as the shorter dimension, with lettered exit options. Mark the installed orientation, reference edge, exit position and required lead direction. Do not copy an exit letter without its matching drawing.'],
        ['Film thickness versus the termination envelope', 'Page 9-4 gives 0.008 in nominal thickness for the SHK film construction. That does not dimension the reinforced lead connection, bond layer, connector or cable bend. Obtain their actual local heights and clearance requirements from the selected assembly drawing.'],
        ['Contact area and installation route', 'Keep the approved heated region in contact with the intended substrate. Identify holes, cold borders, cover edges and the lead strain-relief path before confirming the outline. A positive outline clearance does not establish thermal contact, operating temperature or permission to trim a completed heater.'],
      ],
      tableNote: 'The outline allowance and thickness belong to Tempco’s cited SHK family, not HeatThermo manufacturing tolerances. The 2.020 × 4.050 in mounting land is hypothetical. Its width and length differences assume aligned rectangular outlines and exclude edge clearances, bond allowance and termination geometry. Use an approved part and installation drawing to confirm the full fit; this calculation is not a production inspection or a thermal qualification.',
      links: [
        ['Retain the same-size heater voltage and resistance check', '#polyimide-heater-catalog-same-size-ratings'],
        ['Specify the area used in the watt-density calculation', '/guides/heating-element-watt-density/'],
      ],
    },
  ]],
  ['rtd-calibrators', [
    'RTD Calibrator Accuracy: Separate Ohms Measurement, Temperature Mode and Simulation',
    [
      'The ', ['Fluke 712B Users Manual, January 2014', calibratorSource],
      ', gives distinct Ohms Measurement, RTD temperature and Ohms Source specifications. Its read-accuracy footnotes also distinguish four-wire measurement from matched three-wire measurement. Choose the correct mode and connection before comparing a reading with a tolerance.',
    ], {
      anchor: 'rtd-calibrator-measurement-mode-and-lead-accuracy',
      table: [
        ['712B source field or calculation', 'Condition that must stay with the value'],
        ['Four-wire Ohms Measurement, 0–400 Ω', 'Internal page 28 lists a one-year accuracy of ±(0.015% of reading + 0.05 Ω). At an assumed 100.00 Ω reading, that specification evaluates to ±0.065 Ω. It is a measurement-mode accuracy limit, not the resolution, a probe tolerance or a simulation specification.'],
        ['Matched three-wire Ohms Measurement', 'The same page says to add 0.05 Ω in the 0–400 Ω band, assuming all three leads are matched. At the same assumed 100.00 Ω reading, the combined stated limit is therefore ±0.115 Ω. The matched-lead allowance does not bound an arbitrary lead mismatch.'],
        ['Three-wire RTD temperature mode', 'The RTD table footnote on internal page 31 separately adds 0.4 °C for the listed RTD types other than Pt10/Cu10 and Pt50/Cu50, assuming matched leads. For a listed Pt100 or Pt1000 curve, add that term to its applicable RTD-mode specification; 0.4 °C alone is not the complete accuracy.'],
        ['Ambient, warmup and specification column', 'The manual states +18 to +28 °C conditions unless otherwise specified and assumes a five-minute warmup. It provides separate one-year and two-year columns. The 100 Ω examples here use the one-year Ohms Measurement column and its stated lead condition.'],
        ['Measurement terminals versus simulation', 'Internal page 20 says the 2W/3W/4W terminals are for measurement, not simulation. The 712B simulates a two-wire RTD at its front panel and uses the documented stacking-lead connections for a three- or four-wire transmitter. Follow its mode-specific diagram and excitation limits rather than treating every wire-count label as a separate source output.'],
      ],
      tableNote: 'These Fluke limits are manufacturer specifications, not HeatThermo calibrator claims or measurements of a production RTD. The ±0.065 Ω and ±0.115 Ω values are independent evaluations of the stated formula at an assumed reading. They are not expanded uncertainty values or complete sensor-and-instrument error budgets. Do not replace a mode-specific °C specification with a resistance-to-temperature conversion, or use a measurement allowance to qualify simulation. Confirm the actual curve, mode, leads, environment and calibration evidence.',
      links: [
        ['Retain the resistance-source excitation check across the span', '#rtd-calibrator-span-and-excitation-current'],
        ['Use the probe wiring guide to identify element ends', '/guides/pt100-wiring-diagram/'],
        ['Keep uncertainty and the acceptance rule separate', '/guides/temperature-sensor-calibration/#pt100-calibration-uncertainty-and-acceptance-rule'],
      ],
    },
  ]],
];
