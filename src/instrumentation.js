// Node.js 25+ exposes a broken global `localStorage` object when `--localstorage-file`
// is not configured with a valid path, causing SSR/dev-overlay checks like
// `typeof localStorage !== 'undefined' && localStorage.getItem(...)` to throw.
function removeBrokenServerLocalStorage() {
  if (
    typeof window === 'undefined' &&
    typeof globalThis.localStorage !== 'undefined' &&
    typeof globalThis.localStorage?.getItem !== 'function'
  ) {
    delete globalThis.localStorage;
  }
}

removeBrokenServerLocalStorage();

export function register() {
  removeBrokenServerLocalStorage();
}
