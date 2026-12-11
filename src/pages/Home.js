import { pageShell } from '../components/ui.js';
import { navigate } from '../router.js';
import { escapeHtml } from '../utils/helpers.js';
import { CASES } from '../data/cases/index.js';

export function render(state) {
  const nickname = state.nickname ? `, ${escapeHtml(state.nickname)}` : '';
  const canContinue = CASES.some((item) => state.progress[item.id]?.introViewed);
  return pageShell({
    kicker: 'ARSIP KASUS CIVIC // PPKn SMA',
    title: 'CIVIC FILES: THE LAST EVIDENCE',
    subtitle: 'Baca berkas, pecahkan kode, dan tetapkan vonis atas dasar bukti.',
    active: 'PROTOKOL v1.0',
    body: `
      <section class="hero panel">
        <div>
          <span class="eyebrow">SELAMAT DATANG${nickname ? ` ${nickname}` : ''}</span>
          <h2>Empat berkas menunggu. Satu kebenaran harus ditemukan.</h2>
          <p>Setiap kasus menguji kemampuanmu membedakan fakta, opini, dugaan, dan informasi yang tidak relevan—lalu mengaitkannya dengan hak dan kewajiban warga negara.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-action="start" type="button">${canContinue ? 'Lanjutkan penyelidikan' : 'Mulai penyelidikan'}</button>
            <button class="btn" data-action="leaderboard" type="button">Papan peringkat</button>
            <button class="btn btn-ghost" data-action="settings" type="button">Pengaturan</button>
          </div>
        </div>
        <div class="file-stack" aria-hidden="true">
          <div class="file-sheet"><span>CASE 001–004</span><strong>ARSIP CIVIC</strong><i></i><i></i><i></i></div>
          <div class="file-sheet file-sheet-2"><span>LAMPIRAN</span><strong>KODE: ••••</strong></div>
        </div>
      </section>
      <section class="feature-grid">
        <article class="panel feature"><span class="feature-no">01</span><h3>Selidiki</h3><p>Telusuri kronologi dan bukti yang tersedia di ruang penyelidikan.</p></article>
        <article class="panel feature"><span class="feature-no">02</span><h3>Pecahkan</h3><p>Isi teka-teki silang untuk membuka kode rahasia dan dokumen tersita.</p></article>
        <article class="panel feature"><span class="feature-no">03</span><h3>Vonis</h3><p>Klasifikasikan bukti, jawab pertanyaan PPKn, dan baca pembahasannya.</p></article>
      </section>`,
  });
}

export function bind(root, state) {
  root.querySelector('[data-action="start"]')?.addEventListener('click', () => {
    navigate(state.nickname ? 'cases' : 'name');
  });
  root.querySelector('[data-action="leaderboard"]')?.addEventListener('click', () => navigate('leaderboard'));
  root.querySelector('[data-action="settings"]')?.addEventListener('click', () => navigate('settings'));
}
