// The newest release, shown in the hero. .github/workflows/follow-release.yml bumps both.
export const VERSION = '0.8.10';
export const RELEASED = '2026-12-06';

/** The Microsoft Store listing. It does not follow VERSION: the Store serves its own latest. */
export const MS_STORE = 'https://apps.microsoft.com/detail/9P0CQJRCG99P';

/** A screenshot in static/img. Cloudflare keeps /img for 4 hours under its URL, so the version in the query makes a release's reshoot show at once. */
export const shot = (name: string) => `/img/${name}.webp?v=${VERSION}`;
