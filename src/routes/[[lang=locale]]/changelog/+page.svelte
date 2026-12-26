<script lang="ts">
	import { onMount } from 'svelte';
	import Embed from '#lib/components/Embed.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { inview } from '#lib/ui.svelte.js';
	import { SITE_URL } from '#lib/i18n/locales.js';
	import type { PageData, PageProps } from './$types';

	let { data }: PageProps = $props();

	const REPO = 'https://github.com/unisic/unisic';
	const WORDS = {
		en: {
			path: '/changelog/',
			title: 'Changelog',
			description: 'Everything new, improved and fixed in each version of Unisic.',
			older: 'Older versions',
			reported: 'Reported by',
			by: 'By',
			sections: 'Sections',
			language: 'Language'
		},
		pl: {
			path: '/pl/changelog/',
			title: 'Lista zmian',
			description: 'Wszystko, co nowe, ulepszone i naprawione w każdej wersji Unisic.',
			older: 'Starsze wersje',
			reported: 'Zgłoszenie od',
			by: 'Autor:',
			sections: 'Sekcje',
			language: 'Język'
		}
	};
	const t = $derived(data.lang === 'pl' ? WORDS.pl : WORDS.en);
	/** The newest release stays open, and so does what comes after it. */
	const open = $derived(data.versions.slice(0, data.versions[0].id === 'unreleased' ? 2 : 1));
	const older = $derived(data.versions.slice(open.length));

	type Group = PageData['versions'][number]['groups'][number];

	/** The section being read; the list beside it marks the same one. */
	let here = $state('');

	/** Opens the closed version a link points at; the browser scrolls only to what is open. */
	function reveal(id: string) {
		const target = document.getElementById(id);
		const version = target?.closest('details');
		if (!target || !version || version.open) return;
		// No unfolding here: the page must have its full height before it scrolls.
		version.dataset.now = '';
		version.open = true;
		requestAnimationFrame(() => delete version.dataset.now);
		target.scrollIntoView();
	}
	const revealHash = () => reveal(location.hash.slice(1));
	onMount(revealHash);
</script>

<svelte:window onhashchange={revealHash} />

<svelte:head>
	<title>{t.title} - Unisic</title>
	<meta name="description" content={t.description} />
	<link rel="canonical" href={SITE_URL + t.path} />
	<link rel="alternate" hreflang="en" href={SITE_URL + WORDS.en.path} />
	<link rel="alternate" hreflang="pl" href={SITE_URL + WORDS.pl.path} />
	<link rel="alternate" hreflang="x-default" href={SITE_URL + WORDS.en.path} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={SITE_URL + t.path} />
	<meta property="og:title" content="{t.title} - Unisic" />
	<meta property="og:description" content={t.description} />
</svelte:head>

<Embed title="{t.title} - Unisic" description={t.description} url={SITE_URL + t.path} />

<Topbar />
<main id="main" tabindex="-1" class="wrap">
	<header class="intro">
		<div class="top">
			<h1 class="enter">{t.title}</h1>
			<nav class="langs" aria-label={t.language}>
				<a href={WORDS.en.path} lang="en" hreflang="en" aria-current={t === WORDS.en ? 'page' : undefined}>English</a>
				<a href={WORDS.pl.path} lang="pl" hreflang="pl" aria-current={t === WORDS.pl ? 'page' : undefined}>Polski</a>
			</nav>
		</div>
		<p class="lede enter" style:--i={1}>{t.description}</p>
	</header>

	<div class="shell">
		<nav class="side" aria-label={t.sections}>
			{#each open as version (version.id)}
				<a class="to-version" href="#{version.id}">{version.title}</a>
				<ul>
					{#each version.groups as group (group.id)}
						<li>
							<a href="#{group.id}" data-kind={group.kind} aria-current={here === group.id ? 'true' : undefined}>
								<span class="dot"></span>{group.title}<span class="count">{group.items.length}</span>
							</a>
						</li>
					{/each}
				</ul>
			{/each}
			<p id="older-versions">{t.older}</p>
			<ul class="older" aria-labelledby="older-versions">
				{#each older as version (version.id)}
					<li><a href="#{version.id}" onclick={() => reveal(version.id)}>{version.title}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="versions">
			{#each open as version (version.id)}
				<article aria-labelledby={version.id}>
					<h2 id={version.id}>{version.title}</h2>
					{@render sections(version.groups)}
				</article>
			{/each}
			{#each older as version (version.id)}
				<details class="rise">
					<summary>
						<h2 id={version.id}>{version.title}</h2>
						<span class="counts">
							{#each version.groups as group (group.id)}
								<span data-kind={group.kind}><span class="dot"></span>{group.title} {group.items.length}</span>
							{/each}
						</span>
						<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
					</summary>
					{@render sections(version.groups)}
				</details>
			{/each}
		</div>
	</div>
</main>
<Footer />

{#snippet sections(groups: Group[])}
	{#each groups as group (group.id)}
		<section aria-labelledby={group.id} data-kind={group.kind} {@attach inview((v) => v && (here = group.id), '-64px 0px -70% 0px')}>
			<h3 id={group.id}>
				<span class="dot"></span>{group.title}<span class="count">{group.items.length}</span>
			</h3>
			<ul class="items">
				{#each group.items as item (item.title)}
					<li>
						<h4>{item.title}</h4>
						<div class="text">
							<Prose html={item.html} />
							{#if item.issue || item.who}
								<p class="note">
									{#if item.issue}<a href="{REPO}/issues/{item.issue}">#{item.issue}</a>{/if}
									{#if item.who}
										<span>{item.issue ? t.reported : t.by} <a href="https://github.com/{item.who}">{item.who}</a></span>
									{/if}
								</p>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
{/snippet}

<style>
	main {
		display: grid;
		gap: var(--s7);
		padding-top: calc(60px + var(--s7));
		padding-bottom: var(--s9);
	}
	.intro {
		display: grid;
		gap: var(--s4);
	}
	.top {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s4);
		align-items: center;
		justify-content: space-between;
	}
	h1 {
		font-size: var(--t-title);
	}
	.lede {
		max-width: 60ch;
		font-size: var(--t-lede);
		line-height: 1.45;
	}
	.langs {
		display: flex;
		gap: var(--s1);
		padding: var(--s1);
		border-radius: var(--r2);
		background: var(--surface);
	}
	.langs a {
		display: grid;
		place-items: center;
		min-height: 36px;
		padding: 0 var(--s3);
		border-radius: var(--r1);
		color: var(--muted);
		font-size: var(--t-small);
		line-height: var(--lh-ui);
		font-weight: 600;
		text-decoration: none;
		transition: color 150ms ease;
	}
	.langs a[aria-current] {
		background: var(--accent);
		color: var(--on-accent);
	}

	.shell {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--s6);
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	[data-kind='new'] {
		--kind: var(--success);
	}
	[data-kind='improved'] {
		--kind: var(--accent);
	}
	[data-kind='fixed'] {
		--kind: var(--c-gif);
	}
	.dot {
		flex: none;
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--kind);
	}
	.count {
		color: var(--muted);
		font-family: var(--font-body);
		font-size: var(--t-small);
		font-weight: 500;
		font-variant-numeric: tabular-nums;
		letter-spacing: 0;
	}

	.side ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s2);
	}
	.side li a {
		display: flex;
		align-items: center;
		gap: var(--s2);
		min-height: 40px;
		padding: 0 var(--s3);
		border-radius: var(--r1);
		background: var(--surface);
		color: var(--text);
		font-size: var(--t-small);
		line-height: var(--lh-ui);
		font-weight: 600;
		text-decoration: none;
		transition: background-color 150ms ease;
	}
	.side .dot {
		transition: scale 200ms var(--ease-out);
	}
	.side a[aria-current] {
		background: var(--surface-hi);
	}
	.side a[aria-current] .dot,
	.side a:hover .dot {
		scale: 1.5;
	}
	.side p {
		margin: var(--s4) 0 var(--s2);
		color: var(--muted);
		font-size: var(--t-small);
	}
	.side .older {
		flex-wrap: nowrap;
		overflow-x: auto;
	}
	.to-version {
		display: block;
		padding: var(--s2) var(--s3);
		font-family: var(--font-display);
		font-weight: 700;
		text-decoration: none;
	}
	ul + .to-version {
		margin-top: var(--s3);
	}

	.versions {
		--pad: var(--s4);
		display: grid;
		gap: var(--s4);
		min-width: 0;
	}
	article {
		margin-bottom: var(--s7);
	}
	h2 {
		font-size: clamp(2rem, 1.5rem + 2vw, 3rem);
		line-height: 1.1;
	}
	section {
		margin-top: var(--s5);
		background: var(--surface);
	}
	/* Stays under the top bar, so a long list always says which section it is. */
	h3 {
		position: sticky;
		top: 60px;
		display: flex;
		align-items: center;
		gap: var(--s3);
		padding: var(--s4) var(--pad);
		background: color-mix(in oklab, var(--kind) 26%, var(--surface));
		font-size: 1.5rem;
	}
	h3 .count {
		color: inherit;
	}
	h3 .dot {
		width: 14px;
		height: 14px;
	}
	.items {
		padding: var(--s3) var(--pad);
	}
	.items li {
		display: grid;
		gap: var(--s2);
		padding-block: var(--s4);
	}

	summary {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--s2) var(--s4);
		padding: var(--s4) var(--pad);
		background: var(--surface);
		cursor: pointer;
		list-style: none;
		transition: background-color 150ms ease;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary h2 {
		font-size: var(--t-h3);
	}
	summary svg {
		grid-area: 1 / -2;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		transition: transform 280ms var(--ease-out);
	}
	details[open] summary svg {
		transform: rotate(180deg);
	}
	details[open] {
		margin-bottom: var(--s7);
	}
	summary:active {
		background: var(--surface-hi);
	}
	/* Browsers that cannot animate to an automatic height only fade the notes in. */
	details::details-content {
		opacity: 0;
	}
	details[open]::details-content {
		opacity: 1;
	}
	@media (prefers-reduced-motion: no-preference) {
		details {
			interpolate-size: allow-keywords;
			transition: margin-bottom 360ms var(--ease-out);
		}
		details::details-content {
			height: 0;
			overflow: clip;
			transition:
				height 360ms var(--ease-out),
				opacity 280ms ease,
				content-visibility 360ms allow-discrete;
		}
		details[open]::details-content {
			height: auto;
		}
		details:global([data-now])::details-content {
			transition: none;
		}
		summary:hover svg {
			translate: 0 3px;
		}
		details[open] summary:hover svg {
			translate: 0 -3px;
		}
	}
	.counts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s1) var(--s4);
		font-size: var(--t-small);
	}
	.counts > span {
		display: flex;
		align-items: center;
		gap: var(--s2);
	}
	h4 {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--t-body);
		font-weight: 700;
		line-height: 1.35;
		text-wrap: balance;
	}
	.text {
		min-width: 0;
		font-size: 1rem;
		line-height: 1.6;
	}
	.text :global(.prose) {
		color: inherit;
	}
	.text :global(.prose > :last-child) {
		margin-bottom: 0;
	}
	.note {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s1) var(--s3);
		margin-top: var(--s3);
		font-size: var(--t-small);
	}
	.note a {
		color: var(--accent);
	}

	@media (hover: hover) and (pointer: fine) {
		.langs a:not([aria-current]):hover {
			color: var(--text);
		}
		summary:hover,
		.side li a:hover {
			background: var(--surface-hi);
		}
	}
	@media (min-width: 900px) {
		.versions {
			--pad: var(--s5);
		}
		summary {
			grid-template-columns: 110px minmax(0, 1fr) auto;
		}
		.shell {
			grid-template-columns: 200px minmax(0, 1fr);
			gap: var(--s8);
		}
		.side {
			position: sticky;
			top: calc(60px + var(--s5));
			align-self: start;
			max-height: calc(100dvh - 60px - var(--s6));
			overflow-y: auto;
		}
		.side ul,
		.side .older {
			display: grid;
			gap: 2px;
		}
		.side p {
			padding-left: var(--s3);
		}
		.side li a {
			background: transparent;
		}
		.side .count {
			margin-left: auto;
		}
	}
	@media (min-width: 1100px) {
		.items li {
			grid-template-columns: 260px minmax(0, 1fr);
			gap: var(--s6);
		}
	}
</style>
