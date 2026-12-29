import type { Dictionary } from './en.js';

export default {
	meta: {
		title: "Unisic : captures d'écran, enregistrement et OCR",
		description:
			"Outil de capture d'écran gratuit pour Linux et Windows. Capturez de longues pages, annotez, filmez avec le son, copiez le texte par OCR et envoyez. Sans télémétrie, sans compte."
	},

	chrome: {
		skip: 'Aller au contenu',
		nav: 'Principale',
		features: 'Fonctions',
		compare: 'Comparatif',
		changelog: 'Nouveautés',
		docs: 'Documentation',
		pause: 'Suspendre les animations',
		install: 'Installer',
		menu: 'Menu',
		language: 'Langue',
		footer: {
			label: 'Pied de page',
			mascot: "Uni, la mascotte d'Unisic",
			legalHtml:
				'Unisic est un logiciel libre sous licence <a href="/docs/introduction/#license">GNU GPL v3</a>. Développé par <a href="https://github.com/orgs/unisic/people">l\'équipe Unisic</a>, inspiré de <a href="https://getsharex.com/">ShareX</a> et de <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Projet',
			community: 'Communauté',
			capture: 'Capture',
			record: 'Enregistrement',
			hotkeys: 'Raccourcis',
			compared: 'Comparatif',
			install: 'Installation',
			source: 'Code source sur GitHub',
			releases: 'Versions',
			changelog: 'Journal des modifications',
			bug: 'Signaler un bug',
			docs: 'Documentation',
			support: 'Soutenir Unisic',
			sponsor: 'Soutenir sur GitHub Sponsors',
			stripe: 'Soutenir avec Stripe',
			themes: 'Thèmes de la communauté',
			signing: 'Politique de signature du code',
			privacy: 'Politique de confidentialité'
		}
	},

	support: {
		lede: "Unisic est gratuit, sans offre payante, sans compte et sans télémétrie. S'il vous fait gagner du temps, vous pouvez soutenir le travail qu'il demande.",
		notes: [
			'Vous choisissez le montant.',
			'Il y a deux façons de payer. Avec GitHub Sponsors, nous recevons 100 % du montant : GitHub ne prélève aucune commission sur les comptes personnels. Il vous faut un compte GitHub, et vous payez une fois ou chaque mois.',
			'Avec Stripe, vous payez une fois et sans compte, et Stripe garde de 1,5 % à 3,25 % plus 1 PLN sur chaque paiement, selon la carte, et 2 % de plus en cas de conversion de devise.',
			'Votre numéro de carte ne nous parvient jamais.',
			'Tout le monde a le même Unisic, avec ou sans soutien.'
		]
	},

	hero: {
		what: "Captures, enregistrement et clips, libres et gratuits.",
		title: ['Capturez.', "Unisic s'occupe du reste."],
		lede: 'Capturez de longues pages, annotez, filmez avec le son, extrayez le texte et partagez un lien.',
		runsOn: 'Fonctionne sur',
		more: 'et plus encore',
		platform: 'Système',
		windowsOther: 'Installateur et ZIP',
		windowsNote: "S'installe sur votre compte, sans droits d'administrateur, se met à jour tout seul.",
		macNote: 'Bêta pour les Mac avec puce Apple, macOS 13 ou plus récent.',
		linuxNote: "S'installe sur votre compte, sans sudo, se met à jour tout seul.",
		packages: 'Paquets par distribution, Nix',
		facts: ['Sans compte', 'Sans télémétrie'],
		source: 'Code source sur GitHub'
	},

	copy: {
		copy: 'Copier',
		copied: 'Copié',
		select: 'Sélectionner',
		done: 'Copié dans le presse-papiers',
		failed: 'Presse-papiers bloqué, sélectionnez le texte à la place'
	},

	fresh: {
		title: 'Réécrit de zéro.',
		lede: 'Unisic 0.9.0 est une nouvelle application, écrite en Rust. Elle démarre plus vite, enregistre plus vite et prend moins de mémoire.',
		measured: ['Du lancement à la première fenêtre', 'De la capture au fichier prêt', 'Mémoire en attente dans la zone de notification'],
		beta: 'Télécharger 0.9.0-beta',
		changes: 'Voir tous les changements',
		note: "Médianes d'un PC Linux avec un Ryzen 5 5600. Ouvrir la fenêtre depuis la zone de notification prend un peu plus de temps qu'avant : 0,19 s au lieu de 0,13 s."
	},

	capture: {
		alt: "La page Capture d'Unisic : les tuiles Plein écran, Région, Fenêtre et Défilement avec leurs raccourcis, les dernières captures et, à côté, les étapes Après la capture.",
		title: "Toutes les façons de capturer l'écran.",
		lede: "Ajoutez un délai jusqu'à 60 secondes, avec ou sans le curseur.",
		modes: [
			{ name: 'Plein écran', say: 'Tous les moniteurs en une seule image.' },
			{ name: 'Région', say: 'Tracez un cadre et dessinez dessus avant la capture.' },
			{ name: 'Fenêtre', say: 'La fenêtre active, rien autour.' }
		],
		scroll: 'Une page plus longue que votre écran',
		scrolling: 'Faites défiler vers le bas pour capturer...',
		finish: 'Terminer',
		captionHtml:
			'Lancez <code>unisic --scroll</code>, faites défiler, appuyez sur Terminer. Vous obtenez une seule image.'
	},

	edit: {
		title: 'Annotez avant la capture, ou après.',
		lede: "Dessinez dans la surcouche, appuyez sur Enter. Recadrez et retouchez ensuite dans l'éditeur.",
		alt: "L'éditeur d'Unisic : une page web avec un bouton encadré, une flèche, un numéro d'étape et une adresse e-mail pixelisée, les outils à gauche, la couleur et l'épaisseur à droite."
	},

	overlay: {
		hint: 'Faites glisser le cadre, choisissez un outil, dessinez, puis appuyez sur Capturer.',
		keys: 'Les flèches déplacent le cadre, Enter capture, Esc réinitialise.',
		tool: 'Outil :',
		label: 'Démo de la surcouche de capture',
		toolsLabel: 'Outils',
		colorLabel: 'Couleur',
		tools: {
			select: 'Sélectionner',
			pen: 'Crayon',
			line: 'Ligne',
			arrow: 'Flèche',
			measure: 'Mesurer',
			rect: 'Rectangle',
			ellipse: 'Ellipse',
			highlight: 'Surligner',
			blur: 'Flou',
			step: "Numéro d'étape",
			erase: 'Gomme intelligente'
		},
		colors: ['Rouge', 'Jaune', 'Vert', 'Bleu', 'Lavande', 'Blanc'],
		undoTitle: 'Annuler (Ctrl+Z)',
		undo: 'Annuler',
		capture: 'Capturer'
	},

	record: {
		title: "Enregistrez l'écran, avec le son.",
		lede: "GIF, MP4 ou WebM. Son du système, du micro et des applications sur des pistes séparées. La relecture instantanée garde jusqu'à une heure, et un clip tient en une touche.",
		alt: "La page Enregistrement d'écran d'Unisic : les tuiles Écran, Région et Fenêtre, Pause, Arrêt et Lancer la relecture, et les options vidéo : format MP4, fréquence d'images, qualité, audio système, microphone et une durée de relecture de 30 secondes.",
		format: 'Format',
		fps: '{fps} images par seconde par défaut',
		drawn: "Incrustés dans l'enregistrement",
		effects: [
			{ name: 'Halo du pointeur', say: 'rend le curseur facile à repérer' },
			{ name: 'Ondes de clic', say: 'montrent où et quand vous avez cliqué' },
			{ name: 'Badge des touches', say: 'affiche les touches que vous pressez, désactivé par défaut' }
		]
	},

	clip: {
		title: 'Gardez le meilleur du clip.',
		lede: "Découpez un enregistrement en clips sur une frise, mettez-les dans l'ordre voulu et donnez à chacun sa vitesse. Recadrez pour un téléphone, tournez, réglez les couleurs et ajoutez des fondus.",
		// Clip.svelte, only while the version is a beta
		beta: "La frise, les marques et l'import depuis Medal sont nouveaux dans la 0.9.0, encore en bêta.",
		alt: "La fenêtre de découpe d'Unisic : l'image au-dessus d'une frise avec trois clips, l'un deux fois plus rapide, l'autre deux fois plus lent, et deux pistes audio.",
		label: 'Essayer la fenêtre de découpe',
		frame: 'Cadre',
		original: "Comme à l'enregistrement",
		turn: 'Rotation',
		tools: ['Tourner à gauche', 'Tourner à droite', 'Retourner horizontalement', 'Retourner verticalement'],
		colors: 'Couleurs',
		sliders: ['Luminosité', 'Contraste', 'Saturation'],
		reset: 'Réinitialiser',
		moments: [
			{ name: 'Gardez ce qui vient de se passer', say: 'Donnez un raccourci à chaque durée et gardez les 30 dernières secondes ou les 5 dernières minutes.' },
			{ name: 'Marquez les bons moments', say: "Appuyez sur une touche ou un bouton de manette pendant que vous jouez : à l'arrêt, Unisic découpe un clip autour de chaque marque. Counter-Strike 2 et League of Legends peuvent poser les marques eux-mêmes." }
		],
		medal: {
			title: 'Ni filigrane, ni pub, ni abonnement.',
			lede: "Unisic n'a pas d'offre payante, donc rien n'y est réservé. Vous venez de Medal ? Unisic reprend ses raccourcis et ses dossiers, et les clips copiés dans le dossier d'Unisic apparaissent avec leur jeu et leur date.",
			caption: 'Unisic et Medal comparés',
			// Unisic, then Medal
			rows: [
				{ feature: 'Prix', unisic: 'Gratuit et open source', medal: 'Gratuit avec publicités, Premium les retire' },
				{ feature: 'Filigrane', unisic: 'Seulement le vôtre, si vous en ajoutez un', medal: 'Sur les clips téléchargés depuis son cloud, sauf avec Premium' },
				{ feature: "Qualité d'envoi", unisic: "Le fichier tel que vous l'avez enregistré", medal: "Jusqu'à 1080p, plus avec Premium" },
				{ feature: 'Les envois vont vers', unisic: "L'hébergeur de votre choix ou votre serveur", medal: 'Medal Cloud' },
				{ feature: 'Fonctionne sur', unisic: 'Linux, Windows\u00a011, macOS bêta', medal: 'Windows\u00a010 et plus récent, iOS, Android' },
				{ feature: 'Trouve les moments seul', unisic: 'Dans Counter-Strike\u00a02 et League of Legends', medal: 'Dans des dizaines de jeux' }
			],
			footHtml: 'Les données sur Medal viennent de <a href="https://medal.tv/">medal.tv</a>, de <a href="https://medal.tv/premium">sa page Premium</a> et de <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">ses pages d\'aide</a>, lues le 2026-12-25.'
		}
	},

	read: {
		title: 'Extrayez le texte des pixels.',
		lede: "Sélectionnez du texte à l'écran et collez-le où vous voulez. PaddleOCR lit les langues en alphabet latin et le chinois, Tesseract les autres écritures. Unisic lit aussi les codes QR et les codes-barres.",
		region: 'Région OCR',
		lines: '{n} lignes',
		out: 'Le texte reconnu va directement dans le presse-papiers.',
		copy: 'Copier le texte',
		qr: 'Code QR vers unisic.app',
		decoded: 'Décodé'
	},

	share: {
		title: 'De la capture au lien en une touche.',
		lede: 'Chaque capture arrive dans un historique avec miniatures. En supprimer une déplace le fichier vers la corbeille.',
		steps: ['Capture', 'Image copiée', 'Envoi', 'Lien copié'],
		hosts: 'Envoyez où vous voulez.',
		customHttp: 'HTTP personnalisé',
		sxcu: 'Import .sxcu',
		history: 'Votre historique sur cette page',
		emptyHtml:
			'Rien pour l\'instant. Appuyez sur Capturer dans la <a href="#demo">démo ci-dessus</a>.'
	},

	toast: {
		captured: 'Capture de {size}',
		saved: "Ajoutée à l'historique"
	},

	community: {
		title: 'Thèmes de la communauté.',
		lede: "Des couleurs créées par des utilisateurs d'Unisic. Cliquez sur un thème pour l'essayer sur cette page.",
		label: 'Thèmes de la communauté',
		by: 'par {author}',
		browse: 'Voir tous les thèmes',
		share: 'Partager le vôtre'
	},

	privacy: {
		title: 'Seulement la vérification des mises à jour, et vous pouvez la couper.',
		lede: "Pas de télémétrie, pas d'analyse, pas de compte. De lui-même, Unisic ne fait que vérifier les mises à jour sur GitHub et, là où il se met à jour seul, télécharger la nouvelle version. Aucune des deux n'envoie rien sur vous.",
		log: "Requêtes qu'Unisic envoie de lui-même",
		when: ['Après le démarrage', 'Toutes les 24 h'],
		none: 'Aucune requête automatique. Les Réglages gardent Vérifier maintenant.',
		updates: 'Mises à jour automatiques',
		demo: "Démo de l'interrupteur des Réglages",
		uploads: "Les envois n'ont lieu qu'à votre demande, vers l'hébergeur que vous avez choisi, ou vers le suivant de votre liste s'il échoue.",
		sent: 'Ce qui est envoyé exactement'
	},

	compare: {
		title: 'Comment il se compare.',
		lede: 'Parmi ces outils Linux, seul Unisic réunit les quatre : capture avec défilement, enregistrement avec le son, OCR et envois. Pour les outils open source, chaque réponse est vérifiée dans le code source de la version indiquée.',
		vs: 'Comparer Unisic avec',
		caption: "Comparatif d'outils de capture d'écran, vérifié le 2026-10-26.",
		say: { y: 'Oui', p: 'En partie', n: 'Non' },
		rows: [
			{
				feature: 'Dessin sur la surcouche de capture',
				notes: [
					'Enter l\'incruste dans la sélection',
					'',
					'',
					'',
					'Dans l\'éditeur, après la capture',
					'Dans l\'éditeur, après la capture'
				]
			},
			{ feature: "Éditeur d'images", notes: ['', 'N\'ouvre pas les images existantes', '', '', '', ''] },
			{ feature: 'Capture avec défilement', notes: ['', '', '', '', '', ''] },
			{ feature: 'Enregistrement GIF', notes: ['', '', '', '', '', ''] },
			{ feature: 'Enregistrement vidéo', notes: ['MP4 et WebM', '', 'Wayland seulement', '', 'MP4', ''] },
			{
				feature: 'Son dans les enregistrements',
				notes: ['Système, micro et par application', '', 'Depuis Plasma 6.8', '', 'Système et micro', '']
			},
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Depuis Plasma 6.6', '', '', ''] },
			{ feature: 'Lecture des codes QR', notes: ['', '', '', '', '', ''] },
			{
				feature: "Destinations d'envoi personnalisées",
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Imgur seulement, désactivé par défaut',
					'Menu Partager de KDE',
					'.sxcu, FTP, SFTP',
					'CleanShot Cloud seulement',
					'Stockage S3 seulement'
				]
			},
			{
				feature: 'Historique avec miniatures',
				notes: [
					'Supprimer envoie à la corbeille',
					'Envois Imgur seulement',
					'',
					'',
					'Conservé jusqu\'à un mois',
					'Ses propres envois seulement'
				]
			},
			{
				feature: 'Wayland',
				notes: ['Portails, KWin, PipeWire', 'Portail', 'KWin seulement', '', '', '']
			},
			{ feature: 'X11', notes: ['Prise en charge complète', 'Portail ou ancienne API X11', '', '', '', ''] },
			{
				feature: 'Plateformes',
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
			'Le code de CleanShot X et de Shottr est fermé : leurs réponses viennent de cleanshot.com et shottr.cc, consultés le 2026-12-25. Vous avez repéré une erreur ? <a href="https://github.com/unisic/unisic/issues">Ouvrez un ticket</a>.'
	}
} satisfies Dictionary;
