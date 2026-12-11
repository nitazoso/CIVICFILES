import { pageShell } from '../components/ui.js';
import { navigate } from '../router.js';
import { loadState, updateState } from '../engine/GameState.js';
import { delegate, escapeHtml, qs } from '../utils/helpers.js';
import { casePath } from '../data/cases/index.js';

export function render(state, caseData) {
  const progress = state.progress[caseData.id];
  const submitted = progress.verdict.submitted;
  const { verdict } = caseData;
  const material = verdict.material;
  return pageShell({
    kicker: `${caseData.code} // TAHAP 5 // FINAL VERDICT`,
    title: 'Vonis akhir',
    subtitle: verdict.instruction,
    active: 'TAHAP 5',
    wide: true,
    body: `
      <div class="verdict-layout">
        <section class="panel verdict-questions">
          ${verdict.questions
            .map(
              (question, questionIndex) => `
            <article class="question" data-question="${question.id}">
              <span class="eyebrow">PERTANYAAN ${questionIndex + 1}</span>
              <h2>${escapeHtml(question.question)}</h2>
              <div class="options" role="group" aria-label="${escapeHtml(question.question)}">
                ${question.options
                  .map(
                    (option, optionIndex) => `
                    <button class="option ${progress.verdict.answers[question.id] === optionIndex ? 'is-selected' : ''} ${
                      submitted && optionIndex === question.correct ? 'is-correct' : ''
                    } ${
                      submitted && progress.verdict.answers[question.id] === optionIndex && optionIndex !== question.correct
                        ? 'is-wrong'
                        : ''
                    }" type="button" data-answer="${question.id}" data-index="${optionIndex}" ${submitted ? 'disabled' : ''}>
                      <span class="option-key">${String.fromCharCode(65 + optionIndex)}</span>
                      <span>${escapeHtml(option)}</span>
                    </button>`,
                  )
                  .join('')}
              </div>
              ${
                submitted
                  ? `<p class="answer-note">${escapeHtml(question.explanation)}</p>`
                  : ''
              }
            </article>`,
            )
            .join('')}
          <div class="page-actions">
            <button class="btn btn-ghost" data-action="back" type="button">Kembali ke papan bukti</button>
            ${submitted ? '' : '<button class="btn btn-primary" data-action="submit" type="button">Kirim vonis</button>'}
            ${submitted ? '<button class="btn btn-primary" data-action="next" type="button">Lihat hasil</button>' : ''}
          </div>
          <p class="feedback is-bad" data-error hidden></p>
        </section>
        <aside class="panel material-panel ${submitted ? 'is-visible' : ''}">
          <span class="eyebrow">PEMBAHASAN MATERI PPKn</span>
          <h2>${escapeHtml(material.title)}</h2>
          ${
            submitted
              ? `${material.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
                 <h3>Catatan pembuktian</h3>
                 <ul>${material.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>`
              : '<p class="locked-note">Pembahasan terbuka setelah vonis dikirim.</p>'
          }
        </aside>
      </div>`,
  });
}

export function bind(root, _state, caseData) {
  delegate(root, '[data-answer]', 'click', (_event, button) => {
    updateState((state) => {
      const progress = state.progress[caseData.id];
      if (progress.verdict.submitted) return state;
      progress.verdict.answers[button.dataset.answer] = Number(button.dataset.index);
      return state;
    });
    qsaRebind(root, button);
  });

  qs('[data-action="submit"]', root)?.addEventListener('click', () => {
    const state = loadState();
    const progress = state.progress[caseData.id];
    const answered = caseData.verdict.questions.every(
      (question) => progress.verdict.answers[question.id] !== undefined,
    );
    if (!answered) {
      const error = qs('[data-error]', root);
      error.textContent = `Jawab semua ${caseData.verdict.questions.length} pertanyaan terlebih dahulu.`;
      error.hidden = false;
      return;
    }
    updateState((current) => {
      const target = current.progress[caseData.id];
      target.verdict.correctCount = caseData.verdict.questions.filter(
        (question) => target.verdict.answers[question.id] === question.correct,
      ).length;
      target.verdict.wrongCount = caseData.verdict.questions.length - target.verdict.correctCount;
      target.verdict.submitted = true;
      return current;
    });
    navigate(casePath('verdict', caseData.id));
  });

  qs('[data-action="next"]', root)?.addEventListener('click', () =>
    navigate(casePath('result', caseData.id)),
  );
  qs('[data-action="back"]', root)?.addEventListener('click', () =>
    navigate(casePath('board', caseData.id)),
  );
}

function qsaRebind(root, button) {
  const group = button.closest('.options');
  group.querySelectorAll('.option').forEach((option) => option.classList.remove('is-selected'));
  button.classList.add('is-selected');
}
