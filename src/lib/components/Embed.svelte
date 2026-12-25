<script lang="ts">
	import { page } from '$app/state';
	import { SITE_URL } from '#lib/i18n/locales.js';

	let { title, description, url }: { title: string; description: string; url: string } = $props();

	const button = (label: string, href: string) => ({ type: 2, style: 5, label, url: href });

	/* The card Discord shows for a link to this page (Components V2). It sits in the page because Discord refuses a
	   linked payload from another host, which would leave preview deployments with the plain Open Graph card. */
	const json = $derived.by(() => {
		const body = JSON.stringify({
			component: {
				type: 17,
				accent_color: 0xc8acd6,
				components: [
					{ type: 10, content: `## [${title}](${url})\n${description}` },
					{ type: 12, items: [{ media: { url: `${SITE_URL}/img/og.jpg?v=2` }, description: 'Unisic' }] },
					{
						type: 1,
						components: [
							button(page.data.chrome.install, `${SITE_URL}/docs/installation/`),
							button(page.data.chrome.docs, `${SITE_URL}/docs/`),
							button('GitHub', 'https://github.com/unisic/unisic'),
							button('Discord', 'https://discord.gg/U2Eyw6xQBz')
						]
					}
				]
			}
		}).replace(/</g, '\\u003c');
		// Discord drops an oversized payload instead of falling back, so a long text fails the build.
		const bytes = new TextEncoder().encode(body).length;
		if (bytes > 3000) throw new Error(`Discord embed for ${url} is ${bytes} bytes, limit 3000`);
		return body;
	});
</script>

<svelte:head>
	{@html `<script id="discord:component-embed" type="application/json">${json}</script>`}
</svelte:head>
