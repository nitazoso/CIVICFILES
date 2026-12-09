import { cellKey, getEntryCells } from './CrosswordEngine.js';

export function checkEntry(entry, answers) {
  return getEntryCells(entry).every(
    (cell) => (answers[cellKey(cell.row, cell.col)] ?? '').toUpperCase() === cell.letter,
  );
}

export function checkAll(crossword, answers) {
  return crossword.entries.map((entry) => ({
    number: entry.number,
    direction: entry.direction,
    correct: checkEntry(entry, answers),
  }));
}
