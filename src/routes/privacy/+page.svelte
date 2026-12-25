<script lang="ts">
	import Embed from '#lib/components/Embed.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const description = 'What Unisic sends over the network, when, and to whom. No telemetry, no analytics, no account.';
</script>

<svelte:head>
	<title>{data.title} - Unisic</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://unisic.app/privacy/" />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://unisic.app/privacy/" />
	<meta property="og:title" content="Unisic privacy policy" />
	<meta property="og:description" content={description} />
</svelte:head>

<Embed title="Unisic privacy policy" description={description} url="https://unisic.app/privacy/" />

<Topbar />
<main id="main" tabindex="-1" class="wrap">
	<header class="intro">
		<h1>{data.title}</h1>
	</header>
	<article>
		<Prose html={data.html} />
	</article>
	<p class="source">
		Source: <a href="https://github.com/unisic/unisic/blob/main/PRIVACY.md">PRIVACY.md</a> in the Unisic repository,
		where every change to this policy is on record.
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
	}
	h1 {
		font-size: var(--t-title);
		text-wrap: balance;
	}
	article {
		min-width: 0;
		max-width: 75ch;
	}
	.source {
		color: var(--muted);
	}
</style>
