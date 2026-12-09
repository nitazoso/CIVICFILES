import { pageShell, stamp } from '../components/ui.js';
import { navigate } from '../router.js';
import { escapeHtml } from '../utils/helpers.js';
import caseData from '../data/cases/case-001.json';

const LOCKED = [
  { code: 'CASE 002', title: 'THE MISSING MANDATE', topic: 'Demokrasi, pemilu, kedaulatan rakyat, partisipasi masyarakat' },
  { code: 'CASE 003', title: 'THE DIVIDED NATION', topic: 'Bhinneka Tunggal Ika, toleransi, persatuan, keberagaman' },
  { code: 'CASE 004', title: 'THE BROKEN AUTHORITY', topic: 'Lembaga negara, konstitusi, pembagian kekuasaan, checks and balances' },
  { code: 'CASE 005', title: 'THE FINAL VERDICT', topic: 'Gabungan seluruh materi PPKn SMA' },
];

export function render() {
  return pageShell({
    kicker: 'DAFTAR BERKAS',
    title: 'Pilih kasus',
    subtitle: 'Irisan vertikal v1.0 hanya menyediakan Case 001.',
    active: '1 / 5 TERSEDIA',
    body: `
      <section class="case-grid">
        <article class="case-card is-open">
          <div class="case-card-head">${stamp('DAPAT DIBUKA', 'is-ok')}</div>
          <span class="eyebrow">${escapeHtml(caseData.code)}</span>
          <h2>${escapeHtml(caseData.title)}</h2>
          <p class="case-title-id">${escapeHtml(caseData.titleId)}</p>
          <p>${escapeHtml(caseData.summary)}</p>
          <div class="case-meta"><span>${escapeHtml(caseData.difficulty)}</span><span>${escapeHtml(caseData.topic)}</span></div>
          <button class="btn btn-primary" data-action="open" type="button">Buka berkas</button>
        </article>
        ${LOCKED.map(
          (item) => `
          <article class="case-card is-locked">
            <div class="case-card-head">${stamp('SEGERA HADIR')}</div>
            <span class="eyebrow">${escapeHtml(item.code)}</span>
            <h2>${escapeHtml(item.title)}</h2>
            <p>${escapeHtml(item.topic)}</p>
            <button class="btn btn-ghost" type="button" disabled>Terkunci</button>
          </article>`,
        ).join('')}
      </section>
      <div class="page-actions"><button class="btn btn-ghost" data-action="back" type="button">Kembali ke beranda</button></div>`,
  });
}

export function bind(root) {
  root.querySelector('[data-action="open"]')?.addEventListener('click', () => navigate('investigation'));
  root.querySelector('[data-action="back"]')?.addEventListener('click', () => navigate('home'));
}
