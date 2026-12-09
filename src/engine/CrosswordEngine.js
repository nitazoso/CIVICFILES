export const DIRECTIONS = Object.freeze({ across: [0, 1], down: [1, 0] });

export function cellKey(row, col) {
  return `${row},${col}`;
}

export function getEntryCells(entry) {
  const [dr, dc] = DIRECTIONS[entry.direction];
  return Array.from({ length: entry.answer.length }, (_, index) => ({
    row: entry.row + index * dr,
    col: entry.col + index * dc,
    letter: entry.answer[index],
  }));
}

export function buildGrid(crossword) {
  const grid = Array.from({ length: crossword.rows }, () =>
    Array.from({ length: crossword.cols }, () => null),
  );

  for (const entry of crossword.entries) {
    for (const cell of getEntryCells(entry)) {
      if (!grid[cell.row] || grid[cell.row][cell.col] === undefined) continue;
      if (grid[cell.row][cell.col] === null) {
        grid[cell.row][cell.col] = { entries: [] };
      }
      grid[cell.row][cell.col].entries.push({ number: entry.number, letter: cell.letter });
    }
  }
  return grid;
}

export function validateCrossword(crossword) {
  const errors = [];
  const warnings = [];
  const grid = buildGrid(crossword);
  const numbers = new Set();

  if (!crossword.secretCode || !crossword.specialCells?.length) {
    errors.push('Kode rahasia atau kotak khusus tidak didefinisikan.');
  }

  for (const entry of crossword.entries) {
    if (!/^[A-Z]+$/.test(entry.answer)) {
      errors.push(`Entri ${entry.number}: jawaban bukan huruf kapital A-Z.`);
    }
    if (!DIRECTIONS[entry.direction]) {
      errors.push(`Entri ${entry.number}: arah tidak valid.`);
      continue;
    }
    if (numbers.has(entry.number)) {
      errors.push(`Nomor ${entry.number} digunakan lebih dari satu kali.`);
    }
    numbers.add(entry.number);

    for (const cell of getEntryCells(entry)) {
      const outside =
        cell.row < 0 ||
        cell.col < 0 ||
        cell.row >= crossword.rows ||
        cell.col >= crossword.cols;
      if (outside) {
        errors.push(`Entri ${entry.number}: sel (${cell.row},${cell.col}) di luar grid.`);
        continue;
      }
      const placed = grid[cell.row][cell.col];
      for (const other of placed?.entries ?? []) {
        if (other.letter !== cell.letter) {
          errors.push(
            `Entri ${entry.number} vs ${other.number} di (${cell.row},${cell.col}): ` +
              `'${cell.letter}' bertabrakan dengan '${other.letter}'.`,
          );
        }
      }
    }
  }

  const declared = new Set();
  for (const entry of crossword.entries) {
    for (const cell of getEntryCells(entry)) declared.add(cellKey(cell.row, cell.col));
  }

  for (let row = 0; row < crossword.rows; row += 1) {
    for (let col = 0; col < crossword.cols; col += 1) {
      const occupied = grid[row][col] !== null;
      if (!occupied && declared.has(cellKey(row, col))) {
        errors.push(`Sel (${row},${col}) tidak terisi oleh entri mana pun.`);
      }
    }
  }

  for (const [axis, limit, otherLimit] of [
    ['across', crossword.rows, crossword.cols],
    ['down', crossword.cols, crossword.rows],
  ]) {
    for (let fixed = 0; fixed < limit; fixed += 1) {
      let run = '';
      let start = 0;
      for (let variable = 0; variable <= otherLimit; variable += 1) {
        const row = axis === 'across' ? fixed : variable;
        const col = axis === 'across' ? variable : fixed;
        const cell = row < crossword.rows && col < crossword.cols ? grid[row][col] : null;
        if (cell !== null) {
          if (run === '') start = variable;
          run += cell.entries[0].letter;
        } else if (run.length > 1) {
          const known = crossword.entries.some((entry) => {
            if (entry.direction !== axis) return false;
            const origin = axis === 'across' ? entry.col : entry.row;
            return origin === start && entry.answer === run;
          });
          if (!known) {
            warnings.push(`Deretan ${axis} '${run}' di ${axis === 'across' ? 'baris' : 'kolom'} ${fixed} bukan entri resmi.`);
          }
          run = '';
        } else {
          run = '';
        }
      }
    }
  }

  const codeFromCells = (crossword.specialCells ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((cell) => {
      const placed = grid[cell.row]?.[cell.col];
      if (!placed) {
        errors.push(`Kotak khusus nomor ${cell.order} berada di luar entri.`);
        return '?';
      }
      return placed.entries[0].letter;
    })
    .join('');

  if (codeFromCells !== crossword.secretCode) {
    errors.push(`Kode dari kotak khusus (${codeFromCells}) tidak sama dengan secretCode (${crossword.secretCode}).`);
  }

  const totalCells = declared.size;
  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      entries: crossword.entries.length,
      across: crossword.entries.filter((entry) => entry.direction === 'across').length,
      down: crossword.entries.filter((entry) => entry.direction === 'down').length,
      cells: totalCells,
      secretCode: codeFromCells,
      size: `${crossword.rows}x${crossword.cols}`,
    },
  };
}

export function nextCellPosition(entry, index) {
  const [dr, dc] = DIRECTIONS[entry.direction];
  return { row: entry.row + (index + 1) * dr, col: entry.col + (index + 1) * dc };
}
