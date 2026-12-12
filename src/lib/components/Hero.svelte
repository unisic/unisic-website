<script lang="ts">
	import Copy from './Copy.svelte';
	import { MS_STORE, RELEASED, VERSION, shot } from '#lib/release.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { t }: { t: Dictionary } = $props();

	const INSTALL = 'curl -fsSL https://unisic.app/install.sh | bash';
	// The command may break after the host, never before the pipe.
	const [INSTALL_HEAD, INSTALL_TAIL] = INSTALL.split(/(?<=app\/)/);
	const PACKAGES = '/docs/installation/#install-from-a-distribution-repository';
	const WINDOWS_DOCS = '/docs/installation/#windows';
	// The compositors named in docs/compositors.md.
	const DESKTOPS = ['Windows', 'KDE Plasma', 'GNOME', 'Hyprland', 'Sway', 'niri', 'Wayfire', 'X11'];
	// Pen, arrow, rectangle, highlight, blur and step, drawn as in the overlay demo.
	const TOOLS = [
		'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
		'M5 19L19 5M10 5h9v9',
		'M4 6h16v12H4z',
		'M8 15l7-9 4 3-7 9H8zM4 21h16',
		'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
		'M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M11 9l2-1v8'
	];

	// A Windows visitor starts on the Store link, not a shell line; the switch covers a wrong guess.
	let windows = $state(false);
	$effect(() => {
		windows = /Windows/.test(navigator.userAgent);
	});
</script>

<section class="hero" aria-labelledby="hero-title">
	<div class="inner wrap">
		<div class="copy">
			<p class="kicker">{t.hero.kicker}</p>
			<h1 id="hero-title">{t.hero.title} <span class="mark">{t.hero.titleMark}</span></h1>
			<p class="lede">{t.hero.lede}</p>
			<div class="desks">
				<p class="label">{t.hero.runsOn}</p>
				<ul>
					{#each DESKTOPS as d (d)}<li>{d}</li>{/each}
					<li><a href="/docs/compositors/">{t.hero.more}</a></li>
				</ul>
			</div>
		</div>

		<figure class="shot">
			<img class="uni" src="/img/uni.webp" alt="" width="376" height="568" />
			<div class="screen">
				<img
					class="app"
					src={shot('capture')}
					width="1060"
					height="700"
					fetchpriority="high"
					alt={t.hero.alt}
				/>
				<!-- The Region card as the overlay frames it, in the screenshot's own pixels. -->
				<div class="sel" aria-hidden="true">
					<span class="size">142 × 197</span>
					{#each ['nw', 'ne', 'se', 'sw'] as corner (corner)}<i class={corner}></i>{/each}
				</div>
				<div class="tools" aria-hidden="true">
					{#each TOOLS as d, i (d)}
						<span class="tool" class:on={i === 1}><svg class="icon" viewBox="0 0 24 24"><path {d} /></svg></span>
					{/each}
				</div>
			</div>
		</figure>

		<div class="term panel">
			<div class="bar" role="group" aria-label={t.hero.platform}>
				<button type="button" aria-pressed={!windows} onclick={() => (windows = false)}>{@render linuxLogo()}Linux</button>
				<button type="button" aria-pressed={windows} onclick={() => (windows = true)}>{@render windowsLogo()}Windows</button>
			</div>
			<!-- Both panes share one grid cell, so switching never changes the panel's height. -->
			<div class="panes">
				<div class="pane" class:off={!windows}>
					<div class="body">
						<a class="btn primary get" href={MS_STORE}>{@render windowsLogo()}Microsoft Store</a>
						<a class="other" href={WINDOWS_DOCS}>{t.hero.windowsOther}</a>
					</div>
					<p class="note">{t.hero.windowsNote}</p>
				</div>
				<div class="pane" class:off={windows}>
					<div class="body">
						<code class="cmd"><span class="prompt" aria-hidden="true">$</span> {INSTALL_HEAD}<wbr /><span class="tail">{INSTALL_TAIL}</span></code>
						<Copy text={INSTALL} />
					</div>
					<div class="note">
						<p>{t.hero.linuxNote}</p>
						<p class="alt">
							<a class="other" href={PACKAGES}>{t.hero.packages}</a>
						</p>
					</div>
				</div>
			</div>
		</div>

		<div class="foot">
			<ul class="facts">
				{#each t.hero.facts as fact (fact)}
					<li><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{fact}</li>
				{/each}
				<li class="ver">v{VERSION}, {RELEASED}</li>
			</ul>
			<p class="more">
				<a href="https://github.com/unisic/unisic">{t.hero.source}</a>
			</p>
		</div>
	</div>
</section>

{#snippet windowsLogo()}
	<svg class="win" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8.5v8.5H3zm9.5 0H21v8.5h-8.5zM3 12.5h8.5V21H3zm9.5 0H21V21h-8.5z" /></svg>
{/snippet}

{#snippet linuxLogo()}
	<!-- Tux from Simple Icons (CC0-1.0). -->
	<svg class="win" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z" /></svg>
{/snippet}

<style>
	.hero {
		display: grid;
		margin-top: 60px;
		padding-block: var(--s7) var(--s8);
		background: var(--deep);
	}
	/* Phones and tablets: the install box comes right after the pitch, the screenshot last. */
	.inner {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas: 'copy' 'term' 'foot' 'shot';
		align-items: end;
	}
	.copy {
		grid-area: copy;
	}

	.kicker {
		margin-bottom: var(--s4);
		font-size: var(--t-lede);
		font-weight: 600;
	}
	h1 {
		max-width: 18ch;
		font-size: clamp(2.75rem, 1.25rem + 4.4vw, 5.75rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 0.98;
	}
	.mark {
		color: var(--accent);
		white-space: nowrap;
	}
	.lede {
		max-width: 54ch;
		margin-top: var(--s5);
		font-size: var(--t-lede);
		line-height: 1.45;
		color: var(--muted);
		text-wrap: pretty;
	}

	.desks {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--s1) var(--s4);
		margin-top: var(--s6);
	}
	.desks ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--s4);
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: var(--t-small);
		font-weight: 600;
	}
	.desks a {
		color: var(--accent);
	}

	.shot {
		grid-area: shot;
		position: relative;
		margin: var(--s9) 0 0;
	}
	.screen {
		position: relative;
		overflow: hidden;
		border-radius: var(--r2);
	}
	.app {
		display: block;
		width: 100%;
		border-radius: var(--r2);
		outline: 1px solid oklch(1 0 0 / 0.1);
		outline-offset: -1px;
	}
	/* Percentages of the 1060 × 700 screenshot: the Region card spans 270-412 by 187-384. */
	.sel {
		position: absolute;
		left: 25.47%;
		top: 26.71%;
		width: 13.4%;
		height: 28.14%;
		outline: 1.5px solid var(--accent);
		box-shadow: 0 0 0 100vmax var(--scrim);
	}
	.size {
		position: absolute;
		left: -1px;
		bottom: calc(100% + 5px);
		padding: 1px 6px;
		border-radius: 4px;
		background: var(--accent);
		color: var(--on-accent);
		font: 11px/1.5 var(--font-mono);
		white-space: nowrap;
	}
	.sel i {
		position: absolute;
		width: 8px;
		height: 8px;
		margin: -4px 0 0 -4px;
		border-radius: 2px;
		background: var(--accent);
		box-shadow: 0 0 0 1.5px var(--deep);
	}
	.nw { left: 0; top: 0; }
	.ne { left: 100%; top: 0; }
	.se { left: 100%; top: 100%; }
	.sw { left: 0; top: 100%; }
	.tools {
		position: absolute;
		left: 32.12%;
		top: calc(54.86% + 12px);
		translate: -50% 0;
		display: flex;
		gap: 2px;
		padding: 3px;
		border-radius: var(--r2);
		background: var(--surface);
		box-shadow:
			0 0 0 1px var(--line),
			0 12px 32px -12px rgb(0 0 0 / 0.55);
	}
	.tool {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: var(--r1);
		color: var(--muted);
	}
	.tool .icon {
		width: 15px;
		height: 15px;
	}
	.tool.on {
		background: var(--accent);
		color: var(--on-accent);
	}
	/* The overlay opens once on load: the screen dims around the frame, then the tools rise under it. */
	@media (prefers-reduced-motion: no-preference) {
		.sel {
			animation: open 500ms var(--ease-out) 300ms both;
		}
		.tools {
			animation: rise 400ms var(--ease-out) 700ms both;
		}
	}
	@keyframes open {
		from {
			opacity: 0;
			transform: scale(0.94);
		}
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
	.win {
		width: 16px;
		height: 16px;
		flex: none;
		fill: currentColor;
	}
	:global([data-theme='latte']) .app {
		outline-color: oklch(0 0 0 / 0.1);
	}
	.uni {
		position: absolute;
		right: var(--s5);
		bottom: calc(100% - 16px);
		width: 72px;
		pointer-events: none;
	}
	.term {
		grid-area: term;
		margin-top: var(--s7);
	}
	.bar {
		display: flex;
		gap: var(--s2);
		padding: var(--s3);
		border-bottom: 1px solid var(--line);
	}
	.bar button {
		display: inline-flex;
		flex: 1 1 0;
		justify-content: center;
		align-items: center;
		gap: var(--s2);
		min-height: 44px;
		padding-inline: var(--s4);
		border: 0;
		border-radius: var(--r2);
		background: var(--surface);
		box-shadow: inset 0 0 0 1px var(--line-strong);
		color: var(--text);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.bar button:hover {
		box-shadow: inset 0 0 0 1px var(--accent);
	}
	.bar button[aria-pressed='true'] {
		background: color-mix(in oklch, var(--accent) 22%, var(--surface));
		box-shadow: inset 0 0 0 2px var(--accent);
	}
	.bar button:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.panes {
		display: grid;
	}
	.pane {
		grid-area: 1 / 1;
	}
	.pane.off {
		visibility: hidden;
	}
	.body {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s4) var(--s5);
		padding: var(--s5) var(--s5) var(--s3);
	}
	.get {
		min-height: 48px;
		padding-inline: var(--s5);
	}
	.other {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--accent);
	}
	.cmd {
		flex: 1 1 24ch;
		min-width: 0;
		font-size: clamp(1rem, 0.6rem + 1.5vw, 1.5rem);
		line-height: 1.4;
		overflow-wrap: break-word;
	}
	.tail {
		white-space: nowrap;
	}
	.prompt {
		color: var(--success);
		user-select: none;
	}
	.term .body :global(.copy) {
		min-height: 48px;
		padding: 0 var(--s5);
		border-radius: var(--r2);
		background: var(--accent);
		color: var(--on-accent);
		font-size: var(--t-body);
	}
	@media (hover: hover) and (pointer: fine) {
		.term .body :global(.copy:hover) {
			background: color-mix(in oklab, var(--accent) 86%, var(--text));
		}
	}
	.note {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--s3) var(--s5);
		padding: 0 var(--s5) var(--s5);
		font-size: var(--t-small);
		color: var(--muted);
	}

	.alt {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s2) var(--s5);
	}

	.foot {
		grid-area: foot;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--s1) var(--s6);
		margin-top: var(--s3);
		font-size: var(--t-small);
	}
	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s2) var(--s4);
		margin: 0;
		padding: 0;
		list-style: none;
		font-weight: 600;
	}
	.facts li {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	.facts .icon {
		width: 16px;
		height: 16px;
		color: var(--success);
	}
	.facts .ver {
		color: var(--muted);
	}
	.more {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--s5);
	}
	.more a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--accent);
	}

	@media (min-width: 1100px) {
		.inner {
			grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
			grid-template-areas: 'copy shot' 'term term' 'foot foot';
			column-gap: var(--s8);
			align-items: center;
		}
		h1 {
			font-size: min(5rem, 1.25rem + 4.4vw);
		}
		.uni {
			width: 96px;
		}
	}
</style>
