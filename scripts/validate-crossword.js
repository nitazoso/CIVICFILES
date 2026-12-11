import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { validateCrossword } from '../src/engine/CrosswordEngine.js';

const here = dirname(fileURLToPath(import.meta.url));
const files = ['case-001.json', 'case-002.json', 'case-003.json', 'case-004.json'];
const failures = [];
let warningCount = 0;

for (const file of files) {
  const casePath = resolve(here, '../src/data/cases', file);
  const data = JSON.parse(readFileSync(casePath, 'utf8'));
  const result = validateCrossword(data.crossword);

  console.log(`\nMemvalidasi TTS ${data.code}: ${data.title}`);
  console.log(
    `Grid ${result.stats.size} | entri ${result.stats.entries} ` +
      `(mendatar ${result.stats.across}, menurun ${result.stats.down}) | sel ${result.stats.cells}`,
  );
  console.log(`Kode dari kotak khusus: ${result.stats.secretCode}`);

  for (const error of result.errors) console.error(`ERROR: ${error}`);
  for (const warning of result.warnings) console.warn(`WARN: ${warning}`);

  warningCount += result.warnings.length;
  if (!result.ok) failures.push(`${file}: ${result.errors.length} error`);
}

if (failures.length > 0) {
  console.error(`\nVALIDASI GAGAL: ${failures.join('; ')}.`);
  process.exit(1);
}
if (warningCount > 0) {
  console.warn(`\nVALIDASI LOLOS dengan ${warningCount} peringatan.`);
} else {
  console.log('\nVALIDASI LOLOS: semua perpotongan cocok, tidak ada jawaban di luar grid, tanpa deretan liar.');
}
