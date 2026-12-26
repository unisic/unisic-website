<script lang="ts">
	import Chapter from './Chapter.svelte';
	import ThemePreview from './ThemePreview.svelte';
	import { FEATURED, REPO, choose, load } from '#lib/community.js';
	import { inview, reveal, ui } from '#lib/ui.svelte.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { t }: { t: Dictionary } = $props();

	const COUNT = 8;
	let themes = $state.raw(FEATURED.slice(0, COUNT));
	let near = $state(false);
	let asked = false;

	$effect(() => {
		if (!near || asked) return;
		asked = true;
		load(AbortSignal.timeout(10_000))
			.then((live) => {
				if (live.length) themes = choose(live, COUNT);
			})
			.catch(() => {
				// Offline or GitHub is down: the copy built into the page stays.
			});
	});
</script>

<Chapter id="themes" title={t.community.title} lede={t.community.lede}>
	<div class="stack wrap" {@attach inview((v) => (near ||= v), '800px')}>
		<ul class="cards" aria-label={t.community.label}>
			{#each themes as theme (theme.id)}
				{@const on = ui.trial?.id === theme.id}
				<li class="rise">
					<button type="button" aria-pressed={on} onclick={(e) => reveal(e, () => ui.tryOn(on ? null : theme))}>
						<ThemePreview {theme} />
						<span class="name">{theme.name}</span>
						<span class="by">{t.community.by.replace('{author}', theme.author)}</span>
					</button>
				</li>
			{/each}
		</ul>
		<div class="actions rise">
			<a class="btn primary" href="/themes/">{t.community.browse}</a>
			<a class="btn" href={REPO}>{t.community.share}</a>
			<button class="btn" type="button" disabled={!ui.trial} onclick={(e) => reveal(e, () => ui.tryOn(null))}>{t.clip.reset}</button>
		</div>
	</div>
</Chapter>

<style>
	.stack {
		display: grid;
		gap: var(--s6);
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--s3);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.cards button {
		display: grid;
		gap: 2px;
		width: 100%;
		padding: var(--s2) var(--s2) var(--s3);
		border: 0;
		border-radius: 0;
		background: var(--surface);
		color: var(--text);
		font: inherit;
		line-height: var(--lh-ui);
		text-align: left;
		cursor: pointer;
		transition:
			box-shadow 160ms ease,
			transform 160ms var(--ease-out);
	}
	.cards button[aria-pressed='true'] {
		box-shadow: inset 0 0 0 4px var(--accent);
	}
	.cards button:active {
		transform: scale(0.98);
	}
	.cards button:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	@media (hover: hover) and (pointer: fine) {
		.cards button:hover:not([aria-pressed='true']) {
			box-shadow: inset 0 0 0 2px var(--accent);
		}
	}
	.name,
	.by {
		overflow: hidden;
		padding-inline: var(--s2);
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.name {
		margin-top: var(--s2);
		font-weight: 650;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s3);
	}
	.actions button {
		transition:
			transform 160ms var(--ease-out),
			background-color 160ms ease,
			opacity 160ms ease,
			visibility 160ms;
	}
	.actions button:disabled {
		visibility: hidden;
		opacity: 0;
		transform: scale(0.9);
	}
	@media (min-width: 960px) {
		.cards {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: var(--s4);
		}
	}
</style>
