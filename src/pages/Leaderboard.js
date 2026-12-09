import { pageShell, stamp } from '../components/ui.js';
import { navigate } from '../router.js';
import { escapeHtml, qs } from '../utils/helpers.js';
import { formatDate } from '../utils/date.js';

export function render(state) {
  const entries = state.leaderboard;
  return pageShell({
    kicker: 'ARSIP LOKAL // DISIMPAN DI PERANGKAT',
    title: 'Papan peringkat',
    subtitle: 'Hanya 10 skor terbaik yang ditampilkan. Tidak ada sinkronisasi akun atau server.',
    active: 'LOCAL ONLY',
    body: `
      <section class="panel">
        <div class="dossier-head">
          <h2>Rekaman penyelidik</h2>
          ${stamp(`${entries.length} ENTRI`)}
        </div>
        ${
          entries.length === 0
            ? '<p class="empty-state">Belum ada skor. Selesaikan Case 001 untuk mengisi papan ini.</p>'
            : `<div class="table-scroll"><table class="score-table leaderboard-table">
                <thead><tr><th>#</th><th>Penyelidik</th><th>Kasus</th><th>Nilai</th><th>Tanggal</th></tr></thead>
                <tbody>
                  ${entries
                    .slice(0, 10)
                    .map(
                      (entry, index) => `
                    <tr>
                      <td>${index + 1}</td>
                      <td>${escapeHtml(entry.nickname)}</td>
                      <td>${escapeHtml(entry.caseTitle)}</td>
                      <td><strong>${entry.score}</strong> / ${entry.maxScore}</td>
                      <td>${escapeHtml(formatDate(entry.date))}</td>
                    </tr>`,
                    )
                    .join('')}
                </tbody>
              </table></div>`
        }
      </section>
      <div class="page-actions">
        <button class="btn btn-primary" data-action="play" type="button">Mainkan Case 001</button>
        <button class="btn btn-ghost" data-action="home" type="button">Kembali</button>
      </div>`,
  });
}

export function bind() {
  qs('[data-action="play"]')?.addEventListener('click', () => navigate('cases'));
  qs('[data-action="home"]')?.addEventListener('click', () => navigate('home'));
}
