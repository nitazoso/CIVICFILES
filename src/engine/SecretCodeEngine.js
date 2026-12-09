import { cellKey } from './CrosswordEngine.js';

export function specialCellLetters(crossword, answers) {
  return (crossword.specialCells ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((cell) => answers[cellKey(cell.row, cell.col)] ?? '');
}

export function codeMatches(crossword, answers, typed) {
  const derived = specialCellLetters(crossword, answers).join('');
  return typed === crossword.secretCode && derived === crossword.secretCode;
}
