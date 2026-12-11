import { pageShell } from '../components/ui.js';
import { createCrossword } from '../components/CrosswordGrid.js';
import { navigate } from '../router.js';
import { loadState, updateState } from '../engine/GameState.js';
import { allEvidenceFound } from '../engine/EvidenceEngine.js';
import { qs } from '../utils/helpers.js';
import { casePath } from '../data/cases/index.js';

export function render(state, caseData) {
  const progress = state.progress[caseData.id];
  const unlocked = progress.crossword.codeUnlocked;
  const allFound = allEvidenceFound(caseData, progress);
  return pageShell({
    kicker: `${caseData.code} // TAHAP 2 // CROSSWORD + SECRET CODE`,
    title: 'Ruang teka-teki',
    subtitle: 'Jawaban yang benar mengisi kotak khusus dan membuka dokumen tersita.',
    active: 'TAHAP 2',
    wide: true,
    body: `
      <div data-crossword-root></div>
      <div class="page-actions">
        <button class="btn btn-ghost" data-action="back" type="button">Kembali ke penyelidikan</button>
        <span class="status-note" data-code-status>${statusText(unlocked, allFound)}</span>
        <button class="btn btn-primary" data-action="next" type="button" ${unlocked ? '' : 'disabled'}>${allFound ? 'Lanjut ke papan bukti' : 'Kumpulkan berkas'}</button>
      </div>`,
  });
}

function statusText(unlocked, allFound) {
  if (!unlocked) return 'Kode rahasia belum dibuka.';
  return allFound ? 'Semua berkas sudah terkumpul.' : 'Dokumen tersita sudah dibuka. Kumpulkan berkasnya di ruang penyelidikan.';
}

export function bind(root, state, caseData) {
  const next = qs('[data-action="next"]', root);
  qs('[data-action="back"]', root)?.addEventListener('click', () =>
    navigate(casePath('investigation', caseData.id)),
  );
  next?.addEventListener('click', () => {
    const progress = loadState().progress[caseData.id];
    const allFound = allEvidenceFound(caseData, progress);
    navigate(casePath(allFound ? 'board' : 'investigation', caseData.id));
  });

  return createCrossword(qs('[data-crossword-root]', root), caseData, state, (patch) => {
    updateState((current) => {
      Object.assign(current.progress[caseData.id].crossword, patch);
      return current;
    });
    const status = qs('[data-code-status]', root);
    if (patch.codeUnlocked !== undefined && status) {
      const progress = loadState().progress[caseData.id];
      const allFound = allEvidenceFound(caseData, progress);
      status.textContent = statusText(patch.codeUnlocked, allFound);
      if (next) {
        next.disabled = !patch.codeUnlocked;
        next.textContent = allFound ? 'Lanjut ke papan bukti' : 'Kumpulkan berkas';
      }
    }
  });
}
