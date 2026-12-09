import { pageShell } from '../components/ui.js';
import { navigate } from '../router.js';
import { loadState, resetState, updateState } from '../engine/GameState.js';
import { qs } from '../utils/helpers.js';
import { GAME_CONFIG } from '../config/game-config.js';

export function render(state) {
  const settings = state.settings;
  return pageShell({
    kicker: 'PENGATURAN LOKAL',
    title: 'Pengaturan',
    subtitle: 'Semua pilihan disimpan pada browser ini.',
    active: 'PREFERENCES',
    body: `
      <section class="panel settings-panel">
        <label class="setting-row">
          <span><strong>Tampilkan petunjuk</strong><small>Menampilkan ${GAME_CONFIG.hintLimit} petunjuk terbatas di ruang TTS.</small></span>
          <input type="checkbox" data-setting="showHints" ${settings.showHints ? 'checked' : ''} />
        </label>
        <label class="setting-row">
          <span><strong>Kurangi animasi</strong><small>Mematikan efek visual berlebih.</small></span>
          <input type="checkbox" data-setting="reducedMotion" ${settings.reducedMotion ? 'checked' : ''} />
        </label>
        <div class="danger-zone">
          <div><strong>Hapus seluruh data lokal</strong><small>Nickname, progres, riwayat, skor, dan pengaturan akan dihapus.</small></div>
          <button class="btn btn-danger" data-action="reset" type="button">Hapus data</button>
        </div>
        <p class="feedback is-ok" data-status hidden></p>
      </section>
      <div class="page-actions"><button class="btn btn-ghost" data-action="back" type="button">Kembali</button></div>`,
  });
}

export function bind(root) {
  root.querySelectorAll('[data-setting]').forEach((input) => {
    input.addEventListener('change', () => {
      updateState((state) => {
        state.settings[input.dataset.setting] = input.checked;
        return state;
      });
      document.body.classList.toggle('reduced-motion', loadState().settings.reducedMotion);
      showStatus(root, 'Pengaturan tersimpan.');
    });
  });
  qs('[data-action="reset"]', root)?.addEventListener('click', () => {
    resetState();
    showStatus(root, 'Data lokal dihapus. Nickname perlu diisi ulang.');
  });
  qs('[data-action="back"]', root)?.addEventListener('click', () => navigate('home'));
}

function showStatus(root, message) {
  const status = qs('[data-status]', root);
  status.textContent = message;
  status.hidden = false;
}
