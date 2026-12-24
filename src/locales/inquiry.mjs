export const prompts = {
  de: {
    route: 'Beschreiben Sie Ihre Frage kurz und ergänzen Sie nach Möglichkeit ein Foto oder eine Teilenummer. Für die Auslegung nutzen Sie die technische Angebotsanfrage mit Zeichnung und Betriebsdaten.',
    copy: 'Liste kopieren', copied: 'Liste kopiert. Fügen Sie sie in Ihre E-Mail ein und ergänzen Sie die bekannten Werte.',
    manual: 'Bitte kopieren Sie die markierte Liste unten manuell.',
    mail: 'Liste in einer E-Mail öffnen', attach: 'Bitte hängen Sie Zeichnungen vor dem Senden an.',
    part: 'Bisherige Teilenummer bei Ersatz', issue: 'Problem oder Änderungswunsch',
    brief: 'Technische Daten für', hint: 'Tragen Sie bekannte Werte mit Einheiten ein. Unbekannte Felder können frei bleiben.',
    help: 'Beschreiben Sie die Anwendung oder geben Sie die technischen Daten ein.',
    excluded: 'Ihre Produktdaten werden nur in die technische Angebotsanfrage übernommen.',
    sample: 'Rechenbeispiel – bitte die Werte für Ihre Anwendung prüfen.',
  },
  es: {
    route: 'Describa brevemente su consulta y añada una foto o referencia si la tiene. Para verificar la selección, solicite una cotización técnica con el plano y las condiciones de trabajo.',
    copy: 'Copiar lista', copied: 'Lista copiada. Péguela en su correo y complete los datos que conozca.',
    manual: 'Copie manualmente la lista seleccionada a continuación.',
    mail: 'Abrir la lista en el correo', attach: 'Adjunte los planos antes de enviar el correo.',
    part: 'Referencia original si es un repuesto', issue: 'Problema o cambio solicitado',
    brief: 'Datos técnicos de', hint: 'Indique las unidades de cada valor. Puede dejar en blanco los datos que desconozca.',
    help: 'Describa la aplicación o complete los datos técnicos.',
    excluded: 'Los datos específicos del producto solo se incluirán si vuelve a la cotización técnica.',
    sample: 'Ejemplo de cálculo. Compruebe los valores para su aplicación.',
  },
  'pt-BR': {
    route: 'Descreva sua dúvida e, se possível, envie uma foto ou o código da peça. Para conferir o dimensionamento, solicite um orçamento técnico com desenho e condições de operação.',
    copy: 'Copiar lista', copied: 'Lista copiada. Cole no e-mail e preencha os dados disponíveis.',
    manual: 'Copie manualmente a lista selecionada abaixo.',
    mail: 'Abrir a lista no e-mail', attach: 'Anexe os desenhos antes de enviar o e-mail.',
    part: 'Código original em caso de reposição', issue: 'Problema ou alteração desejada',
    brief: 'Dados técnicos do produto', hint: 'Informe as unidades dos valores. Deixe em branco os dados que ainda não tiver.',
    help: 'Descreva a aplicação ou preencha os dados técnicos.',
    excluded: 'Os dados específicos do produto só serão incluídos se você voltar ao orçamento técnico.',
    sample: 'Exemplo de cálculo. Confira os valores para a sua aplicação.',
  },
  ru: {
    route: 'Кратко опишите задачу, по возможности приложите фото или укажите артикул. Для проверки подбора отправьте технический запрос с чертежом и условиями работы.',
    copy: 'Скопировать список', copied: 'Список скопирован. Вставьте его в письмо и укажите известные значения.',
    manual: 'Скопируйте выделенный ниже список вручную.',
    mail: 'Открыть список в письме', attach: 'Перед отправкой приложите чертежи.',
    part: 'Артикул при замене', issue: 'Проблема или изменения',
    brief: 'Параметры изделия', hint: 'Укажите единицы измерения. Неизвестные параметры можно пропустить.',
    help: 'Опишите задачу или укажите технические параметры.',
    excluded: 'Чтобы включить параметры изделия в письмо, вернитесь к техническому запросу.',
    sample: 'Пример расчёта. Проверьте значения для ваших условий.',
  },
  uk: {
    route: 'Коротко опишіть завдання, за можливості додайте фото чи вкажіть артикул. Щоб перевірити добір, надішліть технічний запит із кресленням та умовами роботи.',
    copy: 'Скопіювати перелік', copied: 'Перелік скопійовано. Вставте його в лист і вкажіть відомі значення.',
    manual: 'Скопіюйте виділений нижче перелік вручну.',
    mail: 'Відкрити перелік у листі', attach: 'Перед надсиланням додайте креслення.',
    part: 'Артикул у разі заміни', issue: 'Проблема чи зміни',
    brief: 'Параметри виробу', hint: 'Укажіть одиниці вимірювання. Невідомі параметри можна пропустити.',
    help: 'Опишіть завдання або укажіть технічні параметри.',
    excluded: 'Щоб додати параметри виробу до листа, поверніться до технічного запиту.',
    sample: 'Приклад розрахунку. Перевірте значення для ваших умов.',
  },
};

export function productInquiry({lang, t}, name, spec, path, email, origin) {
  const {part, issue} = prompts[lang];
  const fields = spec.split(' · ');
  if (fields.length !== 5 || fields.some(field => !field.trim())) throw new Error('Incomplete RFQ ' + path);
  const inputs = [...fields, part, issue];
  const lines = [t.quantity, t.country, ...inputs].map(label => label + ':');
  const body = [name, ...lines, origin + path].join('\r\n');
  const subject = 'RFQ - ' + name;
  const mail = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  return {fields, inputs, mail};
}

// Scope of the initial inquiry review. The fields above stay specific to each item.
// Column order follows locales in labels.mjs (de, es, pt-BR, ru, uk).
const checks = {
  cartridge: [
    'Markieren Sie den Anschlag in der Bohrung. Wir prüfen, wo die Heizzone endet und wie viel Platz für den Leitungsabgang bleibt.',
    'Marque el tope en el alojamiento. Revisaremos dónde termina la zona activa y cuánto espacio queda para los cables.',
    'Indique o batente no furo. Verificaremos onde termina a zona aquecida e o espaço para a saída dos cabos.',
    'Отметьте упор в отверстии. Проверим, где заканчивается зона нагрева и сколько места остаётся для выводов.',
    'Позначте упор в отворі. Перевіримо, де закінчується зона нагрівання та скільки місця залишається для виводів.',
  ],
  tubular: [
    'Zeigen Sie die Befestigungspunkte und Kaltenden in einer Ansicht. Wir prüfen, welcher Teil der Heizlänge im Wärmeübertragungsbereich liegt.',
    'Marque las fijaciones y los extremos fríos en una misma vista. Revisaremos qué parte de la longitud activa queda en la zona de intercambio térmico.',
    'Mostre as fixações e as pontas frias na mesma vista. Verificaremos quanto do comprimento ativo fica na região de troca térmica.',
    'Покажите крепления и холодные концы на одном виде. Проверим, какая часть нагревателя работает в зоне теплообмена.',
    'Покажіть кріплення й холодні кінці на одному виді. Перевіримо, яка частина нагрівача працює в зоні теплообміну.',
  ],
  immersion: [
    'Zeichnen Sie den niedrigsten Flüssigkeitsstand ein. Wir prüfen, ob die gesamte Heizzone darunter liegt.',
    'Marque el nivel mínimo de líquido. Revisaremos si toda la zona activa queda sumergida a ese nivel.',
    'Marque o nível mínimo do líquido. Verificaremos se toda a zona aquecida fica submersa nesse nível.',
    'Отметьте минимальный уровень жидкости. Проверим, будет ли вся нагреваемая часть ниже этой отметки.',
    'Позначте мінімальний рівень рідини. Перевіримо, чи вся нагрівальна ділянка буде нижче цієї позначки.',
  ],
  'band-cast': [
    'Markieren Sie die Kontaktfläche und die Stellen, die frei bleiben müssen. Wir prüfen, wo Befestigungen oder Anschlüsse die Heizfläche einschränken.',
    'Marque la superficie de contacto y las zonas que deben quedar libres. Revisaremos si las fijaciones o conexiones limitan el área calefactora.',
    'Indique a superfície de contato e as áreas que devem ficar livres. Verificaremos se as fixações ou conexões limitam a área aquecida.',
    'Отметьте поверхность контакта и свободные зоны. Проверим, где крепёж или выводы ограничивают площадь нагрева.',
    'Позначте поверхню контакту та вільні ділянки. Перевіримо, де кріплення або виводи обмежують площу нагрівання.',
  ],
  'air-flow': [
    'Geben Sie den kleinsten Durchfluss bei eingeschalteter Heizung an. Wir prüfen den Temperaturanstieg für die dann aktive Leistung.',
    'Indique el caudal mínimo con la calefacción activa. Revisaremos el aumento de temperatura con la potencia conectada en ese momento.',
    'Informe a vazão mínima com o aquecimento ligado. Verificaremos a elevação de temperatura com a potência aplicada nessa condição.',
    'Укажите минимальный расход при включённом нагреве. Проверим рост температуры при мощности, действующей в этом режиме.',
    'Укажіть мінімальну витрату за ввімкненого нагрівання. Перевіримо підвищення температури за потужності, що діє в цьому режимі.',
  ],
  flexible: [
    'Markieren Sie Ausschnitte und Biegelinien in der Kontur. Wir prüfen, wo Platz für Heizbahnen, Fühler und Leitungsabgang bleibt.',
    'Marque recortes y líneas de doblez en el plano. Revisaremos el espacio para las pistas calefactoras, la sonda y la salida de cables.',
    'Marque os recortes e as linhas de dobra. Verificaremos o espaço para as trilhas de aquecimento, o sensor e a saída dos cabos.',
    'Отметьте вырезы и линии сгиба. Проверим, где можно разместить нагревательные дорожки, датчик и выводы.',
    'Позначте вирізи й лінії згину. Перевіримо, де можна розмістити нагрівальні доріжки, датчик та виводи.',
  ],
  'strip-ptc': [
    'Zeigen Sie die Einbaulage und den Weg der Wärme zur Last. Wir prüfen die Kontaktfläche oder Luftführung und den Platz für die Anschlüsse.',
    'Muestre el montaje y cómo se transfiere el calor a la carga. Revisaremos el contacto o el paso de aire y el espacio para terminales.',
    'Mostre a montagem e como o calor chega à carga. Verificaremos o contato ou a passagem de ar e o espaço para os terminais.',
    'Покажите монтаж и способ отвода тепла. Проверим контакт или путь воздуха и место для клемм.',
    'Покажіть монтаж і спосіб відведення тепла. Перевіримо контакт або шлях повітря та місце для клем.',
  ],
  thermocouples: [
    'Markieren Sie die Messstelle in der Einbauskizze und zeigen Sie die Eingangsklemmen. Wir prüfen die Lage der Messstelle und die Zuordnung von Thermoelement, Leitung und Eingang.',
    'Marque la unión de medida en el croquis y muestre los bornes de entrada. Revisaremos su posición y la compatibilidad entre termopar, cable y entrada.',
    'Indique a junta de medição no desenho e mostre os bornes de entrada. Verificaremos a posição da junta e a compatibilidade entre termopar, cabo e entrada.',
    'Отметьте рабочий спай на эскизе и приложите фото входных клемм. Проверим положение спая и соответствие проводов и входа типу термопары.',
    'Позначте робочий спай на ескізі й додайте фото вхідних клем. Перевіримо положення спаю та відповідність проводів і входу типу термопари.',
  ],
  rtd: [
    'Senden Sie den Klemmenplan des Messgeräts. Wir prüfen, ob Sensorkennlinie und Leiterzahl zur Eingangskonfiguration passen.',
    'Envíe el esquema de bornes del instrumento. Revisaremos si la curva del sensor y el número de hilos coinciden con la configuración de entrada.',
    'Envie o esquema de bornes do instrumento. Verificaremos se a curva do sensor e o número de fios correspondem à configuração da entrada.',
    'Пришлите схему клемм прибора. Проверим, соответствуют ли характеристика датчика и число проводов настройкам входа.',
    'Надішліть схему клем приладу. Перевіримо, чи відповідають характеристика датчика й кількість проводів налаштуванням входу.',
  ],
  thermowells: [
    'Zeigen Sie Anschluss, Bohrung und Messeinsatz im Schnitt. Wir prüfen die Passung und benennen fehlende Daten für eine separate Festigkeits- und Schwingungsprüfung.',
    'Muestre la conexión, el taladro y el inserto en sección. Revisaremos el ajuste e indicaremos qué datos faltan para evaluar por separado la resistencia mecánica y la vibración.',
    'Mostre a conexão, o furo e o inserto em corte. Verificaremos o encaixe e indicaremos os dados necessários para a análise separada de resistência mecânica e vibração.',
    'Пришлите разрез с присоединением, каналом и вставкой. Проверим посадку и укажем, каких данных не хватает для отдельного расчёта прочности и вибраций.',
    'Надішліть розріз із приєднанням, каналом і вставкою. Перевіримо посадку й зазначимо, яких даних бракує для окремого розрахунку міцності та вібрацій.',
  ],
  controllers: [
    'Legen Sie den Klemmenplan des bisherigen Reglers bei. Wir vergleichen Fühlereingang und Ausgangssignal mit der vorhandenen Verdrahtung und dem Stellglied.',
    'Adjunte el esquema de bornes del controlador actual. Compararemos la entrada del sensor y la señal de salida con el cableado y el actuador instalados.',
    'Anexe o esquema de bornes do controlador atual. Compararemos a entrada do sensor e o sinal de saída com a fiação e o atuador instalados.',
    'Приложите схему клемм действующего регулятора. Сопоставим вход датчика и выходной сигнал с проводкой и исполнительным устройством.',
    'Додайте схему клем чинного регулятора. Зіставимо вхід датчика й вихідний сигнал із проводкою та виконавчим пристроєм.',
  ],
  'power-switching': [
    'Zeigen Sie Lastschaltung und Kühlkörper im Schaltschrank. Wir prüfen den Strom je Zweig und welche Daten zur Wärmeabfuhr noch fehlen.',
    'Muestre el circuito de carga y el disipador en el armario. Revisaremos la corriente por rama y los datos que faltan para evaluar la disipación de calor.',
    'Mostre o circuito da carga e o dissipador no painel. Verificaremos a corrente por ramo e os dados que faltam para avaliar a dissipação de calor.',
    'Покажите схему нагрузки и радиатор в шкафу. Проверим ток каждой ветви и уточним, какие данные нужны для оценки теплоотвода.',
    'Покажіть схему навантаження й радіатор у шафі. Перевіримо струм кожної гілки й уточнимо, які дані потрібні для оцінки тепловідведення.',
  ],
};

export function reviewScope(family, index) {
  const text = checks[family]?.[index];
  if (!text) throw new Error('Missing localized RFQ review for ' + family);
  return text;
}
