export const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

export const referenceText = value => Array.isArray(value) ? `<a href="${escape(value[1])}">${escape(value[0])}</a>` : escape(value);

export function referenceTable(table, title, scrollable = false) {
  const region = scrollable ? ` role="region" aria-label="${escape(title)}" tabindex="0"` : '';
  return `<div class="reference-table"${region}><table>
      <caption class="sr-only">${escape(title)}</caption>
      <thead><tr>${table[0].map(column => `<th scope="col">${escape(column)}</th>`).join('')}</tr></thead>
      <tbody>${table.slice(1).map(([row, ...cells]) => `<tr><th scope="row">${referenceText(row)}</th>${cells.map(value => `<td>${referenceText(value)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}
