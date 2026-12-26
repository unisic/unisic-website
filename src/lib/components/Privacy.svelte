<script lang="ts">
	import Chapter from './Chapter.svelte';
	import type { Dictionary } from '#lib/i18n/en.js';

	// The host is on the wire diagram above the log, so the log shows only the path.
	const PATH = '/repos/unisic/unisic/releases/latest'.split('/').slice(1);

	let { t }: { t: Dictionary } = $props();
	let updates = $state(true);
</script>

<Chapter
	id="privacy"
	ground="deep"
	title={t.privacy.title}
	lede={t.privacy.lede}
>
	<div class="grid wrap">
		<div class="wire panel rise" data-ui data-on={updates}>
			<div class="ends" aria-hidden="true">
				<span class="node">Unisic</span>
				<span class="line"></span>
				<span class="node">api.github.com</span>
			</div>

			<ol class="log" aria-label={t.privacy.log}>
				{#if updates}
					{#each t.privacy.when as when, i (when)}
						<li class="enter" style:--i={i}>
							<span class="when">{when}</span>
							<code>GET {#each PATH as seg, i (i)}/{seg}<wbr />{/each}</code>
							<span class="ok">200</span>
						</li>
					{/each}
				{:else}
					<li class="none enter">{t.privacy.none}</li>
				{/if}
			</ol>

			<button
				class="switch"
				type="button"
				role="switch"
				aria-checked={updates}
				aria-describedby="privacy-demo"
				onclick={() => (updates = !updates)}
			>
				<span class="track" aria-hidden="true"><i></i></span>
				<span>
					{t.privacy.updates}
					<span id="privacy-demo" class="demo">{t.privacy.demo}</span>
				</span>
			</button>
		</div>

		<div class="side">
			<p class="rise">{t.privacy.uploads}</p>
			<a href="/docs/introduction/#privacy">{t.privacy.sent}</a>
		</div>
	</div>
</Chapter>

<style>
	.grid {
		display: grid;
		gap: var(--s6);
	}
	.wire {
		display: grid;
		gap: clamp(1.25rem, 2vw, 1.5rem);
		padding: clamp(1.25rem, 3vw, 3rem);
	}
	.ends {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: var(--s3);
	}
	.node {
		padding: 8px 12px;
		border-radius: var(--r2);
		background: var(--surface-hi);
		font-weight: 650;
	}
	.line {
		position: relative;
		height: 4px;
		background: var(--line-strong);
	}
	/* The connection reaches the server only while the check is on. */
	.line::after {
		content: '';
		position: absolute;
		inset: 0;
		background: var(--mode);
		transform-origin: left;
		transition: transform 420ms var(--ease-out);
	}
	[data-on='false'] .line::after {
		transform: scaleX(0);
	}
	.log {
		display: grid;
		gap: var(--s2);
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: var(--t-body);
	}
	.log li {
		display: grid;
		grid-template-columns: 9em 1fr auto;
		align-items: baseline;
		gap: var(--s3);
		padding: var(--s2) var(--s3);
		border-radius: var(--r1);
		background: var(--surface-hi);
	}
	.log code {
		min-width: 0;
	}
	.when {
		font-weight: 600;
	}
	.ok {
		font-family: var(--font-mono);
		color: var(--success);
	}
	.log .none {
		display: block;
		color: var(--success);
	}
	@media (max-width: 599px) {
		.log li {
			grid-template-columns: minmax(0, 1fr) auto;
			row-gap: var(--s1);
		}
		.when {
			grid-column: 1 / -1;
		}
	}

	.switch {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		gap: var(--s3);
		min-height: 44px;
		padding: 0 var(--s2) 0 0;
		border: 0;
		background: transparent;
		color: var(--text);
		font: inherit;
		line-height: var(--lh-ui);
		font-weight: 600;
		text-align: left;
		cursor: pointer;
	}
	.switch .track {
		flex: none;
		position: relative;
		width: 44px;
		height: 26px;
		border-radius: 99px;
		background: var(--surface-hi);
		transition:
			background-color 180ms ease,
			box-shadow 180ms ease;
	}
	.switch .track i {
		position: absolute;
		left: 3px;
		top: 3px;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--text);
		transition:
			transform 220ms var(--ease-out),
			scale 160ms var(--ease-out);
	}
	.switch[aria-checked='true'] .track {
		background: var(--mode);
	}
	.switch[aria-checked='true'] .track i {
		background: var(--mode-ink);
		transform: translateX(18px);
	}
	.demo {
		display: block;
		font-size: var(--t-label);
		font-weight: 400;
	}
	.switch:focus-visible {
		outline: 2px solid var(--mode);
		outline-offset: 3px;
		border-radius: var(--r1);
	}
	.switch:active .track i {
		scale: 0.85;
	}
	@media (hover: hover) and (pointer: fine) {
		.switch:hover .track {
			box-shadow: 0 0 0 4px color-mix(in oklab, var(--text) 12%, transparent);
		}
	}

	.side {
		display: grid;
		align-content: start;
		justify-items: start;
		gap: var(--s5);
		font-size: var(--t-lede);
		line-height: 1.45;
	}
	.side a {
		color: var(--accent);
		font-weight: 600;
	}

	@media (min-width: 960px) {
		.grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.8fr);
			gap: clamp(2.5rem, 5vw, 5rem);
			align-items: center;
		}
		.wire {
			order: 1;
		}
	}
</style>
