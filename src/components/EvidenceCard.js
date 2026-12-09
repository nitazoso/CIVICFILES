import { CLASSIFICATIONS } from '../engine/EvidenceEngine.js';
import { escapeHtml } from '../utils/helpers.js';

export function evidenceCard(item, selected, locked, submitted) {
  const isCorrect = submitted && selected === item.classification;
  const isWrong = submitted && selected !== item.classification;
  return `
    <article class="evidence-card ${locked ? 'is-locked' : ''} ${isCorrect ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}"
      data-evidence="${item.id}">
      <div class="evidence-head">
        <span class="evidence-label">${escapeHtml(item.label)}</span>
        <span class="evidence-type">${escapeHtml(item.type)}</span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      ${
        locked
          ? '<p class="locked-note">Terkunci. Masukkan kode rahasia dari kotak khusus TTS untuk membuka dokumen ini.</p>'
          : `<p class="evidence-body">${escapeHtml(item.body)}</p>`
      }
      ${
        submitted
          ? `<div class="evidence-note"><strong>${isCorrect ? 'Tepat' : `Seharusnya: ${classificationLabel(item.classification)}`}</strong> — ${escapeHtml(item.note)}</div>`
          : locked
            ? ''
            : `<div class="classify-row" role="group" aria-label="Klasifikasi ${escapeHtml(item.title)}">
                ${CLASSIFICATIONS.map(
                  (option) => `
                  <button class="chip ${selected === option.id ? 'is-selected' : ''}" type="button"
                    data-classify="${item.id}" data-value="${option.id}" title="${escapeHtml(option.description)}">
                    ${escapeHtml(option.label)}
                  </button>`,
                ).join('')}
              </div>`
      }
    </article>`;
}

export function classificationLabel(id) {
  return CLASSIFICATIONS.find((option) => option.id === id)?.label ?? id;
}
