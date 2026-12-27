<script lang="ts">
	import Chapter from './Chapter.svelte';
	import Thumb from './Thumb.svelte';
	import { ui } from '#lib/ui.svelte.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { t }: { t: Dictionary } = $props();

	const hosts = $derived(['Imgur', 'catbox.moe', 'Litterbox', 'tmpfiles.org', 'uguu.se', 'vgy.me', 'Buzzheavier', t.share.customHttp, t.share.sxcu, 'FTP', 'SFTP']);
</script>

<Chapter
	id="share"
	ground="accent"
	title={t.share.title}
	lede={t.share.lede}
>
	<div class="wrap stack">
		<ol class="flow">
			{#each t.share.steps as step, i (i)}
				<li class="rise">
					{step}{#if i < t.share.steps.length - 1}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7" /></svg>{/if}
				</li>
			{/each}
		</ol>

		<div class="cols">
			<div class="hosts">
				<h3>{t.share.hosts}</h3>
				<ul>
					{#each hosts as host (host)}<li class="rise">{host}</li>{/each}
				</ul>
			</div>

			<section class="live rise" data-ui aria-labelledby="live-title">
				<div class="head">
					<h3 id="live-title">{t.share.history}</h3>
					<span class="label">{ui.captures.length} / 8</span>
				</div>
				{#if ui.captures.length}
					<ul class="thumbs">
						{#each ui.captures as cap (cap.id)}
							<li><Thumb {cap} width={160} /><span>{Math.round(cap.w)} × {Math.round(cap.h)}</span></li>
						{/each}
					</ul>
				{:else}
					<p class="empty">
						<span>{@html t.share.emptyHtml}</span>
					</p>
				{/if}
			</section>
		</div>
	</div>
</Chapter>

<style>
	.stack {
		display: grid;
		gap: clamp(3rem, 6vw, 6rem);
	}
	.flow {
		display: flex;
		flex-wrap: wrap;
		gap: 0 0.7em;
		margin: 0;
		padding: 0;
		list-style: none;
		font: 800 clamp(1.75rem, 1rem + 2.6vw, 3.75rem) / 1.15 var(--font-display);
		letter-spacing: -0.035em;
	}
	.flow svg {
		width: 0.7em;
		height: 0.7em;
		margin-left: 0.5em;
		fill: none;
		stroke: currentColor;
		stroke-width: 3.5;
	}
	.cols {
		display: grid;
		gap: var(--s7);
	}
	.hosts ul {
		columns: 2;
		margin: var(--s4) 0 0;
		padding: 0;
		list-style: none;
		font-size: var(--t-lede);
		line-height: 1.7;
	}
	.live {
		display: grid;
		grid-template-rows: auto 1fr;
		gap: var(--s4);
		min-height: 220px;
		padding: clamp(1.25rem, 2.4vw, 2.25rem);
		background: var(--bg);
		color: var(--text);
	}
	.head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--s3);
	}
	.head .label {
		white-space: nowrap;
	}
	.thumbs {
		display: flex;
		flex-wrap: wrap;
		align-content: start;
		gap: var(--s3);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.thumbs li {
		display: grid;
		gap: var(--s1);
		font-size: 0.8125rem;
		font-variant-numeric: tabular-nums;
	}
	.empty {
		display: grid;
		place-items: center;
		padding: var(--s4);
		text-align: center;
		font-size: var(--t-lede);
	}

	@media (min-width: 900px) {
		.cols {
			grid-template-columns: 1fr 1.6fr;
		}
		.live {
			min-height: 320px;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		@starting-style {
			.thumbs li:first-child {
				opacity: 0;
				transform: scale(0.94);
			}
		}
		.thumbs li:first-child {
			transition:
				opacity 260ms var(--ease-out),
				transform 260ms var(--ease-out);
		}
	}
</style>
