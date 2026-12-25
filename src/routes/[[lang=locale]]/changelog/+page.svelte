<script lang="ts">
	import Embed from '#lib/components/Embed.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { SITE_URL } from '#lib/i18n/locales.js';
	import type { PageProps } from './$types';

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
	const newest = $derived(data.versions[0]);
</script>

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
			<h1>{t.title}</h1>
			<nav class="langs" aria-label={t.language}>
				<a href={WORDS.en.path} lang="en" hreflang="en" aria-current={t === WORDS.en ? 'page' : undefined}>English</a>
				<a href={WORDS.pl.path} lang="pl" hreflang="pl" aria-current={t === WORDS.pl ? 'page' : undefined}>Polski</a>
			</nav>
		</div>
		<p class="lede">{t.description}</p>
	</header>

	<div class="shell">
		<nav class="side" aria-label={t.sections}>
			<a class="to-version" href="#{newest.id}">{newest.title}</a>
			<ul>
				{#each newest.groups as group (group.id)}
					<li>
						<a href="#{group.id}" data-kind={group.kind}>
							<span class="dot"></span>{group.title}<span class="count">{group.items.length}</span>
						</a>
					</li>
				{/each}
			</ul>
			<p id="older-versions">{t.older}</p>
			<ul class="older" aria-labelledby="older-versions">
				{#each data.versions.slice(1) as version (version.id)}
					<li><a href="#{version.id}">{version.title}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="versions">
			{#each data.versions as version (version.id)}
				<article aria-labelledby={version.id}>
					<h2 id={version.id}>{version.title}</h2>
					{#each version.groups as group (group.id)}
						<section aria-labelledby={group.id}>
							<h3 id={group.id} data-kind={group.kind}>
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
				</article>
			{/each}
		</div>
	</div>
</main>
<Footer />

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
		font-weight: 600;
		text-decoration: none;
		transition: background-color 150ms ease;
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
		display: none;
	}

	.versions,
	article {
		display: grid;
		gap: var(--s8);
		min-width: 0;
	}
	article {
		gap: var(--s7);
	}
	h2 {
		font-size: var(--t-h3);
	}
	h3 {
		display: flex;
		align-items: center;
		gap: var(--s3);
		font-size: 1.5rem;
	}
	.items li {
		display: grid;
		gap: var(--s2);
		padding-block: var(--s4);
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
		.side li a:hover {
			background: var(--surface-hi);
		}
	}
	@media (min-width: 900px) {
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
		.to-version {
			display: block;
			padding: var(--s2) var(--s3);
			font-family: var(--font-display);
			font-weight: 700;
			text-decoration: none;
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
