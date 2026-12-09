import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { validateCrossword } from '../src/engine/CrosswordEngine.js';

const here = dirname(fileURLToPath(import.meta.url));
const casePath = resolve(here, '../src/data/cases/case-001.json');
const data = JSON.parse(readFileSync(casePath, 'utf8'));
const result = validateCrossword(data.crossword);

console.log(`Memvalidasi TTS ${data.code}: ${data.title}`);
console.log(
  `Grid ${result.stats.size} | entri ${result.stats.entries} ` +
    `(mendatar ${result.stats.across}, menurun ${result.stats.down}) | sel ${result.stats.cells}`,
);
console.log(`Kode dari kotak khusus: ${result.stats.secretCode}`);

for (const error of result.errors) console.error(`ERROR: ${error}`);
for (const warning of result.warnings) console.warn(`WARN: ${warning}`);

if (!result.ok) {
  console.error(`VALIDASI GAGAL: ${result.errors.length} error.`);
  process.exit(1);
}
if (result.warnings.length > 0) {
  console.warn(`VALIDASI LOLOS dengan ${result.warnings.length} peringatan.`);
} else {
  console.log('VALIDASI LOLOS: semua perpotongan cocok, tidak ada jawaban di luar grid, tanpa deretan liar.');
}
