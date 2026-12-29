import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic: screenshot, registrazione e OCR',
		description:
			'Strumento gratuito per screenshot su Linux e Windows. Cattura pagine lunghe, annota, registra con audio, copia il testo con OCR e carica. Niente telemetria, niente account.'
	},

	chrome: {
		skip: 'Vai al contenuto',
		nav: 'Principale',
		features: 'Funzioni',
		compare: 'Confronto',
		changelog: 'Novità',
		docs: 'Docs',
		pause: 'Metti in pausa le animazioni',
		install: 'Installa',
		menu: 'Menu',
		language: 'Lingua',
		footer: {
			label: 'Piè di pagina',
			mascot: 'Uni, la mascotte di Unisic',
			legalHtml:
				'Unisic è software libero con licenza <a href="/docs/introduction/#license">GNU GPL v3</a>. Creato dal <a href="https://github.com/orgs/unisic/people">team di Unisic</a>, ispirato a <a href="https://getsharex.com/">ShareX</a> e <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Progetto',
			community: 'Comunità',
			capture: 'Cattura',
			record: 'Registrazione',
			hotkeys: 'Scorciatoie',
			compared: 'Confronto',
			install: 'Installa',
			source: 'Codice su GitHub',
			releases: 'Release',
			changelog: 'Registro delle modifiche',
			bug: 'Segnala un bug',
			docs: 'Documentazione',
			support: 'Sostieni Unisic',
			sponsor: 'Sostienici su GitHub Sponsors',
			stripe: 'Sostienici con Stripe',
			themes: 'Temi della community',
			signing: 'Politica di firma del codice',
			privacy: 'Informativa sulla privacy'
		}
	},

	support: {
		lede: "Unisic è gratuito, senza piani a pagamento, senza account e senza telemetria. Se ti fa risparmiare tempo, puoi sostenere il lavoro che c'è dietro.",
		notes: [
			"Scegli tu l'importo.",
			"Ci sono due modi di pagare. Con GitHub Sponsors riceviamo il 100% dell'importo: GitHub non applica commissioni agli account personali. Ti serve un account GitHub e paghi una volta sola o ogni mese.",
			"Con Stripe paghi una volta sola e senza account, e Stripe trattiene dall'1,5% al 3,25% più 1 PLN per ogni pagamento, a seconda della carta, e un altro 2% se converte la valuta.",
			'Il numero della tua carta non ci arriva mai.',
			'Tutti hanno lo stesso Unisic, con o senza sostegno.'
		]
	},

	hero: {
		what: 'Screenshot, registrazione e clip, gratuito e open source.',
		title: ['Fai lo screenshot.', 'Unisic pensa al resto.'],
		lede: 'Cattura pagine lunghe, annotale, registra con audio, estrai il testo e condividi un link.',
		runsOn: 'Funziona su',
		more: 'e altri',
		platform: 'Sistema',
		windowsOther: 'Installer e ZIP',
		windowsNote: 'Si installa per il tuo utente, senza diritti di amministratore, e si aggiorna da solo.',
		macNote: 'Beta per Mac con chip Apple, da macOS 13.',
		linuxNote: 'Si installa per il tuo utente, senza sudo, e si aggiorna da solo.',
		packages: 'Pacchetti per distro, Nix',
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

	fresh: {
		title: 'Riscritto da zero.',
		lede: "Unisic 0.9.0 è un'app nuova, scritta in Rust. Si avvia prima, salva prima e occupa meno memoria.",
		measured: ["Dall'avvio alla prima finestra", 'Dalla cattura al file pronto', 'Memoria in attesa nel vassoio'],
		beta: 'Scarica 0.9.0-beta',
		changes: 'Vedi tutte le modifiche',
		note: 'Mediane da un PC Linux con un Ryzen 5 5600. Aprire la finestra dal vassoio richiede un po’ più di prima: 0,19 s invece di 0,13 s.'
	},

	capture: {
		alt: 'La pagina Cattura di Unisic: i riquadri Schermo intero, Regione, Finestra e Scorrimento con le loro scorciatoie, le ultime catture e, accanto, i passaggi Dopo la cattura.',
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
		lede: "Disegna nell'overlay e premi Enter. Ritaglia e correggi dopo nell'editor.",
		alt: "L'editor di Unisic: una pagina web con un pulsante evidenziato, una freccia, un numero di passaggio e un indirizzo email oscurato, strumenti a sinistra, colore e spessore a destra."
	},

	overlay: {
		hint: 'Trascina la cornice, scegli uno strumento, disegna, poi premi Cattura.',
		keys: 'Le frecce spostano la cornice, Enter cattura, Esc azzera.',
		tool: 'Strumento:',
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

	clip: {
		title: 'Tieni solo la parte migliore.',
		lede: "Dividi una registrazione in clip su una linea temporale, mettile nell'ordine che vuoi e dai a ognuna la sua velocità. Ritagliala per il telefono, ruotala, regola i colori e aggiungi le dissolvenze.",
		// Clip.svelte, only while the version is a beta
		beta: "La linea temporale, i segni e l'importazione da Medal sono nuovi nella 0.9.0, ancora in beta.",
		alt: "La finestra di taglio di Unisic: l'immagine sopra una linea temporale con tre clip, una a velocità doppia e una a metà velocità, e due tracce audio.",
		label: 'Prova la finestra di taglio',
		frame: 'Ritaglio',
		original: 'Come registrato',
		turn: 'Ruota',
		tools: ['Ruota a sinistra', 'Ruota a destra', 'Capovolgi in orizzontale', 'Capovolgi in verticale'],
		colors: 'Colori',
		sliders: ['Luminosità', 'Contrasto', 'Saturazione'],
		reset: 'Ripristina',
		moments: [
			{ name: 'Salva quello che è appena successo', say: 'Assegna una scorciatoia a ogni durata e salva gli ultimi 30 secondi o gli ultimi 5 minuti.' },
			{ name: 'Segna i momenti migliori', say: 'Premi un tasto o un pulsante del controller mentre giochi e, quando fermi la registrazione, Unisic taglia una clip attorno a ogni segno. Counter-Strike 2 e League of Legends possono mettere i segni da soli.' }
		],
		medal: {
			title: 'Niente filigrana, pubblicità o Premium.',
			lede: 'Unisic non ha un piano a pagamento, quindi non gli riserva nulla. Arrivi da Medal? Unisic ne riprende scorciatoie e cartelle, e le clip che copi nella cartella di Unisic compaiono con gioco e data.',
			caption: 'Unisic e Medal a confronto',
			// Unisic, then Medal
			rows: [
				{ feature: 'Prezzo', unisic: 'Gratis e open source', medal: 'Gratis con pubblicità, Premium la toglie' },
				{ feature: 'Filigrana', unisic: 'Solo la tua, se la aggiungi', medal: 'Sulle clip scaricate dal suo cloud, salvo con Premium' },
				{ feature: 'Qualità di caricamento', unisic: "Il file così come l'hai salvato", medal: 'Fino a 1080p, di più con Premium' },
				{ feature: 'I caricamenti vanno su', unisic: 'Un host a tua scelta o il tuo server', medal: 'Medal Cloud' },
				{ feature: 'Funziona su', unisic: 'Linux, Windows\u00a011, macOS beta', medal: 'Windows\u00a010 e successivi, iOS, Android' },
				{ feature: 'Trova i momenti da solo', unisic: 'In Counter-Strike\u00a02 e League of Legends', medal: 'In decine di giochi' }
			],
			footHtml: 'I dati su Medal vengono da <a href="https://medal.tv/">medal.tv</a>, dalla <a href="https://medal.tv/premium">pagina Premium</a> e dalle <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">pagine di aiuto</a>, letti il 2026-12-25.'
		}
	},

	read: {
		title: 'Copia il testo dai pixel.',
		lede: 'Seleziona il testo sullo schermo e incollalo dove vuoi. PaddleOCR legge le lingue in alfabeto latino e il cinese, Tesseract le altre scritture. Legge anche codici QR e codici a barre.',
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
			'Ancora niente. Premi Cattura nella <a href="#demo">demo qui sopra</a>.'
	},

	toast: {
		captured: 'Cattura di {size}',
		saved: 'Salvato nella cronologia'
	},

	community: {
		title: 'Temi della community.',
		lede: 'Colori creati da chi usa Unisic. Fai clic su un tema per provarlo su questa pagina.',
		label: 'Temi della comunità',
		by: 'di {author}',
		browse: 'Tutti i temi',
		share: 'Condividi il tuo'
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
		lede: 'Tra questi strumenti Linux, solo Unisic le ha tutte e quattro: cattura a scorrimento, registrazione con audio, OCR e caricamenti. Per gli strumenti open source ogni risposta è verificata sul codice sorgente della versione indicata.',
		vs: 'Confronta Unisic con',
		caption: 'Strumenti per screenshot a confronto, verificati il 2026-10-26.',
		say: { y: 'Sì', p: 'In parte', n: 'No' },
		rows: [
			{
				feature: "Disegno sull'overlay di cattura",
				notes: [
					'Enter lo fissa nel ritaglio',
					'',
					'',
					'',
					'Nell\'editor, dopo la cattura',
					'Nell\'editor, dopo la cattura'
				]
			},
			{ feature: 'Editor di immagini', notes: ['', 'Non apre immagini esistenti', '', '', '', ''] },
			{ feature: 'Cattura a scorrimento', notes: ['', '', '', '', '', ''] },
			{ feature: 'Registrazione GIF', notes: ['', '', '', '', '', ''] },
			{ feature: 'Registrazione video', notes: ['MP4 e WebM', '', 'Solo Wayland', '', 'MP4', ''] },
			{ feature: 'Audio nelle registrazioni', notes: ['Sistema, microfono e per app', '', 'Da Plasma 6.8', '', 'Sistema e microfono', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Da Plasma 6.6', '', '', ''] },
			{ feature: 'Lettura dei codici QR', notes: ['', '', '', '', '', ''] },
			{
				feature: 'Destinazioni di caricamento personalizzate',
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Solo Imgur, disattivato di default',
					'Menu Condividi di KDE',
					'.sxcu, FTP, SFTP',
					'Solo CleanShot Cloud',
					'Solo archiviazione S3'
				]
			},
			{ feature: 'Cronologia con miniature', notes: ['Eliminare sposta nel cestino', 'Solo caricamenti su Imgur', '', '', 'Fino a un mese', 'Solo i propri caricamenti'] },
			{
				feature: 'Wayland',
				notes: ['Portali, KWin, PipeWire', 'Portale', 'Solo KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['Supporto completo', 'Portale o X11 legacy', '', '', '', ''] },
			{
				feature: 'Piattaforme',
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
			'CleanShot X e Shottr sono a codice chiuso: le loro risposte vengono da cleanshot.com e shottr.cc, consultati il 2026-12-25. Hai trovato un errore? <a href="https://github.com/unisic/unisic/issues">Apri una segnalazione</a>.'
	}
} satisfies Dictionary;
