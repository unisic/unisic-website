import { error } from '@sveltejs/kit';
import { renderMarkdown } from '#lib/server/docs.js';
import source from '/content/changelog.md?raw';
import type { EntryGenerator, PageServerLoad } from './$types';

export const trailingSlash = 'always';

// Written in English and Polish only; the other languages link to the English page.
const BLOCKS = { en: '### English', pl: '### Polski' };
// The heading over changes no release has yet, on top of the file until it gets a version.
const UNRELEASED = 'Not in any release yet';
const UNRELEASED_PL = 'Jeszcze w żadnym wydaniu';
const KINDS: Record<string, 'new' | 'improved' | 'fixed'> = {
	New: 'new',
	Nowe: 'new',
	Improved: 'improved',
	Ulepszone: 'improved',
	Fixed: 'fixed',
	Naprawione: 'fixed'
};
// Names written in lower case also at the start of a sentence.
const LOWER = /^(ffmpeg|niri|macOS)\b/;

type Item = { title: string; html: string; issue?: string; who?: string };
type Group = { id: string; title: string; kind: (typeof KINDS)[string]; items: Item[] };
type Version = { id: string; title: string; groups: Group[] };

export const entries: EntryGenerator = () => [{}, { lang: 'pl' }];

/** "**Title**: text", or "**Title** text" where the title begins the sentence. */
function parseItem(line: string): Item {
	const m = /^- \*\*([^*]+)\*\*(:?) (.+)$/.exec(line);
	if (!m) throw new Error(`content/changelog.md: no bold title in "${line}"`);
	const [, title, colon, text] = m;
	const body = colon && !LOWER.test(text) ? text[0].toUpperCase() + text.slice(1) : text;
	return { title, html: renderMarkdown(body) };
}

function parseGroups(block: string, version: string): Group[] {
	const groups: Group[] = [];
	for (const line of block.split('\n')) {
		if (!line.trim()) continue;
		const heading = /^\*\*([^*]+)\*\*$/.exec(line);
		const note = /^ +(?:#(\d+))? ?(?:@([\w-]+))?$/.exec(line);
		const items = groups.at(-1)?.items;
		if (heading) {
			const kind = KINDS[heading[1]];
			if (!kind) throw new Error(`content/changelog.md: unknown group "${heading[1]}"`);
			groups.push({ id: `${version}-${kind}`, title: heading[1], kind, items: [] });
		} else if (items && line.startsWith('- ')) {
			items.push(parseItem(line));
		} else if (items?.length && note) {
			// The line under an entry: "#issue @who". The page shows it, so "(#issue)" leaves the text.
			const item = items[items.length - 1];
			[, item.issue, item.who] = note;
			item.html = item.html.replace(` (#${item.issue})`, '');
		} else {
			throw new Error(`content/changelog.md: cannot read "${line}"`);
		}
	}
	return groups;
}

function parse(lang: keyof typeof BLOCKS): Version[] {
	const versions = source.split(/^(?=## )/m).filter((v) => v.startsWith('## '));
	if (!versions.length) throw new Error('content/changelog.md: no "## " version');
	return versions.map((v) => {
		const [head, ...blocks] = v.split(/^(?=### )/m);
		const name = head.slice(3).trim();
		const unreleased = name === UNRELEASED;
		const title = unreleased && lang === 'pl' ? UNRELEASED_PL : name;
		const id = unreleased ? 'unreleased' : `v${name}`;
		const block = blocks.find((b) => b.startsWith(BLOCKS[lang]));
		if (!block) throw new Error(`content/changelog.md: ${name} has no "${BLOCKS[lang]}"`);
		return { id, title, groups: parseGroups(block.slice(BLOCKS[lang].length), id) };
	});
}

export const load: PageServerLoad = ({ params }) => {
	const lang = params.lang ?? 'en';
	if (lang !== 'en' && lang !== 'pl') error(404);
	return { versions: parse(lang) };
};
