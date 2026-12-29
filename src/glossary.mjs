import { pt100ResistanceChart, typeKMillivoltChart } from './product-references.mjs';

export const glossary = [
  {
    id: 'air-fryer-heating-element', name: 'Air Fryer Heating Element',
    definition: 'A heater in a forced-air cooking chamber. Compare the tube outline and mounting tabs with the fan and guard clearances before matching the original electrical rating.',
    related: ['Air Fryer Heating Elements', '/heating-elements/tubular-heaters/air-fryer/'],
  },
  {
    id: 'air-handler-heating-element', name: 'Air Handler Heating Element',
    definition: 'A heater bank inside an air handler. Check airflow across each energized stage at the lowest fan speed, especially when a damper can divert air around the bank.',
    related: ['Air Handler Heating Elements', '/heating-elements/duct-heaters/air-handlers/'],
  },
  {
    id: 'aluminum-foil-heater', name: 'Aluminum Foil Heater',
    definition: 'An insulated resistance track with a heat-spreading foil face. On a drain pan, keep the heated footprint in contact with the metal and clear of drain openings.',
    related: ['Aluminum Foil Heaters', '/heating-elements/flexible-heaters/aluminum-foil/'],
  },
  {
    id: 'aluminum-platen-heater', name: 'Aluminum Platen Heater',
    definition: 'A heated aluminum tooling plate. For a sealing press, compare face temperatures at the center and corners under the same clamping load and dwell time.',
    related: ['Aluminum Platen Heaters', '/heating-elements/cast-in-heaters/aluminum-platens/'],
  },
  {
    id: 'armored-thermocouple', name: 'Armored Thermocouple',
    definition: 'A thermocouple with mechanical armor over its leads. On moving tooling, check where the armor ends so repeated flexing does not concentrate at the transition.',
    related: ['Armored Thermocouple Probes', '/thermocouples/armored/#armored-thermocouple-lead-route'],
  },
  {
    id: 'autoclave-heating-element', name: 'Autoclave Heating Element',
    definition: 'An electric element in an autoclave steam generator. Overlay the active span on the vessel drawing to check clearance from the water-level probe and low-water cutoff point.',
    related: ['Autoclave Heating Elements', '/heating-elements/immersion-heaters/autoclave/'],
  },
  {
    id: 'autoclave-thermocouple', name: 'Autoclave Thermocouple',
    definition: 'A temperature probe at a defined autoclave measuring point. Distinguish chamber temperature from load temperature when mapping the probe position to the cycle record.',
    related: ['Autoclave Thermocouples', '/thermocouples/autoclave/'],
  },
  {
    id: 'band-heater-with-thermocouple', name: 'Band Heater with Thermocouple',
    definition: 'A barrel heater with an integral temperature sensor. Locate the junction on the drawing before using its reading to infer barrel temperature across the contact surface.',
    related: ['Band Heaters with Thermocouples', '/heating-elements/band-heaters/with-thermocouple/'],
  },
  {
    id: 'baseboard-heating-element', name: 'Baseboard Heating Element',
    definition: 'A finned heater core that warms room air by convection. Check end clearance for expansion if the enclosure clicks or binds during warm-up.',
    related: ['Electric Baseboard Heating Elements', '/heating-elements/tubular-heaters/finned/baseboard/'],
  },
  {
    id: 'bayonet-thermocouple', name: 'Bayonet Thermocouple',
    definition: 'A twist-lock temperature probe, often spring loaded. If the reading falls after a mold change, check that the cap locks with enough spring travel to seat the tip.',
    related: ['Spring-Loaded & Bayonet Thermocouples', '/thermocouples/spring-loaded/'],
  },
  {
    id: 'bayonet-tank-heater', name: 'Bayonet Tank Heater',
    definition: 'A removable heater insert inside a closed tank sleeve. Allow enough straight withdrawal space outside the vessel to remove the full insert past walls or pipework.',
    related: ['Bayonet Tank Heaters', '/heating-elements/immersion-heaters/bayonet/#bayonet-heater-insert-and-sleeve'],
  },
  {
    id: 'bare-wire-thermocouple', name: 'Bare Wire Thermocouple',
    definition: 'Two uninsulated alloy wires joined at a bead. Keep the wires separated along the run because an unintended contact can shift the effective measuring point.',
    related: ['Bare Wire Thermocouples', '/thermocouples/fine-wire/bare-wire/'],
  },
  {
    id: 'bearing-metal-thermocouple', name: 'Bearing Metal Thermocouple',
    definition: 'A thermocouple embedded in a bearing pad or shell. Match the depth below the running surface when replacing a pad so readings remain comparable.',
    related: ['Bearing Metal Thermocouples', '/thermocouples/bearing-metal/'],
  },
  {
    id: 'bearing-rtd', name: 'Bearing RTD',
    definition: 'A resistance sensor fitted to a stationary bearing pocket. Check that the sensing end seats fully and the lead route clears the rotating shaft.',
    related: ['Bearing RTD Probes', '/temperature-sensors/rtd/bearing-probes/'],
  },
  {
    id: 'bimetal-thermometer', name: 'Bimetal Thermometer',
    definition: 'A dial thermometer driven by the bending of bonded metals. Check that the pocket accommodates the full sensitive portion of the stem.',
    related: ['Bimetal Thermometers', '/temperature-sensors/bimetal-thermometers/'],
  },
  {
    id: 'bimetal-temperature-switch', name: 'Bimetal Temperature Switch',
    definition: 'A temperature-operated contact actuated by a bimetal strip or disc. For a fan switch, record whether it closes on rising temperature and when it reopens.',
    related: ['Bimetal Temperature Switches', '/temperature-controls/bimetal-switches/'],
  },
  {
    id: 'bolt-on-thermocouple', name: 'Bolt-On Thermocouple',
    definition: 'A surface probe secured by a bolt. Check that the sensing pad lies flat when tightened and that the fastener does not pinch the lead.',
    related: ['Bolt-On Thermocouples', '/thermocouples/surface-mount/bolt-on/'],
  },
  {
    id: 'brew-kettle-heating-element', name: 'Brew Kettle Heating Element',
    definition: 'An immersion element for heating brewing liquor or wort. Check how much of the active tube stays covered at the smallest batch size and whether deposits can be cleaned off.',
    related: ['Brew Kettle Heating Elements', '/heating-elements/immersion-heaters/brew-kettle/'],
  },
  {
    id: 'bulb-and-capillary-thermostat', name: 'Bulb and Capillary Thermostat',
    definition: 'A remote bulb actuates a mechanical switch through a sealed capillary. Check the routing length around the enclosure without kinking or shortening the tube.',
    related: ['Bulb and Capillary Thermostats', '/temperature-controls/capillary-thermostats/'],
  },
  {
    id: 'cartridge-heater', name: 'Cartridge Heater',
    definition: 'A cylindrical heater fitted into a drilled bore. On a sealing jaw, align its active length with the seal line and keep the lead transition clear of the hot bore.',
    related: ['Custom Cartridge Heaters', '/heating-elements/cartridge-heaters/'],
  },
  {
    id: 'cartridge-heater-bore-clearance', name: 'Cartridge Heater Bore Clearance',
    definition: 'Bore diameter minus heater diameter at the same reference temperature. A 12.05 mm bore and 12.00 mm heater give 0.05 mm diametral clearance, or 0.025 mm per side if centered.',
    related: ['Custom Cartridge Heaters', '/heating-elements/cartridge-heaters/'],
  },
  {
    id: 'cartridge-heater-controller-kit', name: 'Cartridge Heater Controller Kit',
    definition: 'A heater, sensor and controller for one heating zone. Check whether the output can switch the heater directly or requires a separate power device.',
    related: ['Cartridge Heaters with Controllers', '/heating-elements/cartridge-heaters/with-controller/#cartridge-heater-controller-matching'],
  },
  {
    id: 'cast-barrel-heater', name: 'Cast Barrel Heater',
    definition: 'A cast metal jacket with embedded heaters for an extruder barrel. On a split jacket, check the cooling connections and clamp positions against adjacent zones.',
    related: ['Cast Aluminum Extruder Barrel Heaters', '/heating-elements/cast-in-heaters/extruder-barrel/#cast-barrel-heater-zone-and-cooling'],
  },
  {
    id: 'cast-iron-plate-heater', name: 'Cast Iron Plate Heater',
    definition: 'A heated cast iron plate that conducts heat into a workpiece. If one corner warms slowly, check face flatness and clamping pressure before increasing power.',
    related: ['Cast Iron Plate Heaters', '/heating-elements/cast-iron-heaters/'],
  },
  {
    id: 'chemical-immersion-heater', name: 'Chemical Immersion Heater',
    definition: 'An immersion heater for a chemical bath. Check every wetted material against the process solution and the cleaning solution at their respective temperatures and concentrations.',
    related: ['Chemical Tank Immersion Heaters', '/heating-elements/immersion-heaters/chemical-tanks/'],
  },
  {
    id: 'ceramic-cartridge-heater', name: 'Ceramic Cartridge Heater',
    definition: 'A compact resistance heater built on a ceramic body. Check the mounting drawing for how the ceramic is supported where the leads exit.',
    related: ['Ceramic Cartridge Heaters', '/heating-elements/cartridge-heaters/ceramic/'],
  },
  {
    id: 'ceramic-contact-plate-heater', name: 'Ceramic Contact Plate Heater',
    definition: 'A rigid ceramic plate that heats a part by conduction. Check the mating surface for high spots that could concentrate clamping force and crack the plate.',
    related: ['Ceramic Contact Plate Heaters', '/heating-elements/ptc-ceramic-heaters/contact-plates/#ceramic-plate-heater-contact-layout'],
  },
  {
    id: 'ceramic-fiber-heater', name: 'Ceramic Fiber Heater',
    definition: 'A resistance element supported in formed ceramic fiber insulation. Match the hot-face contour to the chamber and check that module joints clear the work opening.',
    related: ['Ceramic Fiber Heaters', '/heating-elements/ceramic-fiber-heaters/'],
  },
  {
    id: 'ceramic-heating-element-insulator', name: 'Ceramic Heating Element Insulator',
    definition: 'A nonconductive ceramic support for heater wire. Leave room for coil expansion so adjacent turns cannot sag together during a hot cycle.',
    related: ['Ceramic Insulators for Heating Elements', '/heating-elements/open-coil-heaters/ceramic-insulators/#ceramic-heater-insulator-fit'],
  },
  {
    id: 'ceramic-infrared-heating-element', name: 'Ceramic Infrared Heating Element',
    definition: 'A resistance conductor heats a ceramic face that emits infrared energy. Compare the heated footprint at the installed distance before changing the spacing between emitters.',
    related: ['Ceramic Infrared Heating Elements', '/heating-elements/infrared-heaters/ceramic/'],
  },
  {
    id: 'ceramic-sheathed-thermocouple', name: 'Ceramic-Sheathed Thermocouple',
    definition: 'A thermocouple enclosed in ceramic for hot service. When replacing a metal sheath, check the new probe’s thermal response against the furnace ramp rate.',
    related: ['Ceramic-Sheathed Thermocouples', '/thermocouples/high-temperature/ceramic-sheathed/'],
  },
  {
    id: 'ceramic-strip-heater', name: 'Ceramic Strip Heater',
    definition: 'A strip heater with ceramic electrical insulation. For a clamped installation, check that the hold-down bears on the intended contact zone and clears the terminals.',
    related: ['Ceramic Strip Heaters', '/heating-elements/strip-heaters/ceramic/'],
  },
  {
    id: 'ceramic-terminal-block', name: 'Ceramic Terminal Block',
    definition: 'A ceramic support for electrical terminals. Verify the metal contacts’ current rating at the actual terminal temperature, even when the ceramic can withstand much higher heat.',
    related: ['Ceramic Terminal Blocks for Heaters', '/temperature-controls/ceramic-terminal-blocks/'],
  },
  {
    id: 'ceramic-thermocouple-insulator', name: 'Ceramic Thermocouple Insulator',
    definition: 'A ceramic spacer with separate passages for thermocouple legs. Check bore clearance for thermal expansion while keeping the wires apart up to the junction.',
    related: ['Ceramic Thermocouple Insulators', '/temperature-sensors/accessories/ceramic-insulators/'],
  },
  {
    id: 'ceramic-thermocouple-protection-tube', name: 'Ceramic Thermocouple Protection Tube',
    definition: 'A furnace tube that shields thermocouple wires from the hot atmosphere. Review thermal shock during insertion and the unsupported span of a horizontal tube.',
    related: ['Compare Ceramic Protection Tube Materials', '/temperature-sensors/accessories/ceramic-protection-tubes/#alumina-vs-silicon-carbide'],
  },
  {
    id: 'cf-thermocouple-feedthrough', name: 'CF Thermocouple Feedthrough',
    definition: 'A CF knife-edge flange carries thermocouple contacts through a vacuum wall. Verify the seal, contact alloys and allowable bakeout temperature of the complete assembly.',
    related: ['CF Flange Thermocouple Feedthroughs', '/temperature-sensors/accessories/vacuum-feedthroughs/cf-flange/'],
  },
  {
    id: 'coil-immersion-heater', name: 'Coil Immersion Heater',
    definition: 'A helical or spiral immersion element. Check that the largest turn passes through the tank opening and that the top active turn stays covered at low level.',
    related: ['Coil Immersion Heaters', '/heating-elements/immersion-heaters/coil/'],
  },
  {
    id: 'coffee-machine-heating-element', name: 'Coffee Machine Heating Element',
    definition: 'A boiler heater in a coffee machine. Check the element’s reach against the level probe and internal pipes before matching flange holes and gasket shape.',
    related: ['Coffee Machine Heating Elements', '/heating-elements/immersion-heaters/coffee-machine/'],
  },
  {
    id: 'cold-end', name: 'Cold End',
    definition: 'An unpowered length between the active heater and its termination. Size it to span the fitting or insulation and account for heat conducted toward the seal.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/'],
  },
  {
    id: 'cold-junction-compensation', name: 'Cold-Junction Compensation',
    definition: 'Cold-junction compensation (CJC) corrects for thermocouple terminal temperature. For Type K with a 500 °C tip and 25 °C terminals, the instrument adds about 1.000 mV to the measured 19.644 mV before conversion.',
    related: ['How to Use the Type K mV Chart', typeKMillivoltChart + '#how-to-read-type-k-chart'],
  },
  {
    id: 'compressed-air-heater', name: 'Compressed Air Heater',
    definition: 'An inline heater for compressed air. When sizing for a compressor line, convert standard volumetric flow to mass flow using the stated reference pressure and temperature.',
    related: ['In-Line Compressed Air Heaters', '/heating-elements/circulation-heaters/compressed-air/'],
  },
  {
    id: 'compression-fitting-thermocouple', name: 'Compression Fitting Thermocouple',
    definition: 'A sheathed probe held by a ferrule. Set the required insertion depth before swaging a permanent ferrule, which can fix the probe position.',
    related: ['Compression Fitting Thermocouples', '/thermocouples/threaded-probes/compression-fitting/'],
  },
  {
    id: 'composite-repair-heating-blanket', name: 'Composite Repair Heating Blanket',
    definition: 'A flexible heater for curing a composite patch. Locate sensors near thick edges and heat sinks as well as the center to track the cure across the repair.',
    related: ['Composite Repair Heating Blankets', '/heating-elements/flexible-heaters/silicone-rubber/composite-repair-blankets/#composite-blanket-footprint-and-cure-cycle'],
  },
  {
    id: 'constant-wattage-heating-cable', name: 'Constant Wattage Heating Cable',
    definition: 'A tracing cable with a specified output per unit length at rated voltage. A 20 m active run at 15 W/m draws 300 W under those conditions.',
    related: ['Constant Wattage Heating Cables', '/heating-elements/heating-cables/constant-wattage/'],
  },
  {
    id: 'concrete-curing-tank-heater', name: 'Concrete Curing Tank Heater',
    definition: 'A tank heater that maintains concrete specimens in a controlled water bath. Compare temperatures above and below loaded racks to check circulation.',
    related: ['Concrete Curing Tank Heaters', '/heating-elements/immersion-heaters/over-the-side/curing-tanks/'],
  },
  {
    id: 'convection-oven-heating-element', name: 'Convection Oven Heating Element',
    definition: 'An oven heater in a recirculating air stream. Match the element profile to the fan sweep and baffle openings to keep air moving over the entire heated section.',
    related: ['Convection Oven Heating Elements', '/heating-elements/tubular-heaters/convection-ovens/'],
  },
  {
    id: 'copper-sheathed-immersion-element', name: 'Copper-Sheathed Immersion Element',
    definition: 'An immersion element with a copper outer tube. Review both the water chemistry and cleaning agents for compatibility with the sheath and joints.',
    related: ['Copper-Sheathed Immersion Heating Elements', '/heating-elements/immersion-heaters/copper/'],
  },
  {
    id: 'ds18b20', name: 'DS18B20 Temperature Sensor',
    definition: 'A digital thermometer chip using the 1-Wire bus. In a multiprobe system, map each device address to its physical location before installing the probes.',
    related: ['Waterproof DS18B20 Temperature Sensors', '/temperature-sensors/ds18b20/'],
  },
  {
    id: 'diesel-fuel-tank-heater', name: 'Diesel Fuel Tank Heater',
    definition: 'An immersion assembly for a stationary diesel tank. Verify the approved installation, fuel compatibility, hazardous-area requirements and low-level protection before selecting a replacement.',
    related: ['Stationary Diesel Fuel Tank Heaters', '/heating-elements/immersion-heaters/oil/diesel-fuel-tanks/'],
  },
  {
    id: 'din-rail-temperature-transmitter', name: 'DIN Rail Temperature Transmitter',
    definition: 'A cabinet-mounted sensor interface on a DIN rail. With thermocouple inputs, heat from adjacent power devices can bias cold-junction compensation.',
    related: ['DIN Rail Temperature Transmitters', '/temperature-controls/din-rail-temperature-transmitters/'],
  },
  {
    id: 'distiller-heating-element', name: 'Distiller Heating Element',
    definition: 'An electric element that boils feedwater in a distiller. Check the final liquid level before drain-down and allow access for removing scale from the heated surface.',
    related: ['Water Distiller Heating Elements', '/heating-elements/immersion-heaters/water-distiller/'],
  },
  {
    id: 'drain-pan-heating-element', name: 'Drain Pan Heating Element',
    definition: 'A defrost heater that keeps meltwater moving through a drain pan. Trace the path to the outlet when ice forms at the drain despite a warm pan.',
    related: ['Refrigeration Drain Pan Heating Elements', '/heating-elements/defrost-heaters/drain-pans/'],
  },
  {
    id: 'drum-base-heater', name: 'Drum Base Heater',
    definition: 'A heater that conducts heat through the drum bottom. Check whether a raised rim keeps the base plate from contacting the intended heated area.',
    related: ['Drum Base Heaters', '/heating-elements/drum-base-heaters/#drum-base-heater-contact-and-load'],
  },
  {
    id: 'dry-block-calibrator', name: 'Dry Block Calibrator',
    definition: 'A temperature-controlled block with drilled inserts for comparing probes. Match bore fit and align the reference and test sensing zones at the same depth to reduce comparison error.',
    related: ['Dry Block Temperature Calibrators', '/temperature-controls/dry-block-calibrators/'],
  },
  {
    id: 'duct-heater', name: 'Duct Heater',
    definition: 'An electric bank that raises the temperature of duct air. At fixed heating power, halving the air mass flow roughly doubles the ideal temperature rise.',
    related: ['Industrial Duct Heaters', '/heating-elements/duct-heaters/'],
  },
  {
    id: 'dc-cartridge-heater', name: 'DC Cartridge Heater',
    definition: 'A bore heater rated for direct current. A 24 V, 120 W cartridge draws 5 A at rated conditions. Check voltage drop along the full lead circuit.',
    related: ['Low-Voltage DC Cartridge Heaters', '/heating-elements/cartridge-heaters/low-voltage-dc/'],
  },
  {
    id: 'dc-immersion-heater', name: 'DC Immersion Heater',
    definition: 'A liquid heater powered by direct current. Check the switching device’s DC breaking rating at the actual supply voltage and verify low-level protection.',
    related: ['12V DC Immersion Heaters', '/heating-elements/immersion-heaters/low-voltage-dc/#12v-immersion-heater-current-and-liquid-level'],
  },
  {
    id: 'duct-temperature-sensor', name: 'Duct Temperature Sensor',
    definition: 'A probe sampling air inside a duct. If warm and cold streams have yet to mix, compare readings across the duct before choosing a single control point.',
    related: ['Duct Temperature Sensors', '/temperature-sensors/duct-temperature-sensors/'],
  },
  {
    id: 'dual-element-rtd', name: 'Dual-Element RTD',
    definition: 'Two separately wired resistance sensors in one probe. Identify both lead groups before wiring the control and monitoring inputs. Both still share one mechanical installation.',
    related: ['Dual-Element RTD Probes', '/temperature-sensors/rtd/dual-element/'],
  },
  {
    id: 'dual-element-thermocouple', name: 'Dual Element Thermocouple',
    definition: 'Two thermocouple circuits in one probe. Check the junction positions and whether either pair shares a conductive path through the sheath before connecting separate instruments.',
    related: ['Dual Element Thermocouples', '/thermocouples/dual-element/'],
  },
  {
    id: 'electric-dryer-heating-element', name: 'Electric Dryer Heating Element',
    definition: 'An air heater in a clothes dryer. Check the air path for restrictions when an otherwise correct replacement repeatedly trips the thermal limit.',
    related: ['Electric Clothes Dryer Heating Elements', '/heating-elements/open-coil-heaters/clothes-dryers/'],
  },
  {
    id: 'electric-grill-heating-element', name: 'Electric Grill Heating Element',
    definition: 'A radiant element beneath or above a grill surface. Compare active tube spacing under the cooking area when a replacement produces alternating hot and cool strips.',
    related: ['Electric Grill Heating Elements', '/heating-elements/tubular-heaters/electric-grill/'],
  },
  {
    id: 'electric-smoker-heating-element', name: 'Electric Smoker Heating Element',
    definition: 'A formed tubular heater for a smoking cabinet. Check the distance to the chip tray because changing the mounting offset can change smoke production at the same cabinet temperature.',
    related: ['Electric Smoker Heating Elements', '/heating-elements/tubular-heaters/electric-smokers/'],
  },
  {
    id: 'electric-stove-coil-heating-element', name: 'Electric Stove Coil Heating Element',
    definition: 'A coiled range element supporting a cooking vessel. Match the support height and terminal orientation so the pan sits level with the plug fully seated.',
    related: ['Electric Stove Coil Heating Elements', '/heating-elements/tubular-heaters/electric-stove-coils/'],
  },
  {
    id: 'evaporator-defrost-heater', name: 'Evaporator Defrost Heater',
    definition: 'A heater that melts frost on evaporator coils. Compare the unheated ends with the location of residual ice before extending the heating cycle.',
    related: ['Evaporator Defrost Heaters', '/heating-elements/defrost-heaters/evaporators/'],
  },
  {
    id: 'exhaust-gas-temperature', name: 'Exhaust Gas Temperature (EGT)',
    definition: 'The temperature of gas leaving an engine or turbine. Compare cylinders at similar loads and probe depths because distance from the exhaust port affects readings.',
    related: ['Type K Exhaust Gas Thermocouples', '/thermocouples/exhaust-gas/'],
  },
  {
    id: 'enclosure-heater', name: 'Enclosure Heater',
    definition: 'A small cabinet heater used for temperature maintenance or condensation control. Check cold surfaces near cable entries against the dew point during shutdown.',
    related: ['Electrical Enclosure Heaters', '/heating-elements/enclosure-heaters/'],
  },
  {
    id: 'exposed-junction', name: 'Exposed Junction',
    definition: 'A thermocouple bead in direct contact with the medium. It can follow rapid air changes, but corrosive gases can attack the bare alloys.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'explosion-proof-thermocouple', name: 'Explosion-Proof Thermocouple',
    definition: 'A probe assembly with an explosion-proof enclosure for classified locations. Verify the complete assembly’s certification, entry fittings and temperature marking against the site classification.',
    related: ['Explosion-Proof Thermocouple Configurations', '/thermocouples/explosion-proof/'],
  },
  {
    id: 'extruder-barrel-heater', name: 'Extruder Barrel Heater',
    definition: 'A heater fitted around an extruder barrel zone. Align the band ends with zone boundaries so one controller does not heat across the next sensor location.',
    related: ['Extruder Barrel Heaters', '/heating-elements/band-heaters/extruder-barrel/'],
  },
  {
    id: 'fine-wire-thermocouple', name: 'Fine-Wire Thermocouple',
    definition: 'A thermocouple made from small-diameter wires. On a thin part, use a small attachment and route the leads along the surface to reduce heat drawn away from the measurement point.',
    related: ['Fine-Wire Thermocouples', '/thermocouples/fine-wire/'],
  },
  {
    id: 'fast-response-thermocouple', name: 'Fast-Response Thermocouple',
    definition: 'A probe designed to track rapid temperature changes. Compare response times at the same flow speed and step fraction. A stirred-water test cannot predict still-air performance alone.',
    related: ['Fast-Response Thermocouple Probes', '/thermocouples/fast-response/'],
  },
  {
    id: 'flexible-tubular-heater', name: 'Flexible Tubular Heater',
    definition: 'A tubular heater formed to follow a tool groove. Mark the permitted bends and straight cold ends on a centerline drawing before fitting it around corners.',
    related: ['Flexible Tubular Heating Elements', '/heating-elements/tubular-heaters/flexible/'],
  },
  {
    id: 'finned-cartridge-heater', name: 'Finned Cartridge Heater',
    definition: 'A cylindrical heater with fins and leads at one end. In a compact blower housing, check the fin diameter against the opening and leave room for the lead bend.',
    related: ['Finned Cartridge Heaters', '/heating-elements/cartridge-heaters/finned/'],
  },
  {
    id: 'finned-ceramic-strip-heater', name: 'Finned Ceramic Strip Heater',
    definition: 'A finned metal channel with ceramic insulation around the heating conductor. Check whether the terminal end sits in a hot stagnant pocket beyond the main airflow.',
    related: ['Finned Ceramic Strip Heaters', '/heating-elements/strip-heaters/finned/ceramic/#finned-ceramic-strip-air-path'],
  },
  {
    id: 'finned-strip-heater', name: 'Finned Strip Heater',
    definition: 'A flat heater with fins that expose more area to air. Orient the channels between fins along the air path and allow clearance for cleaning.',
    related: ['Finned Strip Heaters', '/heating-elements/strip-heaters/finned/'],
  },
  {
    id: 'fan-assisted-inline-duct-heater', name: 'Fan-Assisted Inline Duct Heater',
    definition: 'A duct section combining a fan and heater. Check the fan curve at the installed duct resistance, including the filter pressure drop, to verify available airflow.',
    related: ['Inline Duct Heaters with Fans', '/heating-elements/duct-heaters/inline/with-fan/#fan-assisted-duct-heater-operating-point'],
  },
  {
    id: 'finned-tubular-heater', name: 'Finned Tubular Heater',
    definition: 'A tubular heater with external fins for air heating. Tighter fin spacing adds area but can trap dust and restrict airflow across a heater bank.',
    related: ['Finned Tubular Heaters', '/heating-elements/tubular-heaters/finned/'],
  },
  {
    id: 'flanged-immersion-heater', name: 'Flanged Immersion Heater',
    definition: 'A heater bundle bolted to a vessel nozzle. Check the bundle diameter against the nozzle bore and reserve space to withdraw the entire bundle for service.',
    related: ['Flanged Immersion Heaters', '/heating-elements/immersion-heaters/flanged/'],
  },
  {
    id: 'flat-ring-heater', name: 'Flat Ring Heater',
    definition: 'An annular heater for a flat surface. Subtract the center opening and inactive cutouts from the outer disc area when estimating surface loading.',
    related: ['Flat Ring Heaters', '/heating-elements/strip-heaters/ring/#flat-ring-heater-contact-and-fit'],
  },
  {
    id: 'flanged-rtd-probe', name: 'Flanged RTD Probe',
    definition: 'A flange-mounted resistance probe. On a replacement assembly, check whether the full RTD sensing length extends past the nozzle into the flowing medium.',
    related: ['Flanged RTD Probes', '/temperature-sensors/rtd/flanged-probes/'],
  },
  {
    id: 'flanged-thermocouple', name: 'Flanged Thermocouple',
    definition: 'A thermocouple located by a mounting flange. Measure from the seating face to the junction, allowing for any setback from the tip when matching an existing measurement point.',
    related: ['Flanged Thermocouple Probes', '/thermocouples/flanged/'],
  },
  {
    id: 'flanged-thermowell', name: 'Flanged Thermowell',
    definition: 'A bolted pressure barrier with a blind bore for a sensor. Confirm flange compatibility, then check stem vibration under flow separately from flange pressure rating.',
    related: ['Flanged Thermowells', '/temperature-sensors/accessories/thermowells/flanged/'],
  },
  {
    id: 'flexible-sheathed-thermocouple', name: 'Flexible Sheathed Thermocouple',
    definition: 'A formable metal-sheathed probe for a fixed route. Check the minimum bend radius and keep bends clear of the sensing tip and cable transition.',
    related: ['Flexible Sheathed Thermocouples', '/thermocouples/mineral-insulated/flexible/'],
  },
  {
    id: 'food-thermocouple-probe', name: 'Food Thermocouple Probe',
    definition: 'A pointed probe for measuring food temperature. Place the sensing region at the intended depth and keep it clear of the tray or container wall.',
    related: ['Food Thermocouple Probes', '/thermocouples/needle-probes/food/'],
  },
  {
    id: 'garment-steamer-heating-element', name: 'Garment Steamer Heating Element',
    definition: 'A water heater inside a garment steamer boiler. Confirm the tube clears the fill passage and the seal matches the boiler opening.',
    related: ['Garment Steamer Heating Elements', '/heating-elements/immersion-heaters/garment-steamer/'],
  },
  {
    id: 'gas-actuated-thermometer', name: 'Gas Actuated Thermometer',
    definition: 'A gas-filled bulb converts temperature changes into pressure changes that move a pointer. Check capillary reach when positioning the dial away from a hot vessel.',
    related: ['Gas Actuated Thermometers', '/temperature-sensors/gas-actuated-thermometers/'],
  },
  {
    id: 'gas-turbine-exhaust-thermocouple', name: 'Gas Turbine Exhaust Thermocouple',
    definition: 'A thermocouple sampling turbine exhaust. Preserve insertion depth, orientation and channel numbering when comparing temperature patterns around the exhaust duct.',
    related: ['Gas Turbine Exhaust Thermocouples', '/thermocouples/high-temperature/gas-turbine-exhaust/'],
  },
  {
    id: 'grounded-junction', name: 'Grounded Junction',
    definition: 'A thermocouple junction bonded to its metal sheath. If connecting a second instrument introduces noise, check for a ground loop through the sheath and input circuits.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'halogen-heating-element', name: 'Halogen Heating Element',
    definition: 'A filament in a halogen-filled lamp supplies radiant heat. Match the luminous length to the reflector so the heated footprint covers the moving part.',
    related: ['Halogen Infrared Heating Elements', '/heating-elements/infrared-heaters/quartz/halogen/'],
  },
  {
    id: 'heat-trace-cable', name: 'Heat Trace Cable',
    definition: 'An electric cable that replaces heat lost from a pipe or vessel. Allow for extra losses at valves and supports when planning a freeze-protection run.',
    related: ['Heat Trace Cables', '/heating-elements/heating-cables/'],
  },
  {
    id: 'heat-trace-controller', name: 'Heat Trace Controller',
    definition: 'A controller that switches or modulates a heat tracing circuit. A sensor next to the cable may read warmer than the pipe section most at risk of freezing.',
    related: ['Industrial Heat Trace Controllers', '/temperature-controls/heat-trace-controllers/'],
  },
  {
    id: 'heated-length', name: 'Heated Length',
    definition: 'The span that generates heat. A 120 mm cartridge with a 15 mm cold section at each end has 90 mm of heated length for surface loading calculations.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/'],
  },
  {
    id: 'handheld-thermocouple-probe', name: 'Handheld Thermocouple Probe',
    definition: 'A handled probe for spot checks. A flat contact tip suits a plate, while an immersion stem needs enough depth to keep the sensing zone in the liquid.',
    related: ['Handheld Thermocouple Probes', '/thermocouples/handheld-probes/'],
  },
  {
    id: 'handheld-thermocouple-reader', name: 'Handheld Thermocouple Reader',
    definition: 'A portable thermocouple instrument. After moving it from a cold store to a warm room, let the input terminals stabilize before checking a reference probe.',
    related: ['Handheld Thermocouple Readers', '/temperature-controls/handheld-thermocouple-readers/'],
  },
  {
    id: 'heated-hose', name: 'Heated Hose',
    definition: 'A flexible line that maintains fluid temperature during transfer. Check temperature at exposed fittings and respect the minimum bend radius throughout machine travel.',
    related: ['Industrial Electrically Heated Hoses', '/heating-elements/flexible-heaters/heated-hoses/'],
  },
  {
    id: 'heater-tape-with-controller', name: 'Heater Tape with Controller',
    definition: 'A flexible heating strip with a controller. Place the control sensor at a representative contact point and check for hot sections where the tape loses contact.',
    related: ['Flexible Heating Tapes with Controllers', '/heating-elements/flexible-heaters/heating-tapes-with-controller/'],
  },
  {
    id: 'heater-control-panel', name: 'Heater Control Panel',
    definition: 'A cabinet containing heater switching, control and protection circuits. Check total simultaneous load and heat dissipation with all zones calling for heat during startup.',
    related: ['Heater Control Panels', '/temperature-controls/heater-control-panels/'],
  },
  {
    id: 'high-temperature-thermocouple-connector', name: 'High Temperature Thermocouple Connector',
    definition: 'A thermocouple connector built for hot locations. Check the actual temperature at the plug body and match the contact alloys to the circuit.',
    related: ['High Temperature Thermocouple Connectors', '/temperature-sensors/accessories/connectors/high-temperature/#high-temperature-thermocouple-connector-fit-and-exposure'],
  },
  {
    id: 'heater-insulation-resistance', name: 'Heater Insulation Resistance',
    definition: 'Resistance between heater conductors and accessible metal, usually the sheath. For trend comparisons, record test voltage, duration, heater temperature and moisture exposure.',
    related: ['Heating Element Resistance & Test Guide', '/guides/heating-element-resistance/#cold-and-insulation-resistance'],
  },
  {
    id: 'heater-lead-wire-insulation', name: 'Heater Lead Wire Insulation',
    definition: 'The dielectric covering on heater leads. Check the temperature at the lead exit and along the route near hot metal, including during heat soak after shutdown.',
    related: ['How to Choose an Industrial Heating Element', '/guides/choose-a-heating-element/'],
  },
  {
    id: 'heat-gun-heating-element', name: 'Heat Gun Heating Element',
    definition: 'A resistive core in a hot air tool. A restricted inlet can overheat the coil even when the outlet temperature appears normal.',
    related: ['Heat Gun Heating Elements', '/heating-elements/open-coil-heaters/heat-gun/'],
  },
  {
    id: 'heat-treatment-furnace-element', name: 'Heat Treatment Furnace Element',
    definition: 'A furnace resistor that heats workpieces during a thermal cycle. For a supported coil, compare turn spacing and groove dimensions to allow expansion without contact between turns.',
    related: ['Heat Treatment Furnace Elements', '/heating-elements/open-coil-heaters/heat-treatment-furnaces/'],
  },
  {
    id: 'heater-sheath-temperature', name: 'Heater Sheath Temperature',
    definition: 'The temperature of the heater’s outer tube. Scale can raise sheath temperature by impeding heat transfer even while the tank temperature remains steady.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/'],
  },
  {
    id: 'hot-plate-heating-element', name: 'Hot Plate Heating Element',
    definition: 'A resistance element beneath a working plate. If the center reaches setpoint before the edges, compare heater coverage with the sensor location and load footprint.',
    related: ['Hot Plate Heating Elements', '/heating-elements/hot-plate-heating-elements/'],
  },
  {
    id: 'hot-runner-coil-heater', name: 'Hot Runner Coil Heater',
    definition: 'A coiled heater around a mold nozzle. Compare winding pitch near the gate and manifold ends when a replacement has the same wattage but leaves the gate cold.',
    related: ['Coil & Hot Runner Heaters', '/heating-elements/coil-heaters/'],
  },
  {
    id: 'hot-tub-heating-element', name: 'Hot Tub Heating Element',
    definition: 'A tubular element in a spa circulation chamber. Check the original flow protection, terminal seals and sheath compatibility with the water treatment system.',
    related: ['Hot Tub & Spa Heating Elements', '/heating-elements/immersion-heaters/hot-tub/'],
  },
  {
    id: 'high-pressure-thermocouple', name: 'High Pressure Thermocouple',
    definition: 'A probe assembly for pressurized service. Verify the rating of the entire pressure boundary at design temperature, including the fitting, seal and any protective well.',
    related: ['High Pressure Thermocouple Probes', '/thermocouples/threaded-probes/high-pressure/'],
  },
  {
    id: 'hydraulic-tank-immersion-heater', name: 'Hydraulic Tank Immersion Heater',
    definition: 'A submerged element for hydraulic oil. Check viscosity at cold startup, when poor circulation around the sheath can raise local oil temperature.',
    related: ['Hydraulic Tank Immersion Heaters', '/heating-elements/immersion-heaters/oil/hydraulic-tanks/'],
  },
  {
    id: 'ibc-tote-immersion-heater', name: 'IBC Tote Immersion Heater',
    definition: 'A heater inserted through an intermediate bulk container opening. Check the insertion path, clearance from the liner and minimum fill during dispensing.',
    related: ['IBC Tote Immersion Heaters', '/heating-elements/immersion-heaters/ibc-tote/'],
  },
  {
    id: 'iec-60584', name: 'IEC 60584',
    definition: 'The IEC thermocouple standards series. Use Part 1 to check reference EMF and thermocouple tolerances, and Part 3 when specifying the cable between the probe and instrument.',
    related: ['Thermocouple Types and Selection', '/guides/thermocouple-types/#thermocouple-reference-intervals'],
  },
  {
    id: 'iec-60584-3', name: 'IEC 60584-3',
    definition: 'The IEC specification for thermocouple extension and compensating cables. On imported machinery, identify the color convention before using jacket or conductor colors to infer polarity.',
    related: ['Thermocouple Wire Color Codes and Polarity', '/guides/thermocouple-wire-color-code/#thermocouple-wire-colors'],
  },
  {
    id: 'iec-60751', name: 'IEC 60751',
    definition: 'The IEC standard for industrial platinum resistance thermometers and sensors. Use its resistance curve to check instrument settings and its class limits to assess sensor tolerance.',
    related: ['IEC 60751 Pt100 Resistance Chart', pt100ResistanceChart],
  },
  {
    id: 'hot-runner-temperature-controller', name: 'Hot Runner Temperature Controller',
    definition: 'A multizone controller for mold nozzles and manifolds. Map each heater output to its own thermocouple input on the connector drawing to avoid crossed feedback.',
    related: ['Hot Runner Temperature Controllers', '/temperature-controls/hot-runner-controllers/'],
  },
  {
    id: 'immersion-thermocouple', name: 'Immersion Thermocouple',
    definition: 'A probe with its junction positioned in a liquid, directly or inside a well. In a tank, keep the sensing point away from the heater plume when measuring bulk temperature.',
    related: ['Liquid Immersion Thermocouple Probes', '/thermocouples/immersion/'],
  },
  {
    id: 'inconel-thermocouple', name: 'Inconel-Sheathed Thermocouple',
    definition: 'A probe protected by an Inconel alloy sheath. Identify the alloy grade for corrosion review and the separate thermocouple type for configuring the instrument.',
    related: ['Inconel-Sheathed Thermocouple Probes', '/thermocouples/mineral-insulated/inconel/#inconel-probe-sheath-selection'],
  },
  {
    id: 'incoloy-heating-element', name: 'Incoloy Heating Element',
    definition: 'A heater with an iron–nickel–chromium alloy sheath. Obtain the exact Incoloy grade before approving a replacement for a corrosive bath.',
    related: ['Incoloy-Sheathed Tubular Heating Elements', '/heating-elements/tubular-heaters/incoloy/'],
  },
  {
    id: 'high-temperature-cartridge-heater', name: 'High-Temperature Cartridge Heater',
    definition: 'A cartridge for hot tooling. Check the lead seal temperature during heat soak as well as the sheath temperature inside the bore.',
    related: ['High-Temperature Cartridge Heaters', '/heating-elements/cartridge-heaters/high-temperature/'],
  },
  {
    id: 'immersion-heater', name: 'Immersion Heater',
    definition: 'A heater that transfers heat through a submerged surface. For a batch tank, size the duty from liquid mass, temperature rise and heat-up time, then allow for vessel heating and losses.',
    related: ['Industrial Immersion Heaters', '/heating-elements/immersion-heaters/'],
  },
  {
    id: 'immersion-cartridge-heater', name: 'Immersion Cartridge Heater',
    definition: 'A cartridge built for liquid contact. On a small reservoir, verify that the seal keeps the lead exit dry and the entire active length stays submerged.',
    related: ['Immersion Cartridge Heaters', '/heating-elements/cartridge-heaters/immersion/#immersion-cartridge-heater-seal-and-depth'],
  },
  {
    id: 'immersion-heater-dry-firing', name: 'Immersion Heater Dry Firing',
    definition: 'Operation with an active heater section exposed above the liquid. Check whether draining, pump-down or tank tilt can uncover a hot section before the low-level interlock trips.',
    related: ['Industrial Immersion Heater Sizing Guide', '/guides/immersion-heater-sizing/'],
  },
  {
    id: 'impulse-sealer-heating-element', name: 'Impulse Sealer Heating Element',
    definition: 'A ribbon or wire pulsed during each sealing cycle. When seal quality changes after replacement, compare ribbon width, cold resistance and the insulating layer beneath it.',
    related: ['Impulse Sealer Heating Elements', '/heating-elements/open-coil-heaters/nichrome/impulse-sealers/'],
  },
  {
    id: 'incubator-heating-element', name: 'Incubator Heating Element',
    definition: 'A heater in a hatching cabinet. Compare temperatures at occupied tray heights to detect uneven air distribution that a single control sensor may miss.',
    related: ['Incubator Heating Elements', '/heating-elements/tubular-heaters/incubators/'],
  },
  {
    id: 'high-temperature-thermocouple-wire', name: 'High Temperature Thermocouple Wire',
    definition: 'Insulated thermocouple conductors for hot locations. Review the hottest point along the cable run, including where it passes through furnace insulation.',
    related: ['High Temperature Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/high-temperature/'],
  },
  {
    id: 'ice-maker-heating-element', name: 'Ice Maker Heating Element',
    definition: 'A short-cycle heater that releases ice from a mold. Check mold contact and harvest timing if only one end releases cleanly.',
    related: ['Ice Maker Heating Elements', '/heating-elements/tubular-heaters/ice-makers/'],
  },
  {
    id: 'industrial-digital-thermometer', name: 'Industrial Digital Thermometer',
    definition: 'An electronic thermometer with a local display. Choose a mounting orientation that keeps the readout visible and the electronics within their ambient rating.',
    related: ['Industrial Digital Thermometers', '/temperature-sensors/digital-thermometers/'],
  },
  {
    id: 'industrial-inline-water-heater', name: 'Industrial Inline Water Heater',
    definition: 'A flow heater that raises water temperature in one pass. At 10 L/min, a 20 K rise takes about 13.93 kW before losses, assuming 1 kg/L and 4.18 kJ/(kg·K).',
    related: ['Industrial Inline Water Heaters', '/heating-elements/circulation-heaters/inline-water/#inline-water-heater-sizing'],
  },
  {
    id: 'industrial-oven-thermocouple', name: 'Industrial Oven Thermocouple',
    definition: 'A probe for monitoring oven air temperature. A junction facing a radiant element can read hotter than the circulating air. Compare it with a shielded air measurement.',
    related: ['Industrial Oven Thermocouples', '/thermocouples/industrial-ovens/'],
  },
  {
    id: 'industrial-radiant-space-heater', name: 'Industrial Radiant Space Heater',
    definition: 'A radiant heater aimed at a work area. Map shadows cast by beams or machinery before adding capacity to a cold workstation.',
    related: ['Industrial Electric Radiant Space Heaters', '/heating-elements/infrared-heaters/space-heaters/'],
  },
  {
    id: 'industrial-unit-heater', name: 'Industrial Unit Heater',
    definition: 'A packaged fan heater for a room or work bay. Check the air throw against aisle length and obstructions at the proposed mounting height.',
    related: ['Industrial Electric Unit Heaters', '/heating-elements/unit-heaters/'],
  },
  {
    id: 'infrared-heating-element', name: 'Infrared Heating Element',
    definition: 'An emitter that heats a target by radiation. Test the actual surface finish because a polished blank and a coated part can absorb different amounts of energy.',
    related: ['Infrared Heating Elements', '/heating-elements/infrared-heaters/'],
  },
  {
    id: 'infrared-heating-panel', name: 'Infrared Heating Panel',
    definition: 'An array of radiant emitters. On a moving web, compare edge and center temperatures at production line speed before adjusting individual zones.',
    related: ['Industrial Infrared Heating Panels', '/heating-elements/infrared-heaters/panels/'],
  },
  {
    id: 'infrared-thermocouple-sensor', name: 'Infrared Thermocouple Sensor',
    definition: 'A noncontact sensor that emulates a thermocouple signal over a calibrated range. Confirm the receiving input and emissivity setting when switching from painted to bare metal.',
    related: ['Infrared Thermocouple Sensors', '/temperature-sensors/infrared-thermocouples/'],
  },
  {
    id: 'infrared-spot-size', name: 'Infrared Spot Size',
    definition: 'The area viewed by an infrared sensor at a given distance. If a narrow pipe occupies only part of the spot, the background contributes to the reading.',
    related: ['Handheld Infrared Pyrometers', '/temperature-sensors/handheld-infrared-pyrometers/'],
  },
  {
    id: 'inline-oil-heater', name: 'In-Line Oil Heater',
    definition: 'A circulation heater for flowing oil. Check pressure drop with cold, viscous oil and verify the permitted film temperature at the lowest operating flow.',
    related: ['In-Line Oil Heaters', '/heating-elements/circulation-heaters/inline-oil/'],
  },
  {
    id: 'inline-duct-heater', name: 'Inline Duct Heater',
    definition: 'A heater section connecting two duct runs. Verify the face-to-face length and pressure drop against the fan’s available static pressure before fitting a replacement.',
    related: ['Inline Duct Heaters', '/heating-elements/duct-heaters/inline/#inline-duct-heater-sizing-and-fit'],
  },
  {
    id: 'insertion-length', name: 'Insertion Length',
    definition: 'The distance from a drawing datum to the end of an installed probe or heater. Mark the seating face explicitly, especially when adding a spacer or changing a fitting.',
    related: ['Threaded Thermocouple Probes', '/thermocouples/threaded-probes/'],
  },
  {
    id: 'kiln-heating-element', name: 'Kiln Heating Element',
    definition: 'A furnace resistor fitted to a kiln chamber. Match the coil to its supporting grooves and keep the terminal tails aligned with the wall penetrations.',
    related: ['Electric Kiln Heating Elements', '/heating-elements/open-coil-heaters/kilns/'],
  },
  {
    id: 'kiln-thermocouple', name: 'Kiln Thermocouple',
    definition: 'A probe that monitors kiln temperature during firing. After relining the kiln, check how far the protection tube projects beyond the new hot face.',
    related: ['Kiln Thermocouples', '/thermocouples/high-temperature/kiln/'],
  },
  {
    id: 'low-density-cartridge-heater', name: 'Low Density Cartridge Heater',
    definition: 'A cartridge with relatively low power per unit of active sheath area. Compare heated lengths at equal wattage and diameter before choosing one for a heat-sensitive tool.',
    related: ['Low Density Cartridge Heaters', '/heating-elements/cartridge-heaters/low-density/#low-density-cartridge-heater-loading'],
  },
  {
    id: 'low-watt-density-water-heater-element', name: 'Low Watt Density Water Heater Element',
    definition: 'A water heater element that spreads power over a larger active surface. A longer folded element may reduce surface loading but still needs clearance from the tank wall.',
    related: ['Low Watt Density Water Heater Elements', '/heating-elements/immersion-heaters/low-watt-density-water/'],
  },
  {
    id: 'melt-bolt-thermocouple', name: 'Melt Bolt Thermocouple',
    definition: 'A threaded probe that projects into a polymer melt channel. Record tip projection from the channel wall so a replacement samples the same part of the melt stream.',
    related: ['Melt Bolt Thermocouples', '/thermocouples/melt-bolt/'],
  },
  {
    id: 'metal-jacketed-drum-heater', name: 'Metal-Jacketed Drum Heater',
    definition: 'A metal-clad heater that wraps around a drum. Measure the straight wall between ribs and confirm that the latch closes without bridging a raised seam.',
    related: ['Metal-Jacketed Drum Heaters', '/heating-elements/metal-jacketed-drum-heaters/'],
  },
  {
    id: 'mica-strip-heater', name: 'Mica Strip Heater',
    definition: 'A flat resistance heater insulated with mica. Check the backing plate for burrs and gaps where uneven contact can concentrate heat.',
    related: ['Mica Strip Heaters', '/heating-elements/strip-heaters/mica/'],
  },
  {
    id: 'mineral-insulated-thermocouple', name: 'Mineral Insulated (MI) Thermocouple',
    definition: 'A thermocouple with conductors embedded in compacted mineral insulation inside a metal sheath. For a finished probe, specify junction grounding and the location of the sealed transition.',
    related: ['Mineral Insulated Thermocouples', '/thermocouples/mineral-insulated/'],
  },
  {
    id: 'mineral-insulated-thermocouple-cable', name: 'Mineral Insulated Thermocouple Cable',
    definition: 'Metal-sheathed thermocouple stock containing insulated conductors. For two sensing circuits, confirm the conductor count, alloy pairs and sheath diameter before ordering cut lengths.',
    related: ['Mineral Insulated Thermocouple Cables', '/temperature-sensors/accessories/extension-wire/mineral-insulated/#mi-thermocouple-cable-stock-selection'],
  },
  {
    id: 'miniature-rtd-probe', name: 'Miniature RTD Probe',
    definition: 'A compact resistance probe for narrow pockets. Check how much of the sensing element fits inside the pocket, even when the tip reaches the bottom.',
    related: ['Miniature RTD Probes', '/temperature-sensors/rtd/miniature/'],
  },
  {
    id: 'miniature-sheathed-thermocouple', name: 'Miniature Sheathed Thermocouple',
    definition: 'A small-diameter thermocouple with a protected junction. On a vibrating machine, check the unsupported length as well as the desired response time.',
    related: ['Miniature Sheathed Thermocouples', '/thermocouples/mineral-insulated/miniature/'],
  },
  {
    id: 'miniature-thermocouple-connector', name: 'Miniature Thermocouple Connector',
    definition: 'A compact thermocouple plug or socket, usually with flat contacts. Matching blade spacing confirms physical fit only. Check the contact alloys and polarity too.',
    related: ['Miniature Thermocouple Connectors', '/temperature-sensors/accessories/connectors/miniature/'],
  },
  {
    id: 'multipair-thermocouple-extension-cable', name: 'Multipair Thermocouple Extension Cable',
    definition: 'Several extension pairs in one jacket. Record each pair number at both ends so a replacement cable preserves the channel order on the recorder.',
    related: ['Multipair Thermocouple Extension Cable', '/temperature-sensors/accessories/extension-wire/multipair/'],
  },
  {
    id: 'minimum-submergence', name: 'Minimum Submergence',
    definition: 'The least liquid cover required above a heater’s active section. If a drawing requires 50 mm of cover above a hot zone ending 180 mm above the tank floor, the minimum level is 230 mm.',
    related: ['Industrial Immersion Heater Sizing Guide', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
  },
  {
    id: 'molten-metal-thermocouple', name: 'Molten Metal Thermocouple',
    definition: 'A protected probe for measuring a molten bath. Identify the metal alloy and whether the tube stays immersed or experiences repeated dips before choosing a protection material.',
    related: ['Molten Metal Thermocouples', '/thermocouples/high-temperature/molten-metal/'],
  },
  {
    id: 'mosi2-heating-element', name: 'MoSi2 Heating Element',
    definition: 'A molybdenum disilicide furnace resistor. Check the hot-zone length and terminal leg spacing against the roof openings and existing supports.',
    related: ['MoSi2 Heating Elements', '/heating-elements/mosi2-heating-elements/'],
  },
  {
    id: 'muffle-furnace-thermocouple', name: 'Muffle Furnace Thermocouple',
    definition: 'A probe in or beside a muffle furnace chamber. During a ramp, a junction behind the lining can read differently from the sample. Identify both positions on the furnace drawing.',
    related: ['Muffle Furnace Thermocouples', '/thermocouples/high-temperature/muffle-furnaces/'],
  },
  {
    id: 'multipoint-thermocouple', name: 'Multipoint Thermocouple',
    definition: 'Multiple sensing junctions at distinct positions in one assembly. For a reactor profile, label each channel with its elevation from a common vessel datum.',
    related: ['Compare Multipoint Thermocouple Layouts', '/thermocouples/multipoint/#multipoint-thermocouple-layout'],
  },
  {
    id: 'natural-convection-heater', name: 'Natural Convection Heater',
    definition: 'A heater that circulates air by buoyancy. In a cabinet, keep the lower inlet and rising air path clear of cable trays that could trap heat.',
    related: ['Industrial Electric Convection Heaters', '/heating-elements/convection-heaters/'],
  },
  {
    id: 'nichrome-heating-element', name: 'Nichrome Heating Element',
    definition: 'A nickel–chromium resistance conductor. Compare replacement wire by alloy, diameter and resistance per meter at the same temperature before winding a coil.',
    related: ['Nichrome Heating Elements', '/heating-elements/open-coil-heaters/nichrome/'],
  },
  {
    id: 'nozzle-band-heater', name: 'Nozzle Band Heater',
    definition: 'A narrow heater clamped around a molding or extrusion nozzle. Check the usable straight land between shoulders and the space needed to tighten the clamp.',
    related: ['Nozzle Band Heaters', '/heating-elements/band-heaters/nozzle/'],
  },
  {
    id: 'ntc-thermistor', name: 'NTC Thermistor',
    definition: 'A negative temperature coefficient resistor whose resistance falls as it warms. Two 10 kΩ sensors at 25 °C can give different readings at 80 °C if their curves differ.',
    related: ['NTC Thermistor Probes', '/temperature-sensors/ntc-thermistor-probes/'],
  },
  {
    id: 'over-the-side-immersion-heater', name: 'Over-the-Side Immersion Heater',
    definition: 'A tank heater suspended from the rim. Check the cold riser length against the lowest operating level and keep the hot section above settled sludge.',
    related: ['Over-the-Side Immersion Heaters', '/heating-elements/immersion-heaters/over-the-side/'],
  },
  {
    id: 'panel-mount-thermometer', name: 'Panel Mount Thermometer',
    definition: 'A temperature display fitted through a panel opening. Check usable depth behind the panel with the connector installed and the cable bent into position.',
    related: ['Panel Mount Thermometers', '/temperature-sensors/digital-thermometers/panel-mount/'],
  },
  {
    id: 'pcb-thermocouple-connector', name: 'PCB-Mount Thermocouple Connector',
    definition: 'A thermocouple socket fitted to a printed circuit board. Keep its copper transitions close to the cold-junction sensor and away from heat-producing components.',
    related: ['PCB-Mount Thermocouple Connectors', '/temperature-sensors/accessories/connectors/pcb/#pcb-thermocouple-connector-footprint'],
  },
  {
    id: 'pid-temperature-control', name: 'PID Temperature Control',
    definition: 'Proportional, integral and derivative control of heating or cooling output. If temperature keeps climbing after output falls to zero, check stored heat and sensor lag before retuning.',
    related: ['PID Temperature Controllers', '/temperature-controls/pid/'],
  },
  {
    id: 'platinum-thermocouple-wire', name: 'Platinum Thermocouple Wire',
    definition: 'Platinum or platinum–rhodium conductors for noble-metal thermocouples. Identify each leg by alloy and polarity before replacing a damaged sensing pair.',
    related: ['Platinum & Platinum–Rhodium Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/platinum-rhodium/'],
  },
  {
    id: 'platinum-rhodium-thermocouple', name: 'Platinum–Rhodium Thermocouple',
    definition: 'The family of noble-metal thermocouples that includes R, S and B. Select the exact input curve because their alloy combinations produce different voltages at the same temperature.',
    related: ['Platinum–Rhodium Thermocouples', '/thermocouples/high-temperature/#platinum-rhodium'],
  },
  {
    id: 'parts-washer-heating-element', name: 'Parts Washer Heating Element',
    definition: 'A heater for a parts-cleaning bath. Locate the hot section above settled debris and below the lowest liquid level during pump operation.',
    related: ['Parts Washer Heating Elements', '/heating-elements/immersion-heaters/parts-washers/'],
  },
  {
    id: 'pipe-clamp-thermocouple', name: 'Pipe Clamp Thermocouple',
    definition: 'A contact probe clamped to a pipe wall. Compare readings at the same clamp pressure and insulation coverage when using wall temperature to track fluid changes.',
    related: ['Pipe Clamp Thermocouples', '/thermocouples/surface-mount/pipe-clamp/'],
  },
  {
    id: 'pizza-oven-heating-element', name: 'Pizza Oven Heating Element',
    definition: 'A heater serving a pizza oven deck or chamber. Identify the upper and lower circuits separately when matching a replacement to uneven browning.',
    related: ['Pizza Oven Heating Elements', '/heating-elements/tubular-heaters/industrial-oven/pizza/'],
  },
  {
    id: 'pizza-oven-thermocouple', name: 'Pizza Oven Thermocouple',
    definition: 'A pizza oven probe positioned to sense the deck or chamber. Record tip location relative to the liner when comparing the display with the stone surface temperature.',
    related: ['Pizza Oven Thermocouples', '/thermocouples/industrial-ovens/pizza/'],
  },
  {
    id: 'plating-tank-heater', name: 'Plating Tank Heater',
    definition: 'A submerged heater for a plating bath. Check the sheath against the bath chemistry and leave room for racks to enter without striking the heated tubes.',
    related: ['Plating Tank Heaters', '/heating-elements/immersion-heaters/plating-tanks/'],
  },
  {
    id: 'process-gas-heater', name: 'Process Gas Heater',
    definition: 'A heater that raises the temperature of flowing gas. Use the gas mixture’s heat capacity for sizing and verify the shutdown sequence at low flow.',
    related: ['Inline Process Gas Heaters', '/heating-elements/circulation-heaters/process-gas/'],
  },
  {
    id: 'ptfe-flanged-immersion-heater', name: 'PTFE Flanged Immersion Heater',
    definition: 'A flange-mounted heater with PTFE covering specified wetted areas. Mark exposed seams, fasteners and gasket faces for a separate chemical compatibility review.',
    related: ['PTFE Flanged Immersion Heaters', '/heating-elements/immersion-heaters/flanged/ptfe/#ptfe-flanged-heater-wetted-construction'],
  },
  {
    id: 'pt100', name: 'Pt100',
    definition: 'A platinum RTD rated 100 Ω at 0 °C. Its IEC 60751 resistance is about 138.51 Ω at 100 °C. A two-wire reading also includes both lead resistances.',
    related: ['RTD & Pt100 Sensors', '/temperature-sensors/rtd/'],
  },
  {
    id: 'pt100-tolerance-class', name: 'Pt100 Tolerance Class',
    definition: 'A limit on Pt100 deviation from its nominal curve. At 100 °C, IEC 60751 Class A allows ±0.35 °C within its applicable range. Budget transmitter and wiring errors separately.',
    related: ['Pt100 vs. Pt1000 RTD Sensors', '/guides/pt100-vs-pt1000/'],
  },
  {
    id: 'pt1000-sensor', name: 'Pt1000 Sensor',
    definition: 'A platinum sensor with 1,000 Ω nominal resistance at 0 °C. Expect about 1,097.35 Ω at 25 °C on the IEC 60751 curve. Verify the input accepts Pt1000 before replacing a Pt100.',
    related: ['Pt1000 Temperature Sensors', '/temperature-sensors/rtd/pt1000/'],
  },
  {
    id: 'ptc-heating-element', name: 'PTC Heating Element',
    definition: 'A heater whose resistance rises with temperature in its positive temperature coefficient region. At constant voltage this reduces power, so size the supply using cold-start current as well as steady demand.',
    related: ['PTC & Ceramic Heating Elements', '/heating-elements/ptc-ceramic-heaters/'],
  },
  {
    id: 'ptc-air-heating-element', name: 'PTC Air Heating Element',
    definition: 'A PTC core that heats moving air, often through fins. Compare input power at the same inlet temperature and airflow because stronger cooling can increase power draw.',
    related: ['Finned PTC Air Heating Elements', '/heating-elements/ptc-ceramic-heaters/air-heating/#ptc-air-heater-startup-and-airflow'],
  },
  {
    id: 'pvc-conduit-heater', name: 'PVC Conduit Heater',
    definition: 'A wrap that softens PVC conduit for bending. Match the heated span to the intended bend arc and follow the conduit maker’s temperature limits.',
    related: ['PVC Conduit Bending Heaters', '/heating-elements/flexible-heaters/pvc-conduit-heaters/'],
  },
  {
    id: 'quartz-immersion-heater', name: 'Quartz Immersion Heater',
    definition: 'A submerged heater with a quartz outer tube. Keep moving racks clear of the brittle sheath and check the bath chemistry against the quartz grade.',
    related: ['Quartz Immersion Heaters', '/heating-elements/immersion-heaters/quartz/'],
  },
  {
    id: 'quartz-thermocouple-protection-tube', name: 'Quartz Thermocouple Protection Tube',
    definition: 'A fused-silica barrier around a sensing probe. Check the internal diameter for probe removal and the support arrangement for the tube at operating temperature.',
    related: ['Quartz Thermocouple Protection Tubes', '/temperature-sensors/accessories/quartz-protection-tubes/'],
  },
  {
    id: 'quick-disconnect-thermocouple', name: 'Quick Disconnect Thermocouple',
    definition: 'A thermocouple with a detachable plug. Verify the contact alloy and polarity before swapping probes between handheld meters with similar sockets.',
    related: ['Quick Disconnect Thermocouple Probes', '/thermocouples/quick-disconnect/'],
  },
  {
    id: 'radiator-heating-element', name: 'Radiator Heating Element',
    definition: 'A rod that heats the fill fluid in a compatible radiator. Check mounting orientation and fluid coverage against the radiator drawing before choosing the rod length.',
    related: ['Electric Radiator Heating Elements', '/heating-elements/immersion-heaters/radiator/'],
  },
  {
    id: 'reference-junction', name: 'Reference Junction',
    definition: 'The cold junction where thermocouple leads meet the measuring circuit. Keep both transition terminals at the same temperature so a single compensation sensor can represent them.',
    related: ['What Is a Thermocouple and How Does It Work?', '/guides/how-thermocouples-work/'],
  },
  {
    id: 'reference-thermometer', name: 'Reference Thermometer',
    definition: 'A calibrated thermometer used for comparison. Apply the certificate correction at the test point and check that the certificate covers the probe and readout combination in use.',
    related: ['Reference Thermometers for Calibration', '/temperature-sensors/digital-thermometers/reference/'],
  },
  {
    id: 'remote-reading-digital-thermometer', name: 'Remote Reading Digital Thermometer',
    definition: 'A digital display connected to a separate sensing probe. On a long cable run, check the signal type and any lead resistance compensation at the receiver.',
    related: ['Remote Reading Digital Thermometers', '/temperature-sensors/digital-thermometers/remote-reading/'],
  },
  {
    id: 'retort-thermocouple', name: 'Retort Thermocouple',
    definition: 'A probe for measuring temperatures during food retort processing. Record whether the channel tracks the vessel or a specific point inside a test container.',
    related: ['Retort Thermocouples', '/thermocouples/autoclave/retort/'],
  },
  {
    id: 'retractable-melt-bolt-thermocouple', name: 'Retractable Melt Bolt Thermocouple',
    definition: 'A melt probe with adjustable projection. Document the permitted travel from the installed seat so the extended tip stays clear of moving parts.',
    related: ['Retractable Melt Bolt Thermocouples', '/thermocouples/melt-bolt/retractable/'],
  },
  {
    id: 'rigid-exposed-junction-probe', name: 'Rigid Exposed Junction Probe',
    definition: 'A rigid support that holds a bare thermocouple bead in position. In a gas stream, allow clearance for vibration so the bead cannot touch the duct wall.',
    related: ['Rigid Exposed Junction Thermocouple Probes', '/thermocouples/exposed-junction/'],
  },
  {
    id: 'right-angle-cartridge-heater', name: 'Right-Angle Cartridge Heater',
    definition: 'A cartridge with a 90° lead exit. Check the elbow height above the bore and its orientation relative to the closing path of the mold.',
    related: ['Right-Angle Cartridge Heaters', '/heating-elements/cartridge-heaters/right-angle/'],
  },
  {
    id: 'roller-surface-thermocouple', name: 'Roller Surface Thermocouple',
    definition: 'A contact sensor for a moving roller. Compare readings at the same line speed and contact force because friction can warm the probe tip.',
    related: ['Roller Surface Thermocouple Probes', '/thermocouples/surface-mount/roller/'],
  },
  {
    id: 'rtd', name: 'RTD',
    definition: 'A resistance temperature detector measures temperature through a predictable change in resistance. When wiring one to a controller, match the sensor curve and two-, three- or four-wire connection.',
    related: ['Thermocouple vs. RTD', '/guides/thermocouple-vs-rtd/'],
  },
  {
    id: 'rtd-connector', name: 'RTD Connector',
    definition: 'A detachable RTD connection. On a three-wire probe, trace the two leads from the same end of the element before assigning connector pins.',
    related: ['RTD Connectors', '/temperature-sensors/rtd/connectors/'],
  },
  {
    id: 'rtd-self-heating', name: 'RTD Self-Heating',
    definition: 'Heating of an RTD by its measuring current. A 100 Ω element dissipates 0.1 mW at 1 mA and 0.025 mW at 0.5 mA. The temperature rise depends on heat removal.',
    related: ['Pt100 vs. Pt1000 RTD Sensors', '/guides/pt100-vs-pt1000/'],
  },
  {
    id: 'rtd-signal-calibrator', name: 'RTD Signal Calibrator',
    definition: 'A source that simulates RTD resistance. Injecting 100 Ω into a correctly configured Pt100 input checks the channel near 0 °C while leaving the actual probe untested.',
    related: ['RTD Signal Calibrators', '/temperature-controls/rtd-calibrators/'],
  },
  {
    id: 'rtd-temperature-transmitter', name: 'RTD Temperature Transmitter',
    definition: 'An instrument that scales RTD resistance to a process signal. A linear 4–20 mA output set for 0–200 °C should deliver 12 mA at 100 °C.',
    related: ['4–20 mA RTD Temperature Transmitters', '/temperature-controls/rtd-transmitters/'],
  },
  {
    id: 'sanitary-rtd', name: 'Sanitary RTD',
    definition: 'An RTD with a hygienic process connection. Check that the gasket sits flush at the port and that the wetted materials tolerate the cleaning cycle.',
    related: ['Sanitary RTD Probes', '/temperature-sensors/rtd/sanitary/'],
  },
  {
    id: 'sanitary-thermowell', name: 'Sanitary Thermowell',
    definition: 'A hygienic pocket that separates the sensor from the product. Check drainability on the process side and tip contact inside the bore when replacing the insert.',
    related: ['Sanitary Thermowells', '/temperature-sensors/accessories/thermowells/sanitary/'],
  },
  {
    id: 'scr-power-controller', name: 'SCR Power Controller',
    definition: 'An AC power regulator using silicon-controlled rectifiers. For a resistive heater, distinguish burst firing over complete cycles from phase-angle control within each half-cycle.',
    related: ['SCR Power Controllers for Electric Heaters', '/temperature-controls/scr-power-controllers/'],
  },
  {
    id: 'screw-plug-immersion-heater', name: 'Screw Plug Immersion Heater',
    definition: 'A heater mounted through a threaded vessel plug. Confirm the thread standard and sealing method before comparing bundle length. Similar nominal pipe sizes can have incompatible threads.',
    related: ['Screw Plug Immersion Heaters', '/heating-elements/immersion-heaters/screw-plug/'],
  },
  {
    id: 'seebeck-effect', name: 'Seebeck Effect',
    definition: 'A voltage develops along a conductor in a temperature gradient. In a thermocouple, the two alloys respond differently, so a change in wire composition within that gradient can shift the reading.',
    related: ['What Is a Thermocouple and How Does It Work?', '/guides/how-thermocouples-work/#seebeck-effect-in-thermocouples'],
  },
  {
    id: 'sheath', name: 'Sheath',
    definition: 'The protective outer tube of a heater or sensor. On a replacement, check the alloy for fluid compatibility and the outside diameter for fit in the existing bore.',
    related: ['Custom Tubular Heaters', '/heating-elements/tubular-heaters/'],
  },
  {
    id: 'self-adhesive-thermocouple', name: 'Self-Adhesive Thermocouple',
    definition: 'A surface thermocouple held by an adhesive pad. Clean the contact surface and support the lead so cable tension cannot peel the junction away.',
    related: ['Self-Adhesive Thermocouples', '/thermocouples/surface-mount/self-adhesive/'],
  },
  {
    id: 'self-regulating-heating-cable', name: 'Self-Regulating Heating Cable',
    definition: 'A tracing cable whose core reduces local heat output as it warms. Use output at the pipe maintenance temperature for sizing and cold-start current for circuit checks.',
    related: ['Self-Regulating Heating Cables', '/heating-elements/heating-cables/self-regulating/'],
  },
  {
    id: 'shielded-thermocouple', name: 'Shielded Thermocouple',
    definition: 'A probe assembly with a conductive screen around its signal leads. When troubleshooting drive noise, check shield termination separately from junction grounding.',
    related: ['Shielded Thermocouple Probes', '/thermocouples/shielded/'],
  },
  {
    id: 'silicon-carbide-heating-element', name: 'Silicon Carbide Heating Element',
    definition: 'A ceramic furnace resistor, often supplied as a rod. Match the hot zone to the chamber width and check resistance at the specified reference condition when replacing a bank.',
    related: ['Silicon Carbide Heating Elements', '/heating-elements/silicon-carbide-heating-elements/'],
  },
  {
    id: 'silicon-carbide-protection-tube', name: 'Silicon Carbide Protection Tube',
    definition: 'A silicon carbide sleeve protecting a high-temperature sensor. For horizontal mounting, review the unsupported hot length and the support points through the furnace wall.',
    related: ['Silicon Carbide Thermocouple Protection Tubes', '/temperature-sensors/accessories/ceramic-protection-tubes/silicon-carbide/'],
  },
  {
    id: 'silicon-nitride-protection-tube', name: 'Silicon Nitride Protection Tube',
    definition: 'A silicon nitride sleeve for isolating a sensor from its surroundings. For repeated immersion in molten metal, verify grade compatibility and the thermal cycling limits.',
    related: ['Silicon Nitride Thermocouple Protection Tubes', '/temperature-sensors/accessories/ceramic-protection-tubes/silicon-nitride/'],
  },
  {
    id: 'silicone-rubber-heater', name: 'Silicone Rubber Heater',
    definition: 'A flexible resistance heater encapsulated in silicone rubber. Exclude holes and inactive borders from the heated area, and check the bond for trapped air near cutouts.',
    related: ['Silicone Rubber Heaters', '/heating-elements/flexible-heaters/silicone-rubber/'],
  },
  {
    id: 'soldering-iron-heating-element', name: 'Soldering Iron Heating Element',
    definition: 'A heater that conducts heat into a soldering tip. Identify the heater and sensor pin pairs before matching a replacement to the station.',
    related: ['Soldering Iron Heating Elements', '/heating-elements/cartridge-heaters/ceramic/soldering-iron/#soldering-iron-heater-core-fit'],
  },
  {
    id: 'solid-state-relay', name: 'Solid-State Relay',
    definition: 'A solid-state relay (SSR) switches a load electronically. A 3 kW resistive branch at 230 V draws about 13.04 A. Check allowable current at the actual heatsink and cabinet temperatures.',
    related: ['Solid-State Relays for Heating Elements', '/temperature-controls/solid-state-relays/'],
  },
  {
    id: 'split-sheath-cartridge-heater', name: 'Split-Sheath Cartridge Heater',
    definition: 'A cartridge with a lengthwise split that allows sheath movement as it heats. Check the specified cold fit and removal procedure before substituting it for a solid cartridge.',
    related: ['Split-Sheath Cartridge Heaters', '/heating-elements/cartridge-heaters/split-sheath/'],
  },
  {
    id: 'spring-loaded-rtd', name: 'Spring-Loaded RTD',
    definition: 'A spring biases the RTD tip against a pocket bottom. Compare free length with installed depth to confirm preload without exhausting the available spring travel.',
    related: ['Spring-Loaded RTD Probes', '/temperature-sensors/rtd/spring-loaded/'],
  },
  {
    id: 'square-cartridge-heater', name: 'Square Cartridge Heater',
    definition: 'A heater with a square section for a matching tool pocket. Check corner radii as well as width across flats so the corners do not hold the faces apart.',
    related: ['Square Cartridge Heaters', '/heating-elements/cartridge-heaters/square/'],
  },
  {
    id: 'steam-generator-heating-element', name: 'Steam Generator Heating Element',
    definition: 'An immersed tube bundle that boils water for steam production. Mark the uppermost heated section against the low-water cutoff and account for level changes during blowdown.',
    related: ['Steam Generator Heating Elements', '/heating-elements/immersion-heaters/steam-generators/'],
  },
  {
    id: 'steam-humidifier-heating-element', name: 'Steam Humidifier Heating Element',
    definition: 'An element that boils water in a humidifier canister. Check for scale around the heated turns and confirm the replacement clears the drain and level sensor.',
    related: ['Steam Humidifier Heating Elements', '/heating-elements/immersion-heaters/steam-humidifiers/'],
  },
  {
    id: 'steam-iron-heating-element', name: 'Steam Iron Heating Element',
    definition: 'A resistance element that warms a steam iron soleplate. On a cast-in design, check the steam passages and thermostat seat against the original assembly.',
    related: ['Steam Iron Heating Elements', '/heating-elements/cast-in-heaters/steam-irons/'],
  },
  {
    id: 'stainless-steel-immersion-heater', name: 'Stainless Steel Immersion Heater',
    definition: 'An immersion heater with a stainless steel sheath. Verify the actual grade against chloride exposure and cleaning temperature before approving a substitute.',
    related: ['Stainless Steel Immersion Heaters', '/heating-elements/immersion-heaters/stainless-steel/'],
  },
  {
    id: 'stainless-steel-tubular-heater', name: 'Stainless Steel Tubular Heater',
    definition: 'An insulated resistance coil inside a stainless steel tube. Specify the alloy grade and check the finished bend envelope against the equipment drawing.',
    related: ['Stainless Steel Tubular Heaters', '/heating-elements/tubular-heaters/stainless-steel/#stainless-tubular-heater-sheath-selection'],
  },
  {
    id: 'shielded-thermocouple-wire', name: 'Shielded Thermocouple Wire',
    definition: 'Thermocouple cable with a conductive foil or braid around the pair. On a long run past motor drives, check screen continuity through junction boxes and the specified drain-wire connections.',
    related: ['Shielded Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/shielded/'],
  },
  {
    id: 'stock-tank-heating-element', name: 'Stock Tank Heating Element',
    definition: 'A deicing heater for livestock water tanks. Verify the tank material, minimum fill and protective guard against the approved installation instructions.',
    related: ['Stock Tank Heating Elements', '/heating-elements/immersion-heaters/stock-tanks/'],
  },
  {
    id: 'straight-tubular-heating-element', name: 'Straight Tubular Heating Element',
    definition: 'A straight sheathed resistor. Mark the active span separately from terminal projections when locating support brackets and planning withdrawal clearance.',
    related: ['Straight Tubular Heating Elements', '/heating-elements/tubular-heaters/straight/'],
  },
  {
    id: 'stranded-thermocouple-wire', name: 'Stranded Thermocouple Wire',
    definition: 'A thermocouple conductor made from several fine strands. Check connector acceptance of the strand bundle and provide strain relief where the cable flexes.',
    related: ['Stranded Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/stranded/'],
  },
  {
    id: 'surface-mount-rtd', name: 'Surface-Mount RTD',
    definition: 'An RTD attached to a surface. Check that the full sensing footprint touches the part, especially where a flat sensor meets a curved pipe.',
    related: ['Surface-Mount RTD Probes', '/temperature-sensors/rtd/surface-mount/'],
  },
  {
    id: 'surface-mount-thermocouple', name: 'Surface-Mount Thermocouple',
    definition: 'A thermocouple junction held against a surface. Keep the first section of lead wire in contact with the part to limit conduction error.',
    related: ['Check Surface-Mount Thermocouple Contact', '/thermocouples/surface-mount/#surface-contact-and-service'],
  },
  {
    id: 'tankless-water-heater-element', name: 'Tankless Water Heater Element',
    definition: 'A flow-through element that heats water on demand. Confirm the minimum activation flow and compare outlet temperature at a known draw rate.',
    related: ['Tankless Water Heater Elements', '/heating-elements/immersion-heaters/tankless-water-heaters/'],
  },
  {
    id: 'temperature-calibration-bath', name: 'Temperature Calibration Bath',
    definition: 'A controlled liquid bath for comparing sensors. Place the reference and test tips close together at equal depth, away from the wall and heater.',
    related: ['Liquid Temperature Calibration Baths', '/temperature-controls/calibration-baths/'],
  },
  {
    id: 'temperature-limit-controller', name: 'Temperature Limit Controller',
    definition: 'A controller that trips a circuit at a temperature limit. For overtemperature protection, verify the independent shutdown path and whether cooling alone can restart the heater.',
    related: ['Temperature Limit Controllers', '/temperature-controls/temperature-limit-controllers/'],
  },
  {
    id: 'thermistor-beta-value', name: 'Thermistor Beta Value',
    definition: 'A coefficient in kelvin describing an NTC resistance curve between two temperatures. Compare B25/85 values over the same 25 °C to 85 °C interval when qualifying a substitute.',
    related: ['NTC Thermistor Resistance Curve', '/guides/ntc-thermistor-guide/#ntc-resistance-curve'],
  },
  {
    id: 'thermostatic-silicone-heater-pad', name: 'Thermostatic Silicone Heater Pad',
    definition: 'A silicone pad with a temperature switch. Locate the switch relative to the heated area and verify both cutout and reset temperatures under the intended mounting conditions.',
    related: ['Silicone Heater Pads with Thermostats', '/heating-elements/flexible-heaters/silicone-rubber/with-thermostat/#silicone-pad-thermostat-selection'],
  },
  {
    id: 'thermocouple', name: 'Thermocouple',
    definition: 'A pair of dissimilar conductors joined at a sensing junction. To interpret its millivolt signal, identify the alloy pair and the reference junction temperature.',
    related: ['What Is a Thermocouple and How Does It Work?', '/guides/how-thermocouples-work/'],
  },
  {
    id: 'thermocouple-bayonet-adapter', name: 'Thermocouple Bayonet Adapter',
    definition: 'A threaded socket with a locking pin for a bayonet probe cap. A taller adapter changes spring compression even if the thread still fits.',
    related: ['Thermocouple Bayonet Adapters', '/temperature-sensors/accessories/bayonet-adapters/'],
  },
  {
    id: 'thermocouple-connection-head', name: 'Thermocouple Connection Head',
    definition: 'The enclosure where probe leads meet field wiring. Check clearance for opening the cover and the temperature inside the head if it houses a transmitter.',
    related: ['Thermocouple Connection Head Housings', '/temperature-sensors/accessories/connection-heads/'],
  },
  {
    id: 'thermocouple-crimp-connector', name: 'Thermocouple Crimp Connector',
    definition: 'A permanent compressed joint in a thermocouple lead. Match the contact to the wire alloy and gauge, and keep the two splice locations at equal temperature.',
    related: ['Thermocouple Crimp Connectors', '/temperature-sensors/accessories/connectors/crimp-splices/'],
  },
  {
    id: 'thermocouple-data-logger', name: 'Thermocouple Data Logger',
    definition: 'A recorder for thermocouple measurements. For a short heat cycle, check the sampling interval per channel with every planned channel enabled.',
    related: ['Thermocouple Data Loggers', '/temperature-controls/thermocouple-data-loggers/'],
  },
  {
    id: 'thermocouple-extension-wire', name: 'Thermocouple Extension Wire',
    definition: 'Extension-grade conductors use the nominal thermocouple alloys to carry the signal to an instrument. Check the cable’s rated temperature interval at the hottest splice.',
    related: ['Thermocouple Extension & Compensating Wire', '/temperature-sensors/accessories/extension-wire/'],
  },
  {
    id: 'thermocouple-feedthrough', name: 'Thermocouple Feedthrough',
    definition: 'A sealed electrical passage through a chamber wall. Map each thermocouple leg across the pins and identify any change of metal across the wall’s temperature gradient.',
    related: ['Thermocouple Vacuum Feedthroughs', '/temperature-sensors/accessories/vacuum-feedthroughs/'],
  },
  {
    id: 'thermocouple-multiplexer', name: 'Thermocouple Multiplexer',
    definition: 'An automatic switch that scans several probes through one input. At 100 ms per channel, 16 channels take at least 1.6 seconds per scan.',
    related: ['Thermocouple Multiplexers', '/temperature-controls/thermocouple-multiplexers/#thermocouple-multiplexer-channel-and-scan'],
  },
  {
    id: 'thermocouple-junction-welder', name: 'Thermocouple Junction Welder',
    definition: 'A device that fuses two thermocouple conductors into a measuring bead. Control bead size for repeatable response when making fine-wire probes.',
    related: ['Thermocouple Junction Welders', '/temperature-sensors/accessories/thermocouple-welders/'],
  },
  {
    id: 'thermocouple-panel-jack', name: 'Thermocouple Panel Jack',
    definition: 'A socket fixed in a panel cutout. Check the plug alloy and polarity, panel thickness and clearance behind the jack for bending the leads.',
    related: ['Thermocouple Panel Jacks', '/temperature-sensors/accessories/connectors/panel-jacks/'],
  },
  {
    id: 'thermocouple-polarity', name: 'Thermocouple Polarity',
    definition: 'The positive and negative assignment of the alloy pair. If warming a Type K tip makes the indicated temperature fall, trace polarity through every splice and connector.',
    related: ['Thermocouple Wire Color Codes and Polarity', '/guides/thermocouple-wire-color-code/'],
  },
  {
    id: 'thermocouple-response-time', name: 'Thermocouple Response Time',
    definition: 'Time to indicate a stated fraction of a temperature step. For a 20 to 120 °C step, t63 is the time to about 83 °C. Compare tests in the same medium and flow.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'thermocouple-selector-switch', name: 'Thermocouple Selector Switch',
    definition: 'A manual switch routing one of several probes to a common readout. Check that both legs switch together and the readout matches the selected thermocouple type.',
    related: ['Thermocouple Selector Switches', '/temperature-controls/thermocouple-selector-switches/#thermocouple-selector-switch-channel-mapping'],
  },
  {
    id: 'thermocouple-signal-calibrator', name: 'Thermocouple Signal Calibrator',
    definition: 'An instrument that simulates or measures thermocouple signals. When testing a controller, coordinate cold-junction settings with the connection method to avoid compensating twice.',
    related: ['Thermocouple Signal Calibrators', '/temperature-controls/thermocouple-calibrators/'],
  },
  {
    id: 'thermocouple-signal-conditioner', name: 'Thermocouple Signal Conditioner',
    definition: 'An interface that adapts a thermocouple signal for another device. For a data acquisition card, check whether the conditioner outputs amplified millivolts or a linear temperature signal.',
    related: ['Thermocouple Signal Conditioners', '/temperature-controls/thermocouple-signal-conditioners/#thermocouple-signal-conditioner-input-and-output'],
  },
  {
    id: 'thermocouple-terminal-block', name: 'Thermocouple Terminal Block',
    definition: 'A junction between sensor and field wiring. Check the terminal alloys and polarity through the enclosure, especially where one side runs hotter than the other.',
    related: ['Thermocouple Terminal Blocks', '/temperature-sensors/accessories/terminal-blocks/'],
  },
  {
    id: 'thermocouple-transmitter', name: 'Thermocouple Transmitter',
    definition: 'A device that converts thermocouple voltage to a scaled process output. If the local display is correct but the PLC reads high, compare the configured spans at both ends.',
    related: ['4–20 mA Thermocouple Transmitters', '/temperature-controls/thermocouple-transmitters/'],
  },
  {
    id: 'thermocouple-vacuum-gauge-tube', name: 'Thermocouple Vacuum Gauge Tube',
    definition: 'A heated sensor that infers vacuum pressure from gas heat loss. Check the gas calibration before comparing readings taken in nitrogen and another gas.',
    related: ['Thermocouple Vacuum Gauge Tubes', '/temperature-sensors/accessories/vacuum-gauge-tubes/'],
  },
  {
    id: 'thermostat-switching-differential', name: 'Thermostat Switching Differential',
    definition: 'The gap between thermostat trip and return temperatures. A heater that switches off at 90 °C and back on at 85 °C has a 5 K differential.',
    related: ['Immersion Heaters with Thermostats', '/heating-elements/immersion-heaters/with-thermostat/'],
  },
  {
    id: 'thermowell', name: 'Thermowell',
    definition: 'A closed pocket that isolates a temperature sensor from process fluid. Check both the process-facing stem dimensions and the internal bore that accepts the sensor.',
    related: ['Thermowell Selection Guide', '/guides/thermowell-selection-guide/'],
  },
  {
    id: 'thermowell-insertion-length', name: 'Thermowell Insertion Length',
    definition: 'Distance from the specified process datum to the well tip. With 180 mm from flange face to tip and 45 mm from that face to the inner wall, radial projection is 135 mm.',
    related: ['Thermowell Selection Guide', '/guides/thermowell-selection-guide/#thermowell-insertion'],
  },
  {
    id: 'thin-film-rtd-element', name: 'Thin-Film RTD Element',
    definition: 'A patterned resistive film on a substrate. In a flat surface probe, check chip thickness and lead orientation against the available contact recess.',
    related: ['Thin-Film Platinum RTD Elements', '/temperature-sensors/rtd/thin-film-elements/'],
  },
  {
    id: 'threaded-rtd-probe', name: 'Threaded RTD Probe',
    definition: 'An RTD located by a threaded fitting. Confirm the installed seat leaves the full sensing region inside the pocket and permits the head to clear adjacent pipework.',
    related: ['Threaded RTD Probes', '/temperature-sensors/rtd/threaded-probes/'],
  },
  {
    id: 'threaded-thermocouple-probe', name: 'Threaded Thermocouple Probe',
    definition: 'A threaded fitting positions the thermocouple in a port. With a tapered thread, engagement changes tip depth. Use the installed position to locate the junction.',
    related: ['Threaded Thermocouple Probes', '/thermocouples/threaded-probes/'],
  },
  {
    id: 'threaded-thermowell', name: 'Threaded Thermowell',
    definition: 'A protective pocket screwed into a process port. Identify the external process thread and internal instrument thread separately before ordering a replacement.',
    related: ['Threaded Thermowells', '/temperature-sensors/accessories/thermowells/threaded/'],
  },
  {
    id: 'toaster-oven-heating-element', name: 'Toaster Oven Heating Element',
    definition: 'A compact oven heater for a countertop appliance. Compare the tube shape against rack travel and guard clearance before matching the upper or lower circuit.',
    related: ['Toaster Oven Heating Elements', '/heating-elements/tubular-heaters/toaster-ovens/'],
  },
  {
    id: 'tube-skin-thermocouple', name: 'Tube Skin Thermocouple',
    definition: 'A contact shoe couples the junction to a tube’s outer surface. Match shoe curvature to the tube diameter to reduce gaps that expose the sensor to radiant heat.',
    related: ['Tube Skin Thermocouples', '/thermocouples/surface-mount/tube-skin/'],
  },
  {
    id: 'tubular-heating-element', name: 'Tubular Heating Element',
    definition: 'A resistance wire insulated inside a metal tube. For a formed heater, follow the tube centerline around bends and subtract the cold ends to find the active length.',
    related: ['Custom Tubular Heaters', '/heating-elements/tubular-heaters/'],
  },
  {
    id: 'type-b-thermocouple', name: 'Type B Thermocouple',
    definition: 'A noble-metal furnace thermocouple pairing Pt–30% Rh (+) with Pt–6% Rh (−). Its very small signal near room temperature makes an ambient check a poor test of high-temperature accuracy.',
    related: ['Type B Thermocouples', '/thermocouples/type-b/'],
  },
  {
    id: 'type-c-thermocouple', name: 'Type C Thermocouple',
    definition: 'A tungsten–rhenium pair used in suitable vacuum or inert furnaces. Check oxygen exposure during heat-up and venting because hot tungsten alloys oxidize readily.',
    related: ['Type C Tungsten–Rhenium Thermocouples', '/thermocouples/type-c/'],
  },
  {
    id: 'type-c-thermocouple-wire', name: 'Type C Thermocouple Wire',
    definition: 'Type C sensing wire pairs W–5% Re (+) with W–26% Re (−). Match wire diameters to the insulator bores and allow for support through the hot zone.',
    related: ['Type C Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-c/#type-c-wire-alloy-and-hot-zone'],
  },
  {
    id: 'type-e-thermocouple', name: 'Type E Thermocouple',
    definition: 'A nickel–chromium and copper–nickel sensor with relatively high millivolt sensitivity. Check the recorder’s input range at the highest expected temperature.',
    related: ['Type E Thermocouples', '/thermocouples/type-e/'],
  },
  {
    id: 'type-e-thermocouple-wire', name: 'Type E Thermocouple Wire',
    definition: 'The Type E pair uses nickel–chromium (+) and copper–nickel (−). Specify sensing wire for the bead and EX extension cable for a rated field run.',
    related: ['Type E Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-e/#type-e-wire-grade-and-polarity'],
  },
  {
    id: 'type-j-thermocouple', name: 'Type J Thermocouple',
    definition: 'An iron and copper–nickel thermocouple often used on heated tooling. Inspect the iron leg for corrosion where moisture reaches a connection.',
    related: ['Type J Thermocouples', '/thermocouples/type-j/'],
  },
  {
    id: 'type-j-thermocouple-wire', name: 'Type J Thermocouple Wire',
    definition: 'Type J wire has an iron positive leg and a copper–nickel negative leg. Verify JX markings on the extension run and check polarity through any mold connector.',
    related: ['Type J Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-j/#type-j-wire-grade-and-polarity'],
  },
  {
    id: 'type-k-thermocouple', name: 'Type K Thermocouple',
    definition: 'A nickel-alloy thermocouple common in ovens and kilns. At 500 °C with a 0 °C reference it generates about 20.644 mV, a useful check against a Type K table.',
    related: ['Type K Thermocouples', '/thermocouples/type-k/'],
  },
  {
    id: 'type-k-thermocouple-wire', name: 'Type K Thermocouple Wire',
    definition: 'Type K sensing wire pairs nickel–chromium (+) with nickel–aluminum (−). Use the KX cable rating at the field connection when deciding where to transition from probe leads.',
    related: ['Type K Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-k/#type-k-wire-grade-and-polarity'],
  },
  {
    id: 'type-n-thermocouple', name: 'Type N Thermocouple',
    definition: 'A nickel-based thermocouple designed for stability at elevated temperatures. When converting a furnace from Type K, check the extension circuit and change the instrument input to Type N.',
    related: ['Type N Thermocouples', '/thermocouples/type-n/'],
  },
  {
    id: 'type-n-thermocouple-wire', name: 'Type N Thermocouple Wire',
    definition: 'Type N conductors pair nickel–chromium–silicon (+) with nickel–silicon (−). Trace any NX extension pair through the junction box to rule out leftover KX wiring.',
    related: ['Type N Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-n/#type-n-wire-hot-zone-transition'],
  },
  {
    id: 'type-r-thermocouple', name: 'Type R Thermocouple',
    definition: 'A Pt–13% Rh (+) and platinum (−) furnace sensor. When replacing a Type S probe with Type R, verify that the controller supports R and select its input curve.',
    related: ['Type R Thermocouples', '/thermocouples/type-r/'],
  },
  {
    id: 'type-s-thermocouple', name: 'Type S Thermocouple',
    definition: 'A noble-metal thermocouple pairing platinum–10% rhodium (+) with platinum (−). Inspect the ceramic protection tube for cracks that could expose the wires to furnace contaminants.',
    related: ['Type S Thermocouples', '/thermocouples/type-s/'],
  },
  {
    id: 'type-s-thermocouple-compensating-wire', name: 'Type S Thermocouple Compensating Wire',
    definition: 'A substitute alloy pair that approximates Type S output over a limited interval. Verify the actual temperatures at both ends of the compensating cable against that interval.',
    related: ['Type S Thermocouple Compensating Wire', '/temperature-sensors/accessories/extension-wire/type-s/#type-s-compensating-cable-selection'],
  },
  {
    id: 'type-t-thermocouple', name: 'Type T Thermocouple',
    definition: 'A copper and copper–nickel sensor used in refrigerated equipment. Check immersion depth in cold baths because heat conducted along the copper leg can bias a shallow reading.',
    related: ['Type T Thermocouples', '/thermocouples/type-t/'],
  },
  {
    id: 'type-t-thermocouple-wire', name: 'Type T Thermocouple Wire',
    definition: 'Type T sensing wire uses copper (+) and copper–nickel (−). For a freezer installation, check the TX extension cable’s low-temperature insulation rating at the door hinge.',
    related: ['Type T Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-t/#type-t-wire-for-cold-routing'],
  },
  {
    id: 'u-shaped-tubular-heating-element', name: 'U-Shaped Tubular Heating Element',
    definition: 'Two tubular legs joined by a return bend bring both terminals to one side. Check leg spacing against the mounting holes and the bend envelope against the far wall.',
    related: ['U-Shaped Tubular Heating Elements', '/heating-elements/tubular-heaters/u-shaped/'],
  },
  {
    id: 'uhv-loop-thermocouple-feedthrough', name: 'UHV Loop Thermocouple Feedthrough',
    definition: 'A loop-terminated signal passage for ultra-high vacuum. Verify loop clearance inside the chamber and the seal’s bakeout rating before specifying the flange and pinout.',
    related: ['UHV Loop Thermocouple Feedthroughs', '/temperature-sensors/accessories/vacuum-feedthroughs/uhv-loop/#uhv-loop-feedthrough-flange-and-termination'],
  },
  {
    id: 'ultrasonic-cleaner-heating-element', name: 'Ultrasonic Cleaner Heating Element',
    definition: 'A heater for an ultrasonic cleaning bath. On a bonded design, map transducer positions before placing the heater and temperature sensor on the tank wall.',
    related: ['Ultrasonic Cleaner Heating Elements', '/heating-elements/tubular-heaters/ultrasonic-cleaners/'],
  },
  {
    id: 'ungrounded-junction', name: 'Ungrounded Junction',
    definition: 'An insulated junction has no intentional electrical connection to the sheath. It can break a ground path through the probe, though the added thermal path can slow response.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'vacuum-chamber-heater', name: 'Vacuum Chamber Heater',
    definition: 'A heater fitted to a vacuum vessel wall or an internal fixture. For an internal heater, check outgassing and the electrical feedthrough required across the vacuum boundary.',
    related: ['Vacuum Chamber Heaters', '/heating-elements/vacuum-chamber-heaters/'],
  },
  {
    id: 'vacuum-chamber-thermocouple', name: 'Vacuum Chamber Thermocouple',
    definition: 'A probe used inside an evacuated chamber. For a workpiece reading, secure the junction to the part and assess radiant heating from nearby hot surfaces.',
    related: ['Vacuum Chamber Thermocouples', '/thermocouples/vacuum-chambers/'],
  },
  {
    id: 'vacuum-furnace-heating-element', name: 'Vacuum Furnace Heating Element',
    definition: 'A resistance emitter in a vacuum furnace hot zone. Check compatibility with the full gas cycle, including backfill and cooling, when selecting material and supports.',
    related: ['Vacuum Furnace Heating Elements', '/heating-elements/vacuum-chamber-heaters/furnace-elements/'],
  },
  {
    id: 'washing-machine-heating-element', name: 'Washing Machine Heating Element',
    definition: 'A sealed tub heater for a washing machine. Confirm the element sits in its retaining bracket and clears the moving drum.',
    related: ['Washing Machine Heating Elements', '/heating-elements/immersion-heaters/washing-machine/'],
  },
  {
    id: 'washer-thermocouple', name: 'Washer Thermocouple',
    definition: 'A ring-shaped contact sensor mounted under a fastener. Check that the washer sits flat and that tightening the bolt will not trap the lead.',
    related: ['Washer Thermocouples', '/thermocouples/surface-mount/bolt-on/washer/'],
  },
  {
    id: 'washdown-unit-heater', name: 'Washdown Unit Heater',
    definition: 'A space heater designed for specified cleaning exposure. Check the enclosure, cable entries and mounting orientation against the actual wash pressure and chemicals.',
    related: ['Electric Washdown Unit Heaters', '/heating-elements/unit-heaters/washdown/'],
  },
  {
    id: 'water-bath-heating-element', name: 'Water Bath Heating Element',
    definition: 'A submerged heater for a controlled water bath. Check the gap below loaded trays so circulating water can carry heat away from the tube.',
    related: ['Water Bath Heating Elements', '/heating-elements/immersion-heaters/water-baths/'],
  },
  {
    id: 'water-dispenser-heating-element', name: 'Water Dispenser Heating Element',
    definition: 'A heater inside a dispenser’s hot-water reservoir. Check the wetted materials for the intended water service and the element position at the lowest fill level.',
    related: ['Water Dispenser Heating Elements', '/heating-elements/immersion-heaters/water-dispensers/'],
  },
  {
    id: 'waterproof-thermocouple', name: 'Waterproof Thermocouple',
    definition: 'A probe sealed for defined wet conditions. Confirm immersion depth and duration for the cable transition separately from the connector’s splash rating.',
    related: ['Waterproof Thermocouple Probes', '/thermocouples/waterproof/'],
  },
  {
    id: 'watt-density', name: 'Watt Density',
    definition: 'Power per active surface area, usually in W/cm² or W/in². For a 500 W cylinder 12 mm in diameter with 80 mm heated length, the lateral area is π × 1.2 × 8 cm², giving about 16.58 W/cm².',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/#surface-watt-density'],
  },
  {
    id: 'wireless-thermocouple-system', name: 'Wireless Thermocouple System',
    definition: 'A probe and transmitter that send readings to a receiver. Compare the reporting interval with the shortest temperature excursion that the system must capture.',
    related: ['Wireless Thermocouple Systems', '/temperature-controls/wireless-thermocouples/'],
  },
  {
    id: 'wire-wound-rtd-element', name: 'Wire-Wound RTD Element',
    definition: 'Fine resistance wire wound on or inside an insulating support. For a short pocket, confirm the entire winding lies inside the uniform temperature zone.',
    related: ['Wire-Wound Platinum RTD Elements', '/temperature-sensors/rtd/wire-wound-elements/'],
  },
  {
    id: 'zero-cross-switching', name: 'Zero-Cross Switching',
    definition: 'A switching method that starts AC conduction near a voltage zero crossing. For a resistive heater, a zero-cross SSR can deliver complete cycles in bursts to vary average power.',
    related: ['Match the SSR to the controller and heater', '/guides/solid-state-relay-heater-guide/#match-ssr-to-heater'],
  },
];
