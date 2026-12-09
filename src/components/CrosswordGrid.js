import { buildGrid, cellKey, getEntryCells } from '../engine/CrosswordEngine.js';
import { checkAll } from '../engine/AnswerValidator.js';
import { codeMatches } from '../engine/SecretCodeEngine.js';
import { escapeHtml, qs, qsa } from '../utils/helpers.js';
import { GAME_CONFIG } from '../config/game-config.js';
import { cluePanelMarkup } from './CluePanel.js';

const LETTER = /^[a-zA-Z]$/;

export function createCrossword(root, caseData, state, onChange) {
  const crossword = caseData.crossword;
  const grid = buildGrid(crossword);
  const saved = state.progress[caseData.id].crossword;
  const answers = { ...saved.answers };
  const revealed = new Set(saved.revealed ?? []);
  let hintsUsed = saved.hintsUsed ?? 0;
  let wrongEntries = new Set(saved.wrongEntries ?? []);
  let checked = saved.checked ?? false;
  let results = saved.results ?? [];
  let codeUnlocked = saved.codeUnlocked ?? false;
  let codeAttempts = saved.codeAttempts ?? 0;
  let active = {
    row: crossword.entries[0].row,
    col: crossword.entries[0].col,
    direction: crossword.entries[0].direction,
  };
  let notice = '';

  const persist = (extra = {}) => {
    onChange({
      answers: { ...answers },
      revealed: [...revealed],
      hintsUsed,
      wrongEntries: [...wrongEntries],
      checked,
      results,
      codeUnlocked,
      codeAttempts,
      ...extra,
    });
  };

  const entryByNumber = (number) => crossword.entries.find((entry) => entry.number === number);
  const activeEntry = () =>
    crossword.entries.find((entry) => {
      const cells = getEntryCells(entry);
      return cells.some((cell) => cell.row === active.row && cell.col === active.col) &&
        entry.direction === active.direction;
    }) ??
    crossword.entries.find((entry) =>
      getEntryCells(entry).some((cell) => cell.row === active.row && cell.col === active.col),
    );

  const render = () => {
    root.innerHTML = `
      <div class="crossword-layout">
        <section class="panel puzzle-panel">
          <div class="puzzle-toolbar">
            <div>
              <span class="eyebrow">MEJA TEKA-TEKI</span>
              <h2>Teka-teki Silang</h2>
            </div>
            <div class="toolbar-actions">
              <button class="btn btn-small" data-action="check" type="button">Cek jawaban</button>
              ${state.settings.showHints ? `<button class="btn btn-small btn-ghost" data-action="hint" type="button" ${hintsUsed >= GAME_CONFIG.hintLimit ? 'disabled' : ''}>
                Petunjuk (${GAME_CONFIG.hintLimit - hintsUsed})
              </button>` : ''}
            </div>
          </div>
          <p class="hint-line">Klik nomor petunjuk untuk memilih arah. Gunakan panah, Tab, dan Backspace untuk mengetik.</p>
          <div class="grid-scroll">
            <div class="xw-grid" style="--cols:${crossword.cols};--rows:${crossword.rows}" data-grid>
              ${renderCells()}
            </div>
          </div>
          <div class="code-panel" data-code-panel>
            <span class="eyebrow">KOTAK KHUSUS / KODE RAHASIA</span>
            <p>${escapeHtml(crossword.secretCodeInstruction)}</p>
            <div class="code-slots">
              ${crossword.specialCells
                .slice()
                .sort((a, b) => a.order - b.order)
                .map(
                  (cell, index) => `
                  <input class="code-slot" data-code-index="${index}" maxlength="1" inputmode="latin"
                    aria-label="Huruf kode ${cell.order}" autocomplete="off" />`,
                )
                .join('')}
              <button class="btn" data-action="unlock" type="button">Buka dokumen</button>
            </div>
            <p class="feedback ${codeUnlocked ? 'is-ok' : 'is-bad'}" data-code-feedback>
              ${codeUnlocked ? 'Akses diberikan. Dokumen tersita telah dibuka.' : escapeHtml(notice)}
            </p>
          </div>
        </section>
        ${cluePanelMarkup(crossword, results, checked)}
      </div>`;

    bind();
    updateCells();
  };

  const renderCells = () => {
    const html = [];
    for (let row = 0; row < crossword.rows; row += 1) {
      for (let col = 0; col < crossword.cols; col += 1) {
        const cell = grid[row][col];
        if (!cell) {
          html.push('<div class="xw-cell is-blocked" aria-hidden="true"></div>');
          continue;
        }
        const startNumbers = cell.entries
          .filter((entryInfo) => {
            const entry = entryByNumber(entryInfo.number);
            return entry.row === row && entry.col === col;
          })
          .map((entryInfo) => entryInfo.number);
        const special = crossword.specialCells.find((item) => item.row === row && item.col === col);
        html.push(`
          <button class="xw-cell ${special ? 'is-special' : ''}" type="button"
            data-row="${row}" data-col="${col}" tabindex="-1" aria-label="Sel baris ${row + 1} kolom ${col + 1}">
            ${startNumbers.map((number) => `<span class="cell-number" data-number="${number}">${number}</span>`).join('')}
            ${special ? `<span class="cell-order">${special.order}</span>` : ''}
            <span class="cell-letter"></span>
          </button>`);
      }
    }
    return html.join('');
  };

  const cellElement = (row, col) => qs(`[data-row="${row}"][data-col="${col}"]`, root);

  const updateCells = () => {
    qsa('.xw-cell:not(.is-blocked)', root).forEach((element) => {
      const row = Number(element.dataset.row);
      const col = Number(element.dataset.col);
      const key = cellKey(row, col);
      const value = answers[key] ?? '';
      qs('.cell-letter', element).textContent = value;
      element.classList.toggle('is-active', row === active.row && col === active.col);
      element.classList.toggle('is-filled', Boolean(value));
      element.classList.toggle('is-revealed', revealed.has(key));
      element.tabIndex = row === active.row && col === active.col ? 0 : -1;

      const expected = grid[row][col].entries.map((item) => item.letter);
      element.classList.remove('is-correct', 'is-wrong');
      if (checked) {
        element.classList.add(expected.every((letter) => value === letter) ? 'is-correct' : 'is-wrong');
      }
    });
    qsa('[data-clue]', root).forEach((element) => {
      element.classList.toggle('is-selected', element.dataset.clue === String(activeEntry()?.number));
    });
  };

  const focusActive = () => {
    cellElement(active.row, active.col)?.focus({ preventScroll: true });
  };

  const moveTo = (row, col) => {
    if (!grid[row]?.[col]) return false;
    active.row = row;
    active.col = col;
    updateCells();
    focusActive();
    return true;
  };

  const step = (dr, dc) => {
    let row = active.row + dr;
    let col = active.col + dc;
    while (row >= 0 && row < crossword.rows && col >= 0 && col < crossword.cols) {
      if (grid[row][col]) return moveTo(row, col);
      row += dr;
      col += dc;
    }
    return false;
  };

  const typeLetter = (letter) => {
    const key = cellKey(active.row, active.col);
    answers[key] = letter.toUpperCase();
    if (checked) {
      checked = false;
      results = [];
    }
    updateCells();
    persist();
    const entry = activeEntry();
    if (entry) {
      const cells = getEntryCells(entry);
      const index = cells.findIndex((cell) => cell.row === active.row && cell.col === active.col);
      const next = cells[index + 1];
      if (next) moveTo(next.row, next.col);
    }
  };

  const clearLetter = () => {
    const key = cellKey(active.row, active.col);
    delete answers[key];
    checked = false;
    results = [];
    updateCells();
    persist();
    const entry = activeEntry();
    if (entry) {
      const cells = getEntryCells(entry);
      const index = cells.findIndex((cell) => cell.row === active.row && cell.col === active.col);
      const previous = cells[index - 1];
      if (previous) moveTo(previous.row, previous.col);
    }
  };

  const chooseEntry = (entry) => {
    active = { row: entry.row, col: entry.col, direction: entry.direction };
    updateCells();
    focusActive();
  };

  const checkAnswers = () => {
    results = checkAll(crossword, answers);
    results.filter((result) => !result.correct).forEach((result) => wrongEntries.add(result.number));
    checked = true;
    notice = results.every((result) => result.correct)
      ? 'Semua jawaban benar. Kotak khusus siap dibaca.'
      : 'Sebagian jawaban masih salah. Periksa sel yang ditandai.';
    updateCells();
    persist();
    qs('[data-code-feedback]', root).textContent = notice;
  };

  const useHint = () => {
    if (!state.settings.showHints || hintsUsed >= GAME_CONFIG.hintLimit) return;
    const candidate = crossword.entries.find((entry) => {
      if (results.find((result) => result.number === entry.number)?.correct) return false;
      return getEntryCells(entry).some((cell) => {
        const value = answers[cellKey(cell.row, cell.col)];
        return value !== cell.letter;
      });
    });
    if (!candidate) return;
    const target = getEntryCells(candidate).find(
      (cell) => answers[cellKey(cell.row, cell.col)] !== cell.letter,
    );
    const key = cellKey(target.row, target.col);
    answers[key] = target.letter;
    revealed.add(key);
    hintsUsed += 1;
    checked = false;
    results = [];
    chooseEntry(candidate);
    updateCells();
    persist();
  };

  const unlockCode = () => {
    const typed = qsa('.code-slot', root)
      .map((input) => input.value.toUpperCase())
      .join('');
    if (codeMatches(crossword, answers, typed)) {
      codeUnlocked = true;
      notice = 'Akses diberikan. Dokumen tersita telah dibuka.';
      persist({ codeUnlocked: true, completedAt: new Date().toISOString() });
      updateCells();
      qs('[data-code-feedback]', root).textContent = notice;
      qs('[data-code-feedback]', root).classList.add('is-ok');
    } else {
      codeAttempts += 1;
      notice = 'Kode tidak cocok. Pastikan kotak khusus sudah terisi benar.';
      persist();
      qs('[data-code-feedback]', root).textContent = notice;
      qs('[data-code-feedback]', root).classList.remove('is-ok');
    }
  };

  const bind = () => {
    const gridElement = qs('[data-grid]', root);

    gridElement.addEventListener('click', (event) => {
      const numberBadge = event.target.closest('[data-number]');
      if (numberBadge) {
        const entry = entryByNumber(Number(numberBadge.dataset.number));
        if (entry) chooseEntry(entry);
        return;
      }
      const cell = event.target.closest('.xw-cell:not(.is-blocked)');
      if (!cell) return;
      const row = Number(cell.dataset.row);
      const col = Number(cell.dataset.col);
      if (row === active.row && col === active.col) {
        const entry = activeEntry();
        const alternative = grid[row][col].entries.find(
          (item) => item.number !== entry?.number,
        );
        if (alternative) chooseEntry(entryByNumber(alternative.number));
      } else {
        moveTo(row, col);
        const entry = activeEntry();
        if (entry && entry.direction !== active.direction) {
          active.direction = entry.direction;
          updateCells();
        }
      }
    });

    gridElement.addEventListener('keydown', (event) => {
      if (LETTER.test(event.key)) {
        event.preventDefault();
        typeLetter(event.key);
      } else if (event.key === 'Backspace' || event.key === 'Delete') {
        event.preventDefault();
        clearLetter();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        active.direction = 'across';
        step(0, 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        active.direction = 'across';
        step(0, -1);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        active.direction = 'down';
        step(1, 0);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        active.direction = 'down';
        step(-1, 0);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        if (event.shiftKey) stepForDirection(-1);
        else stepForDirection(1);
      }
    });

    qsa('[data-clue]', root).forEach((button) => {
      button.addEventListener('click', () => chooseEntry(entryByNumber(Number(button.dataset.clue))));
    });

    qsa('[data-action]', root).forEach((button) => {
      button.addEventListener('click', () => {
        if (button.dataset.action === 'check') checkAnswers();
        if (button.dataset.action === 'hint') useHint();
        if (button.dataset.action === 'unlock') unlockCode();
      });
    });

    qsa('.code-slot', root).forEach((input, index, inputs) => {
      input.addEventListener('input', () => {
        input.value = input.value.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 1);
        if (input.value && index < inputs.length - 1) inputs[index + 1].focus();
      });
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Backspace' && !input.value && index > 0) inputs[index - 1].focus();
      });
    });

  };

  const stepForDirection = (sign) => {
    const entry = activeEntry();
    if (!entry) return;
    const cells = getEntryCells(entry);
    const index = cells.findIndex((cell) => cell.row === active.row && cell.col === active.col);
    const target = cells[index + sign];
    if (target) moveTo(target.row, target.col);
  };

  render();
}
