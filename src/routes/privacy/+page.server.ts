import { renderMarkdown } from '#lib/server/docs.js';
import type { PageServerLoad } from './$types';

// The Microsoft Store listing links here, and the old link was a file on GitHub: same slash as /stats/.
export const trailingSlash = 'always';

/* The policy lives in the app repository next to the code whose network calls it lists, so it is read
   from there at build time instead of kept as a second copy that drifts. main is the released state.
   A failed fetch fails the build: a deploy without the policy must not happen silently. */
const SOURCE = 'https://raw.githubusercontent.com/unisic/unisic/main/PRIVACY.md';

export const load: PageServerLoad = async ({ fetch }) => {
	const res = await fetch(SOURCE);
	if (!res.ok) throw new Error(`${SOURCE}: HTTP ${res.status}`);
	const md = await res.text();
	const title = /^# (.+)$/m.exec(md);
	if (!title) throw new Error(`${SOURCE}: no "# " title line`);
	return { title: title[1].trim(), html: renderMarkdown(md.replace(title[0], '')) };
};
