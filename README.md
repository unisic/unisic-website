# unisic.app

The website for [Unisic](https://github.com/unisic/unisic), a screenshot and screen-recording app for Linux, Windows and macOS (beta): the landing page and the documentation.

SvelteKit with Svelte 5 and `adapter-static`: every page is prerendered to plain HTML, CSS and a small amount of JS. No analytics, fonts are self-hosted. The one request that leaves the site is the community theme list, read from GitHub.

## Develop

```sh
npm install
npm run dev
```

## Check and build

```sh
npm run check     # svelte-check, types and a11y warnings
npm run build     # static site in build/
npm run preview   # serve build/ locally
```

## Not built here

The install commands fetch `/install.sh`, the script from the Unisic repository. This project does not produce it, so the deploy has to serve it from elsewhere.

## Documentation

Each page is a Markdown file in `content/docs/`, with front matter for its title, description, group and order. `src/lib/server/docs.ts` reads them at build time, renders them with `marked`, highlights the code blocks and collects the table of contents and the filter index. The browser gets the rendered HTML and the filter index (titles and headings), not `marked` or the highlighter.

Pages live at `/docs/<file name>/`, with the trailing slash the old site used. A new file shows up in the sidebar, the overview, the sitemap and `/llms.txt` on the next build.

`/llms.txt` sums up the site for AI assistants. `src/routes/llms.txt/+server.ts` writes it at build time; its docs list and version follow the site, the rest of the text is edited there.

## Changelog

`content/changelog.md` is the full changelog, shown at `/changelog/` and `/pl/changelog/`. It is a copy: write in `docs/changelog.md` of the [app repository](https://github.com/unisic/unisic), and `.github/workflows/follow-changelog.yml` brings the change here on its next scheduled run, or at once when run by hand. It takes the file from `main` and adds the unreleased entries and versions of every branch whose changelog changed later than the one on `main` (a branch that only edits other files, such as the README, is ignored); of two entries with the same English title the newer stays. Until `main` has the file, `rust` stands in for it. An edit made here is overwritten. The newest version goes on top as `## <version>`, and above it `## Not in any release yet` holds what no release has; rename that heading to the version when it comes out. Each has a `### English` and a `### Polski` block that list the same changes in the same order under `**New**`, `**Improved**` and `**Fixed**` (`**Nowe**`, `**Ulepszone**`, `**Naprawione**`). `**Fixed**` takes only bugs the last release had; a fix to something new in this version belongs to that thing's own entry. A line `  #123 @name` indented under an entry adds its note: the issue it came from and who reported or wrote it. Either part can stand alone. The app and the GitHub release show only the short list in `CHANGELOG.md` there.

## Layout

- `src/routes/[[lang=locale]]/+page.svelte` puts the chapters in order
- `src/routes/docs/` holds the docs layout with the sidebar and filter, the overview and the page template
- `src/lib/components/` holds one component per chapter, plus the shared `Chapter`, `Frame`, `Copy`, `Thumb` and `Prose`
- `src/lib/ui.svelte.ts` holds the shared state: capture mode, OS, the captures shown in Share, and the pause switch
- `src/lib/community.ts` reads the community themes from [unisic-themes](https://github.com/unisic/unisic-themes) in the browser, so a theme merged there appears without a deploy. `src/lib/featured.json` is a copy of its `index.json`, for the first paint and for when GitHub cannot be reached; the landing page puts themes missing from that copy first
- `src/app.css` holds the tokens, for the dark page and the light one

## Motion

Every looping animation runs only while its section is on screen and stops when the visitor presses pause in the top bar. With `prefers-reduced-motion: reduce` the loops and timers do not start and the page shows each demo in a still state.

## Fonts

Red Hat Display, Red Hat Text and Red Hat Mono, under the SIL Open Font License; the license file is in `static/fonts/`.
