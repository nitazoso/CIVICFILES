import { GAME_CONFIG } from '../config/game-config.js';
import { checkAll } from './AnswerValidator.js';

const rules = GAME_CONFIG.scoring;

export function maxScoreForCase(caseData) {
  return (
    caseData.crossword.entries.length * rules.crosswordCorrect +
    caseData.evidence.length * rules.evidenceFound +
    rules.codeSolved +
    rules.analysisCorrect +
    caseData.verdict.questions.length * rules.verdictCorrect
  );
}

export function computeScore(caseData, progress) {
  const crossword = progress.crossword;
  const evidence = progress.evidence;
  const verdict = progress.verdict;
  const answerResults = crossword.results?.length
    ? crossword.results
    : checkAll(caseData.crossword, crossword.answers ?? {});
  const correctEntries = answerResults.filter((result) => result.correct).length;
  const foundEvidence = new Set(evidence.found ?? []).size;
  const analysisComplete =
    evidence.submitted && evidence.correctCount === caseData.evidence.length;
  const verdictCorrect = verdict.correctCount ?? 0;
  const wrongAnswers =
    (crossword.wrongEntries ?? []).length +
    (evidence.wrongCount ?? 0) +
    (verdict.wrongCount ?? 0) +
    (crossword.codeAttempts ?? 0);
  const hintsUsed = crossword.hintsUsed ?? 0;

  const breakdown = [
    {
      label: 'Jawaban TTS benar',
      detail: `${correctEntries}/${caseData.crossword.entries.length} jawaban benar`,
      value: correctEntries * rules.crosswordCorrect,
    },
    {
      label: 'Menemukan bukti',
      detail: `${foundEvidence}/${caseData.evidence.length} berkas ditemukan`,
      value: foundEvidence * rules.evidenceFound,
    },
    {
      label: 'Memecahkan kode rahasia',
      detail: crossword.codeUnlocked ? 'berhasil dibuka' : 'belum dibuka',
      value: crossword.codeUnlocked ? rules.codeSolved : 0,
    },
    {
      label: 'Analisis kasus benar',
      detail: analysisComplete ? 'semua klasifikasi tepat' : 'analisis belum tepat',
      value: analysisComplete ? rules.analysisCorrect : 0,
    },
    {
      label: 'Final verdict benar',
      detail: `${verdictCorrect}/${caseData.verdict.questions.length} pertanyaan benar`,
      value: verdictCorrect * rules.verdictCorrect,
    },
    {
      label: 'Menggunakan petunjuk',
      detail: `${hintsUsed} petunjuk`,
      value: -hintsUsed * rules.hintPenalty,
    },
    {
      label: 'Jawaban salah',
      detail: `${wrongAnswers} jawaban salah`,
      value: -wrongAnswers * rules.wrongAnswerPenalty,
    },
  ];

  const total = Math.max(0, breakdown.reduce((sum, item) => sum + item.value, 0));
  return { breakdown, total, maxScore: maxScoreForCase(caseData) };
}

export function gradeLabel(total, maxScore) {
  const ratio = total / maxScore;
  if (ratio >= 0.85) return 'Penyelidik Teladan';
  if (ratio >= 0.65) return 'Penyelidik Andal';
  if (ratio >= 0.4) return 'Penyelidik Pemula';
  return 'Perlu Meninjau Kembali Berkas';
}
