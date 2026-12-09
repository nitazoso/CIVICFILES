import { pageShell } from '../components/ui.js';
import { navigate } from '../router.js';
import { updateState } from '../engine/GameState.js';
import { qs } from '../utils/helpers.js';

export function render(state) {
  return pageShell({
    kicker: 'PENDAFTARAN PENYELIDIK',
    title: 'Identitas penyelidik',
    subtitle: 'Nickname disimpan hanya di perangkat ini. Tidak ada akun atau server.',
    active: 'FORM 01',
    body: `
      <section class="panel form-panel">
        <label class="field-label" for="nickname">Nama panggilan</label>
        <input id="nickname" class="text-input" maxlength="16" placeholder="Mis. Detektif Arka"
          value="${state.nickname ? state.nickname.replace(/"/g, '&quot;') : ''}" autocomplete="off" />
        <p class="field-help">3–16 karakter. Bisa berisi huruf, angka, spasi, titik, dan garis bawah.</p>
        <p class="feedback is-bad" data-error hidden></p>
        <div class="form-actions">
          <button class="btn btn-primary" data-action="save" type="button">Simpan dan lanjut</button>
          <button class="btn btn-ghost" data-action="back" type="button">Kembali</button>
        </div>
      </section>`,
  });
}

export function bind(root) {
  const input = qs('#nickname', root);
  const error = qs('[data-error]', root);
  qs('[data-action="save"]', root)?.addEventListener('click', () => {
    const value = input.value.trim();
    if (!/^[\w .]{3,16}$/.test(value)) {
      error.textContent = 'Gunakan 3–16 karakter: huruf, angka, spasi, titik, atau garis bawah.';
      error.hidden = false;
      input.focus();
      return;
    }
    updateState((state) => {
      state.nickname = value;
      return state;
    });
    navigate('cases');
  });
  qs('[data-action="back"]', root)?.addEventListener('click', () => navigate('home'));
  input?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') qs('[data-action="save"]', root)?.click();
  });
}
