<script lang="ts">
	import Chapter from './Chapter.svelte';
	import { inview } from '#lib/ui.svelte.js';
	import { VERSION } from '#lib/release.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	type Mark = 'y' | 'p' | 'n';

	const TOOLS = [
		{ name: 'Unisic', version: `v${VERSION}`, href: `https://github.com/unisic/unisic/tree/v${VERSION}` },
		{ name: 'Flameshot', version: 'v14.0.0', href: 'https://github.com/flameshot-org/flameshot/tree/v14.0.0' },
		{ name: 'Spectacle', version: '6.8.1', href: 'https://invent.kde.org/plasma/spectacle/-/tree/v6.8.1' },
		{ name: 'ShareX', version: 'v21.0.0', href: 'https://github.com/ShareX/ShareX/tree/v21.0.0' },
		{ name: 'CleanShot X', version: '5.0.5', href: 'https://cleanshot.com/changelog' },
		{ name: 'Shottr', version: 'v1.10', href: 'https://shottr.cc/newversion.html' }
	];

	// Each value was read from the tool's source, README or release notes for the tag linked in the header; for the
	// closed-source CleanShot X and Shottr, from cleanshot.com and shottr.cc.
	// One row per t.compare.rows entry, one mark per tool; null shows the note alone, as plain text.
	const MARKS: (Mark | null)[][] = [
		['y', 'y', 'y', 'y', 'n', 'n'],
		['y', 'n', 'y', 'y', 'y', 'y'],
		['y', 'n', 'n', 'y', 'y', 'y'],
		['y', 'n', 'y', 'y', 'y', 'n'],
		['y', 'n', 'y', 'y', 'y', 'n'],
		['y', 'n', 'y', 'y', 'y', 'n'],
		['y', 'n', 'y', 'y', 'y', 'y'],
		['y', 'n', 'y', 'y', 'y', 'y'],
		['y', 'n', 'p', 'y', 'p', 'p'],
		['y', 'p', 'n', 'y', 'y', 'p'],
		['y', 'y', 'p', 'n', 'n', 'n'],
		['y', 'y', 'y', 'n', 'n', 'n'],
		[null, null, null, null, null, null]
	];

	let { t }: { t: Dictionary } = $props();

	let shown = $state(false);
	// Phones show Unisic beside one other tool, picked here, so the table fits without a sideways scroll.
	let vs = $state(1);
	// The check date never breaks at its hyphens.
	const caption = $derived(t.compare.caption.split(/(\d{4}-\d{2}-\d{2})/));
</script>

<Chapter
	id="compare"
	title={t.compare.title}
	lede={t.compare.lede}
>
	<div class="wrap">
		<label class="vs rise">
			{t.compare.vs}
			<select bind:value={vs}>
				{#each TOOLS.slice(1) as tool, i (tool.name)}<option value={i + 1}>{tool.name}</option>{/each}
			</select>
		</label>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex: a scrolling region must take focus so keyboard users can scroll it -->
		<div
			class="scroller"
			role="region"
			aria-labelledby="compare-caption"
			tabindex="0"
			data-shown={shown}
			{@attach inview((v) => v && (shown = true), '0px 0px -15% 0px')}
		>
			<table>
				<caption id="compare-caption">{caption[0]}<span class="date">{caption[1]}</span>{caption[2]}</caption>
				<thead>
					<tr>
						<td></td>
						{#each TOOLS as tool, i (tool.name)}
							<th scope="col" class:us={i === 0} class:off={i > 0 && i !== vs}>
								<a href={tool.href}>{tool.name}<span>{tool.version}</span></a>
							</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each t.compare.rows as row, r (r)}
						<tr style:--r={r}>
							<th scope="row">{row.feature}</th>
							{#each MARKS[r] as mark, i (i)}
								<td class:us={i === 0} class:off={i > 0 && i !== vs}>
									{#if !mark}
										<span class="text">{row.notes[i]}</span>
									{:else}
										<span class="mark" data-m={mark}>
											<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
												{#if mark === 'y'}<path d="M5 12.5l4.5 4.5L19 7.5" />{:else if mark === 'p'}<path d="M6 12h12" />{:else}<path d="M7 7l10 10M17 7L7 17" />{/if}
											</svg>
											{t.compare.say[mark]}
										</span>
										{#if row.notes[i]}<span class="note">{row.notes[i]}</span>{/if}
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="foot rise">{@html t.compare.footHtml}</p>
	</div>
</Chapter>

<style>
	.scroller {
		overflow-x: auto;
		background: var(--bg);
	}
	.scroller:focus-visible {
		outline: 2px solid var(--mode);
		outline-offset: 3px;
	}
	table {
		width: 100%;
		min-width: 920px;
		border-collapse: separate;
		border-spacing: 0;
		font-size: var(--t-small);
	}
	caption {
		padding: 0 0 var(--s5);
		text-align: left;

	}
	.date {
		white-space: nowrap;
	}
	th,
	td {
		padding: var(--s3) var(--s4);
		text-align: left;
		vertical-align: top;
		border-bottom: 1px solid var(--line);
	}
	tbody tr:last-child > * {
		border-bottom: 0;
	}
	thead th {
		vertical-align: bottom;
		font-size: var(--t-body);
	}
	thead a {
		display: grid;
		align-content: end;
		min-height: 44px;
		color: var(--text);
		text-decoration: none;
	}
	thead a span {
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--muted);
	}
	thead a:focus-visible {
		outline: 2px solid var(--mode);
		outline-offset: 2px;
		border-radius: 4px;
	}
	tbody th {
		position: sticky;
		left: 0;
		z-index: 1;
		min-width: clamp(120px, 30vw, 184px);
		background: var(--bg);
		font-weight: 600;
		box-shadow: 1px 0 0 var(--line);
	}
	thead td {
		position: sticky;
		left: 0;
		z-index: 1;
		background: var(--bg);
		box-shadow: 1px 0 0 var(--line);
	}
	.us {
		background: color-mix(in oklab, var(--text) 4%, var(--bg));
	}
	.mark {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-weight: 600;
		white-space: nowrap;
	}
	.mark .icon {
		width: 16px;
		height: 16px;
	}
	[data-m='y'] .icon {
		color: var(--success);
	}
	[data-m='p'] .icon {
		color: var(--accent);
	}
	[data-m='n'] {
		color: var(--muted);
	}
	[data-m='n'] .icon {
		color: var(--danger);
	}
	.note {
		display: block;
		margin-top: 2px;
		font-size: 0.8125rem;
		color: var(--muted);
		text-wrap: pretty;
	}
	.text {
		color: var(--text);
	}
	.foot {
		max-width: 72ch;
		margin-top: var(--s4);
		font-size: var(--t-small);
	}
	.foot :global(a) {
		color: var(--accent);
	}
	.vs {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s2) var(--s3);
		margin-bottom: var(--s4);
		font-size: var(--t-small);
		font-weight: 600;
	}
	select {
		min-height: 44px;
		padding: 0 var(--s3);
		border: 1px solid var(--line-strong);
		border-radius: var(--r1);
		background: var(--surface);
		color: var(--text);
		font: inherit;
		line-height: var(--lh-ui);
	}
	select {
		cursor: pointer;
		transition: background-color 150ms ease;
	}
	select:hover {
		background: var(--surface-hi);
	}
	select:focus-visible {
		outline: 2px solid var(--mode);
		outline-offset: 2px;
	}

	/* Three columns fit a phone, so the table stops scrolling sideways and its header can stick under the top bar. */
	@media (max-width: 759px) {
		.scroller {
			overflow: visible;
		}
		table {
			min-width: 0;
		}
		.off {
			display: none;
		}
		/* Columns size to their longest word; long compounds hyphenate instead of splitting raw.
		   Words under eight letters (Wayland, Windows) stay whole. */
		th,
		td {
			padding: var(--s2);
			hyphens: auto;
			hyphenate-limit-chars: 8 2 2;
		}
		/* Tool names never hyphenate; the smaller header leaves them room. */
		thead th {
			font-size: var(--t-small);
			hyphens: manual;
		}
		tbody th {
			min-width: 0;
		}
		thead > tr > * {
			position: sticky;
			top: 60px;
			z-index: 2;
			background: var(--bg);
			box-shadow: 0 1px 0 var(--line);
		}
		thead .us {
			background: color-mix(in oklab, var(--text) 4%, var(--bg));
		}
	}
	/* The longest words (de, nl, ru) need the side padding on the narrowest phones. */
	@media (max-width: 389px) {
		th,
		td {
			padding-inline: 3px;
		}
	}
	@media (min-width: 760px) {
		.vs {
			display: none;
		}
		table {
			table-layout: fixed;
		}
		thead td {
			width: 184px;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		tbody tr:hover > * {
			background-color: var(--surface);
		}
		thead a:hover span {
			color: var(--text);
		}
	}

	@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
		tbody td {
			opacity: 0;
			transform: translateY(4px);
			transition:
				opacity 280ms var(--ease-out),
				transform 280ms var(--ease-out),
				background-color 150ms ease;
			transition-delay: calc(var(--r) * 45ms + 150ms), calc(var(--r) * 45ms + 150ms), 0ms;
		}
		[data-shown='true'] tbody td {
			opacity: 1;
			transform: none;
		}
	}
</style>
