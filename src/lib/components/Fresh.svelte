<script lang="ts">
	import Chapter from './Chapter.svelte';
	import { changelog } from '#lib/i18n/locales.js';
	import { BETA } from '#lib/release.js';
	import { calm, inview } from '#lib/ui.svelte.js';
	import { Tween } from 'svelte/motion';
	import { quintOut } from 'svelte/easing';
	import type { Dictionary } from '#lib/i18n/en.js';
	import { page } from '$app/state';

	let { t }: { t: Dictionary } = $props();

	// Medians from docs/development.md of the Rust version: the Qt app, then the new one. Memory is PSS.
	const MEASURED = [
		{ old: 0.66, now: 0.22, unit: 's' },
		{ old: 0.5, now: 0.24, unit: 's' },
		{ old: 78, now: 27, unit: 'MB' }
	];

	let seen = $state(false);
	/** 0 is the old app, 1 the new one. It starts at 1, so the page is right without the count. */
	const fall = new Tween(1, { duration: 1400, easing: quintOut });
	let counted = false;
	function count(visible: boolean) {
		if (!visible || counted) return;
		counted = true;
		if (calm.current) return;
		fall.set(0, { duration: 0 });
		fall.target = 1;
	}
	const at = (m: (typeof MEASURED)[number]) => {
		const n = m.old + (m.now - m.old) * fall.current;
		return m.unit === 's' ? Math.round(n * 100) / 100 : Math.round(n);
	};
	const say = (n: number, unit: string) => `${n.toLocaleString(page.data.lang)}\u00a0${unit}`;
</script>

<Chapter id="new" ground="accent" title={t.fresh.title} lede={t.fresh.lede}>
	<div class="wrap">
		<dl data-seen={seen} {@attach inview((v) => (seen ||= v), '0px 0px -10% 0px')}>
			{#each MEASURED as m, i (i)}
				<div class="item">
					<dt>{t.fresh.measured[i]}</dt>
					<dd class="now rise" {@attach i ? undefined : inview(count)}><strong>{say(at(m), m.unit)}</strong></dd>
					<dd class="then">
						<span>0.9.0</span><i class="new" style:--w={m.now / m.old}></i>
						<span>0.8.11</span><i></i>
						<span class="old">{say(m.old, m.unit)}</span>
					</dd>
				</div>
			{/each}
		</dl>
		<div class="foot rise">
			<div class="links">
				{#if BETA}<a class="btn" href={BETA}>{t.fresh.beta}</a>{/if}
				<a class="btn" class:plain={BETA} href={changelog(page.data.lang)}>{t.fresh.changes}</a>
			</div>
			<p>{t.fresh.note}</p>
		</div>
	</div>
</Chapter>

<style>
	dl {
		display: grid;
		gap: var(--s8);
		margin: 0;
	}
	.item {
		display: grid;
		align-content: start;
	}
	dt {
		font-size: var(--t-lede);
		font-weight: 600;
	}
	dd {
		margin: 0;
		font-variant-numeric: tabular-nums;
	}
	/* The number leads and its label follows; a description list needs them the other way round. */
	.now {
		order: -1;
	}
	.now strong {
		font: 800 clamp(5rem, 9.6vw, 11rem) / 1 var(--font-display);
		letter-spacing: -0.05em;
		white-space: nowrap;
	}
	.then {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: var(--s1) var(--s4);
		margin-top: var(--s4);
	}
	.then i {
		height: 20px;
		background: color-mix(in oklab, var(--on-accent) 26%, var(--accent));
	}
	.old {
		grid-column: 2;
	}
	.then .new {
		background: var(--on-accent);
		transform: scaleX(var(--w));
		transform-origin: left;
	}
	.foot {
		display: grid;
		gap: var(--s6);
		margin-top: var(--s8);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s3);
	}
	.links .btn {
		min-height: 52px;
		padding-inline: var(--s5);
		font-size: var(--t-body);
	}
	.foot p {
		max-width: 60ch;
	}
	@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
		.new {
			transition: transform 1100ms var(--ease-out);
		}
		[data-seen='false'] .new {
			transform: scaleX(1);
		}
	}
	@media (min-width: 960px) {
		dl {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: var(--s7);
		}
		.item {
			grid-row: span 3;
			grid-template-rows: subgrid;
		}
		.foot {
			grid-template-columns: 1fr 1fr;
			align-items: center;
		}
	}
</style>
