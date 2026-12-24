// Each reference supports the named technical topic. A/B inputs are worked examples.
// A shared document can support different sections on different product pages.
const thermometry = 'https://www.bipm.org/documents/20126/41773843/Thermocouple_Thermometry_Part1.pdf/d23088f8-3bab-bacc-0cae-7358eb2666b4';
const thermocoupleInput = 'https://www.ti.com/lit/an/sbaa274/sbaa274.pdf';
const heatBalance = 'https://openstax.org/books/university-physics-volume-2/pages/1-key-equations';

// Topics follow the locale order in labels.mjs.
const references = {
  'cartridge-heaters': [
    'Tempco · DE16', 'https://www.tempco.com/wp-content/uploads/2026/05/DE16.HDCHoleSize.pdf',
    'Bohrungsspiel|Holgura del alojamiento|Folga do furo|Зазор в отверстии|Зазор в отворі',
  ],
  'tubular-heaters': [
    'Tempco · Tubular Heaters · 10-14', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularHeaterCatalogPages.pdf',
    'Heizlänge und Kaltenden|Longitud activa y extremos fríos|Comprimento aquecido e pontas frias|Активная длина и холодные концы|Активна довжина й холодні кінці',
  ],
  'immersion-heaters': [
    'OpenStax · University Physics II · 1', heatBalance,
    'Wärmebilanz|Balance térmico|Balanço térmico|Тепловой баланс|Тепловий баланс',
  ],
  'band-heaters': [
    'Tempco · Mi-Plus', 'https://www.tempco.com/wp-content/uploads/Resources/01-Band-Resources/MiPlusCatalogPages.pdf',
    'Breitentoleranz und Spannspalt|Tolerancia de ancho y abertura|Tolerância de largura e abertura|Допуск ширины и зазор|Допуск ширини й зазор',
  ],
  'mica-band-heaters': [
    'Tempco · Duraband', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsInstall.pdf',
    'Auflagefläche|Superficie de contacto|Superfície de contato|Поверхность прилегания|Поверхня прилягання',
  ],
  'finned-tubular-heaters': [
    'Tempco · 10-16A', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularSpecsTolrncs.pdf',
    'Rippenmaße|Dimensiones de las aletas|Dimensões das aletas|Размеры рёбер|Розміри ребер',
  ],
  'duct-heaters': [
    'Tempco · Duct Heater Installation', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/DuctHtrInstall.pdf',
    'Strömungsüberwachung|Vigilancia del flujo|Monitoramento do fluxo|Контроль потока|Контроль потоку',
  ],
  'circulation-heaters': [
    'Vulcanic', 'https://www.vulcanic.com/en/support-and-assistance/calculation-tool/calculation-of-the-heating-power-of-a-circulating-fluid',
    'Durchfluss und Heizleistung|Caudal y potencia|Vazão e potência|Расход и мощность|Витрата й потужність',
  ],
  'flexible-heaters': [
    'Tempco · Silicone Rubber Heaters', 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf',
    'Klebemontage|Montaje adhesivo|Montagem com adesivo|Монтаж на клей|Монтаж на клей',
  ],
  'strip-heaters': [
    'OpenStax · College Physics · 13.2', 'https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids',
    'Längenausdehnung|Dilatación lineal|Dilatação linear|Линейное расширение|Лінійне розширення',
  ],
  'cast-in-aluminum-heaters': [
    'OpenStax · University Physics II · 1', heatBalance,
    'Wärmebilanz|Balance térmico|Balanço térmico|Тепловой баланс|Тепловий баланс',
  ],
  'coil-heaters': [
    'Tempco · Mightyband', 'https://www.tempco.com/Tempco/Blog/Heat-Where-It-Counts-How-a-Tempco-Mightyband-Coil-Heater-Stabilized-a-Demanding-Hot-Runner-Nozzle.htm',
    'Wärmeverteilung an der Düse|Distribución de calor en la boquilla|Distribuição de calor no bico|Нагрев сопла|Нагрівання сопла',
  ],
  'ptc-ceramic-heaters': [
    'STEGO · HG 140', 'https://www.stego-group.com/en-us/products/hg-140',
    'Einschaltstrom|Corriente de arranque|Corrente de partida|Пусковой ток|Пусковий струм',
  ],
  'thermocouples': [
    'Texas Instruments · SBAA274A', thermocoupleInput,
    'Vergleichsstelle|Unión fría|Junta fria|Холодный спай|Холодний спай',
  ],
  'type-k': [
    'BIPM · § 5.2, § 5.8', thermometry,
    'Drahtinhomogenität|Falta de homogeneidad del hilo|Falta de homogeneidade do fio|Неоднородность провода|Неоднорідність проводу',
  ],
  'type-j': [
    'Texas Instruments · SBAA274A', thermocoupleInput,
    'Elektrisches Eingangssignal|Señal eléctrica de entrada|Sinal elétrico de entrada|Входной сигнал|Вхідний сигнал',
  ],
  'type-t': [
    'BIPM · § 5.8', thermometry,
    'Wärmeleitung am Fühler|Conducción térmica en la sonda|Condução de calor na sonda|Теплоотвод по зонду|Тепловідведення через зонд',
  ],
  'type-n': [
    'NIST · Thermocouples', 'https://www.nist.gov/pml/sensor-science/temperature-humidity/thermocouples-calibrations-services',
    'Kalibrierunsicherheit|Incertidumbre de calibración|Incerteza de calibração|Неопределённость калибровки|Невизначеність калібрування',
  ],
  'type-s': [
    'WIKA · TC80 · TE 65.80', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf',
    'Messstellenzeichnung|Plano de la unión de medida|Desenho da junta de medição|Положение спая|Положення спаю',
  ],
  'threaded-thermocouple': [
    'ASME · Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing',
    'Zeichnungsbezüge|Referencias de acotación|Referências de cotagem|Размерные базы|Розмірні бази',
  ],
  'mineral-insulated': [
    'WIKA · TC40 · TE 65.40', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6540_en_co.pdf',
    'Biegemaße|Cotas de doblado|Cotas da curva|Размеры изгиба|Розміри вигину',
  ],
  'rtd': [
    'Texas Instruments · SBAA275A', 'https://www.ti.com/lit/an/sbaa275/sbaa275.pdf',
    'Leitungswiderstand|Resistencia de los conductores|Resistência dos condutores|Сопротивление проводов|Опір проводів',
  ],
  'pt1000-sensors': [
    'Analog Devices · RTD Measurement System Design Essentials', 'https://www.analog.com/en/resources/technical-articles/rtd-measurement-system-design-essentials.html',
    'Eigenerwärmung|Autocalentamiento|Autoaquecimento|Самонагрев|Самонагрівання',
  ],
  'thermowells': [
    'WIKA · IN 00.15', 'https://www.wika.com/media/Technical-information/English/ds_in0015_en_co.pdf',
    'Schwingungsberechnung|Cálculo de vibraciones|Cálculo de vibrações|Расчёт вибраций|Розрахунок вібрацій',
  ],
  'pid-temperature-controllers': [
    'Omron · Temperature Controllers', 'https://www.ia.omron.com/data_pdf/guide/53/temperature_tg_e_6_4_csm231.pdf',
    'Thermisches Verhalten|Respuesta térmica|Resposta térmica|Тепловая инерция|Теплова інерція',
  ],
  'solid-state-relays': [
    'Omron · G3NA · 6', 'https://files.omron.eu/downloads/latest/datasheet/en/j166_g3na_solid_state_relays_datasheet_en.pdf',
    'Laststrom und Umgebungstemperatur|Corriente de carga y temperatura ambiente|Corrente de carga e temperatura ambiente|Ток нагрузки и температура воздуха|Струм навантаження й температура повітря',
  ],
};

export function caseReference(id, localeIndex) {
  const [name, url, labels] = references[id] || [];
  const topic = labels?.split('|')[localeIndex];
  if (!name || !url || !topic) throw new Error('Missing technical reference for ' + id);
  return {topic, name, url};
}
