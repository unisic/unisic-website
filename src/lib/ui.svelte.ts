import type { Attachment } from 'svelte/attachments';
import { MediaQuery } from 'svelte/reactivity';
import { flushSync } from 'svelte';
import { browser } from '$app/env';
import { vars, type CommunityTheme } from './community.js';

export type Mode = 'shot' | 'measure' | 'ocr' | 'gif' | 'video';

/** A frozen copy of the overlay demo stage plus the selection that was cut out of it. */
export type Capture = { id: number; node: HTMLElement; x: number; y: number; w: number; h: number; sw: number; sh: number };

const MAX_CAPTURES = 8;
const THEME_KEY = 'unisic-theme';

export type Theme = { id: string; name: string; bg: string; surface: string; accent: string; text: string };

// Colors from resources/themes/*.json; Unisic itself is compiled in.
export const THEMES: Theme[] = [
	{ id: 'unisic', name: 'Unisic', bg: '#100E2C', surface: '#1E1B4A', accent: '#C8ACD6', text: '#F3F0FA' },
	{ id: 'latte', name: 'Catppuccin Latte', bg: '#EFF1F5', surface: '#FFFFFF', accent: '#8839EF', text: '#4C4F69' },
	{ id: 'mocha', name: 'Catppuccin Mocha', bg: '#1E1E2E', surface: '#313244', accent: '#CBA6F7', text: '#CDD6F4' },
	{ id: 'dracula', name: 'Dracula', bg: '#282A36', surface: '#343746', accent: '#BD93F9', text: '#F8F8F2' },
	{ id: 'gruvbox', name: 'Gruvbox', bg: '#282828', surface: '#3C3836', accent: '#FABD2F', text: '#EBDBB2' },
	{ id: 'nord', name: 'Nord', bg: '#2E3440', surface: '#3B4252', accent: '#88C0D0', text: '#ECEFF4' }
];

const light = new MediaQuery('prefers-color-scheme: light');

function stored() {
	// Private windows and blocked storage throw; the page then follows the system.
	try {
		return localStorage.getItem(THEME_KEY) ?? 'system';
	} catch {
		return 'system';
	}
}

class Ui {
	captures = $state.raw<Capture[]>([]);
	paused = $state(false);
	/** What the visitor picked: a theme id, or 'system' to follow the light or dark scheme. */
	theme = $state(browser ? stored() : 'system');

	/** A community theme the visitor is trying on. It is not stored: a reload brings the picked theme back. */
	trial = $state.raw<CommunityTheme | null>(null);

	/** The theme a pick puts on the page; app.html resolves the same way before the first paint. */
	resolve(id: string) {
		return id === 'system' ? (light.current ? 'latte' : 'unisic') : id;
	}

	get shown() {
		// The rules for light pages hang on the latte theme, so a light try-on borrows it.
		return this.trial ? (this.trial.isDark ? 'unisic' : 'latte') : this.resolve(this.theme);
	}

	tryOn(theme: CommunityTheme | null) {
		const root = document.documentElement;
		if (this.trial) for (const name of Object.keys(vars(this.trial))) root.style.removeProperty(name);
		if (theme) for (const [name, color] of Object.entries(vars(theme))) root.style.setProperty(name, color);
		this.trial = theme;
		root.dataset.theme = this.shown;
	}

	setTheme(id: string) {
		this.theme = id;
		this.tryOn(null);
		try {
			if (id === 'system') localStorage.removeItem(THEME_KEY);
			else localStorage.setItem(THEME_KEY, id);
		} catch {}
	}

	add(capture: Capture) {
		this.captures = [capture, ...this.captures].slice(0, MAX_CAPTURES);
	}
}

export const ui = new Ui();
export const reduced = new MediaQuery('prefers-reduced-motion: reduce');

/** Changes the page's colors in a circle that opens from the click, or from the button for the keyboard. */
export function reveal(e: MouseEvent & { currentTarget: HTMLElement }, change: () => void) {
	const apply = () => flushSync(change);
	if (!('startViewTransition' in document) || reduced.current) return apply();

	let x = e.clientX;
	let y = e.clientY;
	if (e.detail === 0) {
		const r = e.currentTarget.getBoundingClientRect();
		x = r.left + r.width / 2;
		y = r.top + r.height / 2;
	}
	const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
	document
		.startViewTransition(apply)
		.ready.then(() => {
			document.documentElement.animate(
				{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
				{ duration: 560, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', pseudoElement: '::view-transition-new(root)' }
			);
		})
		.catch(() => {
			// Skipped because another transition started or the tab is hidden; apply() has already run.
		});
}

/** Loops stop when the system asks for less motion or the visitor pauses it. */
export const calm = {
	get current() {
		return reduced.current || ui.paused;
	}
};

/** Reports whether the element is on screen, so loops can stop when it is not. */
export function inview(cb: (visible: boolean) => void, margin = '0px'): Attachment<HTMLElement> {
	return (el) => {
		const io = new IntersectionObserver(([entry]) => cb(entry.isIntersecting), { rootMargin: margin });
		io.observe(el);
		return () => io.disconnect();
	};
}
