// Localized manufacturer examples. Keep each reference tied
// to its manufacturer, application and source rather than the Product schema.
const references = {
  'cartridge-heaters': {
    model: 'Tempco Hi-Density · 1/2 in',
    url: 'https://www.tempco.com/Tempco/Resources/Engineering-Data/Specifications-and-Tolerances/Hi-Density-Cartridge-Heater-Specifications-and-Tolerances.htm',
    rows: [
      ['Body diameter|Manteldurchmesser|Diámetro de la vaina|Diâmetro da bainha|Диаметр оболочки|Діаметр оболонки|管体外径','0.496 ± 0.002 in'],
      ['Calculated diameter limits|Berechnete Grenzmaße|Límites calculados|Limites calculados|Расчётные пределы диаметра|Розрахункові межі діаметра|计算所得外径范围','0.494–0.498 in'],
    ],
    note: 'Use the largest body with the smallest bore to check minimum clearance. The nominal size alone does not define the fit.|Für das kleinste Spiel den größten Mantel mit der kleinsten Bohrung vergleichen. Das Nennmaß allein reicht nicht aus.|Compare la vaina más grande con el orificio más pequeño para obtener la holgura mínima. La medida nominal por sí sola no define el ajuste.|Compare a maior bainha com o menor furo para obter a folga mínima. A medida nominal sozinha não define o ajuste.|Для минимального зазора сравните наибольший диаметр оболочки с наименьшим диаметром отверстия. Одного номинала недостаточно.|Для мінімального зазору зіставте найбільший діаметр оболонки з найменшим діаметром отвору. Самого номіналу недостатньо.|用最小孔径减去最大管体外径，核对最小直径间隙。仅凭公称尺寸无法判断配合。',
  },
  'tubular-heaters': {
    model: 'Tempco · Ø 0.260 in',
    url: 'https://www.tempco.com/Tempco/Resources/Engineering-Data/Specifications-and-Tolerances/Tubular-Heater-Specifications-and-Tolerances.htm',
    rows: [
      ['Maximum voltage|Maximale Spannung|Tensión máxima|Tensão máxima|Максимальное напряжение|Максимальна напруга|最高电压','250 V'],
      ['Maximum current|Maximaler Strom|Corriente máxima|Corrente máxima|Максимальный ток|Максимальний струм|最大电流','15 A'],
    ],
    note: 'Check each limit separately. Allowable power also depends on heated length and cooling.|Beide Grenzen getrennt prüfen. Die zulässige Leistung hängt auch von Heizlänge und Kühlung ab.|Compruebe cada límite por separado. La potencia admisible también depende de la longitud activa y de la refrigeración.|Verifique cada limite separadamente. A potência admissível também depende do comprimento ativo e da refrigeração.|Проверяйте оба предела отдельно. Допустимая мощность зависит также от активной длины и охлаждения.|Перевіряйте обидві межі окремо. Допустима потужність також залежить від активної довжини й охолодження.|须分别核对电压和电流限值。允许功率还取决于发热长度及散热条件。',
  },
  'immersion-heaters': {
    model: 'Chromalox · SDS-PD310',
    url: 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/sds/sds-pd310.ashx?rev=3ae5e669398e4d2ea98695ef045c3a12',
    rows: [
      ['Flanged heater enquiry options|Auswahl im Anfrageblatt für Flanschheizkörper|Opciones del formulario para equipos con brida|Opções do formulário para aquecedores flangeados|Варианты в опросном листе фланцевого нагревателя|Варіанти в опитувальному листі фланцевого нагрівача|法兰式加热器询价表中的可选功率密度','6.5 / 15 / 23 / 45 W/in²'],
      ['Converted surface loads|Umgerechnete Flächenbelastungen|Densidades de potencia equivalentes|Densidades de potência equivalentes|Пересчёт на квадратный сантиметр|Перерахунок на квадратний сантиметр|换算后的表面功率密度',
        [6.5,15,23,45].map(w => (w / 2.54 ** 2).toFixed(2)).join(' / ') + ' W/cm²'],
    ],
    note: 'The form also accepts other values. Check the allowable load for the fluid, circulation and fouling before specifying a value.|Das Formular lässt weitere Werte zu. Die zulässige Belastung hängt von Medium, Umwälzung und Belägen ab.|El formulario admite otros valores. Verifique la carga admisible según el líquido, la circulación y las incrustaciones.|O formulário aceita outros valores. Verifique a carga admissível conforme o fluido, a circulação e as incrustações.|Возможны другие значения. При выборе учтите свойства жидкости, циркуляцию и отложения.|Можливі інші значення. Для добору врахуйте властивості рідини, циркуляцію й відкладення.|原表也允许填写其他数值。选型时应结合介质、循环条件与结垢情况核定允许值。',
  },
  'type-k': {
    model: 'WIKA TC10-B · IEC 60584-1 · K',
    url: 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6502_en_co.pdf',
    rows: [
      ['Class 1|Klasse 1|Clase 1|Classe 1|Класс 1|Клас 1|1 级','−40 … +1000 °C'],
      ['Class 2|Klasse 2|Clase 2|Classe 2|Класс 2|Клас 2|2 级','−40 … +1200 °C'],
    ],
    note: 'These intervals apply to tolerance classes. Check the sheath and termination separately.|Diese Bereiche gelten für die Toleranzklassen. Mantel und Anschluss gesondert prüfen.|Estos intervalos corresponden a clases de tolerancia. Verifique por separado la vaina y la conexión.|Essas faixas se aplicam às classes de tolerância. Verifique a bainha e a conexão separadamente.|Диапазоны относятся к классам допуска. Отдельно проверьте ограничения оболочки и выводов.|Діапазони стосуються класів допуску. Окремо перевірте обмеження оболонки та виводів.|表中区间对应允差等级，护套和接线端的温度限制须分别确认。',
  },
  rtd: {
    model: 'OMEGA PR-26 · M12',
    url: 'https://assets.omega.com/pdf/test-and-measurement-equipment/temperature/sensors/rtds/PR-26_Standard.pdf',
    rows: [
      ['Sensing end|Messspitze|Extremo sensor|Ponta sensora|Чувствительный конец|Чутливий кінець|感温端','−50 … +500 °C'],
      ['M12 connector|M12-Stecker|Conector M12|Conector M12|Разъём M12|Роз’єм M12|M12 连接器','−50 … +250 °C'],
    ],
    note: 'At a 400 °C process point, verify the actual connector temperature and the cable limit. Check accuracy class separately at the measurement temperature.|Bei 400 °C Prozesstemperatur die Temperatur am Stecker und die Kabelgrenze prüfen. Die Genauigkeitsklasse bei der Messtemperatur separat prüfen.|Con el proceso a 400 °C, verifique la temperatura real del conector y el límite del cable. Compruebe la clase de precisión a la temperatura de medida.|Com o processo a 400 °C, verifique a temperatura real do conector e o limite do cabo. Confira a classe de exatidão na temperatura de medição.|При 400 °C в процессе проверьте фактическую температуру разъёма и предел для кабеля. Класс точности уточните при температуре измерения.|За температури процесу 400 °C перевірте фактичну температуру роз’єму та межу для кабелю. Клас точності уточніть за температури вимірювання.|若测点为 400 °C，仍需核对连接器实际温度、电缆耐温及该测点的精度等级适用范围。',
  },
  'pid-temperature-controllers': {
    model: 'OMRON E5CC · SSR (PNP)',
    url: 'https://www.ia.omron.com/products/family/3101/specification.html',
    rows: [
      ['SSR drive signal|SSR-Steuersignal|Señal de mando del SSR|Sinal de comando do SSR|Сигнал управления реле|Сигнал керування реле|固态继电器驱动信号','12 V DC ±20%'],
      ['Maximum output current|Maximaler Ausgangsstrom|Corriente de salida máxima|Corrente máxima de saída|Максимальный выходной ток|Максимальний вихідний струм|最大输出电流','21 mA'],
    ],
    note: 'Check the relay input over 9.6–14.4 V. Supply heater power through a separate load circuit.|Den Relaiseingang für 9,6–14,4 V prüfen. Die Heizung benötigt einen eigenen Lastkreis.|Compruebe la entrada del relé entre 9,6 y 14,4 V. Alimente la resistencia mediante un circuito de carga separado.|Confira a entrada do relé de 9,6 a 14,4 V. Alimente a resistência por um circuito de carga separado.|Проверьте совместимость входа реле во всём диапазоне 9,6–14,4 В. Для питания нагревателя нужна отдельная силовая цепь.|Перевірте сумісність входу реле в усьому діапазоні 9,6–14,4 В. Для живлення нагрівача потрібне окреме силове коло.|核对继电器输入能否覆盖 9.6 至 14.4 V 的驱动范围。加热器由独立的负载回路供电。',
  },
};

export function benchmark(id, lang) {
  const data = references[id];
  if (!data) return;
  const index = ['en','de','es','pt-BR','ru','uk','zh-CN'].indexOf(lang);
  const tr = text => text.split('|')[index];
  const decimal = text => lang === 'en' || lang === 'zh-CN' ? text : text.replaceAll('.', ',');
  const label = tr('Manufacturer example|Herstellerbeispiel|Ejemplo de fabricante|Exemplo de fabricante|Пример из документации производителя|Приклад із документації виробника|厂商技术资料示例');
  const limit = tr('These figures apply only to the cited reference. Confirm the ordered HeatThermo configuration separately.|Die Angaben gelten nur für die angegebene Quelle. Die bestellte HeatThermo-Ausführung separat bestätigen lassen.|Los datos corresponden solo a la referencia citada. Confirme por separado la configuración solicitada a HeatThermo.|Os dados se aplicam apenas à referência citada. Confirme separadamente a configuração solicitada à HeatThermo.|Значения относятся только к указанному примеру. Параметры заказываемого изделия HeatThermo требуют отдельного подтверждения.|Значення стосуються лише наведеного прикладу. Параметри замовленого виробу HeatThermo слід підтвердити окремо.|数据仅适用于所引型号。向 HeatThermo 订购时请另行确认实际规格。');
  const model = decimal(data.model);
  const table = [
    [tr('Parameter|Parameter|Parámetro|Parâmetro|Параметр|Параметр|参数'),tr('Reference value|Referenzwert|Valor de referencia|Valor de referência|Справочное значение|Довідкове значення|参考值')],
    ...data.rows.map(([name,value]) => [tr(name), decimal(value)]),
  ];
  return [label + ' · ' + model, [tr(data.note), ' ', [tr('Source|Quelle|Fuente|Fonte|Источник|Джерело|资料来源') + ' · ' + model, data.url]], {
    anchor:'manufacturer-example', table, tableNote:limit,
  }];
}

// The other three English pages already contain these comparisons.
export const englishBenchmarks = ['cartridge-heaters','immersion-heaters','rtd'].map(id => [id,benchmark(id,'en')]);
