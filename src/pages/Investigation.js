import { pageShell, stamp } from '../components/ui.js';
import { navigate } from '../router.js';
import { loadState, updateState } from '../engine/GameState.js';
import { collectEvidence } from '../engine/InvestigationEngine.js';
import { foundEvidence } from '../engine/EvidenceEngine.js';
import { closeModal, modalMarkup, openModal } from '../components/Modal.js';
import { delegate, escapeHtml, qs } from '../utils/helpers.js';
import { casePath } from '../data/cases/index.js';

export function render(state, caseData) {
  const progress = state.progress[caseData.id];
  const unlocked = progress.crossword.codeUnlocked;
  return pageShell({
    kicker: `${caseData.code} // TAHAP 1 // INVESTIGATION + EVIDENCE COLLECTION`,
    title: caseData.title,
    subtitle: caseData.titleId,
    active: 'TAHAP 1',
    wide: true,
    body: `
      <section class="panel dossier">
        <div class="dossier-head">
          <div>
            <span class="eyebrow">RINGKASAN BERKAS</span>
            <h2>Latar perkara</h2>
          </div>
          ${stamp('RAHASIA')}
        </div>
        ${caseData.brief.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </section>
      <div class="two-col">
        <section class="panel">
          <span class="eyebrow">KRONOLOGI</span>
          <h2>Urutan kejadian</h2>
          <ol class="timeline">
            ${caseData.chronology
              .map(
                (event) => `
              <li><time>${escapeHtml(event.time)}</time><span>${escapeHtml(event.event)}</span></li>`,
              )
              .join('')}
          </ol>
        </section>
        <section class="panel">
          <span class="eyebrow">INVENTARIS BUKTI</span>
          <h2>Kumpulkan berkas</h2>
          <p class="field-help" data-found-count>${foundCount(state, caseData)} berkas terkumpul dari ${caseData.evidence.length} berkas.</p>
          <ul class="inventory">
            ${caseData.evidence
              .map(
                (item) => {
                  const locked = Boolean(item.lockedByCode) && !unlocked;
                  const found = progress.evidence.found.includes(item.id);
                  return `
              <li>
                <span class="inv-label">${escapeHtml(item.label)}</span>
                <span>${escapeHtml(item.title)}</span>
                ${locked ? '<span class="inv-lock">TERKUNCI</span>' : ''}
                <button class="btn btn-small btn-ghost" data-read="${item.id}" type="button" ${locked ? 'disabled' : ''}>Baca</button>
                <button class="btn btn-small" data-collect="${item.id}" type="button" ${locked || found ? 'disabled' : ''}>
                  ${found ? 'Terkumpul' : locked ? 'Terkunci' : 'Kumpulkan'}
                </button>
              </li>`;
                },
              )
              .join('')}
          </ul>
          <p class="field-help">Satu dokumen terbuka setelah kode rahasia TTS dimasukkan. Kumpulkan semua berkas sebelum menganalisisnya.</p>
        </section>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" data-action="back" type="button">Daftar kasus</button>
        <button class="btn btn-primary" data-action="next" type="button">Lanjut ke ruang TTS</button>
      </div>
      ${modalMarkup('evidence-read', 'Isi berkas', '<p class="modal-text" data-modal-body></p>')}`,
  });
}

function foundCount(state, caseData) {
  return foundEvidence(state.progress[caseData.id]).size;
}

export function bind(root, _state, caseData) {
  delegate(root, '[data-read]', 'click', (_event, button) => {
    const item = caseData.evidence.find((evidence) => evidence.id === button.dataset.read);
    const body = qs('[data-modal-body]', root);
    if (body) body.textContent = item?.body ?? '';
    openModal(root, 'evidence-read');
  });
  delegate(root, '[data-modal-close]', 'click', () => closeModal(root, 'evidence-read'));
  delegate(root, '[data-collect]', 'click', (_event, button) => {
    updateState((state) => {
      collectEvidence(state.progress[caseData.id], button.dataset.collect);
      return state;
    });
    button.textContent = 'Terkumpul';
    button.disabled = true;
    const status = qs('[data-found-count]', root);
    if (status) {
      status.textContent = `${foundCount(loadState(), caseData)} berkas terkumpul dari ${caseData.evidence.length} berkas.`;
    }
  });
  qs('[data-action="next"]', root)?.addEventListener('click', () => {
    updateState((state) => {
      state.progress[caseData.id].introViewed = true;
      return state;
    });
    navigate(casePath('crossword', caseData.id));
  });
  qs('[data-action="back"]', root)?.addEventListener('click', () => navigate('cases'));
}
