<script lang="ts">
	import { vars, type CommunityTheme } from '#lib/community.js';

	let { theme }: { theme: CommunityTheme } = $props();

	const style = $derived(
		Object.entries(vars(theme))
			.map(([k, c]) => `${k}:${c}`)
			.join(';')
	);
</script>

<!-- The app's Capture page in the theme's own colors. -->
<span class="win" aria-hidden="true" {style}>
	<span class="side"><i class="on"></i><i></i><i></i><i></i></span>
	<span class="main">
		<i class="title"></i>
		<span class="tiles"><i></i><i class="on"></i><i></i></span>
		<i class="line"></i>
		<span class="row"><b>Aa</b><i class="line short"></i></span>
	</span>
	<span class="panel-side"><i class="line"></i><i class="switch"></i><i class="line"></i><i class="switch"></i></span>
</span>

<style>
	/* The shared --line is mixed on the root from the page's colors, so the preview mixes its own. */
	.win {
		--edge: color-mix(in oklab, var(--text) 16%, transparent);
		--dim: color-mix(in oklab, var(--text) 42%, transparent);
		display: grid;
		grid-template-columns: 13% 1fr 25%;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		border-radius: var(--r2);
		background: var(--bg);
		box-shadow: inset 0 0 0 1px var(--edge);
	}
	i {
		display: block;
	}
	.win,
	.tiles i,
	.side i {
		transition: scale 280ms var(--ease-out);
	}
	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		:global(:is(button, li):hover) > .win {
			scale: 1.03;
		}
		:global(:is(button, li):hover) > .win :is(.tiles, .side) .on {
			scale: 1.15;
		}
	}
	.side {
		display: grid;
		align-content: start;
		justify-items: center;
		gap: 8px;
		padding-top: 12px;
		background: var(--deep);
	}
	.side i {
		width: 46%;
		aspect-ratio: 1;
		border-radius: 3px;
		background: var(--dim);
	}
	.side .on {
		background: var(--accent);
	}
	.main {
		display: grid;
		align-content: start;
		gap: 9px;
		padding: 12px;
	}
	.title {
		width: 48%;
		height: 9px;
		border-radius: 3px;
		background: var(--text);
	}
	.tiles {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 6px;
	}
	.tiles i {
		aspect-ratio: 1;
		border-radius: 5px;
		background: var(--surface);
		box-shadow: inset 0 0 0 1px var(--edge);
	}
	.tiles .on {
		background: var(--surface-hi);
		box-shadow: inset 0 0 0 1.5px var(--accent);
	}
	.line {
		height: 6px;
		border-radius: 3px;
		background: var(--dim);
	}
	.line.short {
		flex: 1;
	}
	.row {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	b {
		padding: 1px 10px;
		border-radius: 5px;
		background: var(--accent);
		color: var(--on-accent);
		font-size: var(--t-label);
		line-height: 1.5;
	}
	.panel-side {
		display: grid;
		align-content: start;
		gap: 9px;
		padding: 14px 9px;
		background: var(--surface);
		border-left: 1px solid var(--edge);
	}
	.switch {
		justify-self: end;
		width: 20px;
		height: 10px;
		border-radius: 5px;
		background: var(--accent);
	}
	.switch ~ .switch {
		background: var(--tertiary);
	}
</style>
