<script lang="ts">
	import Chapter from './Chapter.svelte';
	import { THEMES, reveal, ui } from '#lib/ui.svelte.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { t }: { t: Dictionary } = $props();

	const [dark, light] = THEMES;

	function pick(id: string, e: MouseEvent & { currentTarget: HTMLElement }) {
		if (id === ui.theme && !ui.trial) return;
		// System can resolve to the theme already on screen; nothing to animate then.
		if (!ui.trial && ui.resolve(id) === ui.shown) ui.setTheme(id);
		else reveal(e, () => ui.setTheme(id));
	}
</script>

<Chapter
	id="themes"
	title={t.themes.title}
	lede={t.themes.lede}
>
	<div class="picks wrap" role="group" aria-label={t.themes.label}>
		<button
			type="button"
			class="system"
			aria-pressed={!ui.trial && ui.theme === 'system'}
			onclick={(e) => pick('system', e)}
			style:--a={dark.bg}
			style:--b={dark.surface}
			style:--c={light.bg}
			style:--d={light.accent}
		>
			<span class="chip" aria-hidden="true"><i></i><i></i><i></i></span>
			{t.themes.system}
		</button>
		{#each THEMES as theme (theme.id)}
			<button
				type="button"
				aria-pressed={!ui.trial && ui.theme === theme.id}
				onclick={(e) => pick(theme.id, e)}
				style:--a={theme.bg}
				style:--b={theme.surface}
				style:--c={theme.accent}
				style:--d={theme.text}
			>
				<span class="chip" aria-hidden="true"><i></i><i></i><i></i></span>
				{theme.name}
			</button>
		{/each}
	</div>
	<p class="langs wrap">
		<span class="label">{t.themes.languages}</span>
		{t.themes.languagesText}
	</p>
</Chapter>

<style>
	.picks {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
		gap: var(--s2);
	}
	.picks button {
		display: grid;
		align-content: start;
		gap: var(--s3);
		padding: var(--s3);
		border: 0;
		border-radius: var(--r2);
		background: var(--surface);
		box-shadow: inset 0 0 0 1px var(--line);
		color: var(--text);
		font: inherit;
		font-size: var(--t-small);
		font-weight: 600;
		text-align: left;
		text-wrap: balance;
		cursor: pointer;
		transition:
			box-shadow 160ms ease,
			transform 160ms var(--ease-out);
	}
	.picks button[aria-pressed='true'] {
		box-shadow: inset 0 0 0 2px var(--mode);
	}
	.picks button:active {
		transform: scale(0.96);
	}
	.picks button:focus-visible {
		outline: 2px solid var(--mode);
		outline-offset: 2px;
	}
	.chip {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr;
		height: 44px;
		padding: 6px;
		gap: 4px;
		border-radius: var(--r1);
		background: var(--a);
		box-shadow: inset 0 0 0 1px oklch(1 0 0 / 0.12);
	}
	.chip i {
		border-radius: 2px;
		background: var(--b);
	}
	.chip i:nth-child(2) {
		background: var(--c);
	}
	.chip i:nth-child(3) {
		background: var(--d);
	}
	.system .chip {
		background: linear-gradient(135deg, var(--a) 50%, var(--c) 50%);
	}
	.langs {
		display: grid;
		gap: var(--s2);
		margin-top: var(--s6);
		color: var(--muted);
		text-wrap: pretty;
	}
</style>
