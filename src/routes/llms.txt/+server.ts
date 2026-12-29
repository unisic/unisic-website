import { getAllDocs } from '#lib/server/docs.js';
import { SITE_URL } from '#lib/i18n/locales.js';
import { BETA, MS_STORE, VERSION } from '#lib/release.js';
import type { RequestHandler } from './$types';

export const prerender = true;

// The site in one page for AI assistants, in the format of https://llmstxt.org. The docs list and the version
// come from the sources the pages use. Keep the text ASCII: nginx sends .txt without a charset.
export const GET: RequestHandler = () => {
	const docs = getAllDocs().map((d) => `- [${d.title}](${SITE_URL}/docs/${d.slug}/): ${d.description}`);
	const beta = BETA ? ` The next version, a rewrite in Rust, is out as a [beta](${BETA}).` : '';
	const body = `# Unisic

> Unisic is a free, open-source screenshot tool and screen recorder for Linux, Windows 11 and macOS (beta). It captures and annotates screenshots, records video and GIFs with sound, saves clips with instant replay, copies text with OCR and uploads to a host the user picks.

- The latest stable version is ${VERSION}.${beta}
- Linux: Wayland (KDE Plasma, GNOME, and wlroots compositors such as Sway and niri) and X11.
- macOS: Apple silicon, macOS 13 or newer.
- License: GNU GPL v3. There is no paid plan, no account and no telemetry, and no watermark unless the user adds their own.
- On its own, Unisic only checks GitHub for updates and, where it updates itself, downloads the new release. The user can turn this off. Uploads happen only when the user asks.
- Install on Linux or macOS: \`curl -fsSL ${SITE_URL}/install.sh | bash\`. Linux packages, Nix and the Windows installer are on the installation page.

## Documentation

${docs.join('\n')}

## Project

- [Source code](https://github.com/unisic/unisic): the app's repository
- [Releases](https://github.com/unisic/unisic/releases): downloads for every version
- [Microsoft Store](${MS_STORE}): the Windows version
- [Changelog](${SITE_URL}/changelog/): what is new, improved and fixed in each version
- [Privacy policy](${SITE_URL}/privacy/): what Unisic sends over the network, when, and to whom
- [Issues](https://github.com/unisic/unisic/issues): bug reports and feature requests

## Optional

- [Community themes](${SITE_URL}/themes/): color themes made and shared by users
- [Screenshot statistics](${SITE_URL}/stats/): shows a chart of the unisic.stats file, read in the browser and never uploaded
- [Support Unisic](${SITE_URL}/support/): one-time or monthly, you choose the amount, through GitHub Sponsors (preferred, no fee from personal accounts) or once through Stripe
- [Discord](https://discord.gg/U2Eyw6xQBz): the community server
`;
	return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
