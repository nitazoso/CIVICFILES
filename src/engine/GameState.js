import { readRaw, removeRaw, writeRaw, STORAGE_KEY } from '../utils/storage.js';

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

export function defaultState() {
  return {
    nickname: '',
    settings: { showHints: true, reducedMotion: false },
    progress: {
      'case-001': defaultCaseProgress(),
    },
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
    return {
      ...fallback,
      ...parsed,
      settings: { ...fallback.settings, ...(parsed.settings ?? {}) },
      progress: {
        ...fallback.progress,
        ...(parsed.progress ?? {}),
        'case-001': {
          ...fallback.progress['case-001'],
          ...(parsed.progress?.['case-001'] ?? {}),
        },
      },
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
