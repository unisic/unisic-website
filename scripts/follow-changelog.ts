// Puts the app's changelog together from its branches: main, and every branch whose
// docs/changelog.md changed later than the one on main.
// node scripts/follow-changelog.ts <clone of the app> > content/changelog.md
// Without an argument it checks itself.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const FILE = 'docs/changelog.md';
const UNRELEASED = 'Not in any release yet';
const GROUPS = [
	['New', 'Nowe'],
	['Improved', 'Ulepszone'],
	['Fixed', 'Naprawione']
];

type Item = { group: string; title: string; en: string; pl: string };
type Notes = { items: Item[]; versions: Map<string, string> };

function parseItems(section: string): Item[] {
	const [en, pl] = ['### English', '### Polski'].map((head, lang) => {
		const block = section.split(`${head}\n`)[1]?.split(/^### /m)[0] ?? '';
		return block.split(/^(?=\*\*)/m).flatMap((part) => {
			const name = /^\*\*(.+)\*\*$/m.exec(part)?.[1];
			const group = GROUPS.find((g) => g[lang] === name)?.[0];
			if (!group) {
				if (part.trim()) throw new Error(`unknown group in "${part.slice(0, 60)}"`);
				return [];
			}
			return part
				.split(/^(?=- )/m)
				.slice(1)
				.map((text) => ({ group, text: text.trimEnd() }));
		});
	});
	if (en.map((i) => i.group).join() !== pl.map((i) => i.group).join()) throw new Error('the English and Polish entries differ');
	return en.map(({ group, text }, i) => ({ group, title: /^- \*\*([^*]+)\*\*/.exec(text)?.[1] ?? text, en: text, pl: pl[i].text }));
}

function parse(text: string): Notes {
	const versions = new Map(
		text
			.split(/^(?=## )/m)
			.filter((s) => s.startsWith('## '))
			.map((s) => [s.slice(3, s.indexOf('\n')).trim(), s.trimEnd()])
	);
	const items = parseItems(versions.get(UNRELEASED) ?? '');
	versions.delete(UNRELEASED);
	return { items, versions };
}

/** `main` decides on the released versions; `branches`, newest first, add what it lacks. */
function merge(main: Notes, branches: Notes[]): string {
	let versions = [...main.versions];
	for (const branch of branches) {
		const heads = [...branch.versions.keys()];
		// From the oldest up, so each goes right above the version that follows it.
		for (const head of heads.toReversed()) {
			if (versions.some(([v]) => v === head)) continue;
			const below = versions.findIndex(([v]) => v === heads[heads.indexOf(head) + 1]);
			versions.splice(Math.max(below, 0), 0, [head, branch.versions.get(head)!]);
		}
	}
	const items = new Map<string, Item>();
	for (const notes of [...branches, main]) {
		// A version this branch does not know yet may have released its entry already.
		const since = versions.filter(([v]) => !notes.versions.has(v)).map(([, text]) => text);
		for (const item of notes.items) {
			if (items.has(item.title) || since.some((text) => text.includes(`- **${item.title}**`))) continue;
			items.set(item.title, item);
		}
	}
	const block = (lang: 0 | 1) =>
		GROUPS.map((names) => {
			const own = [...items.values()].filter((i) => i.group === names[0]);
			return own.length ? `**${names[lang]}**\n${own.map((i) => (lang ? i.pl : i.en)).join('\n')}` : '';
		})
			.filter(Boolean)
			.join('\n\n');
	const top = items.size ? [`## ${UNRELEASED}\n\n### English\n${block(0)}\n\n### Polski\n${block(1)}`] : [];
	return [...top, ...versions.map(([, text]) => text)].join('\n\n') + '\n';
}

function follow(repo: string): string {
	const git = (...args: string[]) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
	const found = git('for-each-ref', '--format=%(refname)', 'refs/heads')
		.trim()
		.split('\n')
		.filter((ref) => git('ls-tree', '--name-only', ref, FILE))
		.map((ref) => ({ ref, time: Number(git('log', '-1', '--format=%ct', ref, '--', FILE)) }))
		.sort((a, b) => b.time - a.time);
	// Until the Rust version is on main, rust stands in for it.
	const main = found.find((b) => b.ref === 'refs/heads/main') ?? found.find((b) => b.ref === 'refs/heads/rust');
	if (!main) throw new Error(`no ${FILE} on main or rust`);
	const read = (ref: string) => parse(git('show', `${ref}:${FILE}`));
	const branches = found
		.filter((b) => b.time > main.time)
		.flatMap(({ ref }) => {
			try {
				const notes = read(ref);
				console.error(`Newer than ${main.ref}: ${ref}`);
				return [notes];
			} catch (e) {
				// One branch in the middle of an edit does not hold up the others.
				console.error(`::warning::${ref} left out: ${(e as Error).message}`);
				return [];
			}
		});
	return merge(read(main.ref), branches);
}

function check() {
	const section = (head: string, ...titles: string[]) =>
		`## ${head}\n\n### English\n**New**\n${titles.map((t) => `- **${t}**: en.\n  #1 @a`).join('\n')}\n\n### Polski\n**Nowe**\n${titles.map((t) => `- **${t} pl**: pl.`).join('\n')}\n`;
	const file = (...sections: string[]) => sections.join('\n');
	const heads = (text: string) => text.match(/^## .+$/gm)?.map((h) => h.slice(3));
	const old = section('1.0', 'Old');
	const main = file(section(UNRELEASED, 'A'), old);
	assert.equal(merge(parse(main), []), main);
	// Entries of two branches come together, an entry both have only once.
	assert.equal(
		merge(parse(main), [parse(file(section(UNRELEASED, 'C', 'A'), old)), parse(file(section(UNRELEASED, 'A', 'B'), old))]),
		file(section(UNRELEASED, 'C', 'A', 'B'), old)
	);
	// main released A after the branch was made: the version stays and A is not listed again.
	assert.equal(
		merge(parse(file(section('1.1', 'A'), old)), [parse(file(section(UNRELEASED, 'A', 'B'), old))]),
		file(section(UNRELEASED, 'B'), section('1.1', 'A'), old)
	);
	// A pre-release made from a branch.
	const beta = merge(parse(main), [parse(file(section('1.1-beta', 'A'), old))]);
	assert.deepEqual(heads(beta), ['1.1-beta', '1.0']);
	assert.throws(() => parse(section(UNRELEASED, 'A').replace(/- \*\*A pl.+\n/, '')));
	console.log('follow-changelog: PASS');
}

const repo = process.argv[2];
if (repo) process.stdout.write(follow(repo));
else check();
