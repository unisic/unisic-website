<script lang="ts">
	import { onMount } from 'svelte';
	import { ui, reduced } from '#lib/ui.svelte.js';
	import type { Dictionary } from '#lib/i18n/en.js';

	let { words }: { words: Dictionary['overlay'] } = $props();

	type Tool =
		| 'select'
		| 'pen'
		| 'line'
		| 'arrow'
		| 'measure'
		| 'rect'
		| 'ellipse'
		| 'highlight'
		| 'blur'
		| 'step'
		| 'erase';
	type Rect = { x: number; y: number; w: number; h: number };
	type Shape = {
		id: number;
		kind: Exclude<Tool, 'select'>;
		color: string;
		x1: number;
		y1: number;
		x2: number;
		y2: number;
		/** Pen path data and its point count. */
		d?: string;
		n?: number;
		draw?: boolean;
		/** The smart eraser's patch, as an image. */
		fill?: string;
	};
	type Drag =
		| { type: 'move' | 'new' | 'resize'; ox: number; oy: number; start: Rect; edge: string }
		| { type: 'draw' };

	const TOOLS: { id: Tool; key: string; d: string }[] = [
		{ id: 'select', key: 'V', d: 'M6 3l12 9-5.5 1.2L10 19z' },
		{ id: 'pen', key: 'P', d: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3' },
		{ id: 'line', key: 'L', d: 'M5 19L19 5' },
		{ id: 'arrow', key: 'A', d: 'M5 19L19 5M10 5h9v9' },
		{ id: 'measure', key: 'M', d: 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2' },
		{ id: 'rect', key: 'R', d: 'M4 6h16v12H4z' },
		{ id: 'ellipse', key: 'O', d: 'M3 12a9 6 0 1 0 18 0a9 6 0 1 0-18 0' },
		{ id: 'highlight', key: 'H', d: 'M8 15l7-9 4 3-7 9H8zM4 21h16' },
		{ id: 'blur', key: 'B', d: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z' },
		{ id: 'step', key: 'N', d: 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M11 9l2-1v8' },
		{ id: 'erase', key: 'E', d: 'M4 15l9-9 6 6-7 7H8zM14 20h6' }
	];
	const COLORS = ['#FF4757', '#FFD84D', '#2ED573', '#1E90FF', '#C8ACD6', '#FFFFFF'];
	const MAX_SHAPES = 60;
	const MAX_POINTS = 2000;
	const MAX_HISTORY = 40;
	const MIN = 24;
	// The app caps its patch at 192 samples a side. The patch is smooth, so 64 upscaled looks the
	// same here at a ninth of the work.
	const ERASE_MAX = 64;

	let stage: HTMLDivElement;
	let overlay = $state<HTMLDivElement>();
	let shot: HTMLDivElement;
	let wave: HTMLImageElement;
	let subject: HTMLSpanElement;
	let mark: HTMLSpanElement;
	let vline = $state<HTMLDivElement>();
	let hline = $state<HTMLDivElement>();
	let coord = $state<HTMLSpanElement>();

	let W = $state(0);
	let H = $state(0);
	let sel = $state<Rect>({ x: 0, y: 0, w: 0, h: 0 });
	let ready = $state(false);
	let tool = $state<Tool>('select');
	let color = $state(COLORS[0]);
	let shapes = $state.raw<Shape[]>([]);
	let past = $state.raw<Shape[][]>([]);
	let draft = $state.raw<Shape | null>(null);
	let flash = $state(0);
	let hovering = $state(false);
	let drag: Drag | null = null;
	let origin = { left: 0, top: 0 };
	let touched = false;
	let uid = 0;
	let captures = 0;
	let clean: ImageData | null = null;
	let canvas: HTMLCanvasElement | undefined;

	const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
	const norm = (x1: number, y1: number, x2: number, y2: number): Rect => ({
		x: Math.min(x1, x2),
		y: Math.min(y1, y2),
		w: Math.abs(x2 - x1),
		h: Math.abs(y2 - y1)
	});
	const fit = (r: Rect): Rect => {
		const w = Math.min(r.w, W);
		const h = Math.min(r.h, H);
		return { x: clamp(r.x, 0, W - w), y: clamp(r.y, 0, H - h), w, h };
	};
	const box = (s: Shape): Rect =>
		s.kind === 'step' ? { x: s.x1 - 14, y: s.y1 - 14, w: 28, h: 28 } : norm(s.x1, s.y1, s.x2, s.y2);

	function relative(el: Element): Rect {
		const s = stage.getBoundingClientRect();
		const r = el.getBoundingClientRect();
		return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
	}

	/** The picture under the overlay as pixels, for the smart eraser. */
	function pixels(): ImageData | null {
		const c = document.createElement('canvas');
		c.width = Math.max(1, Math.round(W));
		c.height = Math.max(1, Math.round(H));
		const g = c.getContext('2d', { willReadFrequently: true });
		if (!g) return null;
		const r = relative(wave);
		g.drawImage(wave, r.x, r.y, r.w, r.h);
		return g.getImageData(0, 0, c.width, c.height);
	}

	// AnnotationCanvas::smartErasePatch: sample just outside the rectangle, vote out whatever
	// isn't background, then fill with a Coons patch through the four edges.
	function patch(img: ImageData, b: Rect, fast: boolean): string {
		type RGB = number[];
		const { data, width: iw, height: ih } = img;
		const x0 = Math.floor(b.x);
		const y0 = Math.floor(b.y);
		const x1 = Math.max(x0, Math.ceil(b.x + b.w) - 1);
		const y1 = Math.max(y0, Math.ceil(b.y + b.h) - 1);
		const rw = x1 - x0 + 1;
		const rh = y1 - y0 + 1;
		const gw = clamp(rw, 2, ERASE_MAX);
		const gh = clamp(rh, 2, ERASE_MAX);
		const median = (v: number[]) => v.sort((p, q) => p - q)[v.length >> 1];

		// One sample is the per-channel median of a window 3 rows out and 5 along the edge.
		const edge = (x: number, y: number, nx: number, ny: number): RGB => {
			const ch: number[][] = [[], [], []];
			for (let d = 1; d <= (fast ? 1 : 3); d++)
				for (let t = -2; t <= 2; t++) {
					const sx = clamp(x + nx * d + (nx ? 0 : t), 0, iw - 1);
					const sy = clamp(y + ny * d + (ny ? 0 : t), 0, ih - 1);
					for (let k = 0; k < 3; k++) ch[k].push(data[(sy * iw + sx) * 4 + k]);
				}
			return ch.map(median);
		};
		const top: RGB[] = [];
		const bottom: RGB[] = [];
		const left: RGB[] = [];
		const right: RGB[] = [];
		for (let i = 0; i < gw; i++) {
			const x = x0 + Math.floor(((i + 0.5) * rw) / gw);
			top.push(edge(x, y0, 0, -1));
			bottom.push(edge(x, y1, 0, 1));
		}
		for (let j = 0; j < gh; j++) {
			const y = y0 + Math.floor(((j + 0.5) * rh) / gh);
			left.push(edge(x0, y, -1, 0));
			right.push(edge(x1, y, 1, 0));
		}

		// The ring is mostly background: samples far from its median are the object being erased,
		// rebuilt from the inliers on either side of them.
		const strips = [top, bottom, left, right];
		const ring = strips.flat();
		const med = [0, 1, 2].map((k) => median(ring.map((c) => c[k])));
		const dev = (c: RGB) => Math.max(...c.map((v, k) => Math.abs(v - med[k])));
		const thr = Math.max(24, 3 * 1.4826 * median(ring.map(dev)));
		for (const a of strips) {
			const ok = a.map((c) => dev(c) <= thr);
			if (!ok.includes(true)) {
				a.fill(med);
				continue;
			}
			for (let i = 0; i < a.length; i++) {
				if (ok[i]) continue;
				let end = i;
				while (end < a.length && !ok[end]) end++;
				const lo = i - 1;
				const hi = end < a.length ? end : -1;
				for (let g = i; g < end; g++) {
					const t = (g - lo) / (hi - lo);
					a[g] = lo < 0 ? a[hi] : hi < 0 ? a[lo] : a[lo].map((v, k) => Math.round((1 - t) * v + t * a[hi][k]));
				}
				i = end;
			}
		}

		// Coons patch, clamped to the four samples each pixel interpolates so it can't overshoot.
		const avg = (p: RGB, q: RGB) => p.map((v, k) => (v + q[k]) >> 1);
		const c00 = avg(top[0], left[0]);
		const c10 = avg(top[gw - 1], right[0]);
		const c01 = avg(bottom[0], left[gh - 1]);
		const c11 = avg(bottom[gw - 1], right[gh - 1]);
		const out = new ImageData(gw, gh);
		for (let j = 0; j < gh; j++) {
			const v = (j + 0.5) / gh;
			for (let i = 0; i < gw; i++) {
				const u = (i + 0.5) / gw;
				const o = (j * gw + i) * 4;
				for (let k = 0; k < 3; k++) {
					const l = left[j][k];
					const r = right[j][k];
					const t = top[i][k];
					const d = bottom[i][k];
					const bi = (1 - u) * (1 - v) * c00[k] + u * (1 - v) * c10[k] + (1 - u) * v * c01[k] + u * v * c11[k];
					const value = Math.round((1 - u) * l + u * r + (1 - v) * t + v * d - bi);
					out.data[o + k] = clamp(value, Math.min(l, r, t, d), Math.max(l, r, t, d));
				}
				out.data[o + 3] = 255;
			}
		}
		canvas ??= document.createElement('canvas');
		canvas.width = gw;
		canvas.height = gh;
		canvas.getContext('2d')?.putImageData(out, 0, 0);
		return canvas.toDataURL();
	}

	const home = () => fit(relative(subject));

	function demo(draw: boolean): Shape[] {
		const m = relative(mark);
		const tipX = m.x + m.w * 0.6;
		const tipY = m.y - 8;
		const tailX = tipX + W * 0.03;
		const tailY = Math.max(24, tipY - H * 0.2);
		return [
			{ id: ++uid, kind: 'highlight', color: '#FFD84D', x1: m.x, y1: m.y, x2: m.x + m.w, y2: m.y + m.h, draw },
			{ id: ++uid, kind: 'arrow', color: '#FF4757', x1: tailX, y1: tailY, x2: tipX, y2: tipY, draw },
			{ id: ++uid, kind: 'step', color: '#FF4757', x1: tailX, y1: tailY, x2: tailX, y2: tailY, n: 1, draw }
		];
	}

	function commit(next: Shape[]) {
		past = [...past, shapes].slice(-MAX_HISTORY);
		shapes = next.slice(-MAX_SHAPES);
	}

	function undo() {
		if (!past.length) return;
		shapes = past[past.length - 1];
		past = past.slice(0, -1);
	}

	function reset() {
		touched = false;
		sel = home();
		if (shapes.length) commit([]);
	}

	function capture() {
		if (sel.w < MIN || sel.h < MIN) return;
		const node = shot.cloneNode(true) as HTMLElement;
		ui.add({ id: ++captures, node, ...sel, sw: W, sh: H });
		if (!reduced.current) flash++;
	}

	function local(e: PointerEvent) {
		return { x: clamp(e.clientX - origin.left, 0, W), y: clamp(e.clientY - origin.top, 0, H) };
	}

	function down(e: PointerEvent) {
		if (drag || e.button !== 0 || !overlay) return;
		const target = e.target as HTMLElement;
		e.preventDefault();
		overlay.focus({ preventScroll: true });
		const r = stage.getBoundingClientRect();
		origin = { left: r.left, top: r.top };
		const p = local(e);
		const edge = target.closest<HTMLElement>('[data-edge]')?.dataset.edge;
		touched = true;

		if (edge) drag = { type: 'resize', ox: p.x, oy: p.y, start: sel, edge };
		else if (tool === 'select') {
			const inside = p.x >= sel.x && p.x <= sel.x + sel.w && p.y >= sel.y && p.y <= sel.y + sel.h;
			drag = { type: inside ? 'move' : 'new', ox: p.x, oy: p.y, start: sel, edge: '' };
		} else if (tool === 'step') {
			const n = shapes.filter((s) => s.kind === 'step').length + 1;
			commit([...shapes, { id: ++uid, kind: 'step', color, x1: p.x, y1: p.y, x2: p.x, y2: p.y, n }]);
			return;
		} else {
			if (tool === 'erase') clean = pixels();
			drag = { type: 'draw' };
			draft = { id: ++uid, kind: tool, color, x1: p.x, y1: p.y, x2: p.x, y2: p.y, d: `M${p.x} ${p.y}`, n: 1 };
		}
		overlay.setPointerCapture(e.pointerId);
	}

	function move(e: PointerEvent) {
		if (e.pointerType === 'mouse') cross(e);
		if (!drag) return;
		const p = local(e);
		if (drag.type === 'move') {
			const s = drag.start;
			sel = { ...s, x: clamp(s.x + p.x - drag.ox, 0, W - s.w), y: clamp(s.y + p.y - drag.oy, 0, H - s.h) };
		} else if (drag.type === 'new') {
			sel = norm(drag.ox, drag.oy, p.x, p.y);
		} else if (drag.type === 'resize') {
			const s = drag.start;
			sel = norm(
				drag.edge.includes('w') ? p.x : s.x,
				drag.edge.includes('n') ? p.y : s.y,
				drag.edge.includes('e') ? p.x : s.x + s.w,
				drag.edge.includes('s') ? p.y : s.y + s.h
			);
		} else if (draft) {
			if (draft.kind !== 'pen') {
				const next = { ...draft, x2: p.x, y2: p.y };
				if (next.kind === 'erase' && clean) next.fill = patch(clean, box(next), true);
				draft = next;
			} else if ((draft.n ?? 0) < MAX_POINTS)
				draft = {
					...draft,
					d: `${draft.d}L${p.x} ${p.y}`,
					n: (draft.n ?? 0) + 1,
					x1: Math.min(draft.x1, p.x),
					y1: Math.min(draft.y1, p.y),
					x2: Math.max(draft.x2, p.x),
					y2: Math.max(draft.y2, p.y)
				};
		}
	}

	function up() {
		if (!drag) return;
		if ((drag.type === 'new' || drag.type === 'resize') && (sel.w < MIN || sel.h < MIN)) sel = drag.start;
		if (draft) {
			const big = draft.kind === 'pen' ? (draft.n ?? 0) > 2 : Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) > 4;
			if (big) commit([...shapes, draft.kind === 'erase' && clean ? { ...draft, fill: patch(clean, box(draft), false) } : draft]);
			draft = null;
			clean = null;
		}
		drag = null;
	}

	function key(e: KeyboardEvent) {
		const onButton = (e.target as HTMLElement).closest('button');
		const mod = e.ctrlKey || e.metaKey;
		if (mod && e.key.toLowerCase() === 'z') {
			e.preventDefault();
			undo();
			return;
		}
		if (mod || e.altKey) return;
		if (e.key === 'Enter' && !onButton) {
			e.preventDefault();
			capture();
		} else if (e.key === 'Escape') {
			reset();
		} else if (e.key.startsWith('Arrow') && !onButton) {
			e.preventDefault();
			const k = e.shiftKey ? 10 : 1;
			const dx = e.key === 'ArrowLeft' ? -k : e.key === 'ArrowRight' ? k : 0;
			const dy = e.key === 'ArrowUp' ? -k : e.key === 'ArrowDown' ? k : 0;
			touched = true;
			sel = fit({ ...sel, x: sel.x + dx, y: sel.y + dy });
		} else {
			const t = TOOLS.find((t) => t.key === e.key.toUpperCase());
			if (t) tool = t.id;
		}
	}

	let crossFrame = 0;
	let cx = 0;
	let cy = 0;
	function cross(e: PointerEvent) {
		cx = e.clientX;
		cy = e.clientY;
		if (!crossFrame) crossFrame = requestAnimationFrame(paintCross);
	}
	function paintCross() {
		crossFrame = 0;
		if (!vline || !hline || !coord) return;
		const r = stage.getBoundingClientRect();
		const x = Math.round(cx - r.left);
		const y = Math.round(cy - r.top);
		// The label flips to the other side of the cursor near the right edge and the bottom one.
		const lx = x + 14 + coord.offsetWidth > r.width ? x - 14 - coord.offsetWidth : x + 14;
		const ly = y + 14 + coord.offsetHeight > r.height ? y - 14 - coord.offsetHeight : y + 14;
		vline.style.transform = `translateX(${x}px)`;
		hline.style.transform = `translateY(${y}px)`;
		coord.style.transform = `translate(${lx}px, ${ly}px)`;
		coord.textContent = `${x}, ${y}`;
	}

	function head(s: Shape) {
		const a = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
		const L = 18;
		return [a - 0.45, a + 0.45].reduce(
			(pts, b) => `${pts} ${s.x2 - L * Math.cos(b)},${s.y2 - L * Math.sin(b)}`,
			`${s.x2},${s.y2}`
		);
	}

	// A patch is baked from the pixels around it, so a resized picture bakes every one again.
	function rebake() {
		if (![...past, shapes].some((list) => list.some((s) => s.kind === 'erase'))) return;
		const img = pixels();
		if (!img) return;
		const fills = new Map<number, string>();
		const again = (list: Shape[]) =>
			list.map((s) => {
				if (s.kind !== 'erase') return s;
				if (!fills.has(s.id)) fills.set(s.id, patch(img, box(s), false));
				return { ...s, fill: fills.get(s.id) };
			});
		shapes = again(shapes);
		past = past.map(again);
	}

	onMount(() => {
		let frame = 0;
		let gone = false;
		const timers: ReturnType<typeof setTimeout>[] = [];
		const ro = new ResizeObserver(() => {
			if (stage.clientWidth === W && stage.clientHeight === H) return;
			W = stage.clientWidth;
			H = stage.clientHeight;
			if (!ready) return;
			if (touched) {
				sel = fit(sel);
				rebake();
			}
			else {
				sel = home();
				shapes = demo(false);
				past = [];
			}
		});

		wave.decode().catch(() => {}).then(() => {
			if (gone) return;
			W = stage.clientWidth;
			H = stage.clientHeight;
			ro.observe(stage);
			const target = home();
			ready = true;
			if (reduced.current) {
				sel = target;
				shapes = demo(false);
				return;
			}
			const t0 = performance.now();
			const mx = target.x + target.w / 2;
			const my = target.y + target.h / 2;
			const grow = (t: number) => {
				if (touched) return;
				const k = Math.min(1, (t - t0) / 900);
				const e = 1 - (1 - k) ** 4;
				sel = { x: mx - (target.w * e) / 2, y: my - (target.h * e) / 2, w: target.w * e, h: target.h * e };
				if (k < 1) frame = requestAnimationFrame(grow);
				else
					demo(true).forEach((s, i) =>
						timers.push(setTimeout(() => !touched && commit([...shapes, s]), 200 + i * 420))
					);
			};
			frame = requestAnimationFrame(grow);
		});

		return () => {
			gone = true;
			ro.disconnect();
			cancelAnimationFrame(frame);
			cancelAnimationFrame(crossFrame);
			timers.forEach(clearTimeout);
		};
	});

	const shown = $derived(draft ? [...shapes, draft] : shapes);
</script>

<div id="demo" class="stage" data-ui bind:this={stage}>
	<div class="shot" bind:this={shot}>
		<!-- "Under the Wave off Kanagawa", Hokusai, public domain. The two spans place the demo on it. -->
		<div class="picture">
			<img
				src="/img/great-wave.webp"
				srcset="/img/great-wave-small.webp 1200w, /img/great-wave.webp 2200w"
				sizes="max(100vw, 740px)"
				width="2200"
				height="1478"
				alt=""
				draggable="false"
				bind:this={wave}
			/>
			<span class="subject" bind:this={subject}></span>
			<span class="fuji" bind:this={mark}></span>
		</div>

		<div class="blurs">
			{#each shown as s (s.id)}
				{#if s.kind === 'blur'}
					{@const b = box(s)}
					<div class="blur" style:transform="translate({b.x}px, {b.y}px)" style:width="{b.w}px" style:height="{b.h}px"></div>
				{/if}
			{/each}
		</div>

		<svg class="ink" aria-hidden="true">
			{#each shown as s (s.id)}
				{#if s.kind === 'pen'}
					<path d={s.d} stroke={s.color} />
				{:else if s.kind === 'line'}
					<line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.color} />
				{:else if s.kind === 'arrow'}
					<line class:draw={s.draw} pathLength={s.draw ? 1 : undefined} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.color} />
					<polygon class:pop={s.draw} style:--d="380ms" points={head(s)} fill={s.color} stroke={s.color} />
				{:else if s.kind === 'measure'}
					{@const len = Math.round(Math.hypot(s.x2 - s.x1, s.y2 - s.y1))}
					<line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.color} stroke-dasharray="2 6" />
					<circle cx={s.x1} cy={s.y1} r="4" fill={s.color} />
					<circle cx={s.x2} cy={s.y2} r="4" fill={s.color} />
					<text class="len" x={(s.x1 + s.x2) / 2 + 10} y={(s.y1 + s.y2) / 2 - 10}>{len} px</text>
				{:else if s.kind === 'rect'}
					{@const b = box(s)}
					<rect x={b.x} y={b.y} width={b.w} height={b.h} rx="3" stroke={s.color} />
				{:else if s.kind === 'ellipse'}
					{@const b = box(s)}
					<ellipse cx={b.x + b.w / 2} cy={b.y + b.h / 2} rx={b.w / 2} ry={b.h / 2} stroke={s.color} />
				{:else if s.kind === 'highlight'}
					{@const b = box(s)}
					<rect class:sweep={s.draw} class="hl" x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={s.color} />
				{:else if s.kind === 'step'}
					<g class:pop={s.draw}>
						<circle cx={s.x1} cy={s.y1} r="14" fill={s.color} />
						<text class="num" x={s.x1} y={s.y1}>{s.n}</text>
					</g>
				{:else if s.kind === 'erase' && s.fill}
					{@const b = box(s)}
					<image href={s.fill} x={b.x} y={b.y} width={b.w} height={b.h} preserveAspectRatio="none" />
				{/if}
				{#if (s.kind === 'blur' || s.kind === 'erase') && s === draft}
					{@const b = box(s)}
					<rect x={b.x} y={b.y} width={b.w} height={b.h} stroke={s.color} stroke-dasharray="6 6" stroke-width="1.5" />
				{/if}
			{/each}
		</svg>
	</div>

	{#if ready}
		<!-- role="application" is a focusable widget that owns its keys; the lint counts it as static -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
		<div
			class="overlay"
			bind:this={overlay}
			role="application"
			aria-label={words.label}
			aria-describedby="overlay-hint"
			tabindex="0"
			data-tool={tool}
			onpointerdown={down}
			onpointermove={move}
			onpointerup={up}
			onpointercancel={up}
			onpointerenter={(e) => (hovering = e.pointerType === 'mouse')}
			onpointerleave={() => (hovering = false)}
			onkeydown={key}
		>
			<div class="cross" class:on={hovering} aria-hidden="true">
				<div class="v" bind:this={vline}></div>
				<div class="h" bind:this={hline}></div>
				<span class="xy" bind:this={coord}></span>
			</div>

			<div
				class="frame"
				style:transform="translate({sel.x}px, {sel.y}px)"
				style:width="{sel.w}px"
				style:height="{sel.h}px"
			>
				<span class="size" class:inside={sel.y < 30}>{Math.round(sel.w)} × {Math.round(sel.h)}</span>
				{#each ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as edge (edge)}
					<span class="handle {edge}" data-edge={edge}></span>
				{/each}
				{#key flash}
					{#if flash}<span class="flash"></span>{/if}
				{/key}
			</div>
		</div>
	{/if}
</div>

<div class="dock" data-ui>
	<p id="overlay-hint" class="hint">
		{words.hint}
		<span class="keys">{words.keys}</span>
		<span class="sr-only" aria-live="polite">{words.tool} {words.tools[tool]}</span>
	</p>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="tools" class:off={!ready} onkeydown={key}>
		<div class="group slide" role="group" aria-label={words.toolsLabel}>
			{#each TOOLS as t (t.id)}
				<button type="button" class="tool" aria-pressed={tool === t.id} title="{words.tools[t.id]} ({t.key})" onclick={() => (tool = t.id)}>
					<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={t.d} /></svg>
					<span class="sr-only">{words.tools[t.id]}</span>
				</button>
			{/each}
		</div>
		<div class="group" role="group" aria-label={words.colorLabel}>
			{#each COLORS as c, i (c)}
				<button type="button" class="swatch" aria-pressed={color === c} aria-label={words.colors[i]} style:--c={c} onclick={() => (color = c)}></button>
			{/each}
		</div>
		<div class="group">
			<button type="button" class="tool" title={words.undoTitle} disabled={!past.length} onclick={undo}>
				<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" /></svg>
				<span class="sr-only">{words.undo}</span>
			</button>
			<button type="button" class="shoot" onclick={capture}>
				{words.capture} <kbd>Enter</kbd>
			</button>
		</div>
	</div>
</div>

<style>
	.stage {
		position: relative;
		height: clamp(440px, 48vw, min(760px, 100svh - 130px));
		overflow: hidden;
		isolation: isolate;
		contain: layout paint;
		background: #e9dfc9;
	}

	/* The capture keeps its own size container, so its copy in the history lays out the same. */
	.shot {
		position: absolute;
		inset: 0;
		overflow: hidden;
		container-type: size;
	}
	/* object-fit: cover done by hand: the frame and the notes need the picture's real box. */
	.picture {
		--w: max(100cqw, 148.85cqh);
		position: absolute;
		left: calc((100cqw - var(--w)) * 0.63);
		top: calc((100cqh - var(--w) / 1.4885) * 0.5);
		width: var(--w);
		aspect-ratio: 2200 / 1478;
	}
	.picture img {
		display: block;
		width: 100%;
		height: 100%;
	}
	.subject,
	.fuji {
		position: absolute;
	}
	.subject {
		inset: 28% 26% 25.5% 38%;
	}
	.fuji {
		inset: 63.5% 29.5% 26.5% 58.5%;
	}

	.blurs,
	.ink {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	.blur {
		position: absolute;
		left: 0;
		top: 0;
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
	}
	.ink {
		overflow: visible;
		fill: none;
		stroke-width: 4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.hl {
		opacity: 0.38;
	}
	.num {
		fill: #fff;
		stroke: none;
		font: 700 15px/1 var(--font-display);
		text-anchor: middle;
		dominant-baseline: central;
	}
	.len {
		fill: #fff;
		stroke: rgb(0 0 0 / 0.6);
		stroke-width: 4;
		paint-order: stroke;
		font: 13px var(--font-mono);
	}
	@media (prefers-reduced-motion: no-preference) {
		.draw {
			stroke-dasharray: 1;
			stroke-dashoffset: 1;
			animation: draw 520ms var(--ease-out) forwards;
		}
		.pop {
			transform-box: fill-box;
			transform-origin: center;
			animation: pop 260ms var(--ease-out) var(--d, 0ms) both;
		}
		.sweep {
			transform-box: fill-box;
			transform-origin: left center;
			animation: sweep 420ms var(--ease-out) both;
		}
	}
	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: scale(0.9);
		}
	}
	@keyframes sweep {
		from {
			transform: scaleX(0.04);
		}
	}

	.overlay {
		position: absolute;
		inset: 0;
		z-index: var(--z-frame);
		cursor: crosshair;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
	}
	.overlay:not([data-tool='select']) {
		touch-action: none;
	}
	.overlay:focus-visible {
		outline-offset: -4px;
		border-radius: 0;
	}

	.cross {
		position: absolute;
		inset: 0;
		opacity: 0;
		pointer-events: none;
	}
	.cross.on {
		opacity: 1;
	}
	.cross .v,
	.cross .h {
		position: absolute;
		left: 0;
		top: 0;
		background: color-mix(in oklab, var(--mode) 55%, transparent);
	}
	.cross .v {
		width: 1px;
		height: 100%;
	}
	.cross .h {
		width: 100%;
		height: 1px;
	}
	.xy {
		position: absolute;
		left: 0;
		top: 0;
		padding: 2px 6px;
		border-radius: 4px;
		background: rgb(0 0 0 / 0.66);
		color: #fff;
		font: 12px var(--font-mono);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.frame {
		position: absolute;
		left: 0;
		top: 0;
		outline: 1.5px solid var(--mode);
		box-shadow: 0 0 0 100vmax var(--scrim);
		cursor: move;
		touch-action: none;
		transition: outline-color 300ms ease;
	}
	.overlay:not([data-tool='select']) .frame {
		cursor: crosshair;
	}
	.size {
		position: absolute;
		left: -1px;
		bottom: calc(100% + 6px);
		padding: 2px 7px;
		border-radius: 4px;
		background: var(--mode);
		color: var(--mode-ink);
		font: 12px/1.5 var(--font-mono);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
		transition: background-color 300ms ease;
	}
	.size.inside {
		bottom: auto;
		top: 6px;
		left: auto;
		right: 6px;
	}
	.handle {
		position: absolute;
		width: 10px;
		height: 10px;
		margin: -5px 0 0 -5px;
		border-radius: 2px;
		background: var(--mode);
		box-shadow: 0 0 0 1.5px var(--deep);
		transition: background-color 300ms ease;
	}
	.handle::before {
		content: '';
		position: absolute;
		inset: -9px;
	}
	@media (pointer: coarse) {
		.handle::before {
			inset: -17px;
		}
	}
	.nw { left: 0; top: 0; cursor: nwse-resize; }
	.n { left: 50%; top: 0; cursor: ns-resize; }
	.ne { left: 100%; top: 0; cursor: nesw-resize; }
	.e { left: 100%; top: 50%; cursor: ew-resize; }
	.se { left: 100%; top: 100%; cursor: nwse-resize; }
	.s { left: 50%; top: 100%; cursor: ns-resize; }
	.sw { left: 0; top: 100%; cursor: nesw-resize; }
	.w { left: 0; top: 50%; cursor: ew-resize; }

	.flash {
		position: absolute;
		inset: 0;
		background: #fff;
		opacity: 0;
		pointer-events: none;
		animation: flash 420ms var(--ease-out);
	}
	@keyframes flash {
		from {
			opacity: 0.75;
		}
	}

	.dock {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--s3) var(--s6);
		padding: var(--s3) var(--gutter);
		background: var(--surface);
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s2) var(--s5);
	}
	.tools.off {
		visibility: hidden;
	}
	.group {
		display: flex;
		align-items: center;
		gap: 2px;
		flex: none;
	}
	.tool {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--text);
		cursor: pointer;
		transition:
			transform 160ms var(--ease-out),
			background-color 150ms ease,
			color 150ms ease;
	}
	.tool:active:not(:disabled) {
		transform: scale(0.96);
	}
	.tool[aria-pressed='true'] {
		color: var(--mode-ink);
	}
	.slide {
		--slide-bg: var(--mode);
	}
	@supports not (anchor-scope: --picked) {
		.tool[aria-pressed='true'] {
			background: var(--mode);
		}
	}
	.tool:disabled {
		opacity: 0.4;
		cursor: default;
	}
	@media (hover: hover) and (pointer: fine) {
		.tool:not([aria-pressed='true']):not(:disabled):hover {
			background: color-mix(in oklab, var(--text) 10%, transparent);
			color: var(--text);
		}
	}
	.swatch {
		position: relative;
		width: 28px;
		height: 40px;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: pointer;
	}
	.swatch::after {
		content: '';
		position: absolute;
		inset: 50% auto auto 50%;
		width: 18px;
		height: 18px;
		translate: -50% -50%;
		border-radius: 50%;
		background: var(--c);
		box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.25);
		transition:
			box-shadow 150ms ease,
			scale 160ms var(--ease-out);
	}
	.swatch[aria-pressed='true']::after {
		box-shadow:
			0 0 0 2px var(--surface),
			0 0 0 4px var(--c);
	}
	.swatch:active::after {
		scale: 0.85;
	}
	@media (hover: hover) and (pointer: fine) {
		.swatch:not([aria-pressed='true']):hover::after {
			scale: 1.25;
		}
		.shoot:not(:active):hover {
			transform: scale(1.04);
		}
	}
	.shoot {
		display: flex;
		align-items: center;
		gap: var(--s2);
		height: 40px;
		padding: 0 var(--s4);
		border: 0;
		border-radius: 99px;
		background: var(--accent);
		color: var(--on-accent);
		font: 600 var(--t-small) var(--font-display);
		cursor: pointer;
		white-space: nowrap;
		transition: transform 160ms var(--ease-out);
	}
	.shoot:active {
		transform: scale(0.96);
	}
	.shoot kbd {
		padding: 0 5px;
		border-radius: 4px;
		background: color-mix(in oklab, var(--on-accent) 14%, transparent);
		font-size: 11px;
	}
	@media (pointer: coarse) {
		.tool,
		.shoot,
		.swatch {
			height: 44px;
		}
		.tool {
			width: 44px;
		}
	}

	.hint {
		flex: 1 1 30ch;
		max-width: 60ch;
		font-size: var(--t-small);
		text-wrap: pretty;
	}
	@media (pointer: coarse) {
		.keys {
			display: none;
		}
	}
	@media (max-width: 759px) {
		.shoot kbd {
			display: none;
		}
		.tools,
		.group {
			min-width: 0;
		}
		.tools {
			width: 100%;
		}
		.group:first-child .tool {
			flex: 0 1 44px;
			min-width: 0;
		}
		.group:first-child {
			flex: 1 1 100%;
			justify-content: space-between;
			gap: 0;
			margin-inline: -8px;
		}
	}
</style>
