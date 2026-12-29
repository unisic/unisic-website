/*
 * Every word of the landing page, and the shape every translation must match. Brand names, hotkeys,
 * file formats, commands and URLs stay in the components. Tokens in braces ({n}, {size}, {fps}) are
 * filled at render. Keys ending in Html are rendered as HTML: keep their tags and attributes as they are.
 * Arrays line up with data in the component named in the comment above them: keep their length and order.
 */
export const en = {
	meta: {
		title: 'Unisic: screenshots, recording and OCR',
		description:
			'Free screenshot tool for Linux and Windows. Capture long pages, annotate, record with sound, copy text with OCR and upload. No telemetry, no account.'
	},

	// Topbar, Footer and the skip link, also shown on the English-only docs.
	chrome: {
		skip: 'Skip to content',
		nav: 'Primary',
		features: 'Features',
		compare: 'Compare',
		changelog: 'Changelog',
		docs: 'Docs',
		pause: 'Pause animations',
		install: 'Install',
		menu: 'Menu',
		language: 'Language',
		footer: {
			label: 'Footer',
			mascot: 'Uni, the Unisic mascot',
			legalHtml:
				'Unisic is free software under the <a href="/docs/introduction/#license">GNU GPL v3</a>. Built by <a href="https://github.com/orgs/unisic/people">the Unisic team</a>, inspired by <a href="https://getsharex.com/">ShareX</a> and <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Project',
			community: 'Community',
			capture: 'Capture',
			record: 'Record',
			hotkeys: 'Hotkeys',
			compared: 'Compared',
			install: 'Install',
			source: 'Source on GitHub',
			releases: 'Releases',
			changelog: 'Changelog',
			bug: 'Report a bug',
			docs: 'Documentation',
			support: 'Support Unisic',
			sponsor: 'Support on GitHub Sponsors',
			stripe: 'Support with Stripe',
			themes: 'Community themes',
			signing: 'Code signing policy',
			privacy: 'Privacy policy'
		}
	},

	// The /support/ page; its title is chrome.footer.support.
	support: {
		lede: 'Unisic is free, with no paid plan, no account and no telemetry. If it saves you time, you can support the work on it.',
		notes: [
			'You choose the amount.',
			'There are two ways to pay. On GitHub Sponsors we get 100% of the amount: GitHub takes no fee from personal accounts. You need a GitHub account and can pay once or every month.',
			'On Stripe you pay once, without an account, and Stripe keeps 1.5% to 3.25% plus 1 PLN of each payment, depending on the card, and 2% more if it converts the currency.',
			'Your card number never reaches us.',
			'Everyone gets the same Unisic, with or without support.'
		]
	},

	hero: {
		what: 'Free and open source screenshots, recording and clips.',
		title: ['Take the shot.', 'Unisic does the rest.'],
		lede: 'Capture long pages, mark them up, record with sound, pull out the text and share a link.',
		runsOn: 'Runs on',
		more: 'and more',
		platform: 'System',
		windowsOther: 'Installer and ZIP',
		windowsNote: 'Installs for your user, no administrator rights, updates itself.',
		macNote: 'Beta for Macs with Apple silicon, macOS 13 or newer.',
		linuxNote: 'Installs for your user, no sudo, updates itself.',
		packages: 'Per-distro packages, Nix',
		facts: ['No account', 'No telemetry'],
		source: 'Source on GitHub'
	},

	copy: {
		copy: 'Copy',
		copied: 'Copied',
		select: 'Select it',
		done: 'Copied to clipboard',
		failed: 'Clipboard blocked, select the text instead'
	},

	fresh: {
		title: 'Rewritten from the ground up.',
		lede: 'Unisic 0.9.0 is a new app, written in Rust. It starts sooner, saves sooner and takes less memory.',
		// Fresh.svelte MEASURED
		measured: ['From start to the first window', 'From the shot to a finished file', 'Memory while it waits in the tray'],
		beta: 'Download 0.9.0-beta',
		changes: 'See everything that changed',
		note: 'Medians from one Linux PC with a Ryzen 5 5600. Opening the window from the tray takes a little longer than before: 0.19 s instead of 0.13 s.'
	},

	capture: {
		alt: "Unisic's Capture page: Full screen, Region, Window and Scrolling tiles with their shortcuts, the latest captures, and the After capture steps beside them.",
		title: 'Every way to grab the screen.',
		lede: 'Add a delay of up to 60 seconds, with or without the cursor.',
		// Capture.svelte KEYS
		modes: [
			{ name: 'Full screen', say: 'All monitors in one image.' },
			{ name: 'Region', say: 'Drag a box and draw on it before the shot.' },
			{ name: 'Window', say: 'The active window, nothing around it.' }
		],
		scroll: 'A page longer than your screen',
		scrolling: 'Scroll down to capture...',
		finish: 'Finish',
		captionHtml:
			'Run <code>unisic --scroll</code>, scroll, press Finish. You get one image.'
	},

	edit: {
		title: 'Mark it up before the shot, or after.',
		lede: 'Draw in the overlay, press Enter. Crop and fix later in the editor.',
		alt: "Unisic's editor: a web page with a marked button, an arrow, a step number and a blurred email address, with the tools on the left and the color and width on the right."
	},

	overlay: {
		hint: 'Drag the frame, pick a tool, draw, then press Capture.',
		keys: 'Arrow keys move the frame, Enter captures, Esc resets.',
		tool: 'Tool:',
		label: 'Capture overlay demo',
		toolsLabel: 'Tools',
		colorLabel: 'Color',
		tools: {
			select: 'Select',
			pen: 'Pen',
			line: 'Line',
			arrow: 'Arrow',
			measure: 'Measure',
			rect: 'Rectangle',
			ellipse: 'Ellipse',
			highlight: 'Highlight',
			blur: 'Blur',
			step: 'Step number',
			erase: 'Smart eraser'
		},
		// Overlay.svelte COLORS
		colors: ['Red', 'Yellow', 'Green', 'Blue', 'Lavender', 'White'],
		undoTitle: 'Undo (Ctrl+Z)',
		undo: 'Undo',
		capture: 'Capture'
	},

	record: {
		title: 'Record the screen, with sound.',
		lede: 'GIF, MP4 or WebM. System, mic and app audio on separate tracks. Instant replay keeps up to an hour, and a clip is one key away.',
		alt: "Unisic's Screen recording page: Screen, Region and Window tiles, Pause, Stop and Start replay, and the video options: MP4 format, frame rate, quality, system audio, microphone and a replay length of 30 seconds.",
		format: 'Format',
		fps: '{fps} frames per second by default',
		drawn: 'Drawn into the recording',
		effects: [
			{ name: 'Pointer halo', say: 'keeps the cursor easy to spot' },
			{ name: 'Click ripples', say: 'show where and when you clicked' },
			{ name: 'Key badge', say: 'shows the keys you press, off by default' }
		]
	},

	clip: {
		title: 'Cut the clip down to the good part.',
		lede: 'Cut a recording into clips on a timeline, put them in any order and give each its own speed. Crop it for a phone, turn it, fix the colors and fade it in and out.',
		// Clip.svelte, only while the version is a beta
		beta: 'The timeline, the marks and the import from Medal are new in 0.9.0, which is still a beta.',
		alt: "Unisic's trim window: the picture above a timeline with three clips, one twice as fast and one at half speed, and two sound tracks.",
		label: 'Try the trim window',
		frame: 'Crop',
		original: 'As recorded',
		turn: 'Turn',
		// Clip.svelte TOOLS
		tools: ['Rotate left', 'Rotate right', 'Flip horizontally', 'Flip vertically'],
		colors: 'Colors',
		// Clip.svelte colors
		sliders: ['Brightness', 'Contrast', 'Saturation'],
		reset: 'Reset',
		moments: [
			{ name: 'Save what just happened', say: 'Set a hotkey for each clip length and save the last 30 seconds or the last 5 minutes.' },
			{ name: 'Mark the good moments', say: 'Press a key or a controller button while you play, and Unisic cuts a clip around every mark when you stop. Counter-Strike 2 and League of Legends can set the marks by themselves.' }
		],
		medal: {
			title: 'No watermark, no ads, no Premium.',
			lede: "Unisic has no paid plan, so nothing is held back for one. Coming from Medal? Unisic takes over its shortcuts and folders, and clips you copy into Unisic's folder show up with their game and date.",
			caption: 'Unisic and Medal compared',
			// Unisic, then Medal
			rows: [
				{ feature: 'Price', unisic: 'Free and open source', medal: 'Free with ads, Premium removes them' },
				{ feature: 'Watermark', unisic: 'Only your own, if you add one', medal: 'On clips downloaded from its cloud, unless you have Premium' },
				{ feature: 'Upload quality', unisic: 'The file as you saved it', medal: 'Up to 1080p, more with Premium' },
				{ feature: 'Uploads go to', unisic: 'A host you pick or your own server', medal: 'Medal Cloud' },
				{ feature: 'Runs on', unisic: 'Linux, Windows\u00a011, macOS beta', medal: 'Windows\u00a010 and newer, iOS, Android' },
				{ feature: 'Finds the moments itself', unisic: 'In Counter-Strike\u00a02 and League of Legends', medal: 'In dozens of games' }
			],
			footHtml: 'Medal\'s side comes from <a href="https://medal.tv/">medal.tv</a>, <a href="https://medal.tv/premium">its Premium page</a> and <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">its help pages</a>, read 2026-12-25.'
		}
	},

	read: {
		title: 'Copy text out of pixels.',
		lede: 'Select text on screen and paste it anywhere. PaddleOCR reads Latin-script languages and Chinese, Tesseract the other scripts. It reads QR codes and barcodes too.',
		region: 'OCR region',
		lines: '{n} lines',
		out: 'Recognized text goes straight to the clipboard.',
		copy: 'Copy text',
		qr: 'QR code for unisic.app',
		decoded: 'Decoded'
	},

	share: {
		title: 'From shot to link in one key.',
		lede: 'Every capture lands in a history with thumbnails. Deleting one moves the file to the trash.',
		steps: ['Capture', 'Copy image', 'Upload', 'Link copied'],
		hosts: 'Upload anywhere.',
		customHttp: 'Custom HTTP',
		sxcu: '.sxcu import',
		history: 'Your history on this page',
		emptyHtml:
			'Nothing yet. Press Capture in the <a href="#demo">demo above</a>.'
	},

	toast: {
		captured: 'Captured {size}',
		saved: 'Saved to history'
	},

	community: {
		title: 'Community themes.',
		lede: 'Colors made by people who use Unisic. Click one to see this page in it.',
		label: 'Community themes',
		by: 'by {author}',
		browse: 'Browse all themes',
		share: 'Share yours'
	},

	privacy: {
		title: 'Update checks only, and you can turn them off.',
		lede: 'No telemetry, no analytics, no account. On its own, Unisic only checks GitHub for updates and, where it updates itself, downloads the new release. Neither sends anything about you.',
		log: 'Requests Unisic makes on its own',
		when: ['After start', 'Every 24 h'],
		none: 'No automatic requests. Settings still has Check now.',
		updates: 'Automatic updates',
		demo: 'Demo of the switch in Settings',
		uploads: 'Uploads happen only when you ask, to the host you picked, or to the next one on your list if it fails.',
		sent: 'What exactly is sent'
	},

	compare: {
		title: 'How it compares.',
		// No other Linux column in Compare.svelte MARKS has a yes in all four rows.
		lede: 'Of these Linux tools, only Unisic has all four: scrolling capture, recording with sound, OCR and uploads. Answers on open source tools are checked against the source of the version shown.',
		vs: 'Compare Unisic with',
		caption: 'Screenshot tools compared, checked 2026-10-26.',
		say: { y: 'Yes', p: 'Partly', n: 'No' },
		// Compare.svelte MARKS: one note per tool (Unisic, Flameshot, Spectacle, ShareX, CleanShot X, Shottr), '' for none.
		rows: [
			{
				feature: 'Draw on the capture overlay',
				notes: [
					'Enter burns it into the crop',
					'',
					'',
					'',
					'In its editor, after the capture',
					'In its editor, after the capture'
				]
			},
			{ feature: 'Image editor', notes: ['', 'Cannot open existing images', '', '', '', ''] },
			{ feature: 'Scrolling capture', notes: ['', '', '', '', '', ''] },
			{ feature: 'GIF recording', notes: ['', '', '', '', '', ''] },
			{ feature: 'Video recording', notes: ['MP4 and WebM', '', 'Wayland only', '', 'MP4', ''] },
			{ feature: 'Sound in recordings', notes: ['System, mic and per app', '', 'Since Plasma 6.8', '', 'System and mic', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Since Plasma 6.6', '', '', ''] },
			{ feature: 'QR code reading', notes: ['', '', '', '', '', ''] },
			{
				feature: 'Custom upload targets',
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Imgur only, off by default',
					'KDE Share menu',
					'.sxcu, FTP, SFTP',
					'CleanShot Cloud only',
					'S3 storage only'
				]
			},
			{ feature: 'History with thumbnails', notes: ['Deleting moves to the trash', 'Imgur uploads only', '', '', 'Kept for up to a month', 'Its own uploads only'] },
			{
				feature: 'Wayland',
				notes: ['Portals, KWin, PipeWire', 'Portal', 'KWin only', '', '', '']
			},
			{ feature: 'X11', notes: ['Full support', 'Portal or legacy X11', '', '', '', ''] },
			{
				feature: 'Platforms',
				notes: [
					'Linux, Windows\u00a011, macOS beta',
					'Linux, Windows, macOS',
					'Linux, KDE Plasma',
					'Windows',
					'macOS',
					'macOS'
				]
			}
		],
		footHtml:
			'CleanShot X and Shottr are closed source, so their answers come from cleanshot.com and shottr.cc, read 2026-12-25. Spot a mistake? <a href="https://github.com/unisic/unisic/issues">Open an issue</a>.'
	}
};

/* Every translation must match this shape; values widen to string, so different copy still fits. */
export type Dictionary = typeof en;
