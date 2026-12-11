import case001 from './case-001.json';
import case002 from './case-002.json';
import case003 from './case-003.json';
import case004 from './case-004.json';
import case005 from './case-005.json';

export const CASES = [case001, case002, case003, case004];
export const LOCKED_CASES = [case005];
export const DEFAULT_CASE_ID = case001.id;

const ALL_CASES = [...CASES, ...LOCKED_CASES];
export const CASE_MAP = Object.fromEntries(ALL_CASES.map((item) => [item.id, item]));

export function getCase(id) {
  return CASE_MAP[id] ?? null;
}

export function isPlayableCase(id) {
  return CASES.some((item) => item.id === id);
}

export function casePath(path, caseId) {
  return `${path}?case=${encodeURIComponent(caseId)}`;
}
