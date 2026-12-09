export const CLASSIFICATIONS = Object.freeze([
  { id: 'fact', label: 'Fakta', description: 'Dapat dibuktikan kebenarannya' },
  { id: 'opinion', label: 'Opini', description: 'Penilaian atau perasaan pribadi' },
  { id: 'speculation', label: 'Dugaan', description: 'Tebakan tanpa bukti kuat' },
  { id: 'irrelevant', label: 'Tidak relevan', description: 'Tidak berkaitan dengan perkara' },
]);

export function foundEvidence(progress) {
  return new Set(progress.evidence?.found ?? []);
}

export function allEvidenceFound(caseData, progress) {
  const found = foundEvidence(progress);
  return caseData.evidence.every((item) => found.has(item.id));
}

export function evaluateAnalysis(caseData, progress) {
  const correctCount = caseData.evidence.filter(
    (item) => progress.evidence?.classification?.[item.id] === item.classification,
  ).length;
  return {
    correctCount,
    wrongCount: caseData.evidence.length - correctCount,
    complete: allEvidenceFound(caseData, progress) && correctCount === caseData.evidence.length,
  };
}
