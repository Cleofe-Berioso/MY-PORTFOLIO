/** Old standalone pages now live as sections on the home page. */
export const LEGACY_SECTIONS: Record<string, string> = {
  '/about': 'about',
  '/education': 'about',
  '/projects': 'work',
  '/skills': 'skills',
  '/contact': 'contact',
};

export interface Location {
  path: string;
  hash: string;
}

export function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

/** Splits "/path#hash" and maps legacy page paths onto home sections. */
export function resolve(to: string): Location {
  const [rawPath, rawHash = ''] = to.split('#');
  const path = normalizePath(rawPath || '/');
  const legacy = LEGACY_SECTIONS[path];
  if (legacy) return { path: '/', hash: legacy };
  return { path, hash: rawHash };
}

export function toUrl({ path, hash }: Location): string {
  return hash ? `${path}#${hash}` : path;
}

export function scrollToSection(id: string, smooth: boolean) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView?.({ behavior: smooth && !reduce ? 'smooth' : 'auto', block: 'start' });
  return true;
}
