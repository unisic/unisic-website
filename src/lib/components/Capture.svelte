<script lang="ts">
	import Chapter from './Chapter.svelte';
	import Frame from './Frame.svelte';
	import { shot } from '#lib/release.js';
	import { ui, inview } from '#lib/ui.svelte.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	// Linux defaults from the hotkeys docs; every one can be rebound in Settings.
	const KEYS = ['Meta+Shift+1', 'Meta+Shift+2', 'Meta+Shift+3'];

	// Widths of the fake document lines in the scroll demo; 0 is an image block.
	const LINES = [86, 64, 92, 0, 78, 90, 52, 84, 70, 0, 94, 60, 82, 46, 0, 88, 72, 58, 90, 0, 66, 84, 50, 76];

	let run = $state(false);
	let { t }: { t: Dictionary } = $props();
</script>

{#snippet doc()}
	<div class="doc">
		{#each LINES as w, i (i)}
			{#if w}<i style:width="{w}%"></i>{:else}<b></b>{/if}
		{/each}
	</div>
{/snippet}

<Chapter
	id="capture"
	title={t.capture.title}
	lede={t.capture.lede}
>
	<div class="grid wrap">
		<div class="top">
		<ul class="modes">
			{#each t.capture.modes as m, i (KEYS[i])}
				<li class="rise">
					<strong>{m.name}</strong>
					<kbd class="cap">{KEYS[i]}</kbd>
					<span>{m.say}</span>
				</li>
			{/each}
		</ul>
		<Frame src={shot('capture')} width={1400} height={925} alt={t.capture.alt} />
		</div>

		<div class="scroll panel rise" data-run={run && !ui.paused} {@attach inview((v) => (run = v))}>
			<div>
				<h3>{t.capture.scroll}</h3>
				<p class="caption">{@html t.capture.captionHtml}</p>
			</div>
			<div class="stage" data-ui aria-hidden="true">
				<div class="viewport">
					{@render doc()}
					<div class="banner">
						<span>{t.capture.scrolling}</span>
						<span class="finish">{t.capture.finish}</span>
					</div>
				</div>
				<svg class="icon arrow" viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
				<div class="result">{@render doc()}</div>
			</div>
		</div>
	</div>
</Chapter>

<style>
	.grid {
		display: grid;
		gap: clamp(3rem, 6vw, 6rem);
	}
	.top {
		display: grid;
		gap: clamp(2.5rem, 5vw, 5rem);
	}
	.modes {
		display: grid;
		align-content: center;
		gap: clamp(1.5rem, 3vw, 3rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.modes li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s2) var(--s4);
	}
	.modes strong {
		font: 800 clamp(2rem, 1.2rem + 2.4vw, 3.75rem) / 1 var(--font-display);
		letter-spacing: -0.035em;
	}
	.modes kbd {
		margin-left: auto;
	}
	@media (hover: hover) and (pointer: fine) {
		.modes li:hover kbd {
			background: var(--accent);
			color: var(--on-accent);
			transform: translateY(3px);
		}
	}
	.modes span {
		flex: 0 0 100%;
		font-size: var(--t-lede);
	}
	.scroll {
		display: grid;
		align-items: center;
		gap: clamp(1.25rem, 3.4vw, 3.5rem);
		padding: clamp(1.25rem, 3.4vw, 3.5rem);
	}
	.stage {
		display: grid;
		grid-template-columns: 1fr auto 0.42fr;
		align-items: center;
		gap: var(--s3);
	}
	.viewport,
	.result {
		position: relative;
		height: clamp(260px, 30vw, 440px);
		overflow: hidden;
		border-radius: var(--r2);
		background: var(--bg);
	}
	.viewport {
		outline: 3px solid var(--mode);
	}
	.doc {
		display: grid;
		grid-auto-rows: 1fr;
		align-items: center;
		gap: 6px;
		height: 300%;
		padding: 14px;
	}
	.result .doc {
		height: 100%;
		gap: 2px;
		padding: 6px;
	}
	.doc i {
		height: 6px;
		border-radius: 3px;
		background: color-mix(in oklab, var(--text) 22%, transparent);
	}
	.doc b {
		align-self: stretch;
		grid-row: span 2;
		border-radius: 4px;
		background: color-mix(in oklab, var(--accent) 30%, var(--surface));
	}
	.result .doc i {
		height: 2px;
	}
	.banner {
		position: absolute;
		inset: auto 10px 10px;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--s2);
		padding: 6px 6px 6px 12px;
		border-radius: var(--r2);
		background: var(--surface-hi);
		font-size: 0.875rem;
		line-height: 1.3;
	}
	.banner span:first-child {
		min-width: 0;
		text-wrap: pretty;
	}
	.finish {
		margin-left: auto;
		padding: 5px 10px;
		border-radius: var(--r1);
		background: var(--mode);
		color: var(--mode-ink);
	}
	.arrow {
		width: 28px;
		height: 28px;
	}
	.caption {
		max-width: 40ch;
		margin-top: var(--s4);
	}
	.caption :global(code) {
		font-size: 0.92em;
		color: var(--text);
	}

	@media (min-width: 960px) {
		.top {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
		}
		.scroll {
			grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.viewport .doc {
			animation: scroll 7s var(--ease-in-out) infinite paused;
		}
		.result .doc {
			animation: stitch 7s var(--ease-in-out) infinite paused;
		}
		.finish {
			animation: press 7s ease infinite paused;
		}
		[data-run='true'] .doc,
		[data-run='true'] .finish {
			animation-play-state: running;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.viewport .doc {
			transform: translateY(-33%);
		}
	}
	@keyframes scroll {
		0%,
		12% {
			transform: none;
		}
		76%,
		94% {
			transform: translateY(-66.667%);
		}
		100% {
			transform: none;
		}
	}
	@keyframes stitch {
		0%,
		12% {
			clip-path: inset(0 0 66.667% 0);
		}
		76%,
		94% {
			clip-path: inset(0);
		}
		100% {
			clip-path: inset(0 0 66.667% 0);
		}
	}
	@keyframes press {
		0%,
		78%,
		86%,
		100% {
			transform: none;
			filter: none;
		}
		81% {
			transform: scale(0.94);
			filter: brightness(1.25);
		}
	}
</style>
