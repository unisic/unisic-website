<script lang="ts">
	import { page } from '$app/state';
	import { changelog, home } from '#lib/i18n/locales.js';

	const words = $derived(page.data.chrome.footer);
	const root = $derived(home(page.data.lang));
	const groups = $derived([
		{
			title: 'Unisic',
			links: [
				{ href: `${root}#capture`, text: words.capture },
				{ href: `${root}#record`, text: words.record },
				{ href: '/docs/hotkeys/', text: words.hotkeys },
				{ href: `${root}#compare`, text: words.compared },
				{ href: '/docs/installation/', text: words.install }
			]
		},
		{
			title: words.project,
			links: [
				{ href: 'https://github.com/unisic/unisic', text: words.source },
				{ href: 'https://github.com/unisic/unisic/releases/latest', text: words.releases },
				{ href: changelog(page.data.lang), text: words.changelog },
				{ href: 'https://github.com/unisic/unisic/issues', text: words.bug },
				{ href: '/docs/', text: words.docs },
				{ href: '/docs/installation/#code-signing-policy', text: words.signing },
				{ href: '/privacy/', text: words.privacy }
			]
		},
		{
			title: words.community,
			links: [
				{ href: 'https://discord.gg/U2Eyw6xQBz', text: 'Discord' },
				{ href: '/themes/', text: words.themes },
				{ href: 'https://ko-fi.com/unisic', text: words.kofi },
				{ href: 'https://buy.stripe.com/8x228revfeTdbEDcbx3cc00', text: words.card }
			]
		}
	]);
</script>

<footer class="foot field">
	<div class="wrap">
		<div class="close">
			<img class="uni rise" src="/img/uni.webp?v=2" alt={words.mascot} width="376" height="568" loading="lazy" decoding="async" />
			<nav class="groups" aria-label={words.label}>
				{#each groups as g (g.title)}
					<div class="rise">
						<h3>{g.title}</h3>
						<ul>
							{#each g.links as l (l.href)}
								<li><a class="draw" href={l.href}>{l.text}</a></li>
							{/each}
						</ul>
					</div>
				{/each}
			</nav>
		</div>
		<p class="legal">
			{@html words.legalHtml}
			{#if page.route.id === '/[[lang=locale]]'}
				<a href="https://www.metmuseum.org/art/collection/search/45434">Hokusai, Under the Wave off Kanagawa, The Metropolitan Museum of Art</a>, CC0.
			{/if}
		</p>
	</div>
	<a class="name" href="{root}#main" aria-label="Unisic"
		>{#each 'Unisic' as letter, i (i)}<span class="rise">{letter}</span>{/each}</a
	>
</footer>

<style>
	.foot {
		overflow: hidden;
		padding-top: var(--gap);
	}
	.close {
		display: grid;
		gap: var(--s7);
		align-items: end;
	}
	.uni {
		width: clamp(150px, 22vw, 320px);
		transform-origin: 50% 100%;
		transition: transform 420ms var(--ease-out);
	}
	.groups {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
		gap: var(--s6);
	}
	/* Phones: the longest group stands beside the two short ones. */
	@media (max-width: 620px) {
		.groups {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: var(--s6) var(--s4);
			hyphens: auto;
			hyphenate-limit-chars: 12 4 4;
			overflow-wrap: anywhere;
		}
		.groups > :nth-child(2) {
			grid-row: span 2;
		}
	}
	.groups ul {
		display: grid;
		margin: var(--s3) 0 0;
		padding: 0;
		list-style: none;
	}
	.groups a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		text-decoration: none;
	}
	.foot a:focus-visible {
		outline-color: var(--on-accent);
	}
	@media (hover: hover) and (pointer: fine) {
		.uni:hover {
			transform: rotate(-4deg) scale(1.03);
		}
		.name span:hover {
			transform: translateY(-6%);
		}
	}
	.uni:active {
		transform: scale(1.04, 0.94);
	}
	.name span {
		display: inline-block;
		text-indent: 0;
		transition: transform 320ms var(--ease-out);
	}
	@media (prefers-reduced-motion: reduce) {
		.uni,
		.name span {
			transition: none;
			transform: none;
		}
	}
	.legal {
		max-width: 90ch;
		margin-top: var(--s8);
		font-size: var(--t-small);
	}
	/* The name runs the width of the page and stands on its bottom edge. */
	.name {
		display: block;
		margin: clamp(1.5rem, 4vw, 4rem) 0 -0.06em;
		font: 800 34.5vw / 0.8 var(--font-display);
		letter-spacing: -0.05em;
		text-indent: -0.04em;
		text-align: center;
		text-decoration: none;
		white-space: nowrap;
	}

	@media (min-width: 900px) {
		.close {
			grid-template-columns: 1fr 2fr;
		}
	}
</style>
