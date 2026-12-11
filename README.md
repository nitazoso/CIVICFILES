# Civic Files: The Last Evidence

Game edukasi PPKn SMA berbasis penyelidikan. Versi ini mengikuti `docs/GDD.md` sebagai sumber kebenaran: Vite + HTML/CSS/JavaScript murni, tanpa framework, backend, API berbayar, atau akun. Progres disimpan lokal di `localStorage` dengan kunci `civic-files-v4`.

## Menjalankan

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (base path: `http://localhost:5173/civic-files/`).

## Build dan uji

```bash
npm run validate:crossword
npm run build
npm run preview
```

`validate-crossword.js` memeriksa Case 001–004: batas grid, perpotongan huruf, deretan liar, penomoran entri, dan kesesuaian kotak khusus dengan kode rahasia (`ADIL`, `RAKYAT`, `SATU`, `HUKUM`).

## Skor

Timer dan bonus waktu dihapus dari implementasi. Skor maksimal dihitung dari jumlah entri TTS, bukti, dan vonis tiap kasus.

Case 001 memiliki **12 entri TTS**, sehingga skor maksimalnya **3350**:

- 12 jawaban TTS benar × 100 = 1200
- 12 bukti ditemukan × 50 = 600
- Kode rahasia = 150
- Analisis bukti benar = 200
- 4 vonis benar × 300 = 1200

Case 002–004 memiliki **13 entri TTS**, sehingga skor maksimalnya **3450**:

- 13 jawaban TTS benar × 100 = 1300
- 12 bukti ditemukan × 50 = 600
- Kode rahasia = 150
- Analisis bukti benar = 200
- 4 vonis benar × 300 = 1200

Penalti: `-50` per petunjuk, `-20` per jawaban salah (entri TTS yang pernah salah, klasifikasi bukti salah, opsi vonis salah, percobaan kode gagal). Batas petunjuk 3 ada di `src/config/game-config.js`.

## Deploy ke GitHub Pages

1. Pastikan `vite.config.js` memakai `base: '/civic-files/'` (nama repo `civic-files`).
2. Jalankan `npm run build`, lalu publish folder `dist/`.
3. Opsi cepat: GitHub Actions dengan `actions/upload-pages-artifact` + `actions/deploy-pages`, atau `peaceiris/actions-gh-pages` dengan `publish_dir: ./dist`.
4. Di repo: **Settings → Pages → Source: GitHub Actions** (atau branch yang dipakai deploy).
5. Manifest, service worker, ikon, dan favicon ada di `public/`.

## Struktur singkat

- `docs/GDD.md` — dokumen desain dan aturan main.
- `src/config/game-config.js` — batas petunjuk dan konstanta skor.
- `src/data/cases/case-001.json` sampai `case-004.json` — konten empat kasus aktif; `case-005.json` masih placeholder terkunci.
- `src/data/cases/index.js` — registry kasus aktif dan terkunci.
- `src/engine/` — `CrosswordEngine`, `AnswerValidator`, `SecretCodeEngine`, `InvestigationEngine`, `EvidenceEngine`, `ScoringEngine`, `GameState`.
- `src/components/` — `Navbar`, `CrosswordGrid`, `CluePanel`, `EvidenceCard`, `Modal`, `ScorePanel`, `ui`.
- `src/utils/` — `storage`, `date`, `helpers`.
- `src/pages/` — Home → Name → Cases → Investigation → Crossword → Board → Verdict → Result → Leaderboard → Settings.
- `src/styles/` — `variables`, `main`, `layout`, `components`, `crossword`, `responsive`.
- `scripts/validate-crossword.js` — validator teka-teki.

## Catatan konten

Kasus 001–004 aktif dan memakai materi PPKn Bab 1–2. Case 005 sengaja terkunci ("segera hadir"). Materi ditulis setingkat SMA dan tidak lagi memakai Pasal 28E ayat (3) atau Pasal 28F. Kunci penyimpanan dinaikkan ke `v4`, jadi progres lama akan direset otomatis.
