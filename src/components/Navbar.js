import { escapeHtml } from '../utils/helpers.js';

export function navbarMarkup(state, navItems) {
  return `
    <nav class="topbar">
      <button class="brand" data-route="home" type="button">
        <span class="brand-mark">CF</span>
        <span><strong>CIVIC FILES</strong><small>THE LAST EVIDENCE</small></span>
      </button>
      <div class="topnav">
        ${navItems
          .map(
            (item) =>
              `<button class="nav-link" data-nav="${item.path}" data-route="${item.path}" type="button">${item.label}</button>`,
          )
          .join('')}
      </div>
      <div class="topbar-user">
        <span>${state.nickname ? `Penyelidik: <strong>${escapeHtml(state.nickname)}</strong>` : 'Penyelidik tamu'}</span>
      </div>
    </nav>`;
}
