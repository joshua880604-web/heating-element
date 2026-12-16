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
  ['immersion-heaters', [
    'Can an immersion heater recover before the next tank draw?',
    'A tank at 60 °C loses 20 kg of water and receives 20 kg at 15 °C. At 4.18 kJ/(kg·K), the refill creates a 3,762 kJ deficit. With 6 kW entering the tank and 0.5 kW lost, recovery takes 11.4 minutes.',
    {
      anchor: 'tank-recovery-time', sizingTool: 'tankRecovery',
      answer: 'For a single refill, multiply the replacement mass by specific heat and the difference between target and inlet temperatures. Divide by net heating power to get seconds. For a cold start, include the full liquid inventory and the energy needed to warm the vessel.',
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
