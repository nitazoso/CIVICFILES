import { escapeHtml } from '../utils/helpers.js';

export function modalMarkup(id, title, body) {
  return `
    <div class="modal" data-modal="${id}" hidden>
      <div class="modal-backdrop" data-modal-close="${id}"></div>
      <section class="modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <div class="modal-head">
          <h2>${escapeHtml(title)}</h2>
          <button class="btn btn-small" data-modal-close="${id}" type="button">Tutup</button>
        </div>
        <div class="modal-body">${body}</div>
      </section>
    </div>`;
}

export function openModal(root, id) {
  const modal = root.querySelector(`[data-modal="${id}"]`);
  if (modal) modal.hidden = false;
}

export function closeModal(root, id) {
  const modal = root.querySelector(`[data-modal="${id}"]`);
  if (modal) modal.hidden = true;
}
