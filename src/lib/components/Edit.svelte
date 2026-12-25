<script lang="ts">
	import Chapter from './Chapter.svelte';
	import Frame from './Frame.svelte';
	import { shot } from '#lib/release.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { t }: { t: Dictionary } = $props();
</script>

<Chapter id="edit" mode="measure" ground="deep" title={t.edit.title} lede={t.edit.lede}>
	<div class="wrap">
		<Frame src={shot('edit')} width={1600} height={945} alt={t.edit.alt} />
	</div>
</Chapter>
