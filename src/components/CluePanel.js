import { escapeHtml } from '../utils/helpers.js';

export function cluePanelMarkup(crossword, results, checked) {
  const clueRows = crossword.entries.map((entry) => {
    const done = results.find((result) => result.number === entry.number);
    const status = checked ? (done?.correct ? 'ok' : 'bad') : '';
    return `
      <button class="clue-row ${status}" data-clue="${entry.number}" type="button">
        <span class="clue-number">${entry.number}.</span>
        <span class="clue-text">${escapeHtml(entry.clue)} <em>(${entry.answer.length})</em></span>
      </button>`;
  });

  return `
    <aside class="panel clue-panel">
      <span class="eyebrow">ARSIP PETUNJUK</span>
      <h2>Daftar soal</h2>
      <div class="clue-group"><h3>Mendatar</h3>${clueRows
        .filter((_, index) => crossword.entries[index].direction === 'across')
        .join('')}</div>
      <div class="clue-group"><h3>Menurun</h3>${clueRows
        .filter((_, index) => crossword.entries[index].direction === 'down')
        .join('')}</div>
    </aside>`;
}
