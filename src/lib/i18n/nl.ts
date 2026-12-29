import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic: screenshots, schermopnames en OCR',
		description:
			"Gratis screenshottool voor Linux en Windows. Lange pagina's vastleggen, annoteren, opnemen met geluid, tekst kopiëren met OCR en uploaden. Geen telemetrie, geen account."
	},

	chrome: {
		skip: 'Ga naar inhoud',
		nav: 'Hoofdmenu',
		features: 'Functies',
		compare: 'Vergelijking',
		changelog: 'Nieuw',
		docs: 'Docs',
		pause: 'Animaties pauzeren',
		install: 'Installeren',
		menu: 'Menu',
		language: 'Taal',
		footer: {
			label: 'Voettekst',
			mascot: 'Uni, de mascotte van Unisic',
			legalHtml:
				'Unisic is vrije software onder de <a href="/docs/introduction/#license">GNU GPL v3</a>. Gemaakt door <a href="https://github.com/orgs/unisic/people">het Unisic-team</a>, geïnspireerd door <a href="https://getsharex.com/">ShareX</a> en <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Project',
			community: 'Community',
			capture: 'Vastleggen',
			record: 'Opnemen',
			hotkeys: 'Sneltoetsen',
			compared: 'Vergelijking',
			install: 'Installatie',
			source: 'Broncode op GitHub',
			releases: 'Releases',
			changelog: 'Wijzigingslogboek',
			bug: 'Bug melden',
			docs: 'Documentatie',
			support: 'Steun Unisic',
			sponsor: 'Steun via GitHub Sponsors',
			stripe: 'Steun via Stripe',
			themes: 'Communitythema’s',
			signing: 'Beleid voor codeondertekening',
			privacy: 'Privacybeleid'
		}
	},

	support: {
		lede: 'Unisic is gratis, zonder betaald abonnement, zonder account en zonder telemetrie. Bespaart het je tijd, dan kun je het werk eraan steunen.',
		notes: [
			'Jij kiest het bedrag.',
			'Je kunt op twee manieren betalen. Via GitHub Sponsors krijgen wij 100% van het bedrag: GitHub rekent geen kosten voor persoonlijke accounts. Je hebt een GitHub-account nodig en betaalt één keer of elke maand.',
			'Via Stripe betaal je één keer en zonder account. Stripe houdt per betaling 1,5% tot 3,25% plus 1 PLN in, afhankelijk van de kaart, en nog eens 2% als de valuta wordt omgerekend.',
			'Je kaartnummer komt nooit bij ons.',
			'Iedereen krijgt dezelfde Unisic, met of zonder steun.'
		]
	},

	hero: {
		what: 'Gratis en open source screenshots, opnames en clips.',
		title: ['Maak de screenshot.', 'Unisic doet de rest.'],
		lede: "Leg lange pagina's vast, annoteer ze, neem op met geluid, haal de tekst eruit en deel een link.",
		runsOn: 'Draait op',
		more: 'en meer',
		platform: 'Systeem',
		windowsOther: 'Installer en ZIP',
		windowsNote: 'Installeert voor jouw gebruiker, zonder beheerdersrechten, werkt zichzelf bij.',
		macNote: 'Bèta voor Macs met Apple-chip, vanaf macOS 13.',
		linuxNote: 'Installeert voor jouw gebruiker, zonder sudo, werkt zichzelf bij.',
		packages: 'Pakketten per distributie, Nix',
		facts: ['Geen account', 'Geen telemetrie'],
		source: 'Broncode op GitHub'
	},

	copy: {
		copy: 'Kopiëren',
		copied: 'Gekopieerd',
		select: 'Selecteren',
		done: 'Naar klembord gekopieerd',
		failed: 'Klembord geblokkeerd, selecteer de tekst zelf'
	},

	fresh: {
		title: 'Helemaal opnieuw geschreven.',
		lede: 'Unisic 0.9.0 is een nieuwe app, geschreven in Rust. Hij start sneller, slaat sneller op en gebruikt minder geheugen.',
		measured: ['Van start tot het eerste venster', 'Van opname tot het bestand klaar is', 'Geheugen tijdens het wachten in het systeemvak'],
		beta: '0.9.0-beta downloaden',
		changes: 'Bekijk alle wijzigingen',
		note: 'Medianen van één Linux-pc met een Ryzen 5 5600. Het venster openen vanuit het systeemvak duurt iets langer dan eerst: 0,19 s in plaats van 0,13 s.'
	},

	capture: {
		alt: 'De pagina Vastleggen van Unisic: tegels voor Volledig scherm, Gebied, Venster en Scrollen met hun sneltoetsen, de laatste opnames en daarnaast de stappen Na vastleggen.',
		title: 'Elke manier om het scherm vast te leggen.',
		lede: 'Voeg een vertraging tot 60 seconden toe, met of zonder muisaanwijzer.',
		modes: [
			{ name: 'Volledig scherm', say: 'Alle monitoren in één afbeelding.' },
			{ name: 'Gebied', say: 'Trek een kader en teken erop vóór de screenshot.' },
			{ name: 'Venster', say: 'Het actieve venster, verder niets.' }
		],
		scroll: 'Een pagina langer dan je scherm',
		scrolling: 'Scroll omlaag om vast te leggen...',
		finish: 'Voltooien',
		captionHtml:
			'Voer <code>unisic --scroll</code> uit, scroll en druk op Voltooien. Je krijgt één afbeelding.'
	},

	edit: {
		title: 'Annoteer vóór de screenshot, of erna.',
		lede: 'Teken in de overlay en druk op Enter. Snijd bij en verfijn later in de editor.',
		alt: 'De editor van Unisic: een webpagina met een gemarkeerde knop, een pijl, een stapnummer en een onleesbaar gemaakt e-mailadres, links het gereedschap, rechts kleur en breedte.'
	},

	overlay: {
		hint: 'Sleep het kader, kies een gereedschap, teken en druk op Vastleggen.',
		keys: 'Pijltjestoetsen verplaatsen het kader, Enter legt vast, Esc zet terug.',
		tool: 'Gereedschap:',
		label: 'Demo van de selectie-overlay',
		toolsLabel: 'Gereedschappen',
		colorLabel: 'Kleur',
		tools: {
			select: 'Selecteren',
			pen: 'Pen',
			line: 'Lijn',
			arrow: 'Pijl',
			measure: 'Meten',
			rect: 'Rechthoek',
			ellipse: 'Ellips',
			highlight: 'Markeerstift',
			blur: 'Vervagen',
			step: 'Stapnummer',
			erase: 'Slimme gum'
		},
		colors: ['Rood', 'Geel', 'Groen', 'Blauw', 'Lavendel', 'Wit'],
		undoTitle: 'Ongedaan maken (Ctrl+Z)',
		undo: 'Ongedaan maken',
		capture: 'Vastleggen'
	},

	record: {
		title: 'Neem het scherm op, met geluid.',
		lede: 'GIF, MP4 of WebM. Systeem-, microfoon- en appgeluid op aparte sporen. Instant replay bewaart tot een uur, en een clip is één toets.',
		alt: 'De pagina Schermopname van Unisic: tegels voor Scherm, Gebied en Venster, Pauze, Stop en Replay starten, en de video-opties: MP4-formaat, framerate, kwaliteit, systeemgeluid, microfoon en een replay-lengte van 30 seconden.',
		format: 'Formaat',
		fps: 'Standaard {fps} beelden per seconde',
		drawn: 'In de opname getekend',
		effects: [
			{ name: 'Aanwijzerhalo', say: 'maakt de cursor makkelijk te vinden' },
			{ name: 'Klikgolven', say: 'tonen waar en wanneer je klikte' },
			{ name: 'Toetsenbadge', say: 'toont de toetsen die je indrukt, standaard uit' }
		]
	},

	clip: {
		title: 'Hou alleen het beste stuk.',
		lede: 'Knip een opname op een tijdlijn in clips, zet ze in elke volgorde en geef elke clip een eigen snelheid. Snijd uit voor je telefoon, draai, pas de kleuren aan en laat in- en uitfaden.',
		// Clip.svelte, only while the version is a beta
		beta: 'De tijdlijn, de markeringen en de import uit Medal zijn nieuw in 0.9.0, dat nog een bèta is.',
		alt: 'Het knipvenster van Unisic: het beeld boven een tijdlijn met drie clips, één twee keer zo snel en één op halve snelheid, en twee geluidssporen.',
		label: 'Probeer het knipvenster',
		frame: 'Uitsnede',
		original: 'Zoals opgenomen',
		turn: 'Draaien',
		tools: ['Linksom draaien', 'Rechtsom draaien', 'Horizontaal spiegelen', 'Verticaal spiegelen'],
		colors: 'Kleuren',
		sliders: ['Helderheid', 'Contrast', 'Verzadiging'],
		reset: 'Herstellen',
		moments: [
			{ name: 'Bewaar wat er net gebeurde', say: 'Geef elke cliplengte een sneltoets en bewaar de laatste 30 seconden of de laatste 5 minuten.' },
			{ name: 'Markeer de mooie momenten', say: 'Druk tijdens het spelen op een toets of een controllerknop, en Unisic knipt na het stoppen een clip rond elke markering. Counter-Strike 2 en League of Legends kunnen de markeringen zelf zetten.' }
		],
		medal: {
			title: 'Geen watermerk, reclame of Premium.',
			lede: 'Unisic heeft geen betaald abonnement en houdt er dus niets voor achter. Kom je van Medal? Unisic neemt de sneltoetsen en mappen over, en clips die je naar de map van Unisic kopieert, verschijnen met hun game en datum.',
			caption: 'Unisic en Medal vergeleken',
			// Unisic, then Medal
			rows: [
				{ feature: 'Prijs', unisic: 'Gratis en open source', medal: 'Gratis met reclame, Premium haalt die weg' },
				{ feature: 'Watermerk', unisic: 'Alleen je eigen, als je er een toevoegt', medal: 'Op clips die je uit de cloud downloadt, behalve met Premium' },
				{ feature: 'Uploadkwaliteit', unisic: 'Het bestand zoals je het bewaarde', medal: 'Tot 1080p, meer met Premium' },
				{ feature: 'Uploads gaan naar', unisic: 'Een host naar keuze of je eigen server', medal: 'Medal Cloud' },
				{ feature: 'Werkt op', unisic: 'Linux, Windows\u00a011, macOS-bèta', medal: 'Windows\u00a010 en nieuwer, iOS, Android' },
				{ feature: 'Vindt zelf de momenten', unisic: 'In Counter-Strike\u00a02 en League of Legends', medal: 'In tientallen games' }
			],
			footHtml: 'De gegevens over Medal komen van <a href="https://medal.tv/">medal.tv</a>, <a href="https://medal.tv/premium">de Premium-pagina</a> en <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">de hulppagina\'s</a>, gelezen op 2026-12-25.'
		}
	},

	read: {
		title: 'Kopieer tekst uit pixels.',
		lede: 'Selecteer tekst op het scherm en plak die overal. PaddleOCR leest talen in Latijns schrift en Chinees, Tesseract de andere schriften. QR-codes en streepjescodes leest Unisic ook.',
		region: 'OCR-gebied',
		lines: '{n} regels',
		out: 'Herkende tekst gaat direct naar het klembord.',
		copy: 'Tekst kopiëren',
		qr: 'QR-code voor unisic.app',
		decoded: 'Gedecodeerd'
	},

	share: {
		title: 'Van screenshot naar link met één toets.',
		lede: 'Elke screenshot komt in een geschiedenis met miniaturen. Verwijderen verplaatst het bestand naar de prullenbak.',
		steps: ['Vastleggen', 'Beeld kopiëren', 'Uploaden', 'Link gekopieerd'],
		hosts: 'Overal uploaden.',
		customHttp: 'Eigen HTTP',
		sxcu: '.sxcu-import',
		history: 'Je geschiedenis op deze pagina',
		emptyHtml:
			'Nog niets. Druk op Vastleggen in de <a href="#demo">demo hierboven</a>.'
	},

	toast: {
		captured: 'Vastgelegd: {size}',
		saved: 'Opgeslagen in geschiedenis'
	},

	community: {
		title: 'Communitythema’s.',
		lede: 'Kleuren van mensen die Unisic gebruiken. Klik op een thema om deze pagina erin te zien.',
		label: "Thema's uit de community",
		by: 'door {author}',
		browse: "Alle thema's",
		share: 'Deel het jouwe'
	},

	privacy: {
		title: 'Alleen updatecontroles, en die kun je uitzetten.',
		lede: 'Geen telemetrie, geen analytics, geen account. Uit zichzelf controleert Unisic alleen op GitHub of er updates zijn en downloadt, waar het zichzelf bijwerkt, de nieuwe versie. Geen van beide verstuurt iets over jou.',
		log: 'Verzoeken die Unisic uit zichzelf doet',
		when: ['Na het starten', 'Elke 24 u'],
		none: 'Geen automatische verzoeken. In Instellingen staat nog steeds Nu controleren.',
		updates: 'Automatische updates',
		demo: 'Demo van de schakelaar in Instellingen',
		uploads: 'Uploaden gebeurt alleen als jij erom vraagt, naar de host die je hebt gekozen, of naar de volgende op je lijst als die faalt.',
		sent: 'Wat er precies wordt verzonden'
	},

	compare: {
		title: 'Hoe het zich verhoudt.',
		lede: 'Van deze Linux-tools heeft alleen Unisic alle vier: scrollend vastleggen, opnemen met geluid, OCR en uploads. Voor opensourcetools is elk antwoord gecontroleerd aan de broncode van de getoonde versie.',
		vs: 'Vergelijk Unisic met',
		caption: 'Screenshottools vergeleken, gecontroleerd op 2026-10-26.',
		say: { y: 'Ja', p: 'Deels', n: 'Nee' },
		rows: [
			{
				feature: 'Tekenen op de selectie-overlay',
				notes: [
					'Enter brandt het in de uitsnede',
					'',
					'',
					'',
					'In de editor, na het vastleggen',
					'In de editor, na het vastleggen'
				]
			},
			{ feature: 'Afbeeldingseditor', notes: ['', 'Kan geen bestaande afbeeldingen openen', '', '', '', ''] },
			{ feature: 'Scrollend vastleggen', notes: ['', '', '', '', '', ''] },
			{ feature: 'GIF-opname', notes: ['', '', '', '', '', ''] },
			{ feature: 'Video-opname', notes: ['MP4 en WebM', '', 'Alleen Wayland', '', 'MP4', ''] },
			{ feature: 'Geluid in opnames', notes: ['Systeem, microfoon en per app', '', 'Sinds Plasma 6.8', '', 'Systeem en microfoon', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Sinds Plasma 6.6', '', '', ''] },
			{ feature: 'QR-codes lezen', notes: ['', '', '', '', '', ''] },
			{
				feature: 'Eigen uploadbestemmingen',
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Alleen Imgur, standaard uit',
					'Deelmenu van KDE',
					'.sxcu, FTP, SFTP',
					'Alleen CleanShot Cloud',
					'Alleen S3-opslag'
				]
			},
			{ feature: 'Geschiedenis met miniaturen', notes: ['Verwijderen gaat naar de prullenbak', 'Alleen Imgur-uploads', '', '', 'Tot een maand bewaard', 'Alleen eigen uploads'] },
			{
				feature: 'Wayland',
				notes: ['Portals, KWin, PipeWire', 'Portal', 'Alleen KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['Volledige ondersteuning', 'Portal of klassiek X11', '', '', '', ''] },
			{
				feature: 'Platformen',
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
			'CleanShot X en Shottr zijn gesloten software: hun antwoorden komen van cleanshot.com en shottr.cc, gelezen op 2026-12-25. Fout gezien? <a href="https://github.com/unisic/unisic/issues">Open een issue</a>.'
	}
} satisfies Dictionary;
