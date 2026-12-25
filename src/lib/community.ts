import featured from './featured.json';

/* The gallery lives in its own repository so every Unisic app reads the same themes. It is fetched in the
   browser, not at build time: a theme merged there shows up here without a deploy. */
export const REPO = 'https://github.com/unisic/unisic-themes';
export const RAW = 'https://raw.githubusercontent.com/unisic/unisic-themes/main';
const MAX = 500;
const DAY = 86_400_000;

const NEEDED = ['bg', 'surface', 'primary', 'accent', 'text', 'textOnAccent'] as const;
const EXTRA = ['secondary', 'tertiary', 'backgroundDeep', 'surfaceHi', 'success', 'danger'] as const;

export type CommunityTheme = { id: string; name: string; author: string; isDark: boolean } & Record<(typeof NEEDED)[number], string> &
	Partial<Record<(typeof EXTRA)[number], string>>;

const COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const ID = /^[a-z0-9-]{1,64}$/;

const isColor = (c: unknown): c is string => typeof c === 'string' && COLOR.test(c);

function valid(t: unknown): t is CommunityTheme {
	if (typeof t !== 'object' || t === null) return false;
	const o = t as Record<string, unknown>;
	return (
		typeof o.id === 'string' &&
		ID.test(o.id) &&
		typeof o.name === 'string' &&
		typeof o.author === 'string' &&
		typeof o.isDark === 'boolean' &&
		NEEDED.every((k) => isColor(o[k])) &&
		EXTRA.every((k) => o[k] === undefined || isColor(o[k]))
	);
}

// #AARRGGBB is the app's order; CSS wants #RRGGBBAA.
const css = (c: string) => (c.length === 9 ? `#${c.slice(3)}${c.slice(1, 3)}` : c);

/** The theme as the color variables of app.css. */
export function vars(t: CommunityTheme): Record<string, string> {
	const colors: Record<string, string | undefined> = {
		'--primary': t.primary,
		'--secondary': t.secondary ?? t.surface,
		'--tertiary': t.tertiary ?? t.primary,
		'--accent': t.accent,
		'--bg': t.bg,
		'--deep': t.backgroundDeep ?? t.bg,
		'--surface': t.surface,
		'--surface-hi': t.surfaceHi ?? t.surface,
		'--text': t.text,
		'--on-accent': t.textOnAccent,
		'--danger': t.danger,
		'--success': t.success
	};
	return Object.fromEntries(Object.entries(colors).flatMap(([k, c]) => (c ? [[k, css(c)]] : [])));
}

/** A copy of the index, for the first paint and for when GitHub cannot be reached. */
export const FEATURED: CommunityTheme[] = featured;

export async function load(signal: AbortSignal): Promise<CommunityTheme[]> {
	const res = await fetch(`${RAW}/index.json`, { signal });
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const list: unknown = await res.json();
	if (!Array.isArray(list)) throw new Error('the index is not a list');
	return list.filter(valid).slice(0, MAX);
}

/** The themes the landing page shows: those newer than the copy first, a different start each day so all get a turn. */
export function choose(live: CommunityTheme[], count: number, now = Date.now()): CommunityTheme[] {
	const known = new Set(FEATURED.map((t) => t.id));
	const fresh = live.filter((t) => !known.has(t.id));
	const start = fresh.length > count ? Math.floor(now / DAY) % fresh.length : 0;
	return [...fresh.slice(start), ...fresh.slice(0, start), ...live.filter((t) => known.has(t.id))].slice(0, count);
}
