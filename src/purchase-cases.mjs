// Keep the worked example visible without JavaScript. Each tool links to its own RFQ.
export const purchaseCases = [
  ['industrial-oven-heating-elements', [
    'Why does the second oven batch heat faster with the same elements?',
    'In a preheated oven, 40 kg of parts at 0.50 kJ/(kg·K) need 3,600 kJ for a 180 °C rise. A cold rack with 10 kJ/K of heat capacity adds 1,800 kJ. At 6 kW net transfer, the estimated heating time changes from 10 minutes with a rack already at target to 15 minutes with a cold rack.',
    {
      kicker: 'Example batch comparison', anchor: 'oven-rack-recovery', sizingTool: 'ovenBatch',
      answer: 'A rack that stays hot between loads can account for several minutes of apparent recovery. Multiply each cold mass by its mean specific heat and temperature rise, then divide total energy by net power reaching the load.',
      selectionCase: 'For a 12-minute heating window, the hot-rack trial looks adequate while the cold-rack trial misses by three minutes. Ask for the starting rack temperature and a trace from the slowest part before increasing the replacement wattage.',
      tableNote: 'Use measured or independently estimated net transfer. Nameplate power also covers air, walls and exhaust losses. Exclude the hold period when comparing heating times.',
      links: [['Compare the replacement heated span', '#oven-element-heated-length'], ['Locate the elements by oven zone', '#oven-heater-zone-and-mounting']],
    },
  ]],
  ['type-k', [
    'Can a Class 1 Type K probe meet a ±3 °C loop requirement at 600 °C?',
    'At 600 °C, the IEC 60584-1 Class 1 limit for a new Type K thermocouple is the larger of 1.5 °C and 0.004 × 600 °C, giving ±2.4 °C. A reader allowance of 0.5 °C including cold junction compensation and a separate 0.3 °C cable allowance bring the worst-case sum to 3.2 °C.',
    {
      kicker: 'Example instrument purchase', anchor: 'type-k-loop-allowance', sizingTool: 'kLoopAllowance',
      answer: 'The three stated limits exceed the requirement by 0.2 °C. Check the complete signal path at the operating point before accepting a quote based on the probe class alone.',
      selectionCase: 'If a transmitter at the probe head eliminates the extension pair, replace the cable term with the applicable downstream error and include the transmitter specification. Count cold junction compensation once. Ask for each limit at the actual ambient and process temperatures.',
      tableNote: 'Use nonnegative absolute limits on the same temperature basis. A worst-case sum is a procurement screen. It does not predict actual error or cover installation bias and drift.',
      links: [['Check the class interval for the ordered probe', '#iec-thermocouple-tolerance'], ['Check response during a short cycle', '#type-k-dwell']],
    },
  ]],
  ['fan-assisted-inline-duct-heaters', [
    'Does a loaded-filter reading of 510 CFM demonstrate a 500 CFM minimum?',
    'Suppose the fan delivers 600 actual CFM with a clean filter and 510 actual CFM at the agreed final filter resistance. Flow has fallen 15%. With a ±20 CFM measurement allowance, the lower estimate is 490 CFM, 10 CFM below the example minimum.',
    {
      kicker: 'Example fan acceptance test', anchor: 'loaded-filter-airflow', sizingTool: 'fanFlowReserve',
      answer: 'The reading alone leaves too little margin. Subtract the agreed absolute measurement allowance from the loaded-filter reading before comparing it with the specified minimum.',
      selectionCase: 'At the same fan setting, 540 CFM with the same allowance leaves 20 CFM above the minimum. Record fan speed, filter pressure drop, damper positions and traverse location so the supplier can reproduce the condition.',
      tableNote: 'Use actual inlet flow throughout. Confirm the required flow for the selected heater, local air distribution and protective devices independently. A fan running signal cannot prove airflow.',
      links: [['Compare available fan pressure with filter losses', '#fan-heater-filter-pressure'], ['Review the fan operating point', '#fan-heater-operating-point-and-power-basis']],
    },
  ]],
  ['duct-heaters', [
    'Why does the outlet cycle above the target at low heat demand?',
    'At 600 actual m³/h and 1.2 kg/m³, air mass flow is 0.20 kg/s. With specific heat of 1.005 kJ/(kg·K), an 8 °C rise needs 1.608 kW. One stage transferring 3 kW produces a steady rise of about 14.93 °C.',
    {
      kicker: 'Example duct heater control review', anchor: 'duct-stage-rise', sizingTool: 'ductPowerStep',
      answer: 'Even a correctly sized full bank may have a first stage too large for the lightest load. Divide the smallest heat step delivered to the air by mass flow and specific heat.',
      selectionCase: 'A 1.5 kW step at the same flow gives about 7.46 °C. Compare smaller stages or compatible modulation with the controls engineer. Include the lowest operating flow and the permitted outlet temperature swing in the inquiry.',
      tableNote: 'Use inlet density and volume at the same conditions. The steady rise excludes sensor delay, uneven flow and thermal storage. Keep airflow proving and independent high-temperature protection in the design.',
      links: [['Check velocity at the heater face', '#duct-heater-face-velocity'], ['Verify stage circuits against the wiring diagram', '#duct-heater-wiring-diagram-verification']],
    },
  ]],
  ['infrared-heaters', [
    'Why do the edges of a conveyor load remain undercured?',
    'A six-second pass at a mean incident irradiance of 8 kW/m² delivers 48 kJ/m² down the center. At 5 kW/m² along the edge, the same pass delivers 30 kJ/m². The edge receives 62.5% of the center exposure.',
    {
      kicker: 'Example infrared trial', anchor: 'infrared-edge-exposure', sizingTool: 'irExposure',
      answer: 'Compare incident energy per area along two paths at the workpiece plane. Multiply measured mean irradiance by illuminated seconds. Electrical wattage alone cannot establish how evenly the part is exposed.',
      selectionCase: 'Extending exposure to 9.6 seconds would bring the edge to 48 kJ/m² but raise the center to 76.8 kJ/m². Check the emitter spacing, reflector condition and edge coverage before slowing the line.',
      tableNote: 'Use the same finish, thickness and starting temperature for trial parts. Verify actual cure at both locations. Spectral absorption and heat losses can change the result.',
      links: [['Calculate illuminated time across separate banks', '#infrared-heater-conveyor-time'], ['Document emitter spacing and working distance', '#infrared-working-distance-and-exposure']],
    },
  ]],
];
