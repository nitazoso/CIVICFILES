import { escapeHtml } from '../utils/helpers.js';

export function scoreTableMarkup(score) {
  return `
    <table class="score-table">
      <thead><tr><th>Komponen</th><th>Keterangan</th><th>Nilai</th></tr></thead>
      <tbody>
        ${score.breakdown
          .map(
            (item) => `
          <tr><td>${escapeHtml(item.label)}</td><td>${escapeHtml(item.detail)}</td><td class="${item.value < 0 ? 'is-negative' : ''}">${item.value > 0 ? '+' : ''}${item.value}</td></tr>`,
          )
          .join('')}
      </tbody>
      <tfoot><tr><td colspan="2">Total</td><td>${score.total}</td></tr></tfoot>
    </table>`;
}
