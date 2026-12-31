/**
 * Public base path for assets and the router.
 *
 * Local builds default to "/" (http://localhost:5173, http://127.0.0.1:4173).
 * The GitHub Pages build sets VITE_BASE=/Troop122Website/ so every asset,
 * link, and the client router work under the project site's subpath.
 */
const rawBase = typeof __BASE_PATH__ !== 'undefined' ? __BASE_PATH__ : '/';

export const BASE_PATH = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** React Router basename: undefined for "/", otherwise "/Troop122Website". */
export const ROUTER_BASENAME =
  BASE_PATH === '/' ? undefined : BASE_PATH.replace(/\/+$/, '');

/** Prefix a public-folder path (for example "images/bsa-logo.png"). */
export function assetUrl(path: string): string {
  return `${BASE_PATH}${path.replace(/^\/+/, '')}`;
}
