import { pageShell } from '../components/ui.js';
import { evidenceCard } from '../components/EvidenceCard.js';
import { navigate } from '../router.js';
import { loadState, updateState } from '../engine/GameState.js';
import { CLASSIFICATIONS, allEvidenceFound } from '../engine/EvidenceEngine.js';
import { delegate, escapeHtml, qs } from '../utils/helpers.js';
import { casePath } from '../data/cases/index.js';

export function render(state, caseData) {
  const progress = state.progress[caseData.id];
  return pageShell({
    kicker: `${caseData.code} // TAHAP 4 // EVIDENCE ANALYSIS`,
    title: 'Papan bukti',
    subtitle: 'Analisis bukti: hubungkan berkas yang terkumpul dan bedakan fakta, opini, dugaan, serta informasi yang tidak relevan.',
    active: 'TAHAP 4',
    wide: true,
    body: `
      <section class="panel analysis-intro">
        <span class="eyebrow">FASE EVIDENCE ANALYSIS</span>
        <h2>Analisis kasus</h2>
        <p>Setiap berkas yang dikumpulkan harus diklasifikasikan. Klasifikasi yang tepat membuka jalan menuju vonis akhir.</p>
      </section>
      <section class="panel legend">
        <span class="eyebrow">PETUNJUK KLASIFIKASI</span>
        <div class="legend-grid">
          ${CLASSIFICATIONS.map(
            (option) => `
            <div><strong>${escapeHtml(option.label)}</strong><span>${escapeHtml(option.description)}</span></div>`,
          ).join('')}
        </div>
      </section>
      <div class="evidence-grid" data-evidence-grid>${cards(state, caseData)}</div>
      <div class="submit-bar">
        <span data-board-status>${statusText(progress, caseData)}</span>
        <div class="page-actions">
          <button class="btn btn-ghost" data-action="back" type="button">Kembali ke TTS</button>
          <button class="btn btn-primary" data-action="submit" type="button">Kirim klasifikasi</button>
          <button class="btn btn-primary" data-action="next" type="button" ${progress.evidence.submitted ? '' : 'disabled'}>Berikan vonis akhir</button>
        </div>
      </div>`,
  });
}

function statusText(progress, caseData) {
  if (progress.evidence.submitted) {
    return `Analisis selesai: ${progress.evidence.correctCount}/${caseData.evidence.length} tepat.`;
  }
  const filled = Object.keys(progress.evidence.classification).length;
  const found = new Set(progress.evidence.found ?? []).size;
  return `${filled}/${caseData.evidence.length} berkas dianalisis · ${found}/${caseData.evidence.length} berkas terkumpul.`;
}

function cards(state, caseData) {
  const progress = state.progress[caseData.id];
  return caseData.evidence
    .map((item) => {
      const locked = Boolean(item.lockedByCode) && !progress.crossword.codeUnlocked;
      return evidenceCard(
        item,
        progress.evidence.classification[item.id],
        locked,
        progress.evidence.submitted,
      );
    })
    .join('');
}

export function bind(root, _state, caseData) {
  const grid = qs('[data-evidence-grid]', root);
  const status = qs('[data-board-status]', root);
  const next = qs('[data-action="next"]', root);

  delegate(grid, '[data-classify]', 'click', (_event, button) => {
    updateState((state) => {
      const progress = state.progress[caseData.id];
      if (progress.evidence.submitted) return state;
      progress.evidence.classification[button.dataset.classify] = button.dataset.value;
      return state;
    });
    const state = { progress: { [caseData.id]: readProgress(caseData) } };
    grid.innerHTML = cards(state, caseData);
    status.textContent = statusText(state.progress[caseData.id], caseData);
  });

  qs('[data-action="submit"]', root)?.addEventListener('click', () => {
    updateState((state) => {
      const progress = state.progress[caseData.id];
      const complete =
        allEvidenceFound(caseData, progress) &&
        caseData.evidence.every((item) => Boolean(progress.evidence.classification[item.id]));
      progress.evidence.correctCount = caseData.evidence.filter(
        (item) => progress.evidence.classification[item.id] === item.classification,
      ).length;
      progress.evidence.wrongCount = caseData.evidence.length - progress.evidence.correctCount;
      progress.evidence.submitted = complete;
      return state;
    });
    const progress = readProgress(caseData);
    grid.innerHTML = cards({ progress: { [caseData.id]: progress } }, caseData);
    status.textContent = progress.evidence.submitted
      ? statusText(progress, caseData)
      : 'Kumpulkan semua berkas dan lengkapi klasifikasi sebelum mengirim.';
    next.disabled = !progress.evidence.submitted;
  });

  qs('[data-action="back"]', root)?.addEventListener('click', () =>
    navigate(casePath('crossword', caseData.id)),
  );
  next?.addEventListener('click', () => navigate(casePath('verdict', caseData.id)));
}

function readProgress(caseData) {
  return loadState().progress[caseData.id];
}
