// Keep the Cyrillic letters й and ї distinct while accepting unaccented
// Latin searches. A numeric suffix distinguishes e.g. Pt100 from Pt1000.
export function searchWords(value) {
  const words = value.toLowerCase().normalize('NFKD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC')
    .replaceAll('ß', 'ss')
    .replace(/\bpt[ -]+(?=\d)/g, 'pt')
    // Treat model codes the same with or without a space before Chinese text.
    .replace(/([a-z0-9])(\p{Script=Han})/gu, '$1 $2')
    .replace(/(\p{Script=Han})([a-z0-9])/gu, '$1 $2')
    // Keep K 型 together so a kelvin unit on a different sensor cannot match.
    .replace(/\b([a-z])\s+型/gu, '$1型')
    .match(/[\p{L}\p{N}]+/gu) || [];
  if (/\bsolid state relays?\b/.test(words.join(' '))) words.push('ssr');
  return words;
}

export function matchesWords(tokens, query) {
  return query.every(word => {
    // Match a thermocouple letter as a token, even when filtering by type.
    if (word.length === 1 || /\d$/.test(word)) return tokens.includes(word);
    return tokens.some(token => token.includes(word));
  });
}

export function setupDirectory(search) {
  const root = search.closest('main');
  const input = search.querySelector('input');
  const reset = search.querySelector('button');
  const status = search.querySelector('[role=status]');
  const entries = [...root.querySelectorAll('[data-directory-item]')].map(node => ({
    node, words: searchWords([
      node.dataset.directoryItem,
      ...Array.from(node.querySelectorAll('h2, h3, p, li > a'), part => part.textContent),
    ].join(' ')),
  }));
  const groups = [...root.querySelectorAll('[data-directory-group]')];
  const expanded = new Set();
  let active = false;

  function filter() {
    const query = searchWords(input.value);
    const filtering = query.length > 0;
    if (filtering && !active) {
      expanded.clear();
      for (const group of groups) if (group.open) expanded.add(group);
    }
    let count = 0;
    for (const {node, words} of entries) {
      node.hidden = !matchesWords(words, query);
      if (!node.hidden) count++;
    }
    for (const group of groups) {
      const n = group.querySelectorAll('[data-directory-item]:not([hidden])').length;
      group.hidden = !n;
      if (group.matches('details')) {
        if (filtering || active) group.open = filtering ? !!n : expanded.has(group);
        group.querySelector('summary span').textContent = '(' + n + ')';
      }
    }
    for (const jump of root.querySelectorAll('.locale-jumps a')) {
      jump.hidden = document.getElementById(jump.hash.slice(1)).hidden;
    }
    active = filtering;
    reset.hidden = !input.value;
    status.textContent = status.dataset.count + ' · ' + count + (count ? '' : ' — ' + status.dataset.empty);
  }
  input.addEventListener('input', filter);
  reset.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  search.hidden = false;
  filter();
}
