import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic：截圖、螢幕錄影與 OCR 工具',
		description:
			'適用於 Linux 和 Windows 的免費截圖工具。可擷取長頁面、標註、連同聲音錄影、用 OCR 複製文字並上傳。無遙測，不需帳號。'
	},

	chrome: {
		skip: '跳至主要內容',
		nav: '主要導覽',
		features: '功能',
		compare: '比較',
		changelog: '更新日誌',
		docs: '文件',
		pause: '暫停動畫',
		install: '安裝',
		menu: '選單',
		language: '語言',
		footer: {
			label: '頁尾',
			mascot: 'Uni，Unisic 的吉祥物',
			legalHtml:
				'Unisic 是採用 <a href="/docs/introduction/#license">GNU GPL v3</a> 授權的自由軟體。由 <a href="https://github.com/orgs/unisic/people">Unisic 團隊</a> 開發，靈感來自 <a href="https://getsharex.com/">ShareX</a> 與 <a href="https://apps.kde.org/spectacle/">Spectacle</a>。',
			project: '專案',
			community: '社群',
			capture: '擷取',
			record: '錄影',
			hotkeys: '快速鍵',
			compared: '比較',
			install: '安裝',
			source: 'GitHub 上的原始碼',
			releases: '版本發布',
			changelog: '更新日誌',
			bug: '回報錯誤',
			docs: '說明文件',
			support: '支持 Unisic',
			sponsor: '透過 GitHub Sponsors 贊助',
			stripe: '透過 Stripe 贊助',
			themes: '社群主題',
			signing: '程式碼簽署政策',
			privacy: '隱私權政策'
		}
	},

	support: {
		lede: 'Unisic 完全免費，沒有付費版本，不需要帳號，也沒有遙測。如果它幫你省下時間，歡迎支持它的開發。',
		notes: [
			'金額由你決定。',
			'有兩種付款方式。透過 GitHub Sponsors，我們能收到 100% 的金額：GitHub 不向個人帳號收取手續費。需要 GitHub 帳號，可以只付一次，也可以每月支付。',
			'透過 Stripe 可以一次性付款，不需要帳號；Stripe 會從每筆付款中收取 1.5% 至 3.25% 外加 1 PLN（視卡片而定），如需兌換貨幣再收 2%。',
			'我們不會收到你的卡號。',
			'無論是否贊助，每個人用的都是同一個 Unisic。'
		]
	},

	hero: {
		what: '免費開源的截圖、錄影與剪輯工具。',
		title: ['你只管截圖。', '之後的一切，交給 Unisic。'],
		lede: '擷取長頁面，加上標註，連同聲音錄影，取出文字，分享連結。',
		runsOn: '可執行於',
		more: '以及更多',
		platform: '系統',
		windowsOther: '安裝程式與 ZIP',
		windowsNote: '只安裝給目前的使用者，不需系統管理員權限，會自動更新。',
		macNote: '測試版，適用於配備 Apple 晶片的 Mac，需要 macOS 13 或以上版本。',
		linuxNote: '只安裝給目前的使用者，不需 sudo，會自動更新。',
		packages: '各發行版套件、Nix',
		facts: ['不需帳號', '零遙測'],
		source: 'GitHub 上的原始碼'
	},

	copy: {
		copy: '複製',
		copied: '已複製',
		select: '選取文字',
		done: '已複製到剪貼簿',
		failed: '剪貼簿遭到封鎖，請改為手動選取文字'
	},

	fresh: {
		title: '從零重寫。',
		lede: 'Unisic 0.9.0 是以 Rust 編寫的全新應用程式：啟動更快，儲存更快，佔用記憶體更少。',
		measured: ['從啟動到出現第一個視窗', '從擷取到檔案就緒', '在系統匣待命時的記憶體'],
		beta: '下載 0.9.0-beta',
		changes: '查看所有更新',
		note: '數據為一台搭載 Ryzen 5 5600 的 Linux 電腦上的中位數。從系統匣開啟視窗比以前稍慢：0.19 秒，之前為 0.13 秒。'
	},

	capture: {
		alt: 'Unisic 的擷取頁面：全螢幕、區域、視窗與捲動擷取四個磚塊及其快速鍵，最近的擷取，旁邊是擷取後的步驟。',
		title: '擷取螢幕的所有方式。',
		lede: '可設定最長 60 秒的延遲，並選擇是否包含滑鼠游標。',
		modes: [
			{ name: '全螢幕', say: '所有螢幕合成一張圖。' },
			{ name: '區域', say: '拖曳出選取框，擷取前就能在上面繪製。' },
			{ name: '視窗', say: '只擷取使用中的視窗，不含周圍內容。' }
		],
		scroll: '比螢幕還長的頁面',
		scrolling: '向下捲動以擷取……',
		finish: '完成',
		captionHtml:
			'執行 <code>unisic --scroll</code>，捲動頁面，按「完成」，就會得到一張圖片。'
	},

	edit: {
		title: '擷取前就能標註，擷取後也行。',
		lede: '在覆蓋層上繪製，按 Enter。之後可在編輯器中裁切與修改。',
		alt: 'Unisic 的編輯器：網頁截圖上有框選的按鈕、箭頭、步驟編號與打碼的電子郵件地址，左側是工具，右側是顏色與粗細。'
	},

	overlay: {
		hint: '拖曳選取框，挑選工具，繪製，然後按「擷取」。',
		keys: '方向鍵移動選取框，Enter 擷取，Esc 重設。',
		tool: '工具：',
		label: '選取覆蓋層示範',
		toolsLabel: '工具',
		colorLabel: '顏色',
		tools: {
			select: '選取',
			pen: '畫筆',
			line: '直線',
			arrow: '箭頭',
			measure: '測量',
			rect: '矩形',
			ellipse: '橢圓',
			highlight: '螢光筆',
			blur: '模糊',
			step: '步驟編號',
			erase: '智慧橡皮擦'
		},
		colors: ['紅色', '黃色', '綠色', '藍色', '薰衣草紫', '白色'],
		undoTitle: '復原（Ctrl+Z）',
		undo: '復原',
		capture: '擷取'
	},

	record: {
		title: '錄製螢幕，連同聲音。',
		lede: 'GIF、MP4 或 WebM。系統、麥克風與應用程式的聲音各自錄在獨立音軌。即時重播最多保留一小時，一鍵就能存下片段。',
		alt: 'Unisic 的螢幕錄影頁面：螢幕、區域與視窗磚塊，暫停、停止與開始重播，以及影片選項：MP4 格式，影格率，品質，系統音訊，麥克風，以及 30 秒的重播長度。',
		format: '格式',
		fps: '預設每秒 {fps} 格',
		drawn: '直接繪製在錄影中',
		effects: [
			{ name: '游標光暈', say: '讓游標一眼就能找到' },
			{ name: '點擊漣漪', say: '顯示你在何時、何處點擊' },
			{ name: '按鍵標示', say: '顯示你按下的按鍵，預設為關閉' }
		]
	},

	clip: {
		title: '只留下精彩的部分。',
		lede: '在時間軸上把錄影切成多個片段，隨意排列順序，並為每段單獨設定速度。還能裁成手機畫面，旋轉，調色，加上淡入淡出。',
		// Clip.svelte, only while the version is a beta
		beta: '時間軸、標記和從 Medal 匯入是 0.9.0 的新功能，該版本仍是測試版。',
		alt: 'Unisic 的剪輯視窗：畫面在上，下方時間軸上有三個片段，一個兩倍速，一個半速，還有兩條音軌。',
		label: '試用剪輯視窗',
		frame: '裁切',
		original: '原始比例',
		turn: '旋轉',
		tools: ['向左旋轉', '向右旋轉', '水平翻轉', '垂直翻轉'],
		colors: '色彩',
		sliders: ['亮度', '對比', '飽和度'],
		reset: '重設',
		moments: [
			{ name: '儲存剛剛發生的一幕', say: '為每種片段長度設定快速鍵，儲存最近 30 秒或最近 5 分鐘。' },
			{ name: '標記精彩時刻', say: '遊戲時按下按鍵或手把按鈕，停止錄影後 Unisic 會圍繞每個標記剪出一個片段。《絕對武力 2》和《英雄聯盟》可以自動加上標記。' }
		],
		medal: {
			title: '沒有浮水印，沒有廣告，沒有會員。',
			lede: 'Unisic 沒有付費版，所以不會為付費版保留任何功能。正在用 Medal？Unisic 會沿用它的快速鍵和資料夾，複製到 Unisic 資料夾的片段會連同遊戲和日期一起顯示。',
			caption: 'Unisic 與 Medal 比較',
			// Unisic, then Medal
			rows: [
				{ feature: '價格', unisic: '免費且開源', medal: '免費但有廣告，Premium 可移除' },
				{ feature: '浮水印', unisic: '只有你自己加上的浮水印', medal: '從其雲端下載的片段帶浮水印，Premium 除外' },
				{ feature: '上傳畫質', unisic: '與儲存的檔案一致', medal: '最高 1080p，Premium 更高' },
				{ feature: '上傳到', unisic: '你選擇的圖床或自己的伺服器', medal: 'Medal Cloud' },
				{ feature: '支援系統', unisic: 'Linux、Windows\u00a011、macOS 測試版', medal: 'Windows\u00a010 及更新版本、iOS、Android' },
				{ feature: '自動找出精彩時刻', unisic: '《絕對武力 2》和《英雄聯盟》', medal: '數十款遊戲' }
			],
			footHtml: 'Medal 的資訊來自 <a href="https://medal.tv/">medal.tv</a>、<a href="https://medal.tv/premium">其 Premium 頁面</a>和<a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">說明頁面</a>，查閱於 2026-12-25。'
		}
	},

	read: {
		title: '從像素中複製文字。',
		lede: '選取螢幕上的文字，就能貼到任何地方。PaddleOCR 辨識拉丁字母語言與中文，Tesseract 辨識其他文字。QR 碼與條碼也能讀取。',
		region: 'OCR 區域',
		lines: '{n} 行',
		out: '辨識出的文字會直接複製到剪貼簿。',
		copy: '複製文字',
		qr: 'unisic.app 的 QR 碼',
		decoded: '已解碼'
	},

	share: {
		title: '一鍵從截圖到連結。',
		lede: '每次擷取都會進入附縮圖的歷史記錄。刪除時，檔案會移到垃圾桶。',
		steps: ['擷取', '複製圖片', '上傳', '已複製連結'],
		hosts: '上傳到任何地方。',
		customHttp: '自訂 HTTP',
		sxcu: '匯入 .sxcu',
		history: '你在本頁的歷史記錄',
		emptyHtml:
			'目前還沒有內容。在<a href="#demo">上方的示範</a>中按「擷取」。'
	},

	toast: {
		captured: '已擷取 {size}',
		saved: '已儲存到歷史記錄'
	},

	community: {
		title: '社群主題。',
		lede: '由 Unisic 使用者製作的配色。點一款，這個頁面就會換上它。',
		label: '社群主題',
		by: '作者：{author}',
		browse: '瀏覽所有主題',
		share: '分享你的主題'
	},

	privacy: {
		title: '只檢查更新，而且可以關閉。',
		lede: '沒有遙測，沒有分析，不需帳號。Unisic 自己只會向 GitHub 檢查更新，並在支援自行更新的安裝方式下載新版本。兩者都不會傳送任何關於你的資訊。',
		log: 'Unisic 自行發出的請求',
		when: ['啟動後', '每 24 小時'],
		none: '沒有自動請求。「設定」中仍有「立即檢查」。',
		updates: '自動更新',
		demo: '「設定」中開關的示範',
		uploads: '只在你要求時才會上傳，傳到你選擇的服務；它失敗時，改傳到你清單中的下一個。',
		sent: '到底會傳送哪些內容'
	},

	compare: {
		title: '橫向比較。',
		lede: '在這些 Linux 工具中，只有 Unisic 四項都支援：捲動擷取、連同聲音錄影、OCR 與上傳。開源工具的答案都已對照所示版本的原始碼查證。',
		vs: '比較 Unisic 與',
		caption: '截圖工具比較，2026-10-26 查證。',
		say: { y: '支援', p: '部分', n: '不支援' },
		rows: [
			{
				feature: '在選取覆蓋層上繪製',
				notes: ['按 Enter 合併進擷取的畫面', '', '', '', '擷取後在編輯器中進行', '擷取後在編輯器中進行']
			},
			{ feature: '圖片編輯器', notes: ['', '無法開啟既有的圖片', '', '', '', ''] },
			{ feature: '捲動擷取', notes: ['', '', '', '', '', ''] },
			{ feature: 'GIF 錄製', notes: ['', '', '', '', '', ''] },
			{ feature: '影片錄製', notes: ['MP4 與 WebM', '', '僅限 Wayland', '', 'MP4', ''] },
			{ feature: '錄製聲音', notes: ['系統、麥克風與個別應用程式', '', '自 Plasma 6.8 起', '', '系統聲音與麥克風', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', '自 Plasma 6.6 起', '', '', ''] },
			{ feature: 'QR 碼讀取', notes: ['', '', '', '', '', ''] },
			{
				feature: '自訂上傳目標',
				notes: [
					'.sxcu、HTTP、FTP、SFTP',
					'僅限 Imgur，預設關閉',
					'KDE 分享選單',
					'.sxcu、FTP、SFTP',
					'僅限 CleanShot Cloud',
					'僅限 S3 儲存空間'
				]
			},
			{ feature: '附縮圖的歷史記錄', notes: ['刪除時移到垃圾桶', '僅限 Imgur 上傳', '', '', '最多保留一個月', '僅限自己上傳的檔案'] },
			{
				feature: 'Wayland',
				notes: ['Portal、KWin、PipeWire', 'Portal', '僅限 KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['完整支援', 'Portal 或舊版 X11', '', '', '', ''] },
			{
				feature: '平台',
				notes: [
					'Linux、Windows\u00a011、macOS beta',
					'Linux、Windows、macOS',
					'Linux、KDE Plasma',
					'Windows',
					'macOS',
					'macOS'
				]
			}
		],
		footHtml:
			'CleanShot X 與 Shottr 並非開源，相關答案來自 cleanshot.com 與 shottr.cc，2026-12-25 查閱。發現錯誤了嗎？請<a href="https://github.com/unisic/unisic/issues">回報問題</a>。'
	}
} satisfies Dictionary;
