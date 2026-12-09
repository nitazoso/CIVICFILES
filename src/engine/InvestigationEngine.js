import { allEvidenceFound } from './EvidenceEngine.js';

export function collectEvidence(progress, id) {
  progress.evidence.found = [...new Set([...(progress.evidence.found ?? []), id])];
  return progress;
}

export function canAnalyzeCase(caseData, progress) {
  return Boolean(progress.crossword.codeUnlocked) && allEvidenceFound(caseData, progress);
}
