// The release every download link on the site points at. .github/workflows/follow-release.yml bumps both.
export const VERSION = '0.8.10';
export const RELEASED = '2026-12-06';

const DOWNLOAD = `https://github.com/unisic/unisic/releases/download/v${VERSION}`;

/** A direct link to one file of the current release, named the way the release workflow names it. */
const asset = (name: string) => `${DOWNLOAD}/${name.replaceAll('{v}', VERSION)}`;

export const WINDOWS_SETUP = asset('unisic-{v}-windows-x64-experimental-setup.exe');

/** A screenshot in static/img. Cloudflare keeps /img for 4 hours under its URL, so the version in the query makes a release's reshoot show at once. */
export const shot = (name: string) => `/img/${name}.webp?v=${VERSION}`;
