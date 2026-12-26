<script lang="ts">
	import Chapter from './Chapter.svelte';
	import Frame from './Frame.svelte';
	import { BETA, shot } from '#lib/release.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { t }: { t: Dictionary } = $props();

	// The black box around the picture and the picture itself, in the pixels of trim.webp.
	const BOX = { w: 1345, h: 632 };
	const PICTURE = { w: 1125, h: 632 };
	const FRAMES = [
		{ id: 'original', ratio: 0 },
		{ id: '9:16', ratio: 9 / 16 },
		{ id: '1:1', ratio: 1 }
	];
	const START = [0, 0, 0];

	let frame = $state('original');
	let turn = $state(0);
	let flipX = $state(1);
	let flipY = $state(1);
	let colors = $state([...START]);

	const lying = $derived(turn % 180 === 0);
	const fit = $derived(lying ? 1 : BOX.h / PICTURE.w);
	const shown = $derived(lying ? PICTURE : { w: PICTURE.h * fit, h: PICTURE.w * fit });
	const crop = $derived.by(() => {
		const ratio = FRAMES.find((f) => f.id === frame)?.ratio || shown.w / shown.h;
		const w = Math.min(shown.w, shown.h * ratio);
		return { w: (100 * w) / BOX.w, h: (100 * w) / ratio / BOX.h };
	});
	const filter = $derived(
		`brightness(${1 + colors[0] / 100}) contrast(${1 + colors[1] / 100}) saturate(${1 + colors[2] / 100})`
	);
	const touched = $derived(frame !== 'original' || turn % 360 !== 0 || flipX * flipY < 0 || flipX < 0 || colors.some(Boolean));

	// A mirrored picture turns the other way, so the button's direction is corrected for it.
	const rotate = (by: number) => (turn += by * flipX * flipY);

	function reset() {
		frame = 'original';
		turn = 0;
		flipX = flipY = 1;
		colors = [...START];
	}

	const TOOLS = [
		{ d: 'M4 5v5h5M4.6 10A8 8 0 1 1 4 13.5', run: () => rotate(-90) },
		{ d: 'M20 5v5h-5M19.4 10A8 8 0 1 0 20 13.5', run: () => rotate(90) },
		{ d: 'M12 3v18M9 7v10H3zM15 7v10h6z', run: () => (flipX = -flipX) },
		{ d: 'M3 12h18M7 9h10V3zM7 15h10v6z', run: () => (flipY = -flipY) }
	];
</script>

<Chapter id="clip" mode="video" title={t.clip.title} lede={t.clip.lede}>
	<div class="wrap grid">
		<Frame src={shot('trim')} width={1417} height={1309} alt={t.clip.alt}>
			<div class="box" aria-hidden="true">
				<img
					src={shot('wave')}
					alt=""
					width={PICTURE.w}
					height={PICTURE.h}
					style:width="{(100 * PICTURE.w) / BOX.w}%"
					loading="lazy"
					decoding="async"
					style:transform="scale({flipX}, {flipY}) rotate({turn}deg) scale({fit})"
					style:filter
				/>
				<span class="crop" class:on={frame !== 'original'} style:width="{crop.w}%" style:height="{crop.h}%"></span>
			</div>
		</Frame>

		<div class="side rise" role="group" aria-label={t.clip.label}>
			<fieldset>
				<legend class="label">{t.clip.frame}</legend>
				<div class="seg slide">
					{#each FRAMES as f (f.id)}
						<button class="btn" type="button" aria-pressed={frame === f.id} onclick={() => (frame = f.id)}>
							{f.ratio ? f.id : t.clip.original}
						</button>
					{/each}
				</div>
			</fieldset>
			<fieldset>
				<legend class="label">{t.clip.turn}</legend>
				{#each TOOLS as tool, i (i)}
					<button class="btn tool" type="button" title={t.clip.tools[i]} aria-label={t.clip.tools[i]} onclick={tool.run}>
						<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={tool.d} /></svg>
					</button>
				{/each}
			</fieldset>
			<fieldset class="sliders">
				<legend class="label">{t.clip.colors}</legend>
				{#each t.clip.sliders as name, i (i)}
					<label>
						{name}
						<input type="range" min="-100" max="100" bind:value={colors[i]} />
						<output>{colors[i]}</output>
					</label>
				{/each}
			</fieldset>
			<button class="btn reset" type="button" disabled={!touched} onclick={reset}>{t.clip.reset}</button>
		</div>
		<ul class="moments">
			{#each t.clip.moments as m (m.name)}
				<li class="rise">
					<h3>{m.name}</h3>
					<p>{m.say}</p>
				</li>
			{/each}
		</ul>
		<div class="medal">
			<h3 class="rise">{t.clip.medal.title}</h3>
			<p class="rise">{t.clip.medal.lede}</p>
			<table>
				<caption class="sr-only">{t.clip.medal.caption}</caption>
				<thead>
					<tr><td></td><th scope="col">Unisic</th><th scope="col">Medal</th></tr>
				</thead>
				<tbody>
					{#each t.clip.medal.rows as row (row.feature)}
						<tr class="rise"><th scope="row">{row.feature}</th><td>{row.unisic}</td><td>{row.medal}</td></tr>
					{/each}
				</tbody>
			</table>
			<p class="foot">{@html t.clip.medal.footHtml}</p>
		</div>
		{#if BETA}
			<div class="beta rise">
				<p>{t.clip.beta}</p>
				<a class="btn" href={BETA}>{t.fresh.beta}</a>
			</div>
		{/if}
	</div>
</Chapter>

<style>
	.grid {
		display: grid;
		gap: var(--s7);
	}
	/* Percentages of the 1417 × 1309 trim.webp: the picture's black box spans 36-1381 by 117-749. */
	.box {
		position: absolute;
		left: 2.54%;
		top: 8.94%;
		width: 95.3%;
		height: 48.28%;
		display: grid;
		grid-template: 100% / 100%;
		place-items: center;
		overflow: hidden;
		border-radius: 1.6% / 3.4%;
		background: #000;
	}
	.box > * {
		grid-area: 1 / 1;
	}
	.box img {
		height: auto;
	}
	.crop {
		position: relative;
		outline: 2px solid transparent;
		box-shadow: 0 0 0 100vmax transparent;
	}
	.crop.on {
		outline-color: var(--accent);
		box-shadow: 0 0 0 100vmax var(--scrim);
	}
	.moments {
		display: grid;
		gap: var(--s5) var(--s7);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.moments p,
	.medal p {
		max-width: 48ch;
		margin-top: var(--s3);
		font-size: var(--t-lede);
		line-height: 1.45;
	}
	.medal p {
		max-width: 64ch;
	}
	.medal .foot {
		font-size: var(--t-small);
	}
	.foot :global(a) {
		color: var(--accent);
	}
	table {
		width: 100%;
		margin-block: var(--s6) var(--s5);
		border-collapse: collapse;
		table-layout: fixed;
	}
	th,
	td {
		padding: var(--s3) var(--s4);
		text-align: left;
		vertical-align: top;
	}
	tbody tr:nth-child(odd) {
		background: var(--surface);
	}
	tr > :nth-child(2) {
		font-weight: 700;
	}
	@media (max-width: 759px) {
		table {
			font-size: var(--t-small);
		}
		th,
		td {
			padding: var(--s3) 6px;
			overflow-wrap: break-word;
			hyphens: auto;
			hyphenate-limit-chars: 8 2 2;
		}
	}
	.beta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s4) var(--s5);
	}
	h3 {
		font-size: clamp(1.75rem, 1.2rem + 1.8vw, 3rem);
	}
	.side {
		display: grid;
		align-content: start;
		gap: var(--s5);
	}
	fieldset {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s2);
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend {
		width: 100%;
		margin-bottom: var(--s2);
	}
	.btn[aria-pressed='true'] {
		color: var(--on-accent);
	}
	@supports not (anchor-scope: --picked) {
		.btn[aria-pressed='true'] {
			background: var(--accent);
		}
	}
	tbody tr {
		transition: background-color 150ms ease;
	}
	@media (hover: hover) and (pointer: fine) {
		tbody tr:hover {
			background: var(--surface-hi);
		}
	}
	.tool {
		width: 48px;
		padding: 0;
		justify-content: center;
	}
	.sliders {
		display: grid;
		gap: var(--s1);
	}
	.sliders label {
		display: grid;
		grid-template-columns: minmax(6em, 0.6fr) minmax(0, 1fr) 2.6em;
		align-items: center;
		gap: var(--s3);
		min-height: 44px;
	}
	input {
		width: 100%;
		height: 44px;
		margin: 0;
		accent-color: var(--accent);
		cursor: pointer;
	}
	output {
		font-variant-numeric: tabular-nums;
		text-align: right;
	}
	.reset {
		justify-self: start;
	}
	.reset:disabled {
		opacity: 0.5;
		cursor: default;
	}
	@media (prefers-reduced-motion: no-preference) {
		.box img {
			transition: transform 350ms var(--ease-out);
		}
		.crop {
			transition:
				width 350ms var(--ease-out),
				height 350ms var(--ease-out),
				outline-color 200ms ease,
				box-shadow 200ms ease;
		}
		/* Under the pointer each tool shows what it does to the picture. */
		.tool .icon {
			transition: transform 280ms var(--ease-out);
		}
		@media (hover: hover) and (pointer: fine) {
			.tool:nth-of-type(1):hover .icon {
				transform: rotate(-45deg);
			}
			.tool:nth-of-type(2):hover .icon {
				transform: rotate(45deg);
			}
			.tool:nth-of-type(3):hover .icon {
				transform: scaleX(-1);
			}
			.tool:nth-of-type(4):hover .icon {
				transform: scaleY(-1);
			}
		}
	}
	@media (min-width: 960px) {
		.grid {
			grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
			gap: clamp(2.5rem, 5vw, 5rem);
			align-items: center;
		}
		.moments,
		.medal,
		.beta {
			grid-column: 1 / -1;
		}
		.moments {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
