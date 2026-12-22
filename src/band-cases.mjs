const duraband = 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsCatalogPages.pdf';
const installation = 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsInstall.pdf';
const ceramic = 'https://www.tempco.com/wp-content/uploads/Resources/01-Band-Resources/CeramicBandsCatalogPages.pdf';
const cooling = 'https://www.tempco.com/wp-content/uploads/Resources/Individual-Catalog-Pages/1-75.pdf';
const nozzle = 'https://gobigchief.com/products/heating-thermal-solutions/industrial-heaters/band-heaters/nozzle-band-heaters';

export const bandCases = [
  ['mica-band-heaters', [
    'Why is one half of a mica band running cooler?',
    ['The ', ['Tempco Duraband catalog, page 1-28', duraband],
      ', specifies watts and volts for each half of its two-piece design. Start with the connection diagram and the resistance of each half at a comparable temperature. The electrical comparison below assumes two intact resistive sections.'],
    {
      anchor: 'mica-half-power', sizingTool: 'micaHalfPower',
      answer: 'Separate unequal electrical power from uneven barrel contact. At equal voltage the higher-resistance half delivers fewer watts. In a series circuit both halves carry the same current, so the higher-resistance half delivers more watts. Neither result alone identifies the hotter surface.',
      table: [
        ['Example with 115.2 Ω on A and 128 Ω on B', 'How to read the power split'],
        ['Parallel model, 240 V across the pair', 'Each half sees 240 V. A delivers 500 W and B delivers 450 W. The total of 950 W hides a 10% shortfall on B relative to A.'],
        ['Series model, 240 V across the pair', 'The shared current is about 0.987 A. A delivers 112.19 W and B delivers 124.65 W. The order reverses even though the resistances are unchanged.'],
        ['Similar electrical power but different surface temperatures', 'Compare contact marks, barrel taper, cooling air and distance to a feed port. An air gap can leave a hot sheath over a cooler barrel.'],
      ],
      selectionCase: 'For a repeat failure, mark the split and both halves on a barrel sketch. Ask for the individual nameplates and branch measurements from a qualified technician. With the machine isolated and cool, inspect for deposits and uneven clamping. Compare cold resistance only with a specification at the same temperature.',
      tableNote: 'For parallel sections use V²/R for each half. For series sections use I = V/(Rₐ + Rᵦ) and I²R for each half. The two models explain existing circuits. Only the approved diagram and ratings establish how the heater may be connected.',
      links: [['Review Duraband surface preparation and installation', installation], ['Compare the gaps at both barrel edges', '#mica-band-taper'], ['Check the per-half order rating', '#mica-band-heater-two-piece-half-ratings']],
    },
  ]],
  ['ceramic-band-heaters', [
    'Should an extrusion zone use an insulated or an air-cooled ceramic band?',
    ['The ', ['Tempco ceramic band catalog, page 1-61', ceramic], ', describes conduction at the barrel and radiation from the hot ceramic blocks. Its ', ['Type R design on page 1-75', cooling], ' uses an uninsulated, perforated shell with a blower and shroud for cooling. Obtain the airflow path and the guard drawing with any proposed change.'],
    {
      anchor: 'ceramic-energy-per-kg', sizingTool: 'ceramicEnergy',
      answer: 'If a zone keeps calling for heat during a stable run, assess insulation and heat loss. If the barrel keeps warming with heater current off as screw speed increases, review shear heating and cooling capacity. Compare the time spent outside the temperature band as well as energy per kilogram of accepted product.',
      table: [
        ['Illustrative meter records over equal production intervals', 'Heater plus blower energy per kg'],
        ['Run A, 18 kWh heat and 0.6 kWh blower', 'At 300 kg accepted output, 18.6 ÷ 300 = 0.062 kWh/kg. Record rejects, resin grade, screw speed, setpoint and inlet temperature.'],
        ['Run B, 15 kWh heat and 1.8 kWh blower', 'At 240 kg accepted output, 16.8 ÷ 240 = 0.070 kWh/kg. The heater meter fell by 3 kWh but combined energy per good kg rose by about 12.9%.'],
        ['Before attributing the difference to insulation', 'Repeat at comparable throughput and melt conditions. Check whether heating and cooling commands overlap, whether the fan runs continuously and whether the outlet is obstructed.'],
      ],
      selectionCase: 'For a zone that overshoots after a line speed increase, request a synchronized trend of barrel temperature, heater current, fan command and actual airflow. Establish whether the excursion starts with residual heater power or process heat. Check recovery time and product quality before changing the insulation package.',
      tableNote: 'Use the change in each energy meter over the same interval as its production record. Count shared blower energy once using a documented allocation. Keep startup separate. The comparison excludes screw drive and other line loads and cannot establish a guaranteed saving.',
      links: [['Check guard clearance over the terminal housing', '#ceramic-guard-gap'], ['Review circuit current for the termination', '#ceramic-band-heater-terminal-current-per-circuit']],
    },
  ]],
  ['nozzle-band-heaters', [
    'Will a nozzle band stay on the straight seat after installation tolerances?',
    ['The ', ['Big Chief nozzle band selection guide', nozzle], ' identifies the cylindrical contact surface, width and termination style. The ', ['Tempco Duraband W2 and W4 drawings, pages 1-37 and 1-38', duraband], ', show how the lead position changes the minimum available width. Use the proposed part’s maximum actual width for the fit check below.'],
    {
      anchor: 'nozzle-seat-window', sizingTool: 'nozzleSeat',
      answer: 'Measure only the straight cylindrical land between the end of the rear radius and the start of the tip taper. Subtract the required clearance at each end. To guarantee a seating position, the remaining length must cover the widest band plus the full range of axial placement error.',
      table: [
        ['Example drawing dimensions', 'Where the available space goes'],
        ['27 mm minimum straight land', 'Reserve 0.6 mm at the rear and 0.8 mm at the tip. The usable seat is 25.6 mm. Exclude chamfers from the land measurement only once.'],
        ['25.5 mm maximum body width', 'Without placement error the rear edge can lie between 0.6 and 0.7 mm from the rear datum. That leaves only 0.1 mm of travel.'],
        ['Assembly can shift ±0.2 mm', 'The required position range is 0.4 mm wide, leaving a 0.3 mm shortfall. With a 28 mm land instead, the nominal rear edge can be set between 0.8 and 1.5 mm.'],
      ],
      selectionCase: 'If the tip end discolors, inspect the contact print after isolation and cooldown. A band riding on a shoulder or spanning a taper may lose contact at one edge. Check for resin leakage around the leads and confirm that the clamp can be reached without loading the cable. Request a revised drawing if the placement window is empty.',
      tableNote: 'Earliest nominal rear edge = rear clearance + placement tolerance. Latest = minimum land − tip clearance − maximum band width − placement tolerance. Dimensions refer to the same temperature and axial datum. Include any required allowance for thermal motion once.',
      links: [['Compare minimum widths by lead exit', '#nozzle-band-lead-exit-and-width'], ['Review circumferential fit and clamp access', '#selection-checklist']],
    },
  ]],
];
