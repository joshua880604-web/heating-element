import { locales } from './labels.mjs';

// Label, symbol and limits are shared by HTML validation and the worked examples.
const fields = {
  p: ['Leistung|Potencia|Potência|Мощность|Потужність|功率','P','W'], d:['Durchmesser|Diámetro|Diâmetro|Диаметр|Діаметр|直径','D','mm'],
  length:['Aktive Länge|Longitud activa|Comprimento ativo|Активная длина|Активна довжина|有效发热长度','L','mm'],
  w:['Breite|Ancho|Largura|Ширина|Ширина|宽度','B','mm'], gap:['Spalt am Umfang|Abertura en el perímetro|Abertura no perímetro|Зазор по окружности|Проміжок по колу|周向开口宽度','g','mm',0],
  l:['Länge|Longitud|Comprimento|Длина|Довжина|长度','L','mm'], excluded:['Unbeheizte Fläche|Área no calefactada|Área sem aquecimento|Необогреваемая площадь|Площа без нагрівання|不发热面积','A₀','cm²',0],
  q:['Luftstrom|Caudal de aire|Vazão de ar|Расход воздуха|Витрата повітря|实际风量','Q','m³/h'], rho:['Luftdichte|Densidad del aire|Densidade do ar|Плотность воздуха|Густина повітря|空气密度','ρ','kg/m³'],
  rise:['Temperaturanstieg|Aumento de temperatura|Elevação de temperatura|Повышение температуры|Підвищення температури|温升','ΔT','K'],
  vol:['Volumenstrom|Caudal|Vazão|Объёмный расход|Об’ємна витрата|体积流量','Q','L/min'], density:['Dichte|Densidad|Densidade|Плотность|Густина|密度','ρ','kg/L'],
  cp:['Spezifische Wärmekapazität|Calor específico|Calor específico|Удельная теплоёмкость|Питома теплоємність|比热容','c','kJ/(kg·K)'],
  m:['Masse|Masa|Massa|Масса|Маса|质量','m','kg'], time:['Zeit|Tiempo|Tempo|Время|Час|时间','t','min'],
  start:['Anfangstemperatur|Temperatura inicial|Temperatura inicial|Начальная температура|Початкова температура|初始温度','T₁','°C',0,100],
  end:['Endtemperatur|Temperatura final|Temperatura final|Конечная температура|Кінцева температура|目标温度','T₂','°C',0,100],
  u:['Spannung|Tensión|Tensão|Напряжение|Напруга|电压','U','V'], avg:['Mittlere Wirkleistung|Potencia activa media|Potência ativa média|Средняя активная мощность|Середня активна потужність|平均有功功率','P','W'],
  temp:['Temperatur|Temperatura|Temperatura|Температура|Температура|温度','T','°C',-200,850],
  hot:['Messstelle|Unión de medida|Junta de medição|Рабочий спай|Робочий спай|测量端温度','T','°C',-270,1372],
  cold:['Vergleichsstelle|Unión de referencia|Junta de referência|Холодный спай|Холодний спай|参考端温度','R','°C',-270,1372],
  ref:['Referenz|Patrón|Padrão|Эталон|Еталон|参考温度','R','°C',-270,2000],sensor:['Anzeige|Lectura|Leitura|Показание|Показ|仪表示值','T','°C',-270,2000],
  t1:['Erste Anzeige|Lectura inicial|Leitura inicial|Начальное показание|Початковий показ|首次示值','T₁','°C',-270,1300],
  r1:['Erste Referenz|Referencia inicial|Referência inicial|Эталон в начале|Еталон на початку|首次参考温度','R₁','°C',-270,1300],
  t2:['Letzte Anzeige|Lectura final|Leitura final|Конечное показание|Кінцевий показ|复测示值','T₂','°C',-270,1300],
  r2:['Letzte Referenz|Referencia final|Referência final|Эталон в конце|Еталон наприкінці|复测参考温度','R₂','°C',-270,1300],
  depth:['Sitz bis Spitze|Asiento a punta|Assento até a ponta|От опорной плоскости до торца|Від опорної площини до торця|安装基准面至探头尖端','L','mm'],
  wall:['Sitz bis Innenwand|Asiento a pared interior|Assento até a parede interna|От опорной плоскости до внутренней стенки|Від опорної площини до внутрішньої стінки|安装基准面至管道内壁','S','mm',0],
  tip:['Abstand Spitze–Messstelle|Distancia de punta a unión|Distância da ponta à junta|От торца до спая|Від торця до спаю|尖端至测量端的轴向距离','a','mm',0],
  bore:['Rohrinnendurchmesser|Diámetro interior del tubo|Diâmetro interno do tubo|Внутренний диаметр трубы|Внутрішній діаметр труби|管道内径','D','mm'],
  target:['Sollwert|Consigna|Valor de ajuste|Уставка|Задане значення|设定温度','T₀','°C',-270,2000],peak:['Spitzenwert|Pico medido|Pico medido|Максимальная температура|Пікова температура|温度峰值','Tₚ','°C',-270,2000],
  limit:['Zulässige Überschreitung|Exceso permitido|Excesso permitido|Допустимое превышение|Допустиме перевищення|允许超调量','Δ','K',0],
};
const density = 'Flächenbelastung|Carga superficial|Carga superficial|Удельная поверхностная мощность|Питома поверхнева потужність|表面功率密度';
const power = 'Ideale Heizleistung|Potencia térmica ideal|Potência térmica ideal|Мощность нагрева без потерь|Потужність нагрівання без втрат|理想加热功率';
const heatNote = 'Ohne Wärmeverluste und zusätzliche Massen.|Sin pérdidas térmicas ni masas adicionales.|Sem perdas térmicas nem massas adicionais.|Без учёта теплопотерь и нагрева дополнительных масс.|Без урахування тепловтрат і нагрівання додаткових мас.|仅计算介质或工件吸收的热量，未计散热及其他部件吸热。';
const signal = 'Thermospannung|Tensión termoeléctrica|Tensão termoelétrica|Термо-ЭДС|Термо-ЕРС|热电动势';
const cjc = 'NIST-Kennlinie. Die Rohspannung enthält keine elektronische Kompensation.|Curva NIST. La señal bruta no incluye compensación electrónica.|Curva NIST. O sinal bruto não inclui compensação eletrônica.|По характеристике NIST. Показано напряжение до электронной компенсации холодного спая.|За характеристикою NIST. Наведено напругу до електронної компенсації холодного спаю.|采用 NIST 分度关系。计算值为两端温度对应的电势差，未加仪表冷端补偿。';
const ohms = 'Nennwiderstand|Resistencia nominal|Resistência nominal|Номинальное сопротивление|Номінальний опір|标称电阻';
const curve = 'IEC 60751, ohne Zuleitung und Eigenerwärmung.|IEC 60751, sin cables ni autocalentamiento.|IEC 60751, sem cabos nem autoaquecimento.|IEC 60751, без учёта сопротивления проводов и самонагрева.|IEC 60751, без урахування опору проводів і самонагрівання.|依据 IEC 60751 计算，未计引线电阻及自热影响。';
const models = {
  surface:[density,'p d length','100 P / (π D L)','W/cm²','Nur die aktive Mantelfläche eines Rohrs.|Solo la superficie lateral activa de un tubo.|Somente a superfície lateral ativa de um tubo.|Учитывается только боковая поверхность активной части одной трубки.|Враховано лише бічну поверхню активної частини однієї трубки.|只计单根管有效发热段的圆柱侧面积，长度与直径均用毫米。'],
  band:[density,'p d w gap','100 P / [(π D − g) B]','W/cm²','Ohne zusätzliche Aussparungen. Der Spalt muss kleiner als der Umfang sein.|Sin recortes adicionales. La abertura debe ser menor que el perímetro.|Sem recortes adicionais. A abertura deve ser menor que o perímetro.|Без дополнительных вырезов. Зазор должен быть меньше длины окружности.|Без додаткових вирізів. Проміжок має бути меншим за довжину кола.|周向开口须小于圆周长，未扣除其他开孔。'],
  flat:[density,'p l w excluded','P / (L B / 100 − A₀)','W/cm²','Die aktive Fläche muss positiv sein.|El área activa debe ser positiva.|A área ativa deve ser positiva.|Активная площадь должна быть больше нуля.|Активна площа має бути більшою за нуль.|扣除不发热区域后，有效面积必须大于零。'],
  air:[power,'q rho rise','Q ρ × 1,005 × ΔT / 3600','kW',heatNote],
  flow:[power,'vol density cp rise','Q ρ c ΔT / 60','kW',heatNote],
  batch:[power,'m start end time','m × 4,18 × (T₂ − T₁) / (60 t)','kW','Flüssiges Wasser, T₂ > T₁. Ohne Verdampfung oder Verluste.|Agua líquida, T₂ > T₁. Sin evaporación ni pérdidas.|Água líquida, T₂ > T₁. Sem evaporação ou perdas.|Жидкая вода, T₂ > T₁. Испарение и теплопотери не учитываются.|Вода в рідкому стані, T₂ > T₁. Випаровування й тепловтрати не враховано.|适用于液态水升温，目标温度须高于初温，未计蒸发和散热。'],
  mass:[power,'m cp rise time','m c ΔT / (60 t)','kW',heatNote],
  electric:['Laststrom|Corriente de carga|Corrente da carga|Ток нагрузки|Струм навантаження|负载电流','u p','P / U','A','Ein ohmscher Zweig bei Nennspannung.|Una rama resistiva a tensión nominal.|Um ramo resistivo na tensão nominal.|Одна активная нагрузка при номинальном напряжении.|Одне активне навантаження за номінальної напруги.|按额定电压下的单个纯电阻支路估算。'],
  energy:['Energie je Zyklus|Energía por ciclo|Energia por ciclo|Энергия за цикл|Енергія за цикл|单周期耗电量','avg time','P t / 60000','kWh','Einschließlich der Ausschaltzeiten.|Incluya los períodos sin alimentación.|Inclua os períodos sem alimentação.|Включите в расчёт паузы без питания.|Врахуйте в розрахунку паузи без живлення.|平均功率和时间均按完整周期取值，包括断电时段。'],
  K:[signal,'hot cold','Eₖ(T) − Eₖ(R)','mV',cjc], J:[signal,'hot cold','Eⱼ(T) − Eⱼ(R)','mV',cjc],
  pt100:[ohms,'temp','Pt100 · IEC 60751','Ω',curve],pt1000:[ohms,'temp','Pt1000 · IEC 60751','Ω',curve],
  error:['Messabweichung|Error de indicación|Erro de indicação|Погрешность показания|Похибка показу|示值偏差','ref sensor','T − R','K','Beide Messungen am gleichen Prüfpunkt.|Ambas lecturas en el mismo punto de ensayo.|Ambas as leituras no mesmo ponto de ensaio.|Снимайте оба показания в одной контрольной точке.|Знімайте обидва покази в одній контрольній точці.|在同一测温点、同一稳定工况下比较示值与参考值。'],
  drift:['Änderung der Abweichung|Cambio del error|Variação do erro|Изменение погрешности|Зміна похибки|示值偏差变化量','t1 r1 t2 r2','(T₂ − R₂) − (T₁ − R₁)','K','Prüfaufbau und Eintauchtiefe beibehalten.|Mantenga el montaje y la inmersión.|Mantenha a montagem e a imersão.|Сохраните схему испытания и глубину погружения.|Збережіть схему випробування та глибину занурення.|两次测量须保持相同的安装方式和插入深度。'],
  reach:['Überstand der Messstelle|Proyección de la unión|Projeção da junta|Вылет спая за внутреннюю стенку|Виступ спаю за внутрішню стінку|测量端伸入深度','depth wall tip','L − S − a','mm','Negative Werte liegen hinter der Innenwand.|Los valores negativos indican una unión retraída.|Valores negativos indicam uma junta recuada.|Отрицательное значение означает, что спай не дошёл до внутренней стенки.|Від’ємне значення означає, що спай не досяг внутрішньої стінки.|结果为负值时，测量端尚未伸入管道内腔。'],
  well:['Abstand zur Gegenwand|Distancia a la pared opuesta|Distância até a parede oposta|Зазор до противоположной стенки|Відстань до протилежної стінки|尖端至对侧管壁的间距','depth wall bore','D − (L − S)','mm','Radialer Einbau. Bei L ≤ S liegt die Spitze außerhalb des freien Querschnitts.|Montaje radial. Con L ≤ S la punta no entra en el paso libre.|Montagem radial. Com L ≤ S a ponta não entra na passagem livre.|Радиальная установка. При L ≤ S торец не выступает в проходное сечение трубы.|Радіальний монтаж. За L ≤ S торець не виступає в прохідний переріз труби.|适用于径向安装。L ≤ S 时尖端未伸入管道内腔，负间距表示尺寸发生干涉。'],
  peak:['Reserve bei Überschwingen|Margen ante sobreimpulso|Margem de sobre-elevação|Запас до предела перерегулирования|Запас до межі перерегулювання|超调余量','target peak limit','Δ − max(0, Tₚ − T₀)','K','Negativ bedeutet Grenzwertüberschreitung.|Un valor negativo indica exceso.|Um valor negativo indica excesso.|Отрицательное значение указывает на превышение предела.|Від’ємне значення вказує на перевищення межі.|负值表示峰值已超过允许上限。'],
};
export function model(key, i) {
  const [label, inputs, formula, unit, note] = models[key];
  const local = text => text.split('|')[i];
  // Use the same decimal mark in formula constants as in the examples.
  const expression = locales[i].lang === 'zh-CN' ? formula.replace(/,(?=\d)/g, '.') : formula;
  return { title:local(label), formula:expression, unit, note:local(note), fields: inputs.split(' ').map(name => {
    const [text, symbol, u, min = 0.001, max = 1e6] = fields[name];
    return { label:local(text), symbol, u, min:key === 'J' ? -210 : min, max:key === 'J' ? 1200 : max };
  }) };
}
