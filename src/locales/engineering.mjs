// Label, symbol and limits are shared by HTML validation and the worked examples.
const fields = {
  p: ['Leistung|Potencia|Potência','P','W'], d:['Durchmesser|Diámetro|Diâmetro','D','mm'],
  length:['Aktive Länge|Longitud activa|Comprimento ativo','L','mm'],
  w:['Breite|Ancho|Largura','B','mm'], gap:['Spalt am Umfang|Abertura en el perímetro|Abertura no perímetro','g','mm',0],
  l:['Länge|Longitud|Comprimento','L','mm'], excluded:['Unbeheizte Fläche|Área no calefactada|Área sem aquecimento','A₀','cm²',0],
  q:['Luftstrom|Caudal de aire|Vazão de ar','Q','m³/h'], rho:['Luftdichte|Densidad del aire|Densidade do ar','ρ','kg/m³'],
  rise:['Temperaturanstieg|Aumento de temperatura|Elevação de temperatura','ΔT','K'],
  vol:['Volumenstrom|Caudal|Vazão','Q','L/min'], density:['Dichte|Densidad|Densidade','ρ','kg/L'],
  cp:['Spezifische Wärmekapazität|Calor específico|Calor específico','c','kJ/(kg·K)'],
  m:['Masse|Masa|Massa','m','kg'], time:['Zeit|Tiempo|Tempo','t','min'],
  start:['Anfangstemperatur|Temperatura inicial|Temperatura inicial','T₁','°C',0,100],
  end:['Endtemperatur|Temperatura final|Temperatura final','T₂','°C',0,100],
  u:['Spannung|Tensión|Tensão','U','V'], avg:['Mittlere Wirkleistung|Potencia activa media|Potência ativa média','P','W'],
  temp:['Temperatur|Temperatura|Temperatura','T','°C',-200,850],
  hot:['Messstelle|Unión de medida|Junta de medição','T','°C',-270,1372],
  cold:['Vergleichsstelle|Unión de referencia|Junta de referência','R','°C',-270,1372],
  ref:['Referenz|Patrón|Padrão','R','°C',-270,2000],sensor:['Anzeige|Lectura|Leitura','T','°C',-270,2000],
  t1:['Erste Anzeige|Lectura inicial|Leitura inicial','T₁','°C',-270,1300],
  r1:['Erste Referenz|Referencia inicial|Referência inicial','R₁','°C',-270,1300],
  t2:['Letzte Anzeige|Lectura final|Leitura final','T₂','°C',-270,1300],
  r2:['Letzte Referenz|Referencia final|Referência final','R₂','°C',-270,1300],
  depth:['Sitz bis Spitze|Asiento a punta|Assento até a ponta','L','mm'],
  wall:['Sitz bis Innenwand|Asiento a pared interior|Assento até a parede interna','S','mm',0],
  tip:['Abstand Spitze–Messstelle|Distancia de punta a unión|Distância da ponta à junta','a','mm',0],
  bore:['Rohrinnendurchmesser|Diámetro interior del tubo|Diâmetro interno do tubo','D','mm'],
  target:['Sollwert|Consigna|Valor de ajuste','T₀','°C',-270,2000],peak:['Spitzenwert|Pico medido|Pico medido','Tₚ','°C',-270,2000],
  limit:['Zulässige Überschreitung|Exceso permitido|Excesso permitido','Δ','K',0],
};
const density = 'Flächenbelastung|Carga superficial|Carga superficial';
const power = 'Ideale Heizleistung|Potencia térmica ideal|Potência térmica ideal';
const heatNote = 'Ohne Wärmeverluste und zusätzliche Massen.|Sin pérdidas térmicas ni masas adicionales.|Sem perdas térmicas nem massas adicionais.';
const signal = 'Thermospannung|Tensión termoeléctrica|Tensão termoelétrica';
const cjc = 'NIST-Kennlinie. Die Rohspannung enthält keine elektronische Kompensation.|Curva NIST. La señal bruta no incluye compensación electrónica.|Curva NIST. O sinal bruto não inclui compensação eletrônica.';
const ohms = 'Nennwiderstand|Resistencia nominal|Resistência nominal';
const curve = 'IEC 60751, ohne Zuleitung und Eigenerwärmung.|IEC 60751, sin cables ni autocalentamiento.|IEC 60751, sem cabos nem autoaquecimento.';
const models = {
  surface:[density,'p d length','100 P / (π D L)','W/cm²','Nur die aktive Mantelfläche eines Rohrs.|Solo la superficie lateral activa de un tubo.|Somente a superfície lateral ativa de um tubo.'],
  band:[density,'p d w gap','100 P / [(π D − g) B]','W/cm²','Ohne zusätzliche Aussparungen. Der Spalt muss kleiner als der Umfang sein.|Sin recortes adicionales. La abertura debe ser menor que el perímetro.|Sem recortes adicionais. A abertura deve ser menor que o perímetro.'],
  flat:[density,'p l w excluded','P / (L B / 100 − A₀)','W/cm²','Die aktive Fläche muss positiv sein.|El área activa debe ser positiva.|A área ativa deve ser positiva.'],
  air:[power,'q rho rise','Q ρ × 1,005 × ΔT / 3600','kW',heatNote],
  flow:[power,'vol density cp rise','Q ρ c ΔT / 60','kW',heatNote],
  batch:[power,'m start end time','m × 4,18 × (T₂ − T₁) / (60 t)','kW','Flüssiges Wasser, T₂ > T₁. Ohne Verdampfung oder Verluste.|Agua líquida, T₂ > T₁. Sin evaporación ni pérdidas.|Água líquida, T₂ > T₁. Sem evaporação ou perdas.'],
  mass:[power,'m cp rise time','m c ΔT / (60 t)','kW',heatNote],
  electric:['Laststrom|Corriente de carga|Corrente da carga','u p','P / U','A','Ein ohmscher Zweig bei Nennspannung.|Una rama resistiva a tensión nominal.|Um ramo resistivo na tensão nominal.'],
  energy:['Energie je Zyklus|Energía por ciclo|Energia por ciclo','avg time','P t / 60000','kWh','Einschließlich der Ausschaltzeiten.|Incluya los períodos sin alimentación.|Inclua os períodos sem alimentação.'],
  K:[signal,'hot cold','Eₖ(T) − Eₖ(R)','mV',cjc], J:[signal,'hot cold','Eⱼ(T) − Eⱼ(R)','mV',cjc],
  pt100:[ohms,'temp','Pt100 · IEC 60751','Ω',curve],pt1000:[ohms,'temp','Pt1000 · IEC 60751','Ω',curve],
  error:['Messabweichung|Error de indicación|Erro de indicação','ref sensor','T − R','K','Beide Messungen am gleichen Prüfpunkt.|Ambas lecturas en el mismo punto de ensayo.|Ambas as leituras no mesmo ponto de ensaio.'],
  drift:['Änderung der Abweichung|Cambio del error|Variação do erro','t1 r1 t2 r2','(T₂ − R₂) − (T₁ − R₁)','K','Prüfaufbau und Eintauchtiefe beibehalten.|Mantenga el montaje y la inmersión.|Mantenha a montagem e a imersão.'],
  reach:['Überstand der Messstelle|Proyección de la unión|Projeção da junta','depth wall tip','L − S − a','mm','Negative Werte liegen hinter der Innenwand.|Los valores negativos indican una unión retraída.|Valores negativos indicam uma junta recuada.'],
  well:['Abstand zur Gegenwand|Distancia a la pared opuesta|Distância até a parede oposta','depth wall bore','D − (L − S)','mm','Radialer Einbau. Bei L ≤ S liegt die Spitze außerhalb des freien Querschnitts.|Montaje radial. Con L ≤ S la punta no entra en el paso libre.|Montagem radial. Com L ≤ S a ponta não entra na passagem livre.'],
  peak:['Reserve bei Überschwingen|Margen ante sobreimpulso|Margem de sobre-elevação','target peak limit','Δ − max(0, Tₚ − T₀)','K','Negativ bedeutet Grenzwertüberschreitung.|Un valor negativo indica exceso.|Um valor negativo indica excesso.'],
};
export function model(key, i) {
  const [label, inputs, formula, unit, note] = models[key];
  const local = text => text.split('|')[i];
  return { title:local(label), formula, unit, note:local(note), fields: inputs.split(' ').map(name => {
    const [text, symbol, u, min = 0.001, max = 1e6] = fields[name];
    return { label:local(text), symbol, u, min:key === 'J' ? -210 : min, max:key === 'J' ? 1200 : max };
  }) };
}
