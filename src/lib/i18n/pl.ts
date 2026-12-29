import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic: zrzuty ekranu, nagrywanie i OCR',
		description:
			'Darmowy program do zrzutów ekranu na Linuksa i Windows. Długie strony, rysowanie, nagrywanie z dźwiękiem, OCR i wysyłanie. Bez telemetrii i konta.'
	},

	chrome: {
		skip: 'Przejdź do treści',
		nav: 'Nawigacja główna',
		features: 'Funkcje',
		compare: 'Porównanie',
		changelog: 'Zmiany',
		docs: 'Dokumentacja',
		pause: 'Wstrzymaj animacje',
		install: 'Zainstaluj',
		menu: 'Menu',
		language: 'Język',
		footer: {
			label: 'Stopka',
			mascot: 'Uni, maskotka Unisic',
			legalHtml:
				'Unisic to wolne oprogramowanie na licencji <a href="/docs/introduction/#license">GNU GPL v3</a>. Tworzy go <a href="https://github.com/orgs/unisic/people">zespół Unisic</a>, a inspiracją były <a href="https://getsharex.com/">ShareX</a> i <a href="https://apps.kde.org/spectacle/">Spectacle</a>.',
			project: 'Projekt',
			community: 'Społeczność',
			capture: 'Zrzuty ekranu',
			record: 'Nagrywanie',
			hotkeys: 'Skróty klawiszowe',
			compared: 'Porównanie',
			install: 'Instalacja',
			source: 'Kod źródłowy na GitHubie',
			releases: 'Wydania',
			changelog: 'Lista zmian',
			bug: 'Zgłoś błąd',
			docs: 'Dokumentacja',
			support: 'Wesprzyj Unisic',
			sponsor: 'Wesprzyj przez GitHub Sponsors',
			stripe: 'Wesprzyj przez Stripe',
			themes: 'Motywy społeczności',
			signing: 'Zasady podpisywania kodu',
			privacy: 'Polityka prywatności'
		}
	},

	support: {
		lede: 'Unisic jest darmowy, bez płatnej wersji, bez konta i bez telemetrii. Jeśli oszczędza ci czas, możesz wesprzeć pracę nad nim.',
		notes: [
			'Kwotę wybierasz ty.',
			'Są dwie formy płatności. Na GitHub Sponsors dostajemy 100% kwoty: GitHub nie pobiera prowizji od kont osobistych. Potrzebujesz konta GitHub, a płacisz raz albo co miesiąc.',
			'Na Stripe płacisz raz i bez konta, a Stripe zabiera od każdej wpłaty od 1,5% do 3,25% plus 1 zł, zależnie od karty, i jeszcze 2%, jeśli przelicza walutę.',
			'Numer karty nigdy do nas nie trafia.',
			'Każdy ma ten sam Unisic, ze wsparciem czy bez.'
		]
	},

	hero: {
		what: 'Darmowe zrzuty ekranu, nagrywanie i klipy, open source.',
		title: ['Zrób zrzut.', 'Unisic zajmie się resztą.'],
		lede: 'Rób zrzuty długich stron, rysuj na nich, nagrywaj z dźwiękiem, kopiuj tekst i wysyłaj link.',
		runsOn: 'Działa w',
		more: 'i innych',
		platform: 'System',
		windowsOther: 'Instalator i ZIP',
		windowsNote: 'Bez praw administratora, na twoim koncie. Sam się aktualizuje.',
		macNote: 'Beta na Maki z układem Apple, od macOS 13.',
		linuxNote: 'Bez sudo, na twoim koncie. Sam się aktualizuje.',
		packages: 'Pakiety dla dystrybucji i Nix',
		facts: ['Bez konta', 'Bez telemetrii'],
		source: 'Kod źródłowy na GitHubie'
	},

	copy: {
		copy: 'Kopiuj',
		copied: 'Skopiowano',
		select: 'Zaznacz',
		done: 'Skopiowano do schowka',
		failed: 'Schowek zablokowany, zaznacz tekst ręcznie'
	},

	fresh: {
		title: 'Napisany od zera.',
		lede: 'Unisic 0.9.0 to nowa aplikacja napisana w Rust. Szybciej startuje, szybciej zapisuje i zajmuje mniej pamięci.',
		measured: ['Od startu do pierwszego okna', 'Od zrzutu do gotowego pliku', 'Pamięć podczas czekania w zasobniku'],
		beta: 'Pobierz 0.9.0-beta',
		changes: 'Zobacz wszystkie zmiany',
		note: 'Mediany z jednego komputera z Linuksem i Ryzen 5 5600. Otwarcie okna z zasobnika trwa trochę dłużej niż wcześniej: 0,19 s zamiast 0,13 s.'
	},

	capture: {
		alt: 'Strona Przechwytywanie w Unisic: kafelki Pełny ekran, Obszar, Okno i Przewijany ze skrótami, ostatnie zrzuty, a obok kroki Po przechwyceniu.',
		title: 'Każdy sposób na zrzut ekranu.',
		lede: 'Dodaj opóźnienie do 60 sekund, z kursorem lub bez.',
		modes: [
			{ name: 'Pełny ekran', say: 'Wszystkie monitory na jednym obrazie.' },
			{ name: 'Obszar', say: 'Przeciągnij ramkę i rysuj w niej przed zrzutem.' },
			{ name: 'Okno', say: 'Aktywne okno i nic poza nim.' }
		],
		scroll: 'Strona dłuższa niż ekran',
		scrolling: 'Przewiń w dół...',
		finish: 'Zakończ',
		captionHtml:
			'Uruchom <code>unisic --scroll</code>, przewiń, naciśnij Zakończ. Dostajesz jeden obraz.'
	},

	edit: {
		title: 'Rysuj przed zrzutem i po nim.',
		lede: 'Rysuj na nakładce, naciśnij Enter. Kadrowanie i poprawki potem w edytorze.',
		alt: 'Edytor Unisic: strona internetowa z zaznaczonym przyciskiem, strzałką, numerem kroku i zamazanym adresem e-mail, po lewej narzędzia, po prawej kolor i grubość.'
	},

	overlay: {
		hint: 'Przeciągnij ramkę, wybierz narzędzie, rysuj i naciśnij Przechwyć.',
		keys: 'Strzałki przesuwają ramkę, Enter robi zrzut, Esc resetuje.',
		tool: 'Narzędzie:',
		label: 'Demo nakładki przechwytywania',
		toolsLabel: 'Narzędzia',
		colorLabel: 'Kolor',
		tools: {
			select: 'Zaznacz',
			pen: 'Pióro',
			line: 'Linia',
			arrow: 'Strzałka',
			measure: 'Pomiar',
			rect: 'Prostokąt',
			ellipse: 'Elipsa',
			highlight: 'Zakreślacz',
			blur: 'Rozmycie',
			step: 'Numer kroku',
			erase: 'Sprytna gumka'
		},
		colors: ['Czerwony', 'Żółty', 'Zielony', 'Niebieski', 'Lawendowy', 'Biały'],
		undoTitle: 'Cofnij (Ctrl+Z)',
		undo: 'Cofnij',
		capture: 'Przechwyć'
	},

	record: {
		title: 'Nagrywaj ekran z dźwiękiem.',
		lede: 'GIF, MP4 lub WebM. Dźwięk systemu, mikrofonu i aplikacji na osobnych ścieżkach. Natychmiastowa powtórka trzyma do godziny, a klip zapisuje jeden klawisz.',
		alt: 'Strona Nagrywanie ekranu w Unisic: kafelki Ekran, Obszar i Okno, Pauza, Stop i Włącz powtórkę oraz opcje wideo: format MP4, liczba klatek, jakość, dźwięk systemowy, mikrofon i długość powtórki 30 sekund.',
		format: 'Format',
		fps: 'Domyślnie {fps} klatek na sekundę',
		drawn: 'Widoczne na nagraniu',
		effects: [
			{ name: 'Poświata kursora', say: 'ułatwia dostrzeżenie kursora' },
			{ name: 'Fale kliknięć', say: 'pokazują, gdzie i kiedy klikasz' },
			{ name: 'Wskaźnik klawiszy', say: 'pokazuje naciskane klawisze, domyślnie wyłączony' }
		]
	},

	clip: {
		title: 'Zostaw z klipu to, co najlepsze.',
		lede: 'Potnij nagranie na klipy na osi czasu, ułóż je w dowolnej kolejności i ustaw każdemu własną prędkość. Wykadruj na telefon, obróć, popraw kolory, dodaj płynne wejście i wyjście.',
		// Clip.svelte, only while the version is a beta
		beta: 'Oś czasu, znaczniki i import z Medala są nowością w wersji 0.9.0, która jest jeszcze betą.',
		alt: 'Okno przycinania w Unisic: obraz nad osią czasu z trzema klipami, jednym dwa razy szybszym i jednym o połowę wolniejszym, oraz dwie ścieżki dźwięku.',
		label: 'Wypróbuj okno przycinania',
		frame: 'Kadr',
		original: 'Jak nagrano',
		turn: 'Obrót',
		tools: ['Obróć w lewo', 'Obróć w prawo', 'Odbij w poziomie', 'Odbij w pionie'],
		colors: 'Kolory',
		sliders: ['Jasność', 'Kontrast', 'Nasycenie'],
		reset: 'Resetuj',
		moments: [
			{ name: 'Zapisz to, co się właśnie stało', say: 'Ustaw skrót dla każdej długości i zapisuj ostatnie 30 sekund albo ostatnie 5 minut.' },
			{ name: 'Zaznaczaj dobre momenty', say: 'Naciśnij klawisz lub przycisk pada w trakcie gry, a po zatrzymaniu Unisic wytnie klip wokół każdego znacznika. Counter-Strike 2 i League of Legends mogą stawiać znaczniki same.' }
		],
		medal: {
			title: 'Bez znaku wodnego, reklam i Premium.',
			lede: 'Unisic nie ma płatnego planu, więc niczego dla niego nie blokuje. Przechodzisz z Medala? Unisic przejmie jego skróty i foldery, a klipy skopiowane do folderu Unisic pokażą się z grą i datą.',
			caption: 'Porównanie Unisic i Medala',
			// Unisic, then Medal
			rows: [
				{ feature: 'Cena', unisic: 'Za darmo, otwarty kod', medal: 'Za darmo z reklamami, Premium je usuwa' },
				{ feature: 'Znak wodny', unisic: 'Tylko własny, jeśli go dodasz', medal: 'Na klipach pobranych z jego chmury, chyba że masz Premium' },
				{ feature: 'Jakość wysyłania', unisic: 'Plik taki, jak zapisany', medal: 'Do 1080p, więcej z Premium' },
				{ feature: 'Dokąd trafiają klipy', unisic: 'Na wybrany hosting albo własny serwer', medal: 'Do Medal Cloud' },
				{ feature: 'Działa na', unisic: 'Linux, Windows\u00a011, macOS beta', medal: 'Windows\u00a010 i nowsze, iOS, Android' },
				{ feature: 'Sam znajduje momenty', unisic: 'W Counter-Strike\u00a02 i League of Legends', medal: 'W dziesiątkach gier' }
			],
			footHtml: 'Dane o Medalu pochodzą z <a href="https://medal.tv/">medal.tv</a>, <a href="https://medal.tv/premium">strony Premium</a> i <a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">stron pomocy</a>, stan z 2026-12-25.'
		}
	},

	read: {
		title: 'Kopiuj tekst prosto z pikseli.',
		lede: 'Zaznacz tekst na ekranie i wklej go, gdzie chcesz. PaddleOCR czyta języki pisane alfabetem łacińskim i chiński, Tesseract pozostałe pisma. Kody QR i kreskowe też odczyta.',
		region: 'Obszar OCR',
		lines: '{n} wierszy',
		out: 'Rozpoznany tekst trafia prosto do schowka.',
		copy: 'Kopiuj tekst',
		qr: 'Kod QR z adresem unisic.app',
		decoded: 'Odczytano'
	},

	share: {
		title: 'Zrzut i link jednym klawiszem.',
		lede: 'Każdy zrzut trafia do historii z miniaturą. Usunięty plik ląduje w koszu.',
		steps: ['Przechwyć', 'Kopiuj obraz', 'Wyślij', 'Link w schowku'],
		hosts: 'Wysyłaj, gdzie chcesz.',
		customHttp: 'Własny serwer HTTP',
		sxcu: 'Import .sxcu',
		history: 'Twoja historia na tej stronie',
		emptyHtml: 'Na razie pusto. Naciśnij Przechwyć w <a href="#demo">demo wyżej</a>.'
	},

	toast: {
		captured: 'Przechwycono {size}',
		saved: 'Zapisano w historii'
	},

	community: {
		title: 'Motywy społeczności.',
		lede: 'Kolory zrobione przez ludzi, którzy używają Unisic. Kliknij motyw, a zobaczysz w nim tę stronę.',
		label: 'Motywy społeczności',
		by: 'autor: {author}',
		browse: 'Wszystkie motywy',
		share: 'Dodaj swój'
	},

	privacy: {
		title: 'Tylko sprawdzanie aktualizacji, które można wyłączyć.',
		lede: 'Bez telemetrii, analityki i konta. Samodzielnie Unisic tylko sprawdza na GitHubie aktualizacje i, tam gdzie aktualizuje się sam, pobiera nowe wydanie. Żadna z tych operacji nie wysyła nic o tobie.',
		log: 'Zapytania, które Unisic wysyła sam',
		when: ['Po starcie', 'Co 24 h'],
		none: 'Brak automatycznych zapytań. W Ustawieniach zostaje Sprawdź teraz.',
		updates: 'Automatyczne aktualizacje',
		demo: 'Demo przełącznika z Ustawień',
		uploads: 'Pliki idą tylko na twoje żądanie, na wybrany serwer, a gdy zawiedzie, na następny z twojej listy.',
		sent: 'Co dokładnie jest wysyłane'
	},

	compare: {
		title: 'Unisic na tle innych.',
		lede: 'Z tych programów na Linuksa wszystkie cztery ma tylko Unisic: zrzuty z przewijaniem, nagrywanie z dźwiękiem, OCR i wysyłanie. Odpowiedzi o programach open source sprawdziliśmy w kodzie wersji z nagłówka.',
		vs: 'Porównaj Unisic z programem',
		caption: 'Programy do zrzutów ekranu, sprawdzone 2026-10-26.',
		say: { y: 'Tak', p: 'Częściowo', n: 'Nie' },
		rows: [
			{
				feature: 'Ry\u00adso\u00adwa\u00adnie przed zrzutem',
				notes: [
					'Enter utrwala rysunek',
					'',
					'',
					'',
					'W edytorze, po zrobieniu zrzutu',
					'W edytorze, po zrobieniu zrzutu'
				]
			},
			{ feature: 'Edytor obrazów', notes: ['', 'Nie otwiera gotowych plików', '', '', '', ''] },
			{ feature: 'Zrzuty z prze\u00adwi\u00adja\u00adniem', notes: ['', '', '', '', '', ''] },
			{ feature: 'Na\u00adgry\u00adwa\u00adnie do GIF', notes: ['', '', '', '', '', ''] },
			{ feature: 'Na\u00adgry\u00adwa\u00adnie wideo', notes: ['MP4 i WebM', '', 'Tylko Wayland', '', 'MP4', ''] },
			{ feature: 'Dźwięk w na\u00adgra\u00adniach', notes: ['System, mikrofon, aplikacje', '', 'Od Plasmy 6.8', '', 'Systemowy i z mikrofonu', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', 'Od Plasmy 6.6', '', '', ''] },
			{ feature: 'Odczyt kodów QR', notes: ['', '', '', '', '', ''] },
			{
				feature: 'Wy\u00adsy\u00adła\u00adnie na własny serwer',
				notes: [
					'.sxcu, HTTP, FTP, SFTP',
					'Tylko Imgur, domyślnie wyłączone',
					'Menu Udostępnij z KDE',
					'.sxcu, FTP, SFTP',
					'Tylko CleanShot Cloud',
					'Tylko magazyn S3'
				]
			},
			{
				feature: 'Historia z mi\u00adnia\u00adtu\u00adra\u00admi',
				notes: [
					'Usunięte trafiają do kosza',
					'Tylko wysłane na Imgur',
					'',
					'',
					'Do miesiąca wstecz',
					'Tylko własne wysłane pliki'
				]
			},
			{
				feature: 'Wayland',
				notes: ['Portale, KWin, PipeWire', 'Portal', 'Tylko KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['Pełne wsparcie', 'Portal lub stare API X11', '', '', '', ''] },
			{
				feature: 'Plat\u00adfor\u00admy',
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
			'CleanShot X i Shottr mają zamknięty kod, więc ich odpowiedzi pochodzą z cleanshot.com i shottr.cc, stan na 2026-12-25. Widzisz błąd? <a href="https://github.com/unisic/unisic/issues">Zgłoś go</a>.'
	}
} satisfies Dictionary;
