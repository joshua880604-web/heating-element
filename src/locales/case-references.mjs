// Each reference supports the named technical topic. A/B inputs are worked examples.
// A shared document can support different sections on different product pages.
const thermometry = 'https://www.bipm.org/documents/20126/41773843/Thermocouple_Thermometry_Part1.pdf/d23088f8-3bab-bacc-0cae-7358eb2666b4';
const thermocoupleInput = 'https://www.ti.com/lit/an/sbaa274/sbaa274.pdf';
const heatBalance = 'https://openstax.org/books/university-physics-volume-2/pages/1-key-equations';

// Topics follow the locale order in labels.mjs.
const references = {
  'cartridge-heaters': [
    'Tempco · DE16', 'https://www.tempco.com/wp-content/uploads/2026/05/DE16.HDCHoleSize.pdf',
    'Bohrungsspiel|Holgura del alojamiento|Folga do furo|Зазор в отверстии|Зазор в отворі|安装孔配合间隙',
  ],
  'tubular-heaters': [
    'Tempco · Tubular Heaters · 10-14', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularHeaterCatalogPages.pdf',
    'Heizlänge und Kaltenden|Longitud activa y extremos fríos|Comprimento aquecido e pontas frias|Активная длина и холодные концы|Активна довжина й холодні кінці|发热长度与冷端',
  ],
  'immersion-heaters': [
    'OpenStax · University Physics II · 1', heatBalance,
    'Wärmebilanz|Balance térmico|Balanço térmico|Тепловой баланс|Тепловий баланс|热量平衡',
  ],
  'band-heaters': [
    'Tempco · Mi-Plus', 'https://www.tempco.com/wp-content/uploads/Resources/01-Band-Resources/MiPlusCatalogPages.pdf',
    'Breitentoleranz und Spannspalt|Tolerancia de ancho y abertura|Tolerância de largura e abertura|Допуск ширины и зазор|Допуск ширини й зазор|宽度公差与夹紧间隙',
  ],
  'mica-band-heaters': [
    'Tempco · Duraband', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsInstall.pdf',
    'Auflagefläche|Superficie de contacto|Superfície de contato|Поверхность прилегания|Поверхня прилягання|贴合面积',
  ],
  'finned-tubular-heaters': [
    'Tempco · 10-16A', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularSpecsTolrncs.pdf',
    'Rippenmaße|Dimensiones de las aletas|Dimensões das aletas|Размеры рёбер|Розміри ребер|翅片尺寸',
  ],
  'duct-heaters': [
    'Tempco · Duct Heater Installation', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/DuctHtrInstall.pdf',
    'Strömungsüberwachung|Vigilancia del flujo|Monitoramento do fluxo|Контроль потока|Контроль потоку|气流监测',
  ],
  'circulation-heaters': [
    'Vulcanic', 'https://www.vulcanic.com/en/support-and-assistance/calculation-tool/calculation-of-the-heating-power-of-a-circulating-fluid',
    'Durchfluss und Heizleistung|Caudal y potencia|Vazão e potência|Расход и мощность|Витрата й потужність|流量与加热功率',
  ],
  'flexible-heaters': [
    'Tempco · Silicone Rubber Heaters', 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf',
    'Klebemontage|Montaje adhesivo|Montagem com adesivo|Монтаж на клей|Монтаж на клей|背胶安装',
  ],
  'strip-heaters': [
    'OpenStax · College Physics · 13.2', 'https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids',
    'Längenausdehnung|Dilatación lineal|Dilatação linear|Линейное расширение|Лінійне розширення|纵向热膨胀',
  ],
  'cast-in-aluminum-heaters': [
    'OpenStax · University Physics II · 1', heatBalance,
    'Wärmebilanz|Balance térmico|Balanço térmico|Тепловой баланс|Тепловий баланс|热量平衡',
  ],
  'coil-heaters': [
    'Tempco · Mightyband', 'https://www.tempco.com/Tempco/Blog/Heat-Where-It-Counts-How-a-Tempco-Mightyband-Coil-Heater-Stabilized-a-Demanding-Hot-Runner-Nozzle.htm',
    'Wärmeverteilung an der Düse|Distribución de calor en la boquilla|Distribuição de calor no bico|Нагрев сопла|Нагрівання сопла|喷嘴热量分布',
  ],
  'ptc-ceramic-heaters': [
    'STEGO · HG 140', 'https://www.stego-group.com/en-us/products/hg-140',
    'Einschaltstrom|Corriente de arranque|Corrente de partida|Пусковой ток|Пусковий струм|启动电流',
  ],
  'thermocouples': [
    'Texas Instruments · SBAA274A', thermocoupleInput,
    'Vergleichsstelle|Unión fría|Junta fria|Холодный спай|Холодний спай|参考端补偿',
  ],
  'type-k': [
    'BIPM · § 5.2, § 5.8', thermometry,
    'Drahtinhomogenität|Falta de homogeneidad del hilo|Falta de homogeneidade do fio|Неоднородность провода|Неоднорідність проводу|偶丝不均匀性',
  ],
  'type-j': [
    'Texas Instruments · SBAA274A', thermocoupleInput,
    'Elektrisches Eingangssignal|Señal eléctrica de entrada|Sinal elétrico de entrada|Входной сигнал|Вхідний сигнал|仪表输入信号',
  ],
  'type-t': [
    'BIPM · § 5.8', thermometry,
    'Wärmeleitung am Fühler|Conducción térmica en la sonda|Condução de calor na sonda|Теплоотвод по зонду|Тепловідведення через зонд|探头导热误差',
  ],
  'type-n': [
    'NIST · Thermocouples', 'https://www.nist.gov/pml/sensor-science/temperature-humidity/thermocouples-calibrations-services',
    'Kalibrierunsicherheit|Incertidumbre de calibración|Incerteza de calibração|Неопределённость калибровки|Невизначеність калібрування|校准不确定度',
  ],
  'type-s': [
    'WIKA · TC80 · TE 65.80', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf',
    'Messstellenzeichnung|Plano de la unión de medida|Desenho da junta de medição|Положение спая|Положення спаю|测量端位置图',
  ],
  'threaded-thermocouple': [
    'ASME · Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing',
    'Zeichnungsbezüge|Referencias de acotación|Referências de cotagem|Размерные базы|Розмірні бази|安装尺寸基准',
  ],
  'mineral-insulated': [
    'WIKA · TC40 · TE 65.40', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6540_en_co.pdf',
    'Biegemaße|Cotas de doblado|Cotas da curva|Размеры изгиба|Розміри вигину|弯曲尺寸',
  ],
  'rtd': [
    'Texas Instruments · SBAA275A', 'https://www.ti.com/lit/an/sbaa275/sbaa275.pdf',
    'Leitungswiderstand|Resistencia de los conductores|Resistência dos condutores|Сопротивление проводов|Опір проводів|引线电阻',
  ],
  'pt1000-sensors': [
    'Analog Devices · RTD Measurement System Design Essentials', 'https://www.analog.com/en/resources/technical-articles/rtd-measurement-system-design-essentials.html',
    'Eigenerwärmung|Autocalentamiento|Autoaquecimento|Самонагрев|Самонагрівання|自热误差',
  ],
  'thermowells': [
    'WIKA · IN 00.15', 'https://www.wika.com/media/Technical-information/English/ds_in0015_en_co.pdf',
    'Schwingungsberechnung|Cálculo de vibraciones|Cálculo de vibrações|Расчёт вибраций|Розрахунок вібрацій|振动校核',
  ],
  'pid-temperature-controllers': [
    'Omron · Temperature Controllers', 'https://www.ia.omron.com/data_pdf/guide/53/temperature_tg_e_6_4_csm231.pdf',
    'Thermisches Verhalten|Respuesta térmica|Resposta térmica|Тепловая инерция|Теплова інерція|热响应',
  ],
  'solid-state-relays': [
    'Omron · G3NA · 6', 'https://files.omron.eu/downloads/latest/datasheet/en/j166_g3na_solid_state_relays_datasheet_en.pdf',
    'Laststrom und Umgebungstemperatur|Corriente de carga y temperatura ambiente|Corrente de carga e temperatura ambiente|Ток нагрузки и температура воздуха|Струм навантаження й температура повітря|负载电流与环境温度',
  ],
};

export function caseReference(id, localeIndex) {
  const [name, url, labels] = references[id] || [];
  const topic = labels?.split('|')[localeIndex];
  if (!name || !url || !topic) throw new Error('Missing technical reference for ' + id);
  return {topic, name, url};
}
