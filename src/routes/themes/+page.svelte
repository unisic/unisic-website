<script lang="ts">
	import Embed from '#lib/components/Embed.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import ThemePreview from '#lib/components/ThemePreview.svelte';
	import { RAW, REPO, load, type CommunityTheme } from '#lib/community.js';
	import { reveal, rises, ui } from '#lib/ui.svelte.js';
	import { onMount } from 'svelte';

	const description = 'Color themes for Unisic made and shared by its users. Install one in a click, or submit your own.';

	let themes = $state.raw<CommunityTheme[] | null>(null);
	let error = $state('');

	onMount(() => {
		const ctl = new AbortController();
		load(ctl.signal)
			.then((list) => (themes = list))
			.catch((e: Error) => {
				if (e.name !== 'AbortError') error = e.message;
			});
		return () => ctl.abort();
	});
</script>

<svelte:head>
	<title>Community themes - Unisic</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://unisic.app/themes/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://unisic.app/themes/" />
	<meta property="og:title" content="Unisic community themes" />
	<meta property="og:description" content={description} />
</svelte:head>

<Embed title="Unisic community themes" description={description} url="https://unisic.app/themes/" />

<Topbar />
<main id="main" tabindex="-1" class="wrap">
	<header class="intro">
		<h1 class="enter">Community themes</h1>
		<p class="lede enter" style:--i={1}>
			Themes other Unisic users made and shared. Install opens Unisic and asks before it adds the theme. Made one in
			Settings, Appearance, Make a theme? <a href={REPO}>Submit it</a>.
		</p>
	</header>

	{#if error}
		<p class="note" role="alert">The gallery could not be loaded: {error}. The themes are also on <a href={REPO}>GitHub</a>.</p>
	{:else if themes === null}
		<p class="note" aria-live="polite">Loading the gallery…</p>
		<noscript><p class="note">The gallery needs JavaScript. The themes are also on <a href={REPO}>GitHub</a>.</p></noscript>
	{:else if themes.length === 0}
		<p class="note">No themes yet. <a href={REPO}>Be the first to submit one.</a></p>
	{:else}
		<ul class="grid" {@attach (el) => rises(el, true)}>
			{#each themes as t (t.id)}
				{@const on = ui.trial?.id === t.id}
				<li class="panel card rise">
					<ThemePreview theme={t} />
					<div class="meta">
						<div>
							<h2>{t.name}</h2>
							<p>by {t.author} · {t.isDark ? 'Dark' : 'Light'}</p>
						</div>
						<a href="{RAW}/themes/{t.id}.json">View file</a>
					</div>
					<div class="actions">
						<a class="btn primary" href="unisic://theme/{t.id}">Install</a>
						<button class="btn" type="button" aria-pressed={on} onclick={(e) => reveal(e, () => ui.tryOn(on ? null : t))}>{on ? 'Stop trying' : 'Try it here'}</button>
					</div>
				</li>
			{/each}
		</ul>
	{/if}

	<p class="source">
		Install works from Unisic 0.9.0 on Windows, macOS and Linux. On an older version, save its file
		(View file) into the themes folder. Every theme is reviewed in
		<a href={REPO}>unisic/unisic-themes</a>.
	</p>
</main>
<Footer />

<style>
	main {
		display: grid;
		gap: var(--s6);
		padding-top: calc(60px + var(--s7));
		padding-bottom: var(--s9);
	}
	.intro {
		display: grid;
		gap: var(--s4);
		max-width: 75ch;
	}
	h1 {
		font-size: var(--t-title);
		text-wrap: balance;
	}
	.lede {
		font-size: var(--t-lede);
	}
	.note,
	.source {
		max-width: 75ch;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: var(--s5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.card {
		display: grid;
		gap: var(--s4);
		padding: var(--s4);
	}
	.meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--s3);
	}
	.meta a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--text);
		font-size: var(--t-small);
		white-space: nowrap;
	}
	.meta h2 {
		font-size: inherit;
		font-weight: 600;
	}
	.meta p {
		color: var(--muted);
		font-size: var(--t-small);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s2);
	}
</style>
