import { escapeHtml } from '../utils/helpers.js';

export function pageShell({ kicker = '', title, subtitle = '', active = '', body = '', wide = false }) {
  return `
    <div class="page ${wide ? 'is-wide' : ''}">
      <header class="page-head">
        <div>
          ${kicker ? `<span class="eyebrow">${escapeHtml(kicker)}</span>` : ''}
          <h1>${escapeHtml(title)}</h1>
          ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ''}
        </div>
        ${active ? `<span class="stamp">${escapeHtml(active)}</span>` : ''}
      </header>
      ${body}
    </div>`;
}

export function stamp(text, tone = '') {
  return `<span class="stamp ${tone}">${escapeHtml(text)}</span>`;
}
