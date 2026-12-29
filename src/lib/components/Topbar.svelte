<script lang="ts">
	import { page } from '$app/state';
	import { ui } from '#lib/ui.svelte.js';
	import { LOCALES, changelog, home, support } from '#lib/i18n/locales.js';

	const docs = $derived(page.url.pathname.startsWith('/docs'));
	const news = $derived(page.url.pathname.endsWith('/changelog/'));
	const helping = $derived(page.url.pathname.endsWith('/support/'));
	const words = $derived(page.data.chrome);
	const root = $derived(home(page.data.lang));
	// Only the landing page is translated, so only it offers the other languages.
	const landing = $derived(page.route.id === '/[[lang=locale]]');

	let menu: HTMLElement;

	// On phones the nav is a popover; a picked link should close it, not leave it over the page.
	function close() {
		if (menu.matches(':popover-open')) menu.hidePopover();
	}
</script>

{#snippet heart()}
	<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 6.7a4.5 4.5 0 0 1 8 2.8C20 15.4 12 20 12 20z" /></svg>
{/snippet}

<header class="bar">
	<div class="inner">
		<a class="brand" href="{root}#main">
			<img src="/favicon.svg" alt="" width="28" height="28" />
			<span class="name">Unisic</span>
		</a>
		<nav id="site-nav" aria-label={words.nav} popover bind:this={menu}>
			<a class="draw" style:--i={0} href="{root}#capture" onclick={close}>{words.features}</a>
			<a class="draw" style:--i={1} href="{root}#themes" onclick={close}>{words.footer.themes}</a>
			<a class="draw" style:--i={2} href="{root}#compare" onclick={close}>{words.compare}</a>
			<a class="draw" style:--i={3} href="/docs/" onclick={close} aria-current={docs ? 'page' : undefined}>{words.docs}</a>
			<a class="draw" style:--i={4} href={changelog(page.data.lang)} onclick={close} aria-current={news ? 'page' : undefined}>{words.changelog}</a>
			<a class="draw sheet-only" style:--i={5} href={support(page.data.lang)} onclick={close} aria-current={helping ? 'page' : undefined}>{@render heart()}{words.footer.support}</a>
		</nav>
		<div class="end">
			<a class="heart" href={support(page.data.lang)} title={words.footer.support} aria-current={helping ? 'page' : undefined}>
				{@render heart()}
				<span class="sr-only">{words.footer.support}</span>
			</a>
			<button class="pause" type="button" title={words.pause} aria-pressed={ui.paused} onclick={() => (ui.paused = !ui.paused)}>
				<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
					{#if ui.paused}<path d="M8 5.5v13l10-6.5z" />{:else}<path d="M9 5.5v13M15 5.5v13" />{/if}
				</svg>
				<span class="sr-only">{words.pause}</span>
			</button>
			{#if landing}
				<button class="lang" type="button" popovertarget="lang-menu" title={words.language}>
					<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
					<span class="sr-only">{words.language}</span>
				</button>
				<!-- Full reloads: the overlay demo sizes itself once, on mount. -->
				<ul id="lang-menu" popover data-sveltekit-reload>
					{#each LOCALES as l (l.code)}
						<li>
							<a href={home(l.code)} hreflang={l.code} lang={l.code} aria-current={l.code === page.data.lang ? 'page' : undefined}>{l.name}</a>
						</li>
					{/each}
				</ul>
			{/if}
			<a class="btn primary" href="/docs/installation/">{words.install}</a>
			<button class="toggle" type="button" popovertarget="site-nav">
				<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
				<span class="sr-only">{words.menu}</span>
			</button>
		</div>
	</div>
</header>

<style>
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: var(--z-bar);
		height: 60px;
		background: var(--bg);
	}
	.inner {
		display: flex;
		align-items: center;
		gap: var(--s3);
		width: var(--wrap);
		height: 100%;
		margin-inline: auto;
	}
	/* 86px is the logo plus the word. The brand gives way before the controls do, and once it is narrower
	   than that the word goes (the container query below) instead of running into the pause button. */
	.brand {
		flex: 0 1 86px;
		min-width: 28px;
		container-type: inline-size;
		display: flex;
		align-items: center;
		gap: var(--s2);
		min-height: 44px;
		font-weight: 700;
		font-size: 1.25rem;
		letter-spacing: -0.01em;
		text-decoration: none;
	}
	@container (max-width: 85px) {
		.name {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}
	/* Phones: the popover drops under the bar as a full-width sheet. */
	nav {
		position: fixed;
		inset: 60px 0 auto;
		width: auto;
		margin: 0;
		padding: var(--s2) var(--s4) var(--s4);
		border: 0;
		background: var(--bg);
		color: var(--text);
	}
	nav:popover-open {
		display: grid;
	}
	nav a {
		display: flex;
		align-items: center;
		gap: var(--s2);
		min-height: 44px;
		padding: 0 var(--s3);
		border-radius: var(--r1);
		color: var(--text);
		font-size: var(--t-body);
		font-weight: 560;
		text-decoration: none;
		transition: color 150ms ease;
	}
	nav a[aria-current='page'] {
		color: var(--text);
	}
	nav a {
		--draw-y: 6px;
	}
	nav a::after {
		inset-inline: var(--s3);
		background: var(--accent);
	}
	/* Phones fit five controls in 360px, so the gaps stay tight until the nav moves into the bar. */
	.end {
		display: flex;
		align-items: center;
		gap: var(--s2);
		margin-left: auto;
	}
	.end .btn {
		padding-inline: var(--s3);
	}
	/* Under 360px the longest install labels (de, nl) need the last few pixels. */
	@media (max-width: 359px) {
		.end {
			gap: var(--s1);
		}
	}
	.pause,
	.lang,
	.heart,
	.toggle {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--text);
		cursor: pointer;
		transition:
			color 150ms ease,
			background-color 150ms ease,
			transform 160ms var(--ease-out);
	}
	.pause[aria-pressed='true'],
	.heart[aria-current='page'] {
		background: var(--surface-hi);
		color: var(--text);
	}
	.pause:active,
	.lang:active,
	.heart:active,
	.toggle:active {
		transform: scale(0.96);
	}
	.pause:focus-visible,
	.lang:focus-visible,
	.heart:focus-visible,
	.toggle:focus-visible {
		outline: 2px solid var(--mode);
		outline-offset: 2px;
	}
	@media (hover: hover) and (pointer: fine) {
		.pause:hover,
		.lang:hover,
		.heart:hover,
		.toggle:hover {
			background: var(--surface-hi);
		}
	}
	/* Below 1280px the longest menus (ru, fr) leave no room for the heart. Phones get it as a line in the sheet,
	   and the footer has the link at every width. */
	@media (max-width: 1279px) {
		.heart {
			display: none;
		}
	}
	/* Hangs under the bar at the right edge of the page column. */
	#lang-menu {
		inset: 60px max(var(--s4), (100% - 1600px) / 2) auto auto;
		min-width: 180px;
		margin: var(--s1) 0 0;
		padding: var(--s1);
		border: 0;
		background: var(--surface);
		color: var(--text);
		list-style: none;
	}
	#lang-menu a {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0 var(--s3);
		border-radius: var(--r1);
		color: var(--text);
		font-size: var(--t-body);
		font-weight: 560;
		text-decoration: none;
		transition:
			color 150ms ease,
			background-color 150ms ease;
	}
	#lang-menu a[aria-current='page'] {
		color: var(--text);
		background: var(--surface-hi);
	}
	@media (hover: hover) and (pointer: fine) {
		#lang-menu a:hover {
			background: var(--surface-hi);
		}
	}
	/* Both menus drop in from the bar; display and overlay keep them in the top layer until the fade out ends. */
	@media (prefers-reduced-motion: no-preference) {
		#lang-menu,
		nav {
			transition:
				opacity 200ms var(--ease-out),
				transform 200ms var(--ease-out),
				overlay 200ms allow-discrete,
				display 200ms allow-discrete;
		}
		#lang-menu {
			transform-origin: top right;
		}
		/* The three lines close into a cross while the phone menu is open. */
		.toggle path {
			transform-origin: 12px 12px;
			transition:
				transform 240ms var(--ease-out),
				opacity 160ms ease;
		}
		.lang .icon {
			transition: rotate 320ms var(--ease-out);
		}
		.end:has(#lang-menu:popover-open) .lang .icon {
			rotate: 90deg;
		}
		#lang-menu:not(:popover-open) {
			opacity: 0;
			transform: translateY(-8px) scale(0.95);
		}
		@starting-style {
			#lang-menu:popover-open {
				opacity: 0;
				transform: translateY(-8px) scale(0.95);
			}
		}
	}
	/* From 1024px (the first width every language fits on one line) the nav sits in the bar, so only the phone sheet fades. */
	@media (prefers-reduced-motion: no-preference) and (max-width: 1023px) {
		nav:popover-open a {
			animation: enter 320ms var(--ease-out) calc(var(--i) * 40ms) backwards;
		}
		nav:not(:popover-open) {
			opacity: 0;
			transform: translateY(-8px);
		}
		@starting-style {
			nav:popover-open {
				opacity: 0;
				transform: translateY(-8px);
			}
		}
	}
	nav:popover-open ~ .end .toggle path:nth-child(1) {
		transform: translateY(5px) rotate(45deg);
	}
	nav:popover-open ~ .end .toggle path:nth-child(2) {
		opacity: 0;
	}
	nav:popover-open ~ .end .toggle path:nth-child(3) {
		transform: translateY(-5px) rotate(-45deg);
	}
	@media (prefers-reduced-motion: reduce) {
		.pause {
			display: none;
		}
	}
	@media (min-width: 1024px) {
		.inner {
			gap: var(--s5);
		}
		.end {
			gap: var(--s4);
		}
		.end .btn {
			padding-inline: var(--s4);
		}
		nav {
			display: flex;
			position: static;
			gap: var(--s1);
			padding: 0;
			border: 0;
			background: transparent;
			overflow: visible;
		}
		.toggle,
		nav .sheet-only {
			display: none;
		}
	}
</style>
