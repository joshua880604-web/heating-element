import { escape } from './reference-table.mjs';

export const featuredProducts = [
  'thermocouples', 'tubular-heaters', 'cartridge-heaters',
  'rtd', 'immersion-heaters', 'band-heaters',
  'flexible-heaters', 'strip-heaters', 'pid-temperature-controllers',
];

const labels = {
  en: ['Find a calculator or chart', 'Find a heater', 'Results', 'Clear search', 'Try a product name or a shorter term.', 'Calculate', 'Engineering RFQ'],
  de: ['Rechner suchen', 'Produkt suchen', 'Treffer', 'Suche löschen', 'Versuchen Sie es mit einem kürzeren Suchbegriff.', 'Berechnen', 'Technische Anfrage'],
  es: ['Buscar calculadora', 'Buscar producto', 'Resultados', 'Borrar búsqueda', 'Pruebe con un término más corto.', 'Calcular', 'Cotización técnica'],
  'pt-BR': ['Buscar calculadora', 'Buscar produto', 'Resultados', 'Limpar busca', 'Tente um termo mais curto.', 'Calcular', 'Orçamento técnico'],
  ru: ['Найти калькулятор', 'Найти изделие', 'Найдено', 'Очистить поиск', 'Попробуйте сократить запрос.', 'Рассчитать', 'Технический запрос'],
  'zh-CN': ['搜索计算器', '搜索产品', '搜索结果', '清空搜索', '请尝试更短的产品名称。', '计算', '工程询价'],
  uk: ['Знайти калькулятор', 'Знайти виріб', 'Знайдено', 'Очистити пошук', 'Спробуйте скоротити запит.', 'Розрахувати', 'Технічний запит'],
};

export function directorySearch(lang, tools, icon) {
  const [tool, product, count, clear, empty] = labels[lang];
  const label = tools ? tool : product;
  return `<div class="directory-search" data-directory-search hidden role="search">
    <label class="catalog-search">${icon('search')}<span class="sr-only">${label}</span>
      <input type="search" placeholder="${label}" autocomplete="off">
    </label>
    <span role="status" data-count="${count}" data-empty="${empty}"></span>
    <button type="button" hidden>${clear}</button>
  </div>`;
}

// Keep secondary actions outside the product link. The first tool follows
// the same priority as the product's own calculator navigation.
export function cardRoutes({id, name, path}, lang, ask, calculator) {
  const [, , , , , calculate, quote] = labels[lang];
  const target = calculator?.path ?? path + '#rfq-checklist';
  const action = calculator ? calculate : 'RFQ checklist';
  const context = calculator?.name ?? name;
  return `<div class="card-routes" data-route-product="${escape(id)}">
    <a href="${escape(target)}"${calculator ? ' data-open-tool' : ''}>${action}<span class="sr-only"> · ${escape(context)}</span></a>
    <a href="${escape(ask + '?product=' + encodeURIComponent(id))}#engineering-rfq">${quote}<span class="sr-only"> · ${escape(name)}</span></a>
  </div>`;
}
