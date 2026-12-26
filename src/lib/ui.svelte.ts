import type { Attachment } from 'svelte/attachments';
import { MediaQuery } from 'svelte/reactivity';
import { flushSync } from 'svelte';
import { vars, type CommunityTheme } from './community.js';

export type Mode = 'shot' | 'measure' | 'ocr' | 'gif' | 'video';

/** A frozen copy of the overlay demo stage plus the selection that was cut out of it. */
export type Capture = { id: number; node: HTMLElement; x: number; y: number; w: number; h: number; sw: number; sh: number };

const MAX_CAPTURES = 8;

const light = new MediaQuery('prefers-color-scheme: light');

class Ui {
	captures = $state.raw<Capture[]>([]);
	paused = $state(false);
	/** A community theme the visitor is trying on. It is not stored: a reload brings the page's own colors back. */
	trial = $state.raw<CommunityTheme | null>(null);

	/** The light or the dark colors; app.html picks the same way before the first paint. */
	get shown() {
		// The rules for light pages hang on the latte theme, so a light try-on borrows it.
		return (this.trial ? !this.trial.isDark : light.current) ? 'latte' : 'unisic';
	}

	tryOn(theme: CommunityTheme | null) {
		const root = document.documentElement;
		if (this.trial) for (const name of Object.keys(vars(this.trial))) root.style.removeProperty(name);
		if (theme) for (const [name, color] of Object.entries(vars(theme))) root.style.setProperty(name, color);
		this.trial = theme;
		root.dataset.theme = this.shown;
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

/**
 * Moves each .rise part up as it scrolls into view, once; parts that arrive together follow each other.
 * They are only hidden while they move, so nothing depends on this to be seen.
 */
export function rises(root: ParentNode, visible = false) {
	const io = new IntersectionObserver((entries) => {
		let i = 0;
		for (const { isIntersecting, boundingClientRect, target } of entries) {
			if (!isIntersecting) continue;
			io.unobserve(target);
			if (calm.current || boundingClientRect.top < 0) continue;
			target.animate(
				{ opacity: [0, 1], translate: ['0 32px', '0 0'] },
				{ duration: 640, delay: Math.min(i++, 8) * 70, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }
			);
		}
	});
	for (const el of root.querySelectorAll('.rise')) {
		if (visible || el.getBoundingClientRect().top >= innerHeight) io.observe(el);
	}
	return () => io.disconnect();
}

/** Reports whether the element is on screen, so loops can stop when it is not. */
export function inview(cb: (visible: boolean) => void, margin = '0px'): Attachment<HTMLElement> {
	return (el) => {
		const io = new IntersectionObserver(([entry]) => cb(entry.isIntersecting), { rootMargin: margin });
		io.observe(el);
		return () => io.disconnect();
	};
}
