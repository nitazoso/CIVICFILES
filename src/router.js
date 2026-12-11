const listeners = new Set();

export function currentRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  return { path: path || 'home', params: new URLSearchParams(query ?? '') };
}

export function navigate(path) {
  const target = `#/${path.replace(/^\//, '')}`;
  if (window.location.hash === target) {
    listeners.forEach((listener) => listener(currentRoute()));
    return;
  }
  window.location.hash = target;
}

export function onRouteChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function startRouter() {
  if (!window.location.hash) {
    try {
      window.history.replaceState(null, '', '#/home');
    } catch {
      window.location.hash = '#/home';
    }
  }
  window.addEventListener('hashchange', () => {
    listeners.forEach((listener) => listener(currentRoute()));
  });
  listeners.forEach((listener) => listener(currentRoute()));
}
