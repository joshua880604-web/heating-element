import { escape } from './reference-table.mjs';

const labels = {
  include: [
    'Include this calculation in my inquiry', 'Diese Berechnung meiner Anfrage beifügen',
    'Incluir este cálculo en mi consulta', 'Incluir este cálculo na minha consulta',
    'Включить расчёт в запрос', 'Додати розрахунок до запиту',
  ],
  excluded: [
    'The calculation is for a different product and will be left out. Your notes are preserved.',
    'Die Berechnung gehört zu einem anderen Produkt und wird nicht mitgesendet. Ihre Notizen bleiben erhalten.',
    'El cálculo corresponde a otro producto y no se enviará. Se conservan sus notas.',
    'O cálculo se refere a outro produto e não será enviado. Suas anotações foram mantidas.',
    'Расчёт относится к другому изделию и не войдёт в запрос. Ваши примечания сохранены.',
    'Розрахунок стосується іншого виробу й не ввійде до запиту. Ваші примітки збережено.',
  ],
  choose: ['Choose an inquiry type','Art der Anfrage wählen','Elija el tipo de consulta','Escolha o tipo de consulta', 'Выберите тип запроса', 'Оберіть тип запиту'],
  quick: ['Quick Inquiry','Kurzanfrage','Consulta rápida','Consulta rápida', 'Быстрый запрос', 'Швидкий запит'],
  quickInfo: [
    'Still choosing a product? Describe your application and we’ll help you find a suitable option.',
    'Sie suchen das passende Produkt? Beschreiben Sie kurz Ihren Einsatzfall.',
    '¿Aún no sabe qué producto elegir? Describa su aplicación y le ayudaremos a elegir.',
    'Ainda tem dúvidas sobre o produto? Descreva sua aplicação e ajudaremos na escolha.',
    'Не уверены в выборе? Опишите задачу, и мы поможем подобрать изделие.', 'Вагаєтеся з вибором? Опишіть завдання, і ми допоможемо підібрати виріб.',
  ],
  engineering: ['Engineering RFQ','Technische Angebotsanfrage','Cotización técnica','Orçamento técnico', 'Технический запрос', 'Технічний запит'],
  engineeringInfo: [
    'Have specifications or drawings? Include operating conditions and dimensions for a technical review and quote.',
    'Senden Sie Maße, Betriebsdaten oder Zeichnungen für die technische Prüfung und Ihr Angebot.',
    '¿Ya tiene especificaciones o planos? Indique las condiciones de servicio y las dimensiones para la revisión técnica y la cotización.',
    'Já tem especificações ou desenhos? Informe as condições de operação e as dimensões para análise técnica e orçamento.',
    'Укажите размеры, условия работы и приложите чертёж для технической проверки и расчёта цены.', 'Укажіть розміри й умови роботи та додайте креслення для технічної перевірки й розрахунку ціни.',
  ],
  recommended: ['Recommended for custom parts','Für Sonderanfertigungen empfohlen','Recomendado para piezas a medida','Recomendado para peças sob medida', 'Для изделий по чертежу', 'Для виробів за кресленням'],
  message: ['What do you need?','Was benötigen Sie?','¿Qué necesita?','Do que você precisa?', 'Что вам нужно?', 'Що вам потрібно?'],
  operating: ['Operating temperature and medium','Betriebstemperatur und Medium','Temperatura de trabajo y medio','Temperatura de operação e meio', 'Рабочая температура и среда', 'Робоча температура та середовище'],
  size: ['Dimensions and mounting','Maße und Befestigung','Dimensiones y montaje','Dimensões e montagem', 'Размеры и крепление', 'Розміри та кріплення'],
  power: ['Voltage and power or sensor signal','Spannung und Leistung oder Sensorsignal','Tensión y potencia o señal del sensor','Tensão e potência ou sinal do sensor', 'Напряжение и мощность или сигнал датчика', 'Напруга й потужність або сигнал датчика'],
  engineeringHint: [
    'Add the specifications you know. Leave unknown values blank.',
    'Tragen Sie die bekannten Daten ein. Unbekannte Werte können Sie offenlassen.',
    'Indique los datos disponibles y deje en blanco los que desconozca.',
    'Informe os dados disponíveis e deixe em branco os que ainda não souber.',
    'Введите известные параметры. Остальные поля можно оставить пустыми.', 'Укажіть відомі параметри. Решту полів можна залишити порожніми.',
  ],
  files: ['Drawings or photos','Zeichnungen oder Fotos','Planos o fotos','Desenhos ou fotos', 'Чертежи или фотографии', 'Креслення або фотографії'],
  hint: [
    'PDF, images or CAD files, up to 10 MB total. Open the downloaded email draft to review and send it. For WhatsApp, attach the files in the chat.',
    'PDF, Bilder oder CAD-Dateien, insgesamt bis 10 MB. Öffnen und prüfen Sie den heruntergeladenen E-Mail-Entwurf vor dem Versand. Bei WhatsApp hängen Sie Dateien im Chat an.',
    'PDF, imágenes o archivos CAD, hasta 10 MB en total. Abra el borrador de correo descargado para revisarlo y enviarlo. En WhatsApp, adjunte los archivos en el chat.',
    'PDF, imagens ou arquivos CAD, até 10 MB no total. Abra o rascunho de e-mail baixado para conferir e enviar. No WhatsApp, anexe os arquivos na conversa.',
    'PDF, изображения или файлы САПР общим объёмом до 10 МБ. Откройте скачанный черновик в почтовой программе и отправьте его. В WhatsApp приложите файлы в чате.', 'PDF, зображення або файли САПР загальним обсягом до 10 МБ. Відкрийте завантажену чернетку в поштовій програмі й надішліть її. У WhatsApp додайте файли в чаті.',
  ],
  draft: ['Download Email Draft','E-Mail-Entwurf herunterladen','Descargar borrador de correo','Baixar rascunho de e-mail', 'Скачать черновик письма', 'Завантажити чернетку листа'],
  required: ['Fields marked * are required.','Mit * gekennzeichnete Felder sind Pflichtfelder.','Los campos con * son obligatorios.','Os campos com * são obrigatórios.', 'Поля со знаком * обязательны.', 'Поля з позначкою * обов’язкові.'],
};

export function inquiryFields(lang) {
  const i = ['en','de','es','pt-BR','ru','uk'].indexOf(lang);
  const t = key => escape(labels[key][i]);
  const choice = (id, key, icon) => `<a id="${id}" href="#${id}" class="inquiry-choice" aria-controls="inquiry-form">
    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${icon}"/></svg>
    <span><strong>${t(key)}</strong><span>${t(key+'Info')}</span>${key==='engineering' ? '<small>'+t('recommended')+'</small>' : ''}</span>
  </a>`;
  return {
    quick: t('quick'),
    technical: t('engineering'),
    choices: `<nav class="inquiry-choices" hidden aria-label="${t('choose')}">
      ${choice('quick-inquiry','quick','external')}${choice('engineering-rfq','engineering','ruler')}
    </nav>`,
    estimate: `<div class="full inquiry-estimate" hidden>
      <div data-estimate-preview>
        <label><input type="checkbox" checked> ${t('include')}</label>
        <div data-estimate-text dir="auto"></div>
      </div>
      <div role="status" hidden>${t('excluded')}</div>
    </div>`,
    required: `<p class="form-hint">${t('required')}</p>`,
    message: t('message'),
    engineering: `<fieldset class="full inquiry-specs" data-engineering>
      <legend>${t('engineering')}</legend>
      <p class="form-hint">${t('engineeringHint')}</p>
      <div class="form-grid">${['operating','size','power'].map(key =>
        `<label${key==='power'?' class="full"':''}>${t(key)}<input name="${key}" maxlength="200"></label>`
      ).join('')}</div>
    </fieldset>`,
    files: `<div class="full"><label>${t('files')}<input type="file" name="drawings" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.dxf,.dwg,.step,.stp" aria-describedby="file-hint" data-draft="${t('draft')}"></label>
      <p class="form-hint" id="file-hint">${t('hint')}</p></div>`,
  };
}
