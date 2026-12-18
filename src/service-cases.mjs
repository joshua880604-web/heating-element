export const serviceCases = [
  ['type-k', [
    'Why does a used Type K probe read differently after its insertion depth changes?',
    'In a comparison block, a used probe reads 2 °C low at the original stop and 6 °C low when withdrawn 20 mm. It returns to 2 °C low at the stop. The 4 °C shift is a reason to investigate the setup before entering an offset.',
    {
      anchor: 'type-k-depth-check',
      answer: 'Moving the probe can place a different section of heat-exposed wire in the steep temperature gradient at the block entrance. Stem heat loss and a nonuniform block can produce a similar symptom.',
      table: [
        ['Bench check', 'What the result tells you'],
        ['Mark the original depth and repeat after stabilization', 'A failure to reproduce the first reading calls for a check of contact, settling time, terminals and the reference.'],
        ['Check both tip positions with a reference in a nearby well', 'Use positions inside the verified uniform zone with adequate immersion. A reference change with depth can explain part of the apparent shift.'],
        ['Repeat with a known-good Type K of the same construction', 'A similar shift on both probes points toward the fixture or heat conduction. A shift confined to the used probe warrants a homogeneity check.'],
      ],
      selectionCase: 'For a replacement, give the distance from the mounting shoulder to the tip, the sheath diameter, the hot-zone length and the service atmosphere. Preserve the original insertion mark for the as-found comparison.',
      tableNote: 'Use an isolated bench setup. Never loosen a process fitting under pressure. A depth check alone cannot identify the cause of metallurgical damage.',
      links: [['Check the rest of the thermocouple circuit', '/guides/how-to-test-a-thermocouple/'], ['Plan a matched Type K and Type N trial', '/thermocouples/type-n/#type-n-drift-trial']],
    },
  ]],
  ['type-n', [
    'How can I compare Type N and Type K drift in my furnace?',
    'For example, a probe reads 800.8 °C against 800.0 °C before exposure and 803.3 °C against 800.5 °C afterward. Its reading rose 2.5 °C, but its signed error changed by only +2.0 °C because the reference also rose 0.5 °C.',
    {
      anchor: 'type-n-drift-trial', sizingTool: 'probeShift',
      answer: 'Check each probe at the same nominal temperature before and after matched furnace service. Subtract the corrected reference from each reading, then subtract the initial error from the as-found error. Run the comparison separately for each serial number.',
      table: [
        ['Trial stage', 'Keep the comparison meaningful'],
        ['Before exposure', 'Match sheath alloy, diameter, junction style and insertion. Verify the correct input curve, extension wire and cold-junction compensation for each type.'],
        ['During service', 'Use adjacent positions with a known temperature difference. Log time at temperature, excursions, atmosphere and heating cycles for each pair.'],
        ['After exposure', 'Repeat the original comparison before adjustment. Record scatter across multiple pairs and the uncertainty of the change. Check the readout independently.'],
      ],
      selectionCase: 'A smaller change can still leave a larger final error. For instance, a probe starting at +3 °C and shifting +0.5 °C ends at +3.5 °C. Compare both final errors with the process allowance before choosing a replacement.',
      tableNote: 'These are arithmetic examples. Two readings cannot establish a drift rate, a replacement interval or a universal advantage for either alloy.',
      links: [['Separate initial tolerance from installed accuracy', '/guides/thermocouple-accuracy/'], ['Check depth sensitivity on a used Type K', '/thermocouples/type-k/#type-k-depth-check']],
    },
  ]],
  ['tubular-heaters', [
    'How many powered hours does a tubular heater cycle test represent?',
    'For example, 1,200 cycles at 180 seconds on and 120 seconds off take 100 hours, including 60 powered hours. With 60 seconds on and 240 seconds off, the same 100-hour test supplies just 20 powered hours.',
    {
      anchor: 'tubular-test-exposure', sizingTool: 'cycleExposure',
      answer: 'Multiply the completed cycle count by the on-time for energized hours and by the full period for total cycle time. Divide seconds by 3,600. Converting either figure into expected field life requires separate validation.',
      table: [
        ['Test record', 'Why it affects replacement decisions'],
        ['Terminal voltage, actual power and active length', 'Two elements with identical overall dimensions can have different surface loading and peak temperatures.'],
        ['Medium, flow and sheath temperatures at switching', 'Short pulses may cycle the power circuit without cycling the sheath through its full service temperature swing.'],
        ['Cold resistance before and after exposure', 'Compare at the same stabilized temperature with the same lead correction. Track changes by sample alongside insulation and leakage results.'],
        ['Stop reason for each sample', 'Separate open circuits, insulation failures and samples still operating at the planned stop. Record the last completed cycle and any partial cycle separately.'],
      ],
      selectionCase: 'If all eight samples reach the planned stop, report eight survivors at that exposure. A mean time to failure cannot be read from that result. For an accelerated test, request paired field and bench evidence of the same failure mechanism.',
      links: [['Compare heated surface loading', '/guides/heating-element-watt-density/'], ['Check electrical resistance', '/guides/heating-element-resistance/']],
    },
  ]],
  ['water-bath-heating-elements', [
    'Where did the metered electricity go during water bath warm-up?',
    'In a trial with 20 kg of mixed water heated from 20 to 50 °C, the water gains about 0.697 kWh. If the meter records 0.850 kWh, the water accounts for about 82% of the input. The remaining 0.153 kWh can include heat stored in the vessel, rack and samples as well as heat lost to the room.',
    {
      anchor: 'bath-metered-energy', sizingTool: 'bathEnergy',
      answer: 'For a fixed batch of liquid water, multiply mass in kg by 4.18 kJ/(kg·K) and the bulk temperature rise, then divide by 3,600 to obtain kWh. Divide by the metered kWh over the same interval to find the fraction retained by the water.',
      table: [
        ['Observed result', 'What to check before increasing wattage'],
        ['Water accounts for more than 100%', 'Check for a hot vessel at the start, pump heat outside the meter, a sensor near the element or a late meter start.'],
        ['Water share drops with a new rack', 'Repeat with the same fill mass, lid, mixing and initial equipment temperature. Include the rack heat capacity in the next sizing estimate.'],
        ['Target reached near the heater only', 'Compare the sample position and return flow after mixing. A local hot spot can trigger an early cutoff.'],
      ],
      tableNote: 'Use measured electricity including controller off-time. Nameplate kW multiplied by elapsed hours assumes continuous full power. The water fraction is specific to this batch.',
      links: [['Include vessel and process loads in heater sizing', '/guides/immersion-heater-sizing/']],
    },
  ]],
  ['low-watt-density-water-heating-elements', [
    'Can scale overheat a low watt density water element?',
    'Consider a 10 mm sheath carrying 5 W/cm² with a uniform 0.5 mm deposit. At an assumed deposit conductivity of 1 W/(m·K), the temperature difference across the layer alone is about 23.8 °C. Halving the conductivity doubles that difference to 47.7 °C.',
    {
      anchor: 'water-element-scale', sizingTool: 'scaleDrop',
      answer: 'Yes. Scale adds resistance to heat flow even when the electrical load and water temperature look normal. At a given deposit thickness and conductivity, reducing the local surface loading reduces the temperature difference across the deposit in direct proportion.',
      selectionCase: 'For the same deposit and diameter, reducing loading from 5 to 4 W/cm² brings the estimated difference down to 19.1 °C. Keeping the same power requires 25% more active area. Check whether the longer heated section remains submerged at minimum fill.',
      tableNote: 'The cylindrical conduction model uses ΔT = q″ r ln(1 + t/r) / k, with bare surface loading q″ in W/m², sheath radius r and radial thickness t in metres, and conductivity k in W/(m·K). The example conductivity is hypothetical. Inspect uneven deposits and stagnant zones separately. This calculation cannot establish a safe sheath temperature.',
      links: [['Find surface loading from heated length', '/guides/heating-element-watt-density/'], ['Check tank connection and liquid level', '/heating-elements/immersion-heaters/']],
    },
  ]],
  ['ptc-ceramic-heaters', [
    'Does a lower-power PTC heater use less electricity per batch?',
    'For example, a PTC assembly averaging 300 W for 24 minutes uses 0.12 kWh. A controlled tubular heater averaging 400 W for 15 minutes uses 0.10 kWh. The PTC run uses 20% more energy and misses a 20-minute production target despite its lower average power.',
    {
      anchor: 'ptc-batch-energy', sizingTool: 'ptcBatch',
      answer: 'Compare completed runs with the same load and temperature endpoints. Multiply average real watts by elapsed minutes and divide by 60,000 for kWh. A PTC element changes resistance as it heats, so a single hot power reading can understate warm-up consumption.',
      table: [
        ['Comparison condition', 'How to avoid a misleading result'],
        ['Load and air path', 'Hold mass, starting temperature, ambient conditions and airflow constant. Measure the target at the load, away from the heater outlet.'],
        ['Electrical boundary', 'Use an integrating power meter. Include fans and controls on both runs if comparing complete machines. Include startup and thermostat off-time.'],
        ['Hold phase', 'Log a separate equal-duration hold at target. Add this energy to each warm-up result when the job includes a soak.'],
      ],
      selectionCase: 'At 300 W average, the PTC run would need to reach the same endpoint in 20 minutes to match 0.10 kWh. If either assembly cannot reach the endpoint, record the shortfall and exclude that run from the energy comparison.',
      tableNote: 'Verify startup current, fault protection and independent temperature limits for the installed assembly. Self-regulating behavior alone does not establish equipment safety.',
      links: [['Review tubular heater test conditions', '/heating-elements/tubular-heaters/#tubular-test-exposure']],
    },
  ]],
];
