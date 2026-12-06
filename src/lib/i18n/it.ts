import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic: screenshot, registrazione e OCR per Linux',
		description:
			'Strumento gratuito per screenshot su Linux. Cattura pagine lunghe, annota, registra con audio, copia il testo con OCR e carica. Niente telemetria, niente account.'
	},

	chrome: {
		skip: 'Vai al contenuto',
		nav: 'Principale',
		features: 'Funzioni',
		themes: 'Temi',
		compare: 'Confronto',
		docs: 'Docs',
		pause: 'Metti in pausa le animazioni',
		install: 'Installa',
		menu: 'Menu',
		language: 'Lingua',
		footer: {
			label: 'Piè di pagina',
			mascot: 'Uni, la mascotte di Unisic',
			legalHtml:
				'Unisic è software libero con licenza <a href="/docs/introduction/#license">GNU GPL v3</a>. Creato da <a href="https://github.com/DeBondor">@DeBondor</a> e <a href="https://github.com/D3anDark">@D3anDark</a>, ispirato a <a href="https://getsharex.com/">ShareX</a> e <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Progetto',
			community: 'Comunità',
			capture: 'Cattura',
			record: 'Registrazione',
			hotkeys: 'Scorciatoie',
			compared: 'Confronto',
			install: 'Installa',
			source: 'Codice su GitHub',
			releases: 'Release',
			bug: 'Segnala un bug',
			docs: 'Documentazione',
			kofi: 'Sostienici su Ko-fi',
			signing: 'Politica di firma del codice',
			privacy: 'Informativa sulla privacy'
		}
	},

	hero: {
		kicker: 'Screenshot, registrazione e clip per Linux, gratuito e open source',
		title: 'Fai lo screenshot. Unisic pensa al',
		titleMark: 'resto.',
		lede: 'Cattura pagine lunghe, annotale, registra con audio, estrai il testo e condividi un link.',
		runsOn: 'Funziona su',
		more: 'e altri',
		alt: 'La pagina Cattura di Unisic: i riquadri Schermo intero, Regione, Finestra e Scorrimento con le loro scorciatoie, le ultime catture e, accanto, i passaggi Dopo la cattura.',
		windows: 'Windows 11, sperimentale',
		download: "Scarica l'installer",
		linuxPackages: 'Pacchetti Linux',
		windowsNote: 'Si installa per il tuo utente, senza diritti di amministratore, e si aggiorna da solo.',
		anyDistro: 'Installa su qualsiasi distro',
		linuxNote: 'Si installa per il tuo utente, senza sudo, e si aggiorna da solo.',
		packages: 'Pacchetti per distro, Nix',
		windowsInstaller: 'Installer per Windows',
		experimental: 'Sperimentale',
		facts: ['Nessun account', 'Nessuna telemetria'],
		source: 'Codice su GitHub'
	},

	copy: {
		copy: 'Copia',
		copied: 'Copiato',
		select: 'Selezionalo',
		done: 'Copiato negli appunti',
		failed: 'Appunti bloccati, seleziona il testo a mano'
	},

	capture: {
		title: 'Ogni modo per catturare lo schermo.',
		lede: 'Aggiungi un ritardo fino a 60 secondi, con o senza cursore.',
		modes: [
			{ name: 'Schermo intero', say: 'Tutti i monitor in una sola immagine.' },
			{ name: 'Regione', say: 'Trascina un riquadro e disegnaci sopra prima dello scatto.' },
			{ name: 'Finestra', say: 'La finestra attiva, senza niente intorno.' }
		],
		scroll: 'Una pagina più lunga dello schermo',
		scrolling: 'Scorri in basso per catturare...',
		finish: 'Fine',
		captionHtml:
			'Esegui <code>unisic --scroll</code>, scorri e premi Fine. Ottieni una sola immagine.'
	},

	edit: {
		title: 'Annotalo prima dello scatto, o dopo.',
		lede: "Disegna nell'overlay e premi Enter. Ritaglia e correggi dopo nell'editor."
	},

	overlay: {
		hint: 'Trascina la cornice, scegli uno strumento, disegna, poi premi Cattura.',
		keys: 'Le frecce spostano la cornice, Enter cattura, Esc azzera.',
		tool: 'Strumento:',
		headline: 'Seleziona. Disegnaci sopra. Premi',
		headlineMark: 'Enter.',
		label: "Demo dell'overlay di cattura",
		toolsLabel: 'Strumenti',
		colorLabel: 'Colore',
		tools: {
			select: 'Seleziona',
			pen: 'Penna',
			line: 'Linea',
			arrow: 'Freccia',
			measure: 'Misura',
			rect: 'Rettangolo',
			ellipse: 'Ellisse',
			highlight: 'Evidenzia',
			blur: 'Sfoca',
			step: 'Numero di passaggio',
			erase: 'Gomma intelligente'
		},
		colors: ['Rosso', 'Giallo', 'Verde', 'Blu', 'Lavanda', 'Bianco'],
		undoTitle: 'Annulla (Ctrl+Z)',
		undo: 'Annulla',
		capture: 'Cattura'
	},

	record: {
		title: "Registra lo schermo, con l'audio.",
		lede: "GIF, MP4 o WebM. Audio di sistema, microfono e app su tracce separate. Il replay istantaneo tiene fino a un'ora e una clip è a un tasto di distanza.",
		alt: 'La pagina Registrazione schermo di Unisic: i riquadri Schermo, Regione e Finestra, Pausa, Stop e Avvia replay, e le opzioni video: formato MP4, frame rate, qualità, audio di sistema, microfono e un replay di 30 secondi.',
		format: 'Formato',
		fps: '{fps} fotogrammi al secondo per impostazione predefinita',
		drawn: 'Disegnato nella registrazione',
		effects: [
			{ name: 'Alone del puntatore', say: 'rende il cursore facile da individuare' },
			{ name: 'Onde al clic', say: 'mostrano dove e quando hai cliccato' },
			{ name: 'Badge dei tasti', say: 'mostra i tasti che premi, spento di default' }
		]
	},

	read: {
		title: 'Copia il testo dai pixel.',
		lede: 'Seleziona il testo sullo schermo e incollalo dove vuoi. PaddleOCR legge le lingue in alfabeto latino e il cinese, Tesseract le altre scritture, zxing-cpp decodifica codici QR e codici a barre.',
		region: 'Regione OCR',
		lines: '{n} righe',
		out: 'Il testo riconosciuto va dritto negli appunti.',
		copy: 'Copia il testo',
		qr: 'Codice QR per unisic.app',
		decoded: 'Decodificato'
	},

	share: {
		title: 'Dallo scatto al link con un tasto.',
		lede: 'Ogni cattura finisce in una cronologia con miniature. Eliminarne una sposta il file nel cestino.',
		steps: ['Cattura', 'Copia immagine', 'Carica', 'Link copiato'],
		hosts: 'Carica dove vuoi.',
		customHttp: 'HTTP personalizzato',
		sxcu: 'Importa .sxcu',
		history: 'La tua cronologia su questa pagina',
		emptyHtml:
			'Ancora niente. Premi Cattura nella <a href="#edit">demo qui sopra</a>.'
	},

	toast: {
		captured: 'Cattura di {size}',
		saved: 'Salvato nella cronologia'
	},

	themes: {
		title: 'Sei temi, otto lingue.',
		lede: "Sistema segue la modalità chiara o scura e il colore d'accento. Scegli un tema e anche questa pagina cambia.",
		label: 'Tema della pagina',
		system: 'Sistema',
		languages: "Lingue dell'interfaccia",
		languagesText:
			"Inglese, polacco, spagnolo, italiano, francese, russo, tedesco e cinese semplificato. Unisic usa la lingua del desktop, a meno che tu non ne scelga un'altra."
	},

	privacy: {
		title: 'Solo controlli degli aggiornamenti, e puoi disattivarli.',
		lede: 'Nessuna telemetria, nessuna analisi, nessun account. Da solo, Unisic si limita a controllare su GitHub gli aggiornamenti e, dove si aggiorna da sé, a scaricare la nuova versione. Nessuna delle due operazioni invia nulla su di te.',
		log: 'Richieste che Unisic fa da solo',
		when: ["Dopo l'avvio", 'Ogni 24 h'],
		none: 'Nessuna richiesta automatica. Le Impostazioni hanno ancora Controlla ora.',
		updates: 'Aggiornamenti automatici',
		demo: "Demo dell'interruttore nelle Impostazioni",
		uploads: "I caricamenti avvengono solo quando lo chiedi, verso l'host che hai scelto o, se non risponde, verso il successivo della tua lista.",
		sent: 'Cosa viene inviato esattamente'
	},

	compare: {
		title: 'Come si confronta.',
		lede: 'Tra questi strumenti Linux, solo Unisic le ha tutte e quattro: cattura a scorrimento, registrazione con audio, OCR e caricamenti. Ogni risposta è verificata sul codice sorgente della versione indicata.',
		vs: 'Confronta Unisic con',
		caption: 'Strumenti per screenshot a confronto, verificati il 2026-10-26.',
		say: { y: 'Sì', p: 'In parte', n: 'No' },
		rows: [
			{
				feature: "Disegno sull'overlay di cattura",
				notes: ['Enter lo fissa nel ritaglio', '', '', 'Solo lente e righelli', "Annota un'immagine presa da un altro strumento", '']
			},
			{ feature: 'Editor di immagini', notes: ['', 'Non apre immagini esistenti', '', '', '', ''] },
			{ feature: 'Cattura a scorrimento', notes: ['', '', '', '', '', ''] },
			{ feature: 'Registrazione GIF', notes: ['', '', '', '', '', ''] },
			{ feature: 'Registrazione video', notes: ['MP4 e WebM', '', 'Solo Wayland', '', '', ''] },
			{ feature: 'Audio nelle registrazioni', notes: ['Sistema, microfono e per app', '', 'Da Plasma 6.8', '', '', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Da Plasma 6.6', 'Plugin separato', '', ''] },
			{ feature: 'Lettura dei codici QR', notes: ['zxing-cpp', '', '', '', '', ''] },
			{
				feature: 'Destinazioni di caricamento personalizzate',
				notes: ['.sxcu, HTTP, FTP, SFTP', 'Solo Imgur, disattivato di default', 'Menu Condividi di KDE', 'Imgur, FTP, script', '', '.sxcu, FTP, SFTP']
			},
			{ feature: 'Cronologia con miniature', notes: ['Eliminare sposta nel cestino', 'Solo caricamenti su Imgur', '', '', '', ''] },
			{
				feature: 'Wayland',
				notes: ['Portali, KWin, PipeWire', 'Portale', 'Solo KWin', 'Portale o KWin legacy', 'Cattura affidata a grim', '']
			},
			{ feature: 'X11', notes: ['Secondo obiettivo, senza garanzie', 'Portale o X11 legacy', '', '', 'Non dichiarato', ''] },
			{
				feature: 'Piattaforme',
				notes: [
					'Linux, Windows\u00a011 (sperimentale)',
					'Linux, Windows, macOS',
					'Linux, KDE Plasma',
					'Linux, Windows, macOS',
					'Linux, BSD',
					'Windows'
				]
			}
		],
		footHtml:
			'Satty annota soltanto immagini di altri strumenti, di solito grim. ksnip su Plasma 6 non è stato verificato. Hai trovato un errore? <a href="https://github.com/unisic/unisic/issues">Apri una segnalazione</a>.'
	}
} satisfies Dictionary;
