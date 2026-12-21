// Label, symbol and limits are shared by HTML validation and the worked examples.
const fields = {
  p: ['Leistung|Potencia|Potência|Мощность|Потужність','P','W'], d:['Durchmesser|Diámetro|Diâmetro|Диаметр|Діаметр','D','mm'],
  length:['Aktive Länge|Longitud activa|Comprimento ativo|Активная длина|Активна довжина','L','mm'],
  w:['Breite|Ancho|Largura|Ширина|Ширина','B','mm'], gap:['Spalt am Umfang|Abertura en el perímetro|Abertura no perímetro|Зазор по окружности|Проміжок по колу','g','mm',0],
  l:['Länge|Longitud|Comprimento|Длина|Довжина','L','mm'], excluded:['Unbeheizte Fläche|Área no calefactada|Área sem aquecimento|Необогреваемая площадь|Площа без нагрівання','A₀','cm²',0],
  q:['Luftstrom|Caudal de aire|Vazão de ar|Расход воздуха|Витрата повітря','Q','m³/h'], rho:['Luftdichte|Densidad del aire|Densidade do ar|Плотность воздуха|Густина повітря','ρ','kg/m³'],
  rise:['Temperaturanstieg|Aumento de temperatura|Elevação de temperatura|Повышение температуры|Підвищення температури','ΔT','K'],
  vol:['Volumenstrom|Caudal|Vazão|Объёмный расход|Об’ємна витрата','Q','L/min'], density:['Dichte|Densidad|Densidade|Плотность|Густина','ρ','kg/L'],
  cp:['Spezifische Wärmekapazität|Calor específico|Calor específico|Удельная теплоёмкость|Питома теплоємність','c','kJ/(kg·K)'],
  m:['Masse|Masa|Massa|Масса|Маса','m','kg'], time:['Zeit|Tiempo|Tempo|Время|Час','t','min'],
  start:['Anfangstemperatur|Temperatura inicial|Temperatura inicial|Начальная температура|Початкова температура','T₁','°C',0,100],
  end:['Endtemperatur|Temperatura final|Temperatura final|Конечная температура|Кінцева температура','T₂','°C',0,100],
  u:['Spannung|Tensión|Tensão|Напряжение|Напруга','U','V'], avg:['Mittlere Wirkleistung|Potencia activa media|Potência ativa média|Средняя активная мощность|Середня активна потужність','P','W'],
  temp:['Temperatur|Temperatura|Temperatura|Температура|Температура','T','°C',-200,850],
  hot:['Messstelle|Unión de medida|Junta de medição|Рабочий спай|Робочий спай','T','°C',-270,1372],
  cold:['Vergleichsstelle|Unión de referencia|Junta de referência|Холодный спай|Холодний спай','R','°C',-270,1372],
  ref:['Referenz|Patrón|Padrão|Эталон|Еталон','R','°C',-270,2000],sensor:['Anzeige|Lectura|Leitura|Показание|Показ','T','°C',-270,2000],
  t1:['Erste Anzeige|Lectura inicial|Leitura inicial|Начальное показание|Початковий показ','T₁','°C',-270,1300],
  r1:['Erste Referenz|Referencia inicial|Referência inicial|Эталон в начале|Еталон на початку','R₁','°C',-270,1300],
  t2:['Letzte Anzeige|Lectura final|Leitura final|Конечное показание|Кінцевий показ','T₂','°C',-270,1300],
  r2:['Letzte Referenz|Referencia final|Referência final|Эталон в конце|Еталон наприкінці','R₂','°C',-270,1300],
  depth:['Sitz bis Spitze|Asiento a punta|Assento até a ponta|От опорной плоскости до торца|Від опорної площини до торця','L','mm'],
  wall:['Sitz bis Innenwand|Asiento a pared interior|Assento até a parede interna|От опорной плоскости до внутренней стенки|Від опорної площини до внутрішньої стінки','S','mm',0],
  tip:['Abstand Spitze–Messstelle|Distancia de punta a unión|Distância da ponta à junta|От торца до спая|Від торця до спаю','a','mm',0],
  bore:['Rohrinnendurchmesser|Diámetro interior del tubo|Diâmetro interno do tubo|Внутренний диаметр трубы|Внутрішній діаметр труби','D','mm'],
  target:['Sollwert|Consigna|Valor de ajuste|Уставка|Задане значення','T₀','°C',-270,2000],peak:['Spitzenwert|Pico medido|Pico medido|Максимальная температура|Пікова температура','Tₚ','°C',-270,2000],
  limit:['Zulässige Überschreitung|Exceso permitido|Excesso permitido|Допустимое превышение|Допустиме перевищення','Δ','K',0],
};
const density = 'Flächenbelastung|Carga superficial|Carga superficial|Удельная поверхностная мощность|Питома поверхнева потужність';
const power = 'Ideale Heizleistung|Potencia térmica ideal|Potência térmica ideal|Мощность нагрева без потерь|Потужність нагрівання без втрат';
const heatNote = 'Ohne Wärmeverluste und zusätzliche Massen.|Sin pérdidas térmicas ni masas adicionales.|Sem perdas térmicas nem massas adicionais.|Без учёта теплопотерь и нагрева дополнительных масс.|Без урахування тепловтрат і нагрівання додаткових мас.';
const signal = 'Thermospannung|Tensión termoeléctrica|Tensão termoelétrica|Термо-ЭДС|Термо-ЕРС';
const cjc = 'NIST-Kennlinie. Die Rohspannung enthält keine elektronische Kompensation.|Curva NIST. La señal bruta no incluye compensación electrónica.|Curva NIST. O sinal bruto não inclui compensação eletrônica.|По характеристике NIST. Показано напряжение до электронной компенсации холодного спая.|За характеристикою NIST. Наведено напругу до електронної компенсації холодного спаю.';
const ohms = 'Nennwiderstand|Resistencia nominal|Resistência nominal|Номинальное сопротивление|Номінальний опір';
const curve = 'IEC 60751, ohne Zuleitung und Eigenerwärmung.|IEC 60751, sin cables ni autocalentamiento.|IEC 60751, sem cabos nem autoaquecimento.|IEC 60751, без учёта сопротивления проводов и самонагрева.|IEC 60751, без урахування опору проводів і самонагрівання.';
const models = {
  surface:[density,'p d length','100 P / (π D L)','W/cm²','Nur die aktive Mantelfläche eines Rohrs.|Solo la superficie lateral activa de un tubo.|Somente a superfície lateral ativa de um tubo.|Учитывается только боковая поверхность активной части одной трубки.|Враховано лише бічну поверхню активної частини однієї трубки.'],
  band:[density,'p d w gap','100 P / [(π D − g) B]','W/cm²','Ohne zusätzliche Aussparungen. Der Spalt muss kleiner als der Umfang sein.|Sin recortes adicionales. La abertura debe ser menor que el perímetro.|Sem recortes adicionais. A abertura deve ser menor que o perímetro.|Без дополнительных вырезов. Зазор должен быть меньше длины окружности.|Без додаткових вирізів. Проміжок має бути меншим за довжину кола.'],
  flat:[density,'p l w excluded','P / (L B / 100 − A₀)','W/cm²','Die aktive Fläche muss positiv sein.|El área activa debe ser positiva.|A área ativa deve ser positiva.|Активная площадь должна быть больше нуля.|Активна площа має бути більшою за нуль.'],
  air:[power,'q rho rise','Q ρ × 1,005 × ΔT / 3600','kW',heatNote],
  flow:[power,'vol density cp rise','Q ρ c ΔT / 60','kW',heatNote],
  batch:[power,'m start end time','m × 4,18 × (T₂ − T₁) / (60 t)','kW','Flüssiges Wasser, T₂ > T₁. Ohne Verdampfung oder Verluste.|Agua líquida, T₂ > T₁. Sin evaporación ni pérdidas.|Água líquida, T₂ > T₁. Sem evaporação ou perdas.|Жидкая вода, T₂ > T₁. Испарение и теплопотери не учитываются.|Вода в рідкому стані, T₂ > T₁. Випаровування й тепловтрати не враховано.'],
  mass:[power,'m cp rise time','m c ΔT / (60 t)','kW',heatNote],
  electric:['Laststrom|Corriente de carga|Corrente da carga|Ток нагрузки|Струм навантаження','u p','P / U','A','Ein ohmscher Zweig bei Nennspannung.|Una rama resistiva a tensión nominal.|Um ramo resistivo na tensão nominal.|Одна активная нагрузка при номинальном напряжении.|Одне активне навантаження за номінальної напруги.'],
  energy:['Energie je Zyklus|Energía por ciclo|Energia por ciclo|Энергия за цикл|Енергія за цикл','avg time','P t / 60000','kWh','Einschließlich der Ausschaltzeiten.|Incluya los períodos sin alimentación.|Inclua os períodos sem alimentação.|Включите в расчёт паузы без питания.|Врахуйте в розрахунку паузи без живлення.'],
  K:[signal,'hot cold','Eₖ(T) − Eₖ(R)','mV',cjc], J:[signal,'hot cold','Eⱼ(T) − Eⱼ(R)','mV',cjc],
  pt100:[ohms,'temp','Pt100 · IEC 60751','Ω',curve],pt1000:[ohms,'temp','Pt1000 · IEC 60751','Ω',curve],
  error:['Messabweichung|Error de indicación|Erro de indicação|Погрешность показания|Похибка показу','ref sensor','T − R','K','Beide Messungen am gleichen Prüfpunkt.|Ambas lecturas en el mismo punto de ensayo.|Ambas as leituras no mesmo ponto de ensaio.|Снимайте оба показания в одной контрольной точке.|Знімайте обидва покази в одній контрольній точці.'],
  drift:['Änderung der Abweichung|Cambio del error|Variação do erro|Изменение погрешности|Зміна похибки','t1 r1 t2 r2','(T₂ − R₂) − (T₁ − R₁)','K','Prüfaufbau und Eintauchtiefe beibehalten.|Mantenga el montaje y la inmersión.|Mantenha a montagem e a imersão.|Сохраните схему испытания и глубину погружения.|Збережіть схему випробування та глибину занурення.'],
  reach:['Überstand der Messstelle|Proyección de la unión|Projeção da junta|Вылет спая за внутреннюю стенку|Виступ спаю за внутрішню стінку','depth wall tip','L − S − a','mm','Negative Werte liegen hinter der Innenwand.|Los valores negativos indican una unión retraída.|Valores negativos indicam uma junta recuada.|Отрицательное значение означает, что спай не дошёл до внутренней стенки.|Від’ємне значення означає, що спай не досяг внутрішньої стінки.'],
  well:['Abstand zur Gegenwand|Distancia a la pared opuesta|Distância até a parede oposta|Зазор до противоположной стенки|Відстань до протилежної стінки','depth wall bore','D − (L − S)','mm','Radialer Einbau. Bei L ≤ S liegt die Spitze außerhalb des freien Querschnitts.|Montaje radial. Con L ≤ S la punta no entra en el paso libre.|Montagem radial. Com L ≤ S a ponta não entra na passagem livre.|Радиальная установка. При L ≤ S торец не выступает в проходное сечение трубы.|Радіальний монтаж. За L ≤ S торець не виступає в прохідний переріз труби.'],
  peak:['Reserve bei Überschwingen|Margen ante sobreimpulso|Margem de sobre-elevação|Запас до предела перерегулирования|Запас до межі перерегулювання','target peak limit','Δ − max(0, Tₚ − T₀)','K','Negativ bedeutet Grenzwertüberschreitung.|Un valor negativo indica exceso.|Um valor negativo indica excesso.|Отрицательное значение указывает на превышение предела.|Від’ємне значення вказує на перевищення межі.'],
};
export function model(key, i) {
  const [label, inputs, formula, unit, note] = models[key];
  const local = text => text.split('|')[i];
  return { title:local(label), formula, unit, note:local(note), fields: inputs.split(' ').map(name => {
    const [text, symbol, u, min = 0.001, max = 1e6] = fields[name];
    return { label:local(text), symbol, u, min:key === 'J' ? -210 : min, max:key === 'J' ? 1200 : max };
  }) };
}
