import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic: Screenshots, Bildschirmaufzeichnung und OCR',
		description:
			'Kostenloses Screenshot-Tool für Linux und Windows. Lange Seiten aufnehmen, beschriften, mit Ton aufzeichnen, Text per OCR kopieren und hochladen. Keine Telemetrie, kein Konto.'
	},

	chrome: {
		skip: 'Zum Inhalt springen',
		nav: 'Hauptnavigation',
		features: 'Funktionen',
		compare: 'Vergleich',
		changelog: 'Neuerungen',
		docs: 'Doku',
		pause: 'Animationen anhalten',
		install: 'Installieren',
		menu: 'Menü',
		language: 'Sprache',
		footer: {
			label: 'Fußzeile',
			mascot: 'Uni, das Maskottchen von Unisic',
			legalHtml:
				'Unisic ist freie Software unter der <a href="/docs/introduction/#license">GNU GPL v3</a>. Entwickelt von <a href="https://github.com/orgs/unisic/people">dem Unisic-Team</a>, inspiriert von <a href="https://getsharex.com/">ShareX</a> und <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Projekt',
			community: 'Community',
			capture: 'Aufnahme',
			record: 'Aufzeichnung',
			hotkeys: 'Tastenkürzel',
			compared: 'Vergleich',
			install: 'Installation',
			source: 'Quellcode auf GitHub',
			releases: 'Releases',
			changelog: 'Änderungsprotokoll',
			bug: 'Fehler melden',
			docs: 'Dokumentation',
			support: 'Unisic unterstützen',
			sponsor: 'Auf GitHub Sponsors unterstützen',
			stripe: 'Über Stripe unterstützen',
			themes: 'Community-Farbschemata',
			signing: 'Richtlinie zur Codesignierung',
			privacy: 'Datenschutzerklärung'
		}
	},

	support: {
		lede: 'Unisic ist kostenlos, ohne Bezahlversion, ohne Konto und ohne Telemetrie. Wenn es dir Zeit spart, kannst du die Arbeit daran unterstützen.',
		notes: [
			'Den Betrag bestimmst du.',
			'Es gibt zwei Wege zu zahlen. Über GitHub Sponsors bekommen wir 100 % des Betrags: GitHub nimmt bei persönlichen Konten keine Gebühr. Du brauchst ein GitHub-Konto und zahlst einmal oder monatlich.',
			'Über Stripe zahlst du einmal und ohne Konto. Stripe behält je nach Karte 1,5 % bis 3,25 % plus 1 PLN pro Zahlung ein, bei Währungsumrechnung weitere 2 %.',
			'Deine Kartennummer erreicht uns nie.',
			'Alle bekommen dasselbe Unisic, mit oder ohne Unterstützung.'
		]
	},

	hero: {
		what: 'Kostenlose Open-Source-Screenshots, Aufnahmen und Clips.',
		title: ['Aufnehmen.', 'Unisic erledigt den Rest.'],
		lede: 'Lange Seiten aufnehmen, beschriften, mit Ton aufzeichnen, Text herausholen und per Link teilen.',
		runsOn: 'Läuft auf',
		more: 'und mehr',
		platform: 'System',
		windowsOther: 'Installer und ZIP',
		windowsNote: 'Installiert für Ihr Benutzerkonto, ohne Administratorrechte, aktualisiert sich selbst.',
		macNote: 'Beta für Macs mit Apple-Chip, ab macOS 13.',
		linuxNote: 'Installiert für Ihr Benutzerkonto, ohne sudo, aktualisiert sich selbst.',
		packages: 'Pakete je Distribution, Nix',
		facts: ['Kein Konto', 'Keine Telemetrie'],
		source: 'Quellcode auf GitHub'
	},

	copy: {
		copy: 'Kopieren',
		copied: 'Kopiert',
		select: 'Auswählen',
		done: 'In die Zwischenablage kopiert',
		failed: 'Zwischenablage gesperrt, wählen Sie den Text stattdessen aus'
	},

	fresh: {
		title: 'Von Grund auf neu geschrieben.',
		lede: 'Unisic 0.9.0 ist eine neue App, geschrieben in Rust. Sie startet schneller, speichert schneller und braucht weniger Speicher.',
		measured: ['Vom Start bis zum ersten Fenster', 'Von der Aufnahme bis zur fertigen Datei', 'Speicher beim Warten im Infobereich'],
		beta: '0.9.0-beta herunterladen',
		changes: 'Alle Änderungen ansehen',
		note: 'Mediane von einem Linux-PC mit Ryzen 5 5600. Das Fenster aus dem Infobereich zu öffnen dauert etwas länger als vorher: 0,19 s statt 0,13 s.'
	},

	capture: {
		alt: 'Die Seite Aufnahme in Unisic: Kacheln für Vollbild, Bereich, Fenster und Scrollen mit ihren Tastenkürzeln, die letzten Aufnahmen und daneben die Schritte nach der Aufnahme.',
		title: 'Alle Wege, den Bildschirm aufzunehmen.',
		lede: 'Mit Verzögerung bis zu 60 Sekunden, mit oder ohne Mauszeiger.',
		modes: [
			{ name: 'Vollbild', say: 'Alle Monitore in einem Bild.' },
			{ name: 'Bereich', say: 'Ziehen Sie einen Rahmen auf und zeichnen Sie vor der Aufnahme darauf.' },
			{ name: 'Fenster', say: 'Das aktive Fenster, sonst nichts.' }
		],
		scroll: 'Eine Seite, länger als Ihr Bildschirm',
		scrolling: 'Nach unten scrollen zum Aufnehmen...',
		finish: 'Fertigstellen',
		captionHtml:
			'Starten Sie <code>unisic --scroll</code>, scrollen Sie, klicken Sie auf Fertigstellen. Heraus kommt ein Bild.'
	},

	edit: {
		title: 'Beschriften Sie vor der Aufnahme oder danach.',
		lede: 'Zeichnen Sie im Overlay und drücken Sie Enter. Zuschneiden und Korrigieren geht später im Editor.',
		alt: 'Der Editor von Unisic: eine Webseite mit markierter Schaltfläche, Pfeil, Schrittnummer und verpixelter E-Mail-Adresse, links die Werkzeuge, rechts Farbe und Breite.'
	},

	overlay: {
		hint: 'Ziehen Sie den Rahmen, wählen Sie ein Werkzeug, zeichnen Sie und klicken Sie auf Aufnahme.',
		keys: 'Pfeiltasten verschieben den Rahmen, Enter nimmt auf, Esc setzt zurück.',
		tool: 'Werkzeug:',
		label: 'Demo des Auswahl-Overlays',
		toolsLabel: 'Werkzeuge',
		colorLabel: 'Farbe',
		tools: {
			select: 'Auswählen',
			pen: 'Stift',
			line: 'Linie',
			arrow: 'Pfeil',
			measure: 'Messen',
			rect: 'Rechteck',
			ellipse: 'Ellipse',
			highlight: 'Marker',
			blur: 'Weichzeichnen',
			step: 'Schrittmarke',
			erase: 'Kluger Radierer'
		},
		colors: ['Rot', 'Gelb', 'Grün', 'Blau', 'Lavendel', 'Weiß'],
		undoTitle: 'Rückgängig (Ctrl+Z)',
		undo: 'Rückgängig',
		capture: 'Aufnahme'
	},

	record: {
		title: 'Den Bildschirm aufzeichnen, mit Ton.',
		lede: 'GIF, MP4 oder WebM. System-, Mikrofon- und App-Ton auf getrennten Spuren. Die Sofortwiedergabe hält bis zu einer Stunde, ein Clip ist eine Taste entfernt.',
		alt: 'Die Seite Bildschirmaufnahme in Unisic: Kacheln für Bildschirm, Bereich und Fenster, Pause, Stopp und Wiedergabe starten, dazu die Videooptionen: Format MP4, Bildrate, Qualität, Systemton, Mikrofon und eine Wiedergabelänge von 30 Sekunden.',
		format: 'Format',
		fps: 'Standardmäßig {fps} Bilder pro Sekunde',
		drawn: 'In die Aufzeichnung gezeichnet',
		effects: [
			{ name: 'Zeigerschein', say: 'macht den Mauszeiger leicht auffindbar' },
			{ name: 'Klickwellen', say: 'zeigen, wo und wann Sie geklickt haben' },
			{ name: 'Tastenanzeige', say: 'zeigt die gedrückten Tasten, standardmäßig aus' }
		]
	},

	clip: {
		title: 'Behalten Sie nur den guten Teil.',
		lede: 'Schneiden Sie eine Aufnahme auf der Zeitleiste in Clips, ordnen Sie sie beliebig an und geben Sie jedem ein eigenes Tempo. Fürs Handy zuschneiden, drehen, Farben anpassen, ein- und ausblenden.',
		// Clip.svelte, only while the version is a beta
		beta: 'Die Zeitleiste, die Markierungen und der Import aus Medal sind neu in 0.9.0, das noch eine Beta ist.',
		alt: 'Das Schnittfenster von Unisic: das Bild über einer Zeitleiste mit drei Clips, einer doppelt so schnell und einer halb so schnell, dazu zwei Tonspuren.',
		label: 'Schnittfenster ausprobieren',
		frame: 'Zuschnitt',
		original: 'Wie aufgenommen',
		turn: 'Drehen',
		tools: ['Nach links drehen', 'Nach rechts drehen', 'Horizontal spiegeln', 'Vertikal spiegeln'],
		colors: 'Farben',
		sliders: ['Helligkeit', 'Kontrast', 'Sättigung'],
		reset: 'Zurücksetzen',
		moments: [
			{ name: 'Speichern, was gerade passiert ist', say: 'Legen Sie für jede Cliplänge ein Tastenkürzel fest und speichern Sie die letzten 30 Sekunden oder die letzten 5 Minuten.' },
			{ name: 'Gute Momente markieren', say: 'Drücken Sie beim Spielen eine Taste oder einen Controller-Knopf, und Unisic schneidet nach dem Stoppen um jede Markierung einen Clip. Counter-Strike 2 und League of Legends können die Markierungen selbst setzen.' }
		],
		medal: {
			title: 'Ohne Wasserzeichen, Werbung und Abo.',
			lede: 'Unisic hat keinen Bezahltarif, also bleibt auch nichts dafür zurückgehalten. Sie kommen von Medal? Unisic übernimmt Tastenkürzel und Ordner, und Clips, die Sie in den Ordner von Unisic kopieren, erscheinen mit Spiel und Datum.',
			caption: 'Unisic und Medal im Vergleich',
			// Unisic, then Medal
			rows: [
				{ feature: 'Preis', unisic: 'Kostenlos und quelloffen', medal: 'Kostenlos mit Werbung, Premium entfernt sie' },
				{ feature: 'Wasserzeichen', unisic: 'Nur Ihr eigenes, wenn Sie eines wollen', medal: 'Auf Clips, die aus der Cloud geladen werden, außer mit Premium' },
				{ feature: 'Upload-Qualität', unisic: 'Die Datei, wie sie gespeichert ist', medal: 'Bis 1080p, mehr mit Premium' },
				{ feature: 'Uploads gehen an', unisic: 'Einen Hoster Ihrer Wahl oder Ihren Server', medal: 'Medal Cloud' },
				{ feature: 'Läuft auf', unisic: 'Linux, Windows\u00a011, macOS-Beta', medal: 'Windows\u00a010 und neuer, iOS, Android' },
				{ feature: 'Findet Momente selbst', unisic: 'In Counter-Strike\u00a02 und League of Legends', medal: 'In Dutzenden Spielen' }
			],
			footHtml: 'Die Angaben zu Medal stammen von <a href="https://medal.tv/">medal.tv</a>, der <a href="https://medal.tv/premium">Premium-Seite</a> und den <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">Hilfeseiten</a>, gelesen am 2026-12-25.'
		}
	},

	read: {
		title: 'Text aus Pixeln kopieren.',
		lede: 'Wählen Sie Text auf dem Bildschirm aus und fügen Sie ihn überall ein. PaddleOCR liest Sprachen in lateinischer Schrift und Chinesisch, Tesseract die übrigen Schriften. QR-Codes und Barcodes liest Unisic auch.',
		region: 'OCR-Bereich',
		lines: '{n} Zeilen',
		out: 'Erkannter Text landet direkt in der Zwischenablage.',
		copy: 'Text kopieren',
		qr: 'QR-Code für unisic.app',
		decoded: 'Dekodiert'
	},

	share: {
		title: 'Von der Aufnahme zum Link mit einer Taste.',
		lede: 'Jede Aufnahme landet in einem Verlauf mit Vorschaubildern. Beim Löschen wandert die Datei in den Papierkorb.',
		steps: ['Aufnahme', 'Bild kopieren', 'Hochladen', 'Link kopiert'],
		hosts: 'Überall hochladen.',
		customHttp: 'Eigenes HTTP',
		sxcu: '.sxcu-Import',
		history: 'Ihr Verlauf auf dieser Seite',
		emptyHtml:
			'Noch nichts da. Klicken Sie in der <a href="#demo">Demo oben</a> auf Aufnahme.'
	},

	toast: {
		captured: 'Aufgenommen: {size}',
		saved: 'Im Verlauf gespeichert'
	},

	community: {
		title: 'Community-Farbschemata.',
		lede: 'Farben von Menschen, die Unisic nutzen. Klicken Sie auf eines, um diese Seite darin zu sehen.',
		label: 'Farbschemata der Community',
		by: 'von {author}',
		browse: 'Alle Farbschemata',
		share: 'Eigenes teilen'
	},

	privacy: {
		title: 'Nur Update-Prüfungen, und die lassen sich abschalten.',
		lede: 'Keine Telemetrie, keine Analyse, kein Konto. Von sich aus prüft Unisic nur bei GitHub auf Updates und lädt, wo es sich selbst aktualisiert, die neue Version herunter. Beides sendet nichts über Sie.',
		log: 'Anfragen, die Unisic von sich aus stellt',
		when: ['Nach dem Start', 'Alle 24 h'],
		none: 'Keine automatischen Anfragen. In den Einstellungen gibt es weiterhin „Jetzt prüfen“.',
		updates: 'Automatische Aktualisierungen',
		demo: 'Demo des Schalters in den Einstellungen',
		uploads: 'Hochgeladen wird nur auf Ihren Wunsch, zu dem Host, den Sie gewählt haben, oder zum nächsten auf Ihrer Liste, falls er ausfällt.',
		sent: 'Was genau gesendet wird'
	},

	compare: {
		title: 'So schneidet es ab.',
		lede: 'Von diesen Linux-Tools hat nur Unisic alle vier: Aufnahme mit Scrollen, Aufzeichnung mit Ton, OCR und Uploads. Die Angaben zu Open-Source-Tools sind am Quellcode der angezeigten Version geprüft.',
		vs: 'Unisic vergleichen mit',
		caption: 'Screenshot-Tools im Vergleich, geprüft am 2026-10-26.',
		say: { y: 'Ja', p: 'Teilweise', n: 'Nein' },
		rows: [
			{
				feature: 'Zeichnen im Auswahl-Overlay',
				notes: [
					'Enter brennt es in den Ausschnitt ein',
					'',
					'',
					'',
					'Im Editor, nach der Aufnahme',
					'Im Editor, nach der Aufnahme'
				]
			},
			{ feature: 'Bildeditor', notes: ['', 'Kann keine vorhandenen Bilder öffnen', '', '', '', ''] },
			{ feature: 'Aufnahme mit Scrollen', notes: ['', '', '', '', '', ''] },
			{ feature: 'GIF-Aufzeichnung', notes: ['', '', '', '', '', ''] },
			{ feature: 'Videoaufzeichnung', notes: ['MP4 und WebM', '', 'Nur Wayland', '', 'MP4', ''] },
			{ feature: 'Ton in Aufzeichnungen', notes: ['System, Mikrofon und je App', '', 'Seit Plasma 6.8', '', 'System und Mikrofon', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Seit Plasma 6.6', '', '', ''] },
			{ feature: 'QR-Codes lesen', notes: ['', '', '', '', '', ''] },
			{
				feature: 'Eigene Upload-Ziele',
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Nur Imgur, standardmäßig aus',
					'Teilen-Menü von KDE',
					'.sxcu, FTP, SFTP',
					'Nur CleanShot Cloud',
					'Nur S3-Speicher'
				]
			},
			{ feature: 'Verlauf mit Vorschaubildern', notes: ['Löschen verschiebt in den Papierkorb', 'Nur Imgur-Uploads', '', '', 'Bis zu einen Monat lang', 'Nur eigene Uploads'] },
			{
				feature: 'Wayland',
				notes: ['Portale, KWin, PipeWire', 'Portal', 'Nur KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['Volle Unterstützung', 'Portal oder klassisches X11', '', '', '', ''] },
			{
				feature: 'Plattformen',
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
			'CleanShot X und Shottr sind nicht quelloffen, ihre Angaben stammen von cleanshot.com und shottr.cc, Stand 2026-12-25. Einen Fehler entdeckt? <a href="https://github.com/unisic/unisic/issues">Öffnen Sie ein Issue</a>.'
	}
} satisfies Dictionary;
