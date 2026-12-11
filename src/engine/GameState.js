import { readRaw, removeRaw, writeRaw, STORAGE_KEY } from '../utils/storage.js';
import { CASES } from '../data/cases/index.js';

function defaultCaseProgress() {
  return {
    introViewed: false,
    crossword: {
      answers: {},
      checked: false,
      results: [],
      hintsUsed: 0,
      revealed: [],
      wrongEntries: [],
      codeAttempts: 0,
      codeUnlocked: false,
      completedAt: null,
    },
    evidence: { found: [], classification: {}, submitted: false, correctCount: 0, wrongCount: 0 },
    verdict: { answers: {}, submitted: false, correctCount: 0, wrongCount: 0 },
    score: null,
    completedAt: null,
  };
}

function defaultProgress() {
  return Object.fromEntries(CASES.map((item) => [item.id, defaultCaseProgress()]));
}

function mergeCaseProgress(base, saved) {
  return {
    ...base,
    ...(saved ?? {}),
    crossword: { ...base.crossword, ...(saved?.crossword ?? {}) },
    evidence: { ...base.evidence, ...(saved?.evidence ?? {}) },
    verdict: { ...base.verdict, ...(saved?.verdict ?? {}) },
  };
}

export function defaultState() {
  return {
    nickname: '',
    settings: { showHints: true, reducedMotion: false },
    progress: defaultProgress(),
    leaderboard: [],
    history: [],
  };
}

export function loadState() {
  const fallback = defaultState();
  try {
    const raw = readRaw();
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const savedProgress = parsed.progress ?? {};
    const progress = Object.fromEntries(
      CASES.map((item) => [
        item.id,
        mergeCaseProgress(fallback.progress[item.id], savedProgress[item.id]),
      ]),
    );
    return {
      ...fallback,
      ...parsed,
      settings: { ...fallback.settings, ...(parsed.settings ?? {}) },
      progress,
      leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return fallback;
  }
}

export function saveState(state) {
  writeRaw(JSON.stringify(state));
  return state;
}

export function updateState(mutator) {
  const state = loadState();
  const next = mutator(state) ?? state;
  return saveState(next);
}

export function resetState() {
  removeRaw();
  return loadState();
}

export function resetCase(id) {
  return updateState((state) => {
    state.progress[id] = defaultCaseProgress();
    return state;
  });
}

export { STORAGE_KEY };
