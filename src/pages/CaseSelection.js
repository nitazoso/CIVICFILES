import { pageShell, stamp } from '../components/ui.js';
import { navigate } from '../router.js';
import { escapeHtml } from '../utils/helpers.js';
import { CASES, LOCKED_CASES, casePath } from '../data/cases/index.js';

export function render(state) {
  return pageShell({
    kicker: 'DAFTAR BERKAS',
    title: 'Pilih kasus',
    subtitle: 'Empat berkas aktif tersedia. Case 005 sedang disiapkan.',
    active: `${CASES.length} / ${CASES.length + LOCKED_CASES.length} TERSEDIA`,
    body: `
      <section class="case-grid">
        ${CASES.map((item) => caseCard(item, state)).join('')}
        ${LOCKED_CASES.map(lockedCard).join('')}
      </section>
      <div class="page-actions"><button class="btn btn-ghost" data-action="back" type="button">Kembali ke beranda</button></div>`,
  });
}

function caseCard(item, state) {
  const progress = state.progress[item.id];
  const done = Boolean(progress?.score);
  const started = Boolean(progress?.introViewed);
  const status = done
    ? stamp('SELESAI', 'is-ok')
    : started
      ? stamp('SEDANG DISELIDIKI')
      : stamp('DAPAT DIBUKA', 'is-ok');
  const action = done ? `data-case-result="${item.id}"` : `data-case-open="${item.id}"`;
  const label = done ? 'Lihat hasil' : started ? 'Lanjutkan berkas' : 'Buka berkas';
  return `
    <article class="case-card is-open">
      <div class="case-card-head">${status}</div>
      <span class="eyebrow">${escapeHtml(item.code)}</span>
      <h2>${escapeHtml(item.title)}</h2>
      <p class="case-title-id">${escapeHtml(item.titleId)}</p>
      <p>${escapeHtml(item.summary)}</p>
      <div class="case-meta"><span>${escapeHtml(item.difficulty)}</span><span>${escapeHtml(item.topic)}</span></div>
      <button class="btn btn-primary" ${action} type="button">${label}</button>
    </article>`;
}

function lockedCard(item) {
  return `
    <article class="case-card is-locked">
      <div class="case-card-head">${stamp('SEGERA HADIR')}</div>
      <span class="eyebrow">${escapeHtml(item.code)}</span>
      <h2>${escapeHtml(item.title)}</h2>
      <p>${escapeHtml(item.topic)}</p>
      <button class="btn btn-ghost" type="button" disabled>Terkunci</button>
    </article>`;
}

export function bind(root) {
  root.querySelectorAll('[data-case-open]').forEach((button) => {
    button.addEventListener('click', () => navigate(casePath('investigation', button.dataset.caseOpen)));
  });
  root.querySelectorAll('[data-case-result]').forEach((button) => {
    button.addEventListener('click', () => navigate(casePath('result', button.dataset.caseResult)));
  });
  root.querySelector('[data-action="back"]')?.addEventListener('click', () => navigate('home'));
}
