import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic: capturas de pantalla, grabación y OCR',
		description:
			'Herramienta gratuita de capturas para Linux y Windows. Captura páginas largas, anota, graba con sonido, copia texto con OCR y sube. Sin telemetría ni cuenta.'
	},

	chrome: {
		skip: 'Saltar al contenido',
		nav: 'Principal',
		features: 'Funciones',
		compare: 'Comparar',
		changelog: 'Novedades',
		docs: 'Docs',
		pause: 'Pausar animaciones',
		install: 'Instalar',
		menu: 'Menú',
		language: 'Idioma',
		footer: {
			label: 'Pie de página',
			mascot: 'Uni, la mascota de Unisic',
			legalHtml:
				'Unisic es software libre bajo la <a href="/docs/introduction/#license">GNU GPL v3</a>. Creado por <a href="https://github.com/orgs/unisic/people">el equipo de Unisic</a>, inspirado en <a href="https://getsharex.com/">ShareX</a> y <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Proyecto',
			community: 'Comunidad',
			capture: 'Captura',
			record: 'Grabación',
			hotkeys: 'Atajos',
			compared: 'Comparativa',
			install: 'Instalar',
			source: 'Código en GitHub',
			releases: 'Versiones',
			changelog: 'Registro de cambios',
			bug: 'Informar de un error',
			docs: 'Documentación',
			support: 'Apoya a Unisic',
			sponsor: 'Apóyanos en GitHub Sponsors',
			stripe: 'Apóyanos con Stripe',
			themes: 'Temas de la comunidad',
			signing: 'Política de firma de código',
			privacy: 'Política de privacidad'
		}
	},

	support: {
		lede: 'Unisic es gratis, sin plan de pago, sin cuenta y sin telemetría. Si te ahorra tiempo, puedes apoyar el trabajo que hay detrás.',
		notes: [
			'Tú eliges el importe.',
			'Hay dos formas de pagar. Con GitHub Sponsors recibimos el 100 % del importe: GitHub no cobra comisión a las cuentas personales. Necesitas una cuenta de GitHub y pagas una vez o cada mes.',
			'Con Stripe pagas una vez y sin cuenta, y Stripe se queda entre el 1,5 % y el 3,25 % más 1 PLN de cada pago, según la tarjeta, y un 2 % más si convierte la moneda.',
			'Tu número de tarjeta nunca nos llega.',
			'Todo el mundo tiene el mismo Unisic, con o sin apoyo.'
		]
	},

	hero: {
		what: 'Capturas, grabación y clips, libre y gratuito.',
		title: ['Haz la captura.', 'Unisic se encarga del resto.'],
		lede: 'Captura páginas largas, anótalas, graba con sonido, saca el texto y comparte un enlace.',
		runsOn: 'Funciona en',
		more: 'y más',
		platform: 'Sistema',
		windowsOther: 'Instalador y ZIP',
		windowsNote: 'Se instala para tu usuario, sin permisos de administrador, y se actualiza solo.',
		macNote: 'Beta para Mac con chip de Apple, macOS 13 o posterior.',
		linuxNote: 'Se instala para tu usuario, sin sudo, y se actualiza solo.',
		packages: 'Paquetes por distro, Nix',
		facts: ['Sin cuenta', 'Sin telemetría'],
		source: 'Código en GitHub'
	},

	copy: {
		copy: 'Copiar',
		copied: 'Copiado',
		select: 'Selecciónalo',
		done: 'Copiado al portapapeles',
		failed: 'Portapapeles bloqueado, selecciona el texto a mano'
	},

	fresh: {
		title: 'Reescrito desde cero.',
		lede: 'Unisic 0.9.0 es una app nueva, escrita en Rust. Arranca antes, guarda antes y ocupa menos memoria.',
		measured: ['Del arranque a la primera ventana', 'De la captura al archivo listo', 'Memoria mientras espera en la bandeja'],
		beta: 'Descargar 0.9.0-beta',
		changes: 'Ver todos los cambios',
		note: 'Medianas de un PC con Linux y un Ryzen 5 5600. Abrir la ventana desde la bandeja tarda un poco más que antes: 0,19 s en lugar de 0,13 s.'
	},

	capture: {
		alt: 'La página Capturar de Unisic: los mosaicos Pantalla completa, Región, Ventana y Desplazamiento con sus atajos, las últimas capturas y, al lado, los pasos Después de capturar.',
		title: 'Todas las formas de capturar la pantalla.',
		lede: 'Añade un retardo de hasta 60 segundos, con o sin cursor.',
		modes: [
			{ name: 'Pantalla completa', say: 'Todos los monitores en una imagen.' },
			{ name: 'Región', say: 'Arrastra un recuadro y dibuja en él antes de capturar.' },
			{ name: 'Ventana', say: 'La ventana activa, sin nada alrededor.' }
		],
		scroll: 'Una página más larga que tu pantalla',
		scrolling: 'Desplázate hacia abajo para capturar...',
		finish: 'Terminar',
		captionHtml:
			'Ejecuta <code>unisic --scroll</code>, desplázate y pulsa Terminar. Obtienes una sola imagen.'
	},

	edit: {
		title: 'Anótalo antes de la captura, o después.',
		lede: 'Dibuja en la superposición y pulsa Enter. Recorta y retoca después en el editor.',
		alt: 'El editor de Unisic: una página web con un botón marcado, una flecha, un número de paso y un correo pixelado, con las herramientas a la izquierda y el color y el grosor a la derecha.'
	},

	overlay: {
		hint: 'Arrastra el marco, elige una herramienta, dibuja y pulsa Capturar.',
		keys: 'Las flechas mueven el marco, Enter captura y Esc restablece.',
		tool: 'Herramienta:',
		label: 'Demo de la superposición de captura',
		toolsLabel: 'Herramientas',
		colorLabel: 'Color',
		tools: {
			select: 'Seleccionar',
			pen: 'Lápiz',
			line: 'Línea',
			arrow: 'Flecha',
			measure: 'Medir',
			rect: 'Rectángulo',
			ellipse: 'Elipse',
			highlight: 'Resaltar',
			blur: 'Desenfocar',
			step: 'Número de paso',
			erase: 'Borrador inteligente'
		},
		colors: ['Rojo', 'Amarillo', 'Verde', 'Azul', 'Lavanda', 'Blanco'],
		undoTitle: 'Deshacer (Ctrl+Z)',
		undo: 'Deshacer',
		capture: 'Capturar'
	},

	record: {
		title: 'Graba la pantalla, con sonido.',
		lede: 'GIF, MP4 o WebM. Sonido del sistema, micrófono y apps en pistas separadas. La repetición instantánea guarda hasta una hora y un clip está a una tecla.',
		alt: 'La página Grabación de pantalla de Unisic: los mosaicos Pantalla, Región y Ventana, Pausa, Detener e Iniciar repetición, y las opciones de vídeo: formato MP4, velocidad de fotogramas, calidad, audio del sistema, micrófono y una repetición de 30 segundos.',
		format: 'Formato',
		fps: '{fps} fotogramas por segundo por defecto',
		drawn: 'Dibujado en la grabación',
		effects: [
			{ name: 'Halo del puntero', say: 'facilita ver el cursor' },
			{ name: 'Ondas de clic', say: 'muestran dónde y cuándo hiciste clic' },
			{ name: 'Indicador de teclas', say: 'muestra las teclas que pulsas, desactivado por defecto' }
		]
	},

	clip: {
		title: 'Quédate con la mejor parte del clip.',
		lede: 'Divide una grabación en clips sobre una línea de tiempo, ponlos en el orden que quieras y dale a cada uno su velocidad. Encuádralo para el móvil, gíralo, ajusta los colores y añade fundidos.',
		// Clip.svelte, only while the version is a beta
		beta: 'La línea de tiempo, las marcas y la importación desde Medal son nuevas en la 0.9.0, que aún es una beta.',
		alt: 'La ventana de recorte de Unisic: la imagen sobre una línea de tiempo con tres clips, uno al doble de velocidad y otro a la mitad, y dos pistas de sonido.',
		label: 'Prueba la ventana de recorte',
		frame: 'Encuadre',
		original: 'Como se grabó',
		turn: 'Girar',
		tools: ['Girar a la izquierda', 'Girar a la derecha', 'Voltear en horizontal', 'Voltear en vertical'],
		colors: 'Colores',
		sliders: ['Brillo', 'Contraste', 'Saturación'],
		reset: 'Restablecer',
		moments: [
			{ name: 'Guarda lo que acaba de pasar', say: 'Asigna un atajo a cada duración y guarda los últimos 30 segundos o los últimos 5 minutos.' },
			{ name: 'Marca los buenos momentos', say: 'Pulsa una tecla o un botón del mando mientras juegas y, al parar, Unisic corta un clip alrededor de cada marca. Counter-Strike 2 y League of Legends pueden poner las marcas por sí solos.' }
		],
		medal: {
			title: 'Sin marca de agua, anuncios ni Premium.',
			lede: 'Unisic no tiene plan de pago, así que no reserva nada para él. ¿Vienes de Medal? Unisic toma sus atajos y carpetas, y los clips que copies a la carpeta de Unisic aparecen con su juego y su fecha.',
			caption: 'Comparación de Unisic y Medal',
			// Unisic, then Medal
			rows: [
				{ feature: 'Precio', unisic: 'Gratis y de código abierto', medal: 'Gratis con anuncios, Premium los quita' },
				{ feature: 'Marca de agua', unisic: 'Solo la tuya, si la añades', medal: 'En los clips descargados de su nube, salvo con Premium' },
				{ feature: 'Calidad de subida', unisic: 'El archivo tal como lo guardaste', medal: 'Hasta 1080p, más con Premium' },
				{ feature: 'Las subidas van a', unisic: 'El alojamiento que elijas o tu servidor', medal: 'Medal Cloud' },
				{ feature: 'Funciona en', unisic: 'Linux, Windows\u00a011, macOS beta', medal: 'Windows\u00a010 y posteriores, iOS, Android' },
				{ feature: 'Encuentra los momentos solo', unisic: 'En Counter-Strike\u00a02 y League of Legends', medal: 'En decenas de juegos' }
			],
			footHtml: 'Los datos de Medal vienen de <a href="https://medal.tv/">medal.tv</a>, <a href="https://medal.tv/premium">su página Premium</a> y <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">sus páginas de ayuda</a>, consultadas el 2026-12-25.'
		}
	},

	read: {
		title: 'Copia el texto de los píxeles.',
		lede: 'Selecciona texto en pantalla y pégalo donde quieras. PaddleOCR lee idiomas de escritura latina y chino, Tesseract las demás escrituras. También lee códigos QR y de barras.',
		region: 'Región OCR',
		lines: '{n} líneas',
		out: 'El texto reconocido va directo al portapapeles.',
		copy: 'Copiar texto',
		qr: 'Código QR de unisic.app',
		decoded: 'Decodificado'
	},

	share: {
		title: 'De la captura al enlace con una tecla.',
		lede: 'Cada captura queda en un historial con miniaturas. Al eliminar una, el archivo va a la papelera.',
		steps: ['Captura', 'Copiar imagen', 'Subir', 'Enlace copiado'],
		hosts: 'Sube a donde quieras.',
		customHttp: 'HTTP personalizado',
		sxcu: 'Importar .sxcu',
		history: 'Tu historial en esta página',
		emptyHtml:
			'Aún no hay nada. Pulsa Capturar en la <a href="#demo">demo de arriba</a>.'
	},

	toast: {
		captured: 'Captura de {size}',
		saved: 'Guardado en el historial'
	},

	community: {
		title: 'Temas de la comunidad.',
		lede: 'Colores hechos por gente que usa Unisic. Haz clic en uno para ver esta página con él.',
		label: 'Temas de la comunidad',
		by: 'de {author}',
		browse: 'Ver todos los temas',
		share: 'Comparte el tuyo'
	},

	privacy: {
		title: 'Solo comprobaciones de actualización, y puedes desactivarlas.',
		lede: 'Sin telemetría, sin analíticas, sin cuenta. Por su cuenta, Unisic solo comprueba en GitHub si hay actualizaciones y, donde se actualiza solo, descarga la nueva versión. Ninguna de las dos envía nada sobre ti.',
		log: 'Peticiones que Unisic hace por su cuenta',
		when: ['Al iniciar', 'Cada 24 h'],
		none: 'Sin peticiones automáticas. Ajustes sigue teniendo Comprobar ahora.',
		updates: 'Actualizaciones automáticas',
		demo: 'Demo del interruptor de Ajustes',
		uploads: 'Solo se sube algo cuando tú lo pides, al servidor que elegiste o, si falla, al siguiente de tu lista.',
		sent: 'Qué se envía exactamente'
	},

	compare: {
		title: 'Cómo se compara.',
		lede: 'De estas herramientas para Linux, solo Unisic tiene las cuatro: captura con desplazamiento, grabación con sonido, OCR y subidas. En las herramientas de código abierto, cada respuesta se comprobó en el código fuente de la versión indicada.',
		vs: 'Comparar Unisic con',
		caption: 'Comparativa de herramientas de captura, comprobada el 2026-10-26.',
		say: { y: 'Sí', p: 'En parte', n: 'No' },
		rows: [
			{
				feature: 'Dibujar en la superposición de captura',
				notes: [
					'Enter lo fija en el recorte',
					'',
					'',
					'',
					'En su editor, tras la captura',
					'En su editor, tras la captura'
				]
			},
			{ feature: 'Editor de imágenes', notes: ['', 'No abre imágenes existentes', '', '', '', ''] },
			{ feature: 'Captura con desplazamiento', notes: ['', '', '', '', '', ''] },
			{ feature: 'Grabación de GIF', notes: ['', '', '', '', '', ''] },
			{ feature: 'Grabación de vídeo', notes: ['MP4 y WebM', '', 'Solo Wayland', '', 'MP4', ''] },
			{ feature: 'Sonido en las grabaciones', notes: ['Sistema, micrófono y por app', '', 'Desde Plasma 6.8', '', 'Sistema y micrófono', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Desde Plasma 6.6', '', '', ''] },
			{ feature: 'Lectura de códigos QR', notes: ['', '', '', '', '', ''] },
			{
				feature: 'Destinos de subida propios',
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Solo Imgur, desactivado por defecto',
					'Menú Compartir de KDE',
					'.sxcu, FTP, SFTP',
					'Solo CleanShot Cloud',
					'Solo almacenamiento S3'
				]
			},
			{ feature: 'Historial con miniaturas', notes: ['Eliminar mueve a la papelera', 'Solo subidas a Imgur', '', '', 'Hasta un mes', 'Solo sus propias subidas'] },
			{
				feature: 'Wayland',
				notes: ['Portales, KWin, PipeWire', 'Portal', 'Solo KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['Soporte completo', 'Portal o X11 heredado', '', '', '', ''] },
			{
				feature: 'Plataformas',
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
			'CleanShot X y Shottr son de código cerrado: sus respuestas vienen de cleanshot.com y shottr.cc, consultados el 2026-12-25. ¿Ves un error? <a href="https://github.com/unisic/unisic/issues">Abre una incidencia</a>.'
	}
} satisfies Dictionary;
