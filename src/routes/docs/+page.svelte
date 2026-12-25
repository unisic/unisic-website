<script lang="ts">
	import Embed from '#lib/components/Embed.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const description =
		'Guides for installing, configuring and using Unisic, the open-source screenshot and screen recorder for Linux and Windows.';
</script>

<svelte:head>
	<title>Documentation - Unisic</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://unisic.app/docs/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://unisic.app/docs/" />
	<meta property="og:title" content="Unisic documentation" />
	<meta property="og:description" content={description} />
</svelte:head>

<Embed title="Unisic documentation" description={description} url="https://unisic.app/docs/" />

<header class="intro">
	<h1>Everything after the hotkey.</h1>
	<p class="lede">
		Install it, pick what your compositor supports, rebind the keys and point uploads at your own server. Every page is a
		Markdown file in the website repository, so a fix is one pull request.
	</p>
</header>

<div class="groups">
	{#each data.groups as g, i (g.group)}
		<section class="group" aria-labelledby="group-{i}">
			<h2 id="group-{i}">{g.group}</h2>
			<ul>
				{#each g.docs as d (d.slug)}
					<li>
						<a class="page" href="/docs/{d.slug}/">
							<span class="t">{d.title}</span>
							<span class="d">{d.description}</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

<style>
	.intro {
		display: grid;
		gap: var(--s4);
		margin-bottom: var(--s8);
	}
	h1 {
		font-size: var(--t-title);
		text-wrap: balance;
	}
	.lede {
		max-width: 60ch;
		font-size: var(--t-lede);
		line-height: 1.45;
		text-wrap: pretty;
	}
	.groups {
		display: grid;
		gap: var(--s9);
	}
	.group {
		display: grid;
		gap: var(--s4) var(--s6);
	}
	h2 {
		font-size: var(--t-h3);
	}
	ul {
		display: grid;
		gap: 2px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.page {
		display: grid;
		gap: var(--s1) var(--s6);
		padding: var(--s4) var(--s5);
		background: var(--surface);
		color: var(--text);
		text-decoration: none;
		transition: background-color 150ms ease;
	}
	.t {
		font-weight: 700;
		font-size: 1.25rem;
	}
	.d {
		text-wrap: pretty;
	}
	@media (hover: hover) and (pointer: fine) {
		.page:hover {
			background: var(--surface-hi);
		}
	}
	@media (min-width: 1100px) {
		.group {
			grid-template-columns: 12rem minmax(0, 1fr);
		}
		.page {
			grid-template-columns: 14rem minmax(0, 1fr);
			align-items: baseline;
		}
	}
</style>
