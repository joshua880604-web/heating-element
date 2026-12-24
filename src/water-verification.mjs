export const waterVerification = [
  ['water-boiler-heating-elements', [
    'Why does the first boiler draw pass but the next one run cool?',
    ['The ', ['Hyco Microboil Wall data sheet, p. 36', 'https://www.hyco.co.uk/downloads/Microboil-Wall-Catalogue-Page-v26.1.pdf'],
      ' lists initial draw-off separately from heat-up time and specifies the cup volumes used. For a replacement element, record the mass withdrawn in a busy interval and when the level control allows heating to resume.'],
    {
      anchor: 'boiler-refill-interval', sizingTool: 'boilerRefill',
      answer: 'Stored hot water supplies the first draw. The next draw depends on how much cold water enters and how many seconds the element actually heats. Subtract refill delays and any time the controls inhibit heating before comparing power options.',
      table: [
        ['Example at 3 kW net, 15 °C inlet and 90 °C target', 'Time and energy check'],
        ['Cold start with 15 kg', '15 × 4.18 × 75 = 4,702.5 kJ. Heating the water alone takes 26.125 minutes. Time the first usable draw separately.'],
        ['4 kg replacement every 300 s', 'Each refill needs 1,254 kJ, or 418 s of heating. A 30 s pause leaves 270 s, a shortfall of 148 s.'],
        ['Review the service schedule', 'Allow at least 448 s between draws in this model, or review a net duty of 1,254 / 270 ≈ 4.64 kW with the equipment designer.'],
      ],
      selectionCase: 'If the first draw has also fallen, compare the measured fill level, tank temperature and usable draw volume with the original acceptance test. If only later draws fall short, log the refill valve, heat-enable signal and delivered power on one timeline. Keep low-water protection active.',
      tableNote: 'The example uses liquid water below its local boiling point and 4.18 kJ/(kg·K). Net heat into the water excludes losses. Include vessel heating for cold starts and latent heat for any steam duty. A higher connected load requires a separate electrical and sheath review.',
      links: [['Review mounting and water conditions', '#selection-checklist']],
    },
  ]],
  ['tankless-water-heater-elements', [
    'Can a tankless element hold outlet temperature when a second tap opens?',
    ['The ', ['Stiebel Eltron sizing guide', 'https://www.stiebel-eltron-usa.com/how-pick-right-size-tankless-water-heater'],
      ' combines simultaneous demand with the inlet-to-outlet temperature rise. Measure the hot flow through the chamber. Exclude cold water added at downstream mixing valves.'],
    {
      anchor: 'tankless-peak-flow', sizingTool: 'tanklessDemand',
      answer: 'At a fixed outlet target, the coldest inlet and the highest simultaneous hot flow determine the peak heat demand. A flow switch can allow heating while the available stages still fall short of that demand.',
      table: [
        ['Example with 18 kW net and a 45 °C target', 'Steady operation'],
        ['One 5 L/min branch, inlet at 10 °C', 'The water needs 5 × 4.18 × 35 / 60 ≈ 12.19 kW. Verify that the controller can regulate to this load.'],
        ['Add a 3 L/min branch', 'At 8 L/min the demand becomes 19.51 kW. With 18 kW and unchanged flow, the outlet reaches about 42.3 °C. A flow-limiting unit may reduce delivery instead.'],
        ['Repeat with a 20 °C inlet', 'The same 8 L/min now needs 13.93 kW. A warm-weather acceptance test can miss the winter shortfall.'],
      ],
      selectionCase: 'At a 35 K rise, 18 kW supplies about 7.38 L/min thermally. If a unit falls short even below this flow, compare measured inlet temperature, actual chamber flow and the power of each enabled stage with the circuit schedule. Check the inlet screen and pressure drop if flow itself has fallen.',
      tableNote: 'For liquid water near 1 kg/L, net kW ≈ L/min × 4.18 × temperature rise in K / 60. The start threshold is an example input. Confirm sustained running flow, modulation, maximum hydraulic flow and independent protection on the actual unit.',
      links: [['Check voltage and activation flow', '#tankless-heater-voltage-stage-and-activation-flow']],
    },
  ]],
  ['low-watt-density-water-heating-elements', [
    'What should I check when a longer low watt density element still fails?',
    ['The ', ['Tempco immersion heater installation notes, item 1', 'https://www.tempco.com/wp-content/uploads/Resources/Individual-Catalog-Pages/11-31R2.pdf'],
      ' call for liquid coverage and clearance above sludge. Mark both limits on the same tank section. A longer return bend can move into sediment even when the mounting flange stays in exactly the same place.'],
    {
      anchor: 'water-element-deposit-review',
      answer: 'Match the damaged spot to its installed height. Compare the highest active point with the lowest level while energized and the lowest bend with the top of settled solids. Check attached scale separately from sediment around the tube.',
      table: [
        ['Example inspection from the tank floor', 'What changes the selection'],
        ['Lowest energized level 180 mm, top of active tube 155 mm', 'Liquid cover is 25 mm before allowance for tilt, waves or delay in the low-level trip. Compare the worst case with the equipment requirement.'],
        ['Bottom of return bend 35 mm, sediment rises from 20 to 40 mm', 'A 15 mm clear gap becomes 5 mm of burial. Review the bend elevation and cleaning access before repeating the same geometry.'],
        ['Adherent scale grows from 0.5 to 1 mm', 'For a 10 mm tube at 5 W/cm² and assumed conductivity of 1 W/(m·K), the layer drop rises from 23.83 to 45.58 K. The change is about 21.75 K.'],
      ],
      selectionCase: 'Compare measurements at the same clock position and distance from the fitting. Photograph the as-found deposit before approved cleaning and retain a sketch of the failure location. If the element was buried or exposed, address that condition before comparing surface loading.',
      tableNote: 'The layer model assumes steady, uniform radial conduction at the same heat flux. It cannot predict temperature under a sludge bed, a dry patch or a trapped air pocket. The example dimensions are not recommended minimum clearances.',
      links: [['Compare two deposit thicknesses', '#water-element-scale'], ['Review the tank drawing', '#selection-checklist']],
    },
  ]],
  ['water-dispenser-heating-elements', [
    'Why does the third cup from a hot water dispenser run cooler?',
    ['For the initial fill, the ', ['Avalon A3 manual, p. 12', 'https://www.avalonh2o.com/cdn/shop/files/Avalon_A3_Manual_EnglishSpanishFrench_eba43d59-7931-487c-aef6-edf30babffac.pdf?v=17657677160633631751'],
      ' requires checking water delivery before activating the heating and cooling switches. Follow the specific dispenser procedure after service. Confirm the hot tank is full and the heated section is covered before enabling heat.'],
    {
      anchor: 'dispenser-three-draws', sizingTool: 'dispenserDraws',
      answer: 'Each cup removes stored energy. If the reservoir refills with cold water faster than the heater restores that energy, later cups cool even when the element draws its rated power. Record hot-tank mass, cup mass and actual heating time between draws.',
      table: [
        ['Example with 2 kg of hot water at 85 °C', 'Withdraw 0.25 kg per cup and refill at 20 °C'],
        ['First refill', 'Mix 1.75 kg at 85 °C with 0.25 kg at 20 °C. The reservoir falls to 76.875 °C. Restoring the first draw takes 135.85 s at 0.5 kW net.'],
        ['Before cup two', '40 s of heating adds 20 kJ, raising 2 kg by about 2.39 K. The mixed reservoir reaches 79.27 °C.'],
        ['Before cup three', 'Replace another 0.25 kg and heat for the same 40 s. The reservoir reaches 74.25 °C. Compare this with the required service temperature.'],
      ],
      selectionCase: 'If the tank probe stays hot while the outlet cools, check the refill jet, probe location and outlet path for stratification or direct mixing. If both temperatures fall, compare actual heater on-time and the thermostat restart point with the original unit.',
      tableNote: 'This example assumes a full tank at target before cup one, an instantaneous draw followed by complete refill and mixing, and heating capped at target. Each interval adds net kW × seconds / (4.18 × tank kg) in kelvin. Simultaneous refill, piping losses and sensor lag affect measured cup temperature. The example is not a dispensing setpoint.',
      links: [['Check the hot reservoir layout', '#selection-checklist']],
    },
  ]],
];
