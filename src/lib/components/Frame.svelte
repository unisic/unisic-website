<script lang="ts">
	import type { Snippet } from 'svelte';
	import { inview } from '#lib/ui.svelte.js';

	let {
		src,
		alt,
		width,
		height,
		children
	}: { src: string; alt: string; width: number; height: number; children?: Snippet } = $props();

	let shown = $state(false);
</script>

<!-- A picture held in the capture frame of the overlay: the frame opens around it once. -->
<figure class="frame" data-shown={shown} {@attach inview((v) => (shown ||= v), '0px 0px -12% 0px')}>
	<div class="clip">
		<img {src} {alt} {width} {height} loading="lazy" decoding="async" />
		{@render children?.()}
	</div>
	<i class="nw"></i><i class="ne"></i><i class="sw"></i><i class="se"></i>
</figure>

<style>
	.frame {
		position: relative;
		margin: 0;
		outline: 3px solid var(--mode);
	}
	.clip {
		position: relative;
		overflow: hidden;
		background: var(--deep);
	}
	img {
		width: 100%;
	}
	i {
		position: absolute;
		width: 14px;
		height: 14px;
		background: var(--mode);
		transition: scale 200ms var(--ease-out);
	}
	@media (hover: hover) and (pointer: fine) {
		.frame:hover i {
			scale: 1.5;
		}
	}
	.nw { left: -8px; top: -8px; }
	.ne { right: -8px; top: -8px; }
	.sw { left: -8px; bottom: -8px; }
	.se { right: -8px; bottom: -8px; }

	@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
		.frame {
			transition: transform 800ms var(--ease-out);
		}
		.frame[data-shown='false'] {
			transform: scale(0.94);
		}
		.clip {
			transition: clip-path 800ms var(--ease-out);
		}
		[data-shown='false'] .clip {
			clip-path: inset(12% 18%);
		}
	}
</style>
