import { escape } from './reference-table.mjs';

const labels = {
  choose: ['Choose an inquiry type','Art der Anfrage wählen','Elija el tipo de consulta','Escolha o tipo de consulta'],
  quick: ['Quick Inquiry','Kurzanfrage','Consulta rápida','Consulta rápida'],
  quickInfo: [
    'Still choosing a product? Describe your application and we’ll help you find a suitable option.',
    'Sie suchen das passende Produkt? Beschreiben Sie kurz Ihren Einsatzfall.',
    '¿Aún no sabe qué producto elegir? Describa su aplicación y le ayudaremos a elegir.',
    'Ainda tem dúvidas sobre o produto? Descreva sua aplicação e ajudaremos na escolha.',
  ],
  engineering: ['Engineering RFQ','Technische Angebotsanfrage','Cotización técnica','Orçamento técnico'],
  engineeringInfo: [
    'Have specifications or drawings? Include operating conditions and dimensions for a technical review and quote.',
    'Senden Sie Maße, Betriebsdaten oder Zeichnungen für die technische Prüfung und Ihr Angebot.',
    '¿Ya tiene especificaciones o planos? Indique las condiciones de servicio y las dimensiones para la revisión técnica y la cotización.',
    'Já tem especificações ou desenhos? Informe as condições de operação e as dimensões para análise técnica e orçamento.',
  ],
  recommended: ['Recommended for custom parts','Für Sonderanfertigungen empfohlen','Recomendado para piezas a medida','Recomendado para peças sob medida'],
  message: ['What do you need?','Was benötigen Sie?','¿Qué necesita?','Do que você precisa?'],
  operating: ['Operating temperature and medium','Betriebstemperatur und Medium','Temperatura de trabajo y medio','Temperatura de operação e meio'],
  size: ['Dimensions and mounting','Maße und Befestigung','Dimensiones y montaje','Dimensões e montagem'],
  power: ['Voltage and power or sensor signal','Spannung und Leistung oder Sensorsignal','Tensión y potencia o señal del sensor','Tensão e potência ou sinal do sensor'],
  engineeringHint: [
    'Add the specifications you know. Leave unknown values blank.',
    'Tragen Sie die bekannten Daten ein. Unbekannte Werte können Sie offenlassen.',
    'Indique los datos disponibles y deje en blanco los que desconozca.',
    'Informe os dados disponíveis e deixe em branco os que ainda não souber.',
  ],
  files: ['Drawings or photos','Zeichnungen oder Fotos','Planos o fotos','Desenhos ou fotos'],
  hint: [
    'PDF, images or CAD files, up to 10 MB total. Open the downloaded email draft to review and send it. For WhatsApp, attach the files in the chat.',
    'PDF, Bilder oder CAD-Dateien, insgesamt bis 10 MB. Öffnen und prüfen Sie den heruntergeladenen E-Mail-Entwurf vor dem Versand. Bei WhatsApp hängen Sie Dateien im Chat an.',
    'PDF, imágenes o archivos CAD, hasta 10 MB en total. Abra el borrador de correo descargado para revisarlo y enviarlo. En WhatsApp, adjunte los archivos en el chat.',
    'PDF, imagens ou arquivos CAD, até 10 MB no total. Abra o rascunho de e-mail baixado para conferir e enviar. No WhatsApp, anexe os arquivos na conversa.',
  ],
  draft: ['Download Email Draft','E-Mail-Entwurf herunterladen','Descargar borrador de correo','Baixar rascunho de e-mail'],
  required: ['Fields marked * are required.','Mit * gekennzeichnete Felder sind Pflichtfelder.','Los campos con * son obligatorios.','Os campos com * são obrigatórios.'],
};

export function inquiryFields(lang) {
  const i = ['en','de','es','pt-BR'].indexOf(lang);
  const t = key => escape(labels[key][i]);
  const choice = (id, key, icon) => `<a id="${id}" href="#${id}" class="inquiry-choice" aria-controls="inquiry-form">
    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${icon}"/></svg>
    <span><strong>${t(key)}</strong><span>${t(key+'Info')}</span>${key==='engineering' ? '<small>'+t('recommended')+'</small>' : ''}</span>
  </a>`;
  return {
    choices: `<nav class="inquiry-choices" hidden aria-label="${t('choose')}">
      ${choice('quick-inquiry','quick','external')}${choice('engineering-rfq','engineering','ruler')}
    </nav>`,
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
