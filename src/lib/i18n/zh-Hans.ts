import type { Dictionary } from './en.js';

export default {
	meta: {
		title: 'Unisic：截图、录屏和 OCR 工具',
		description:
			'适用于 Linux 和 Windows 的免费截图工具。可截取长页面、标注、带声音录制、用 OCR 复制文字并上传。无遥测，无需账号。'
	},

	chrome: {
		skip: '跳到正文',
		nav: '主导航',
		features: '功能',
		compare: '对比',
		changelog: '更新日志',
		docs: '文档',
		pause: '暂停动画',
		install: '安装',
		menu: '菜单',
		language: '语言',
		footer: {
			label: '页脚',
			mascot: 'Uni，Unisic 的吉祥物',
			legalHtml:
				'Unisic 是采用 <a href="/docs/introduction/#license">GNU GPL v3</a> 许可的自由软件。由 <a href="https://github.com/orgs/unisic/people">Unisic 团队</a> 开发，灵感来自 <a href="https://getsharex.com/">ShareX</a> 和 <a href="https://apps.kde.org/spectacle/">Spectacle</a>。',
			project: '项目',
			community: '社区',
			capture: '截图',
			record: '录制',
			hotkeys: '快捷键',
			compared: '对比',
			install: '安装',
			source: 'GitHub 上的源代码',
			releases: '版本发布',
			changelog: '更新日志',
			bug: '报告问题',
			docs: '文档',
			support: '支持 Unisic',
			sponsor: '通过 GitHub Sponsors 赞助',
			stripe: '通过 Stripe 赞助',
			themes: '社区主题',
			signing: '代码签名政策',
			privacy: '隐私政策'
		}
	},

	support: {
		lede: 'Unisic 完全免费，没有付费版本，不需要账号，也没有遥测。如果它帮你省下时间，欢迎支持它的开发。',
		notes: [
			'金额由你决定。',
			'有两种付款方式。通过 GitHub Sponsors，我们能收到 100% 的金额：GitHub 不向个人账号收取手续费。需要 GitHub 账号，可以只付一次，也可以每月支付。',
			'通过 Stripe 可以一次性付款，无需账号；Stripe 会从每笔付款中收取 1.5% 至 3.25% 外加 1 PLN（视银行卡而定），如需兑换货币再收 2%。',
			'我们不会收到你的卡号。',
			'无论是否赞助，每个人用的都是同一个 Unisic。'
		]
	},

	hero: {
		what: '免费开源的截图、录屏和剪辑工具。',
		title: ['你只管截图。', '之后的一切，交给 Unisic。'],
		lede: '截取长页面，加上标注，带声音录制，提取文字，分享链接。',
		runsOn: '运行于',
		more: '以及更多',
		platform: '系统',
		windowsOther: '安装程序和 ZIP',
		windowsNote: '为当前用户安装，无需管理员权限，自动更新。',
		macNote: '测试版，适用于搭载 Apple 芯片的 Mac，需要 macOS 13 或更高版本。',
		linuxNote: '为当前用户安装，无需 sudo，自动更新。',
		packages: '各发行版软件包、Nix',
		facts: ['无需账号', '零遥测'],
		source: 'GitHub 上的源代码'
	},

	copy: {
		copy: '复制',
		copied: '已复制',
		select: '选中文本',
		done: '已复制到剪贴板',
		failed: '剪贴板被阻止，请改为手动选中文本'
	},

	fresh: {
		title: '从零重写。',
		lede: 'Unisic 0.9.0 是用 Rust 编写的全新应用：启动更快，保存更快，占用内存更少。',
		measured: ['从启动到出现第一个窗口', '从截图到文件就绪', '在托盘中待命时的内存'],
		beta: '下载 0.9.0-beta',
		changes: '查看全部更新',
		note: '数据为一台搭载 Ryzen 5 5600 的 Linux 电脑上的中位数。从托盘打开窗口比以前稍慢：0.19 秒，之前为 0.13 秒。'
	},

	capture: {
		alt: 'Unisic 的截图页面：全屏、区域、窗口和滚动截图四个磁贴及其快捷键，最近的截图，旁边是截图后的步骤。',
		title: '截取屏幕的所有方式。',
		lede: '可设置最长 60 秒的延迟，并选择是否包含鼠标指针。',
		modes: [
			{ name: '全屏', say: '所有显示器合成一张图。' },
			{ name: '区域', say: '拖出一个选框，截图前就能在上面绘制。' },
			{ name: '窗口', say: '只截当前窗口，不含周围内容。' }
		],
		scroll: '比屏幕还长的页面',
		scrolling: '向下滚动以截取……',
		finish: '完成',
		captionHtml:
			'运行 <code>unisic --scroll</code>，滚动页面，按“完成”，得到一张图片。'
	},

	edit: {
		title: '截图前就能标注，截图后也行。',
		lede: '在蒙层上绘制，按 Enter。之后可在编辑器中裁剪和修改。',
		alt: 'Unisic 的编辑器：网页截图上有框选的按钮、箭头、步骤编号和打码的邮箱地址，左侧是工具，右侧是颜色和粗细。'
	},

	overlay: {
		hint: '拖动选框，选一个工具，绘制，然后按“截图”。',
		keys: '方向键移动选框，Enter 截图，Esc 重置。',
		tool: '工具：',
		label: '选区蒙层演示',
		toolsLabel: '工具',
		colorLabel: '颜色',
		tools: {
			select: '选择',
			pen: '画笔',
			line: '直线',
			arrow: '箭头',
			measure: '测量',
			rect: '矩形',
			ellipse: '椭圆',
			highlight: '高亮',
			blur: '模糊',
			step: '步骤编号',
			erase: '智能橡皮擦'
		},
		colors: ['红色', '黄色', '绿色', '蓝色', '薰衣草紫', '白色'],
		undoTitle: '撤销（Ctrl+Z）',
		undo: '撤销',
		capture: '截图'
	},

	record: {
		title: '录制屏幕，连同声音。',
		lede: 'GIF、MP4 或 WebM。系统、麦克风和应用的声音各占独立音轨。即时回放最多保留一小时，一键即可保存片段。',
		alt: 'Unisic 的录屏页面：屏幕、区域和窗口磁贴，暂停、停止和开始回放，以及视频选项：MP4 格式，帧率，质量，系统音频，麦克风，以及 30 秒的回放时长。',
		format: '格式',
		fps: '默认每秒 {fps} 帧',
		drawn: '直接绘制在录像中',
		effects: [
			{ name: '指针光圈', say: '让光标一眼就能找到' },
			{ name: '点击波纹', say: '显示你在何时何处点击' },
			{ name: '按键标签', say: '显示你按下的按键，默认关闭' }
		]
	},

	clip: {
		title: '只留下精彩的部分。',
		lede: '在时间轴上把录像切成多个片段，随意排列顺序，并为每段单独设置速度。还能裁成手机画面，旋转，调色，加上淡入淡出。',
		// Clip.svelte, only while the version is a beta
		beta: '时间轴、标记和从 Medal 导入是 0.9.0 的新功能，该版本仍是测试版。',
		alt: 'Unisic 的剪辑窗口：画面在上，下方时间轴上有三个片段，一个两倍速，一个半速，还有两条音轨。',
		label: '试用剪辑窗口',
		frame: '裁剪',
		original: '原始比例',
		turn: '旋转',
		tools: ['向左旋转', '向右旋转', '水平翻转', '垂直翻转'],
		colors: '颜色',
		sliders: ['亮度', '对比度', '饱和度'],
		reset: '重置',
		moments: [
			{ name: '保存刚刚发生的一幕', say: '为每种片段时长设置快捷键，保存最近 30 秒或最近 5 分钟。' },
			{ name: '标记精彩时刻', say: '游戏时按下按键或手柄按钮，停止录制后 Unisic 会围绕每个标记剪出一个片段。《反恐精英 2》和《英雄联盟》可以自动添加标记。' }
		],
		medal: {
			title: '没有水印，没有广告，没有会员。',
			lede: 'Unisic 没有付费版，所以不会为付费版保留任何功能。正在用 Medal？Unisic 会沿用它的快捷键和文件夹，复制到 Unisic 文件夹的片段会连同游戏和日期一起显示。',
			caption: 'Unisic 与 Medal 对比',
			// Unisic, then Medal
			rows: [
				{ feature: '价格', unisic: '免费且开源', medal: '免费但有广告，Premium 可去除' },
				{ feature: '水印', unisic: '只有你自己添加的水印', medal: '从其云端下载的片段带水印，Premium 除外' },
				{ feature: '上传画质', unisic: '与保存的文件一致', medal: '最高 1080p，Premium 更高' },
				{ feature: '上传到', unisic: '你选择的图床或自己的服务器', medal: 'Medal Cloud' },
				{ feature: '支持系统', unisic: 'Linux、Windows\u00a011、macOS 测试版', medal: 'Windows\u00a010 及更新版本、iOS、Android' },
				{ feature: '自动找出精彩时刻', unisic: '《反恐精英 2》和《英雄联盟》', medal: '数十款游戏' }
			],
			footHtml: 'Medal 的信息来自 <a href="https://medal.tv/">medal.tv</a>、<a href="https://medal.tv/premium">其 Premium 页面</a>和<a href="https://support.medal.tv/support/solutions/articles/48000959998-author-watermarks-faq">帮助页面</a>，查阅于 2026-12-25。'
		}
	},

	read: {
		title: '从像素中复制文字。',
		lede: '选中屏幕上的文字，就能粘贴到任何地方。PaddleOCR 识别拉丁字母语言和中文，Tesseract 识别其他文字。QR 码和条形码也能识别。',
		region: 'OCR 区域',
		lines: '{n} 行',
		out: '识别出的文字会直接复制到剪贴板。',
		copy: '复制文字',
		qr: 'unisic.app 的 QR 码',
		decoded: '已解码'
	},

	share: {
		title: '一键从截图到链接。',
		lede: '每张截图都会进入带缩略图的历史记录。删除时，文件会移到回收站。',
		steps: ['截图', '复制图片', '上传', '链接已复制'],
		hosts: '上传到任何地方。',
		customHttp: '自定义 HTTP',
		sxcu: '导入 .sxcu',
		history: '你在本页的历史记录',
		emptyHtml:
			'还没有内容。在<a href="#demo">上方的演示</a>中按“截图”。'
	},

	toast: {
		captured: '已截取 {size}',
		saved: '已保存到历史记录'
	},

	community: {
		title: '社区主题。',
		lede: '由 Unisic 用户制作的配色。点一款，本页就会换上它。',
		label: '社区主题',
		by: '作者：{author}',
		browse: '浏览全部主题',
		share: '分享你的主题'
	},

	privacy: {
		title: '只检查更新，而且可以关掉。',
		lede: '无遥测、无统计分析、无需账号。Unisic 自己只会向 GitHub 检查更新，并在支持自更新的安装方式下下载新版本。两者都不会发送任何关于你的信息。',
		log: 'Unisic 自行发出的请求',
		when: ['启动后', '每 24 小时'],
		none: '没有自动请求。设置中仍有“立即检查”。',
		updates: '自动更新',
		demo: '设置中开关的演示',
		uploads: '只在你要求时才会上传，传到你选定的服务；它失败时，改传到你列表中的下一个。',
		sent: '具体会发送什么'
	},

	compare: {
		title: '横向对比。',
		lede: '在这些 Linux 工具中，只有 Unisic 四项都支持：滚动截图、带声音录制、OCR 和上传。开源工具的答案都已对照所示版本的源代码核实。',
		vs: '对比 Unisic 和',
		caption: '截图工具对比，2026-10-26 核实。',
		say: { y: '支持', p: '部分', n: '不支持' },
		rows: [
			{
				feature: '在选区蒙层上绘制',
				notes: ['按 Enter 合并进截取的画面', '', '', '', '截图后在编辑器中进行', '截图后在编辑器中进行']
			},
			{ feature: '图片编辑器', notes: ['', '无法打开已有图片', '', '', '', ''] },
			{ feature: '滚动截图', notes: ['', '', '', '', '', ''] },
			{ feature: 'GIF 录制', notes: ['', '', '', '', '', ''] },
			{ feature: '视频录制', notes: ['MP4 和 WebM', '', '仅限 Wayland', '', 'MP4', ''] },
			{ feature: '录制声音', notes: ['系统、麦克风和单个应用', '', '自 Plasma 6.8 起', '', '系统声音和麦克风', ''] },
			{ feature: 'OCR', notes: ['PaddleOCR, Tesseract', '', '自 Plasma 6.6 起', '', '', ''] },
			{ feature: 'QR 码识别', notes: ['', '', '', '', '', ''] },
			{
				feature: '自定义上传目标',
				notes: [
					'.sxcu、HTTP、FTP、SFTP',
					'仅限 Imgur，默认关闭',
					'KDE 分享菜单',
					'.sxcu、FTP、SFTP',
					'仅限 CleanShot Cloud',
					'仅限 S3 存储'
				]
			},
			{ feature: '带缩略图的历史记录', notes: ['删除时移到回收站', '仅限 Imgur 上传', '', '', '最多保留一个月', '仅限自己上传的文件'] },
			{
				feature: 'Wayland',
				notes: ['门户、KWin、PipeWire', '门户', '仅限 KWin', '', '', '']
			},
			{ feature: 'X11', notes: ['完整支持', '门户或旧版 X11', '', '', '', ''] },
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
			'CleanShot X 和 Shottr 不开源，相关答案来自 cleanshot.com 和 shottr.cc，2026-12-25 查阅。发现错误？请<a href="https://github.com/unisic/unisic/issues">提交 issue</a>。'
	}
} satisfies Dictionary;
