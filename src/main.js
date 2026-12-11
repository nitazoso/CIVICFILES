import './styles/main.css';
import { loadState } from './engine/GameState.js';
import { currentRoute, navigate, onRouteChange, startRouter } from './router.js';
import { delegate, setHeaderActive } from './utils/helpers.js';
import * as home from './pages/Home.js';
import * as nameEntry from './pages/NameEntry.js';
import * as caseSelection from './pages/CaseSelection.js';
import * as investigation from './pages/Investigation.js';
import * as crosswordRoom from './pages/Crossword.js';
import * as evidenceBoard from './pages/EvidenceBoard.js';
import * as verdict from './pages/FinalVerdict.js';
import * as result from './pages/Result.js';
import * as leaderboard from './pages/Leaderboard.js';
import * as settings from './pages/Settings.js';
import { DEFAULT_CASE_ID, casePath, getCase, isPlayableCase } from './data/cases/index.js';
import { canAnalyzeCase } from './engine/InvestigationEngine.js';
import { navbarMarkup } from './components/Navbar.js';

const routes = {
  home,
  name: nameEntry,
  cases: caseSelection,
  investigation,
  crossword: crosswordRoom,
  board: evidenceBoard,
  verdict,
  result,
  leaderboard,
  settings,
};

const navItems = [
  { path: 'home', label: 'Beranda' },
  { path: 'cases', label: 'Kasus' },
  { path: 'leaderboard', label: 'Peringkat' },
  { path: 'settings', label: 'Pengaturan' },
];

let cleanup = null;

function caseFromRoute(params) {
  const id = params.get('case') || DEFAULT_CASE_ID;
  return isPlayableCase(id) ? getCase(id) : null;
}

function canEnter(path, state, caseData) {
  if (path === 'home' || path === 'name' || path === 'leaderboard' || path === 'settings') return true;
  if (!state.nickname) return false;
  if (path === 'cases') return true;
  if (!caseData) return false;
  const progress = state.progress[caseData.id];
  if (!progress) return false;
  if (path === 'investigation') return true;
  if (path === 'crossword') return progress.introViewed;
  if (path === 'board') return canAnalyzeCase(caseData, progress);
  if (path === 'verdict') return progress.evidence.submitted;
  if (path === 'result') return progress.verdict.submitted;
  return false;
}

function fallbackFor(path, state, caseData) {
  if (!state.nickname) return 'name';
  if (!caseData) return 'cases';
  const progress = state.progress[caseData.id];
  if (path === 'crossword') return casePath('investigation', caseData.id);
  if (path === 'board') {
    return casePath(progress.crossword.codeUnlocked ? 'investigation' : 'crossword', caseData.id);
  }
  if (path === 'verdict' || path === 'result') return casePath('board', caseData.id);
  return 'cases';
}

function shell(state) {
  return `
    <div class="app-shell">
      ${navbarMarkup(state, navItems)}
      <main id="page-root"></main>
      <footer class="footer">Civic Files v1.0 · Data tersimpan lokal · Konten PPKn SMA</footer>
    </div>`;
}

function renderApp() {
  const { path, params } = currentRoute();
  if (!routes[path]) {
    navigate('home');
    return;
  }
  const state = loadState();
  const caseData = caseFromRoute(params);
  if (!canEnter(path, state, caseData)) {
    navigate(fallbackFor(path, state, caseData));
    return;
  }
  if (cleanup) cleanup();
  cleanup = null;

  const app = document.getElementById('app');
  app.innerHTML = shell(state);
  const pageRoot = document.getElementById('page-root');
  pageRoot.innerHTML = routes[path].render(state, caseData);
  const maybeCleanup = routes[path].bind?.(pageRoot, state, caseData);
  if (typeof maybeCleanup === 'function') cleanup = maybeCleanup;
  document.body.classList.toggle('reduced-motion', state.settings.reducedMotion);
  setHeaderActive(path);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

delegate(document, '[data-route]', 'click', (_event, target) => navigate(target.dataset.route));
onRouteChange(renderApp);
startRouter();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
