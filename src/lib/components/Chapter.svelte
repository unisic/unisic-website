<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Mode } from '#lib/ui.svelte.js';
	import { letters, longest } from '#lib/i18n/locales.js';

	// ground is the flat color a chapter stands on. Neighbors take different ones, so no line separates them.
	let {
		id,
		mode = 'shot',
		title,
		lede,
		ground = 'bg',
		children
	}: {
		id: string;
		mode?: Mode;
		title: string;
		lede?: string;
		ground?: 'bg' | 'deep' | 'surface' | 'accent';
		children: Snippet;
	} = $props();
</script>

<section {id} class="chapter {ground}" class:field={ground === 'accent'} data-mode={mode} aria-labelledby="{id}-title">
	<header class="head wrap">
		<h2 id="{id}-title" class="rise" style:--n={letters(title)} style:--w={longest(title)}>{title}</h2>
		{#if lede}<p class="lede rise">{lede}</p>{/if}
	</header>
	{@render children()}
</section>

<style>
	.chapter {
		padding-block: var(--gap);
	}
	.deep {
		background: var(--deep);
	}
	.surface {
		background: var(--surface);
	}
	.head {
		margin-bottom: clamp(2.5rem, 5vw, 5rem);
	}
	/* Two lines at every width: the size follows the length of the title in each language,
	   and its longest word (--w) stays inside a phone. */
	h2 {
		font-size: min(var(--t-h2), (100vw - 2.5rem) * 3.1 / var(--n), (100vw - 2.5rem) * 1.85 / var(--w));
	}
	.lede {
		max-width: 52ch;
		margin-top: var(--s5);
		font-size: var(--t-lede);
		line-height: 1.45;
	}
</style>
