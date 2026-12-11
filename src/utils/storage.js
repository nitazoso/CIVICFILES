export const STORAGE_KEY = 'civic-files-v4';

export function readRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeRaw(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    return;
  }
}

export function removeRaw() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}
