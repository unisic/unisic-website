<script lang="ts">
	import Embed from '#lib/components/Embed.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { LOCALES, SITE_URL, support } from '#lib/i18n/locales.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const SPONSORS = 'https://github.com/sponsors/D3anDark';
	const STRIPE = 'https://buy.stripe.com/8x228revfeTdbEDcbx3cc00';
	const words = $derived(data.chrome.footer);
	const url = $derived(SITE_URL + support(data.lang));
</script>

<svelte:head>
	<title>{words.support}</title>
	<meta name="description" content={data.t.lede} />
	<link rel="canonical" href={url} />
	{#each LOCALES as l (l.code)}
		<link rel="alternate" hreflang={l.code} href={SITE_URL + support(l.code)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={SITE_URL + support('en')} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={words.support} />
	<meta property="og:description" content={data.t.lede} />
</svelte:head>

<Embed title={words.support} description={data.t.lede} {url} />

<Topbar />
<main id="main" tabindex="-1" class="wrap">
	<div class="text">
		<h1 class="enter">{words.support}</h1>
		<p class="lede enter" style:--i={1}>{data.t.lede}</p>
		<div class="actions enter" style:--i={2}>
			<a class="btn primary" href={SPONSORS}>{words.sponsor}</a>
			<a class="btn" href={STRIPE}>{words.stripe}</a>
		</div>
		<ul class="enter" style:--i={3}>
			{#each data.t.notes as note (note)}
				<li>{note}</li>
			{/each}
		</ul>
	</div>
	<img class="enter" style:--i={1} src="/img/uni-hearts.webp" alt={words.mascot} width="702" height="708" decoding="async" />
</main>
<Footer />

<style>
	main {
		display: grid;
		gap: var(--s7);
		align-items: center;
		padding-top: calc(60px + var(--s7));
		padding-bottom: var(--s9);
	}
	.text {
		display: grid;
		gap: var(--s5);
		min-width: 0;
	}
	h1 {
		font-size: var(--t-title);
		overflow-wrap: break-word;
	}
	.lede {
		max-width: 50ch;
		font-size: var(--t-lede);
		line-height: 1.45;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s3);
	}
	ul {
		display: grid;
		gap: var(--s2);
		margin: 0;
		padding-left: 1.2em;
		color: var(--muted);
	}
	img {
		width: min(100%, 340px);
		justify-self: center;
	}
	@media (min-width: 900px) {
		main {
			grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
			min-height: 100svh;
		}
		img {
			width: min(100%, 560px);
		}
	}
</style>
