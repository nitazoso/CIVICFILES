import { pageShell, stamp } from '../components/ui.js';
import { navigate } from '../router.js';
import { computeScore, gradeLabel } from '../engine/ScoringEngine.js';
import { loadState, resetCase, updateState } from '../engine/GameState.js';
import { escapeHtml, qs } from '../utils/helpers.js';
import { scoreTableMarkup } from '../components/ScorePanel.js';
import { formatDate } from '../utils/date.js';
import { casePath } from '../data/cases/index.js';

export function render(state, caseData) {
  const progress = state.progress[caseData.id];
  const score = progress.score ?? finalize(state, caseData);
  return pageShell({
    kicker: `${caseData.code} // LAPORAN HASIL`,
    title: 'Hasil penyelidikan',
    subtitle: `Penyelidik: ${state.nickname || 'Tanpa nama'}`,
    active: stampLabel(score.total, score.maxScore),
    body: `
      <section class="panel result-hero">
        <div>
          <span class="eyebrow">SKOR AKHIR</span>
          <p class="score-number">${score.total}<span> / ${score.maxScore}</span></p>
          <p>${escapeHtml(gradeLabel(score.total, score.maxScore))}</p>
        </div>
        ${stamp('KASUS DITUTUP', score.total / score.maxScore >= 0.65 ? 'is-ok' : '')}
      </section>
      <section class="panel">
        <span class="eyebrow">RINCIAN PENILAIAN</span>
        <h2>Perhitungan skor</h2>
        ${scoreTableMarkup(score)}
      </section>
      <div class="page-actions">
        <button class="btn btn-primary" data-action="leaderboard" type="button">Lihat papan peringkat</button>
        <button class="btn" data-action="replay" type="button">Ulangi kasus ini</button>
        <button class="btn btn-ghost" data-action="home" type="button">Kembali ke beranda</button>
      </div>`,
  });
}

function stampLabel(total, max) {
  const ratio = total / max;
  return ratio >= 0.65 ? 'BERKAS SELESAI' : 'DITINJAU ULANG';
}

function finalize(state, caseData) {
  const progress = state.progress[caseData.id];
  const score = computeScore(caseData, progress);
  const entry = {
    id: `${caseData.id}-${Date.now()}`,
    caseId: caseData.id,
    caseTitle: caseData.title,
    nickname: state.nickname || 'Tanpa nama',
    score: score.total,
    maxScore: score.maxScore,
    grade: gradeLabel(score.total, score.maxScore),
    date: new Date().toISOString(),
  };
  updateState((current) => {
    current.progress[caseData.id].score = score;
    current.progress[caseData.id].completedAt = entry.date;
    current.leaderboard.push(entry);
    current.leaderboard.sort((a, b) => b.score - a.score || new Date(a.date) - new Date(b.date));
    current.leaderboard = current.leaderboard.slice(0, 20);
    current.history.push(entry);
    return current;
  });
  return score;
}

export function bind(root, _state, caseData) {
  qs('[data-action="leaderboard"]', root)?.addEventListener('click', () => navigate('leaderboard'));
  qs('[data-action="home"]', root)?.addEventListener('click', () => navigate('home'));
  qs('[data-action="replay"]', root)?.addEventListener('click', () => {
    resetCase(caseData.id);
    navigate(casePath('investigation', caseData.id));
  });
}

export function lastEntry() {
  return loadState().history.at(-1);
}

export function formatEntryDate(iso) {
  return formatDate(iso);
}
