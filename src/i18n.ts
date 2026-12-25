export type Lang = 'uk' | 'en'
export type ProjectCategory = 'bots' | 'web' | 'ext' | 'app'

export const LANGS: { id: Lang; label: string }[] = [
  { id: 'uk', label: 'UK' },
  { id: 'en', label: 'EN' },
]

export type ProjectLink = {
  labelUk: string
  labelEn: string
  href: string
  kind?: 'live' | 'git' | 'demo'
}

export type ProjectItem = {
  id: string
  num: string
  cat: ProjectCategory
  accent: string
  title: string
  preview: string
  stack: string[]
  roleUk: string
  roleEn: string
  summaryUk: string
  summaryEn: string
  bulletsUk: string[]
  bulletsEn: string[]
  resultUk: string
  resultEn: string
  links: ProjectLink[]
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'konsol',
    num: '01',
    cat: 'app',
    accent: '#4f7cff',
    title: 'Konsol — Gamepad Remapper',
    preview: '/previews/konsol.jpg',
    stack: ['Python', 'DirectInput', 'ViGEmBus', 'Windows GUI', 'PyInstaller'],
    roleUk: 'Десктопна програма під Windows',
    roleEn: 'Windows Desktop Application',
    summaryUk:
      'Утиліта, яка перетворює будь-який бюджетний USB-джойстик на повноцінний контролер Xbox 360, DualShock 4 або клавіатуру з мишею без складних налаштувань.',
    summaryEn:
      'Native Windows desktop tool that turns any generic DirectInput USB gamepad into an Xbox 360 controller, DualShock 4, or keyboard & mouse in one click.',
    bulletsUk: [
      'Візуальний тестер кнопок, тригерів і стіків у реальному часі прямо у вікні програми',
      'Три режими емуляції: Xbox 360 (для Steam/GTA/Forza), PlayStation 4 та клавіатура + миша',
      'Гнучке перепризначення плутаних осей/кнопок, робота у фоновому системному треї та автозапуск із Windows',
    ],
    bulletsEn: [
      'Live visual controller tester for sticks, triggers, and face buttons inside a clean dark UI',
      'Instant switching between Xbox 360, DualShock 4, and Keyboard + Mouse emulation profiles',
      'Custom button/axis remapper for miswired pads, silent system-tray mode, and Windows autostart',
    ],
    resultUk: 'Підключив по USB → обрав режим → працює в будь-якій грі за 2 секунди',
    resultEn: 'Plug in USB → pick profile → works across Steam & PC games in 2 seconds',
    links: [
      {
        labelUk: 'GitHub репозиторій ↗',
        labelEn: 'GitHub Repository ↗',
        href: 'https://github.com/mishashish/konsol',
        kind: 'git',
      },
    ],
  },
  {
    id: 'fop-bot',
    num: '02',
    cat: 'bots',
    accent: '#b47cff',
    title: 'FOP Finance & Tax Bot',
    preview: '/previews/fop-bot.jpg',
    stack: ['Python', 'aiogram 3', 'PDF/Excel Parser', 'OCR ПРРО', 'OpenPyXL'],
    roleUk: 'Фінансовий Telegram-бот для ФОП',
    roleEn: 'Automated FOP Accounting & Tax Bot',
    summaryUk:
      'Автоматизований бот-бухгалтер для українських ФОП: приймає банківські виписки та чеки ПРРО і сам формує офіційну Книгу обліку доходів із податковими формулами.',
    summaryEn:
      'End-to-end accounting Telegram bot that ingests multi-bank PDF/XLSX statements and POS receipts to build ready-to-file tax ledgers.',
    bulletsUk: [
      'Автовизначення виписок Monobank, PrivatBank, A-Bank, PUMB, Credit Agricole та реєстрів NovaPay',
      'Точне розділення операцій: відділяє перекази власних коштів (К8) і повернення (К7), відновлює комісії еквайрингу WayForPay / LiqPay (К6)',
      'Контроль річного ліміту ФОП 3 групи, розрахунок ЄП 5% + ВЗ та генерація готового .xlsx з формулами',
    ],
    bulletsEn: [
      'Auto-detects PDF/XLSX bank statements from Monobank, PrivatBank, A-Bank, PUMB, and NovaPay registries',
      'Classifies credits vs. own-account transfers, refunds, and restores gross acquiring fees (WayForPay / LiqPay)',
      'Tracks annual tax thresholds, calculates 5% Single Tax + levies, and exports formula-verified Excel books',
    ],
    resultUk: 'Зводить місячну бухгалтерію ФОП з 3–4 банків за 15 секунд замість ручних таблиць',
    resultEn: 'Reconciles multi-bank monthly statements in 15 seconds instead of hours in Excel',
    links: [
      {
        labelUk: 'Інтерактивний симулятор ↗',
        labelEn: 'Interactive Simulator ↗',
        href: '/demos/buh/index.html',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'robin',
    num: '03',
    cat: 'ext',
    accent: '#28e07b',
    title: 'ROBIN — On-Chain Terminal',
    preview: '/previews/robin.jpg',
    stack: ['Chrome MV3', 'TypeScript', 'Solana / EVM RPC', 'DEX Screener API'],
    roleUk: 'Крипто-розширення Chrome + Вебтермінал',
    roleEn: 'Chrome Extension + Web On-Chain Terminal',
    summaryUk:
      'Браузерний криптотермінал і anti-rug сканер токенів із перевіркою ліквідності, концентрації холдерів, моніторингом гаманців та бейджами прямо у стрічці X/Twitter.',
    summaryEn:
      'Browser crypto terminal & anti-rug scanner auditing liquidity, mint/freeze authority, top-holder concentration, and badging contract addresses directly inside X/Twitter.',
    bulletsUk: [
      'Миттєвий аудит смартконтрактів Solana та EVM: перевірка DEX Paid/Boosts, Mint & Freeze authority і slippage',
      'Вбудований оверлей для X/Twitter — автоматично підсвічує ризики контрактів прямо в постах',
      'Відстеження PnL гаманців, кастомний вотчліст і демо-торгівля (Paper Trading) без ризику',
    ],
    bulletsEn: [
      'Deep Solana & EVM contract audit: verifies DEX Paid status, Mint/Freeze flags, top-10 holders, and slippage impact',
      'In-feed X/Twitter overlay that automatically badges token contracts while scrolling',
      'Live wallet tracker, trending DEX runners feed, and risk-free paper trading mode',
    ],
    resultUk: 'Працює як Side Panel у Chrome та як окремий живий вебтермінал',
    resultEn: 'Runs seamlessly as a Chrome Side Panel and standalone web terminal',
    links: [
      {
        labelUk: 'Відкрити вебтермінал ↗',
        labelEn: 'Open Web Terminal ↗',
        href: 'https://yuzuha-robinhood.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'ton-bot',
    num: '04',
    cat: 'bots',
    accent: '#38bdf8',
    title: 'TON Billing & Private Club Bot',
    preview: '/previews/ton-bot.jpg',
    stack: ['aiogram 3', 'Telegram Mini App', 'TON API / Tonkeeper', 'SQLite/Postgres'],
    roleUk: 'Платіжний бот підписок + TON Mini App',
    roleEn: 'Crypto Subscription Bot + TON Mini App',
    summaryUk:
      'Повністю автоматичний білінг для платних Telegram-каналів і закритих спільнот з оплатою в TON/USDT через Tonkeeper та @wallet.',
    summaryEn:
      'Turnkey subscription billing bot and Telegram Mini App for gated channels with automated on-chain TON/USDT payment verification.',
    bulletsUk: [
      'Генерація інвойсів з унікальним Memo-коментарем та Mini App із deep-link відкриттям Tonkeeper / Telegram Wallet',
      'Вебхук-перевірка транзакції в блокчейні TON за 3 секунди без участі адміністратора',
      'Видача одноразових інвайт-посилань (member_limit=1), нагадування про продовження та автокік після завершення тарифу',
    ],
    bulletsEn: [
      'Generates unique memo invoices with a native Telegram Mini App launching Tonkeeper or @wallet in one tap',
      'Verifies incoming TON transfers on-chain within seconds — zero manual admin screenshots',
      'Issues single-use invite links (limit: 1 user) and runs automated expiry reminders & removal crons',
    ],
    resultUk: '100% автоматичний прийом криптооплат і керування доступом 24/7',
    resultEn: '100% hands-free crypto monetization and member access lifecycle 24/7',
    links: [
      {
        labelUk: 'Інтерактивний симулятор ↗',
        labelEn: 'Interactive Simulator ↗',
        href: '/demos/bot/index.html',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'yuzu',
    num: '05',
    cat: 'web',
    accent: '#9d7bff',
    title: 'Yuzuha 3D Terminal',
    preview: '/previews/yuzu.jpg',
    stack: ['React', 'Three.js', 'WebGL / VRM', 'TypeScript', 'Vite'],
    roleUk: 'Інтерактивний 3D-вебзастосунок',
    roleEn: 'Interactive 3D Web Application',
    summaryUk:
      'Жива тривимірна сцена в браузері з анімованим VRM-персонажем, фізикою руху, перемиканням камер, голосовими реакціями та HUD-телеметрією.',
    summaryEn:
      'Browser-based 3D character terminal combining real-time VRM skeletal animation, camera presets, interactive poses, and live telemetry panels.',
    bulletsUk: [
      'Плавний рендеринг 3D-моделі з кастомними шейдерами, світлом і реакцією на курсор та кліки',
      'Керування позами, ракурсами камери, режимом X-Ray та інтерактивними діалогами',
      'Оптимізоване завантаження асетів і стабільні 60 FPS у десктопному та мобільному браузері',
    ],
    bulletsEn: [
      'Real-time VRM character rendering with custom lighting, cursor gaze tracking, and interactive animations',
      'HUD control deck for camera presets, poses, wireframe X-Ray mode, and live status widgets',
      'Optimized asset pipeline delivering smooth 60 FPS across desktop and mobile browsers',
    ],
    resultUk: 'Публічний live-білд на Vercel + відкритий вихідний код на GitHub',
    resultEn: 'Deployed live on Vercel with full public source code on GitHub',
    links: [
      {
        labelUk: 'Відкрити проєкт ↗',
        labelEn: 'Open Live App ↗',
        href: 'https://yuzuha-simulator.vercel.app/',
        kind: 'live',
      },
      {
        labelUk: 'GitHub ↗',
        labelEn: 'GitHub ↗',
        href: 'https://github.com/mishashish/yuzu-3d-terminal',
        kind: 'git',
      },
    ],
  },
  {
    id: 'blink',
    num: '06',
    cat: 'ext',
    accent: '#c8ff2e',
    title: 'BLINK VPN',
    preview: '/previews/blink.jpg',
    stack: ['JavaScript', 'Chrome Proxy API', 'Web UI', 'IP Telemetry'],
    roleUk: 'VPN-сервіс та браузерний клієнт',
    roleEn: 'Browser VPN Client & Web Platform',
    summaryUk:
      'Швидкий VPN-інтерфейс для браузера з миттєвим підключенням, вибором локацій, перевіркою реального IP/DNS та захистом трафіку в один клік.',
    summaryEn:
      'High-speed browser VPN platform featuring one-click encrypted routing, node switching, and instant IP/location leak verification.',
    bulletsUk: [
      'Миттєве перемикання проксі-вузлів без перезавантаження сторінок і встановлення важких клієнтів',
      'Вбудований сканер IP-адреси, затримки (ping) та статусу захищеного з’єднання',
      'Продуктовий лендінг з кабінетом тарифів, підключенням гаманця та видачею конфігів',
    ],
    bulletsEn: [
      'Zero-friction browser tunnel switching without bulky OS installers',
      'Built-in IP, latency, and connection integrity checker directly on the dashboard',
      ' bold cyber-neon landing page with plan management and instant setup flow',
    ],
    resultUk: 'Запущений публічний продуктовий сайт blinkvpn.sbs',
    resultEn: 'Live production storefront & client dashboard at blinkvpn.sbs',
    links: [
      {
        labelUk: 'Сайт BLINK VPN ↗',
        labelEn: 'Visit BLINK VPN ↗',
        href: 'https://blinkvpn.sbs/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'ops-bot',
    num: '07',
    cat: 'bots',
    accent: '#a78bfa',
    title: 'Team Shifts & Support CRM Bot',
    preview: '/previews/ops-bot.jpg',
    stack: ['Python', 'aiogram 3', 'SQLAlchemy Async', 'PostgreSQL', 'FSM'],
    roleUk: 'Операційний бот змін та SLA-підтримки',
    roleEn: 'Team Shift Roster & SLA Support CRM Bot',
    summaryUk:
      'Корпоративний Telegram-бот для керування командами підтримки й чатерами в десятках груп: контроль присутності на змінах, тікети клієнтів і звіти адмінів.',
    summaryEn:
      'Multi-group operations bot managing remote shift attendance across timezones, automated check-in pings, and SLA customer support tickets.',
    bulletsUk: [
      'Гнучкі типи змін і часові пояси: бот сам надсилає переклички в групи й фіксує час реакції кожного оператора',
      'Маршрутизація звернень клієнтів на активну зміну зі статусами OPEN / CLOSED та підрахунком SLA',
      'Рольова модель (Owner, Admin, Operator), шаблони відповідей і зведені дайджести за зміну',
    ],
    bulletsEn: [
      'Configurable shift schedules & timezones with automated group attendance pings and late-response escalation',
      'Customer ticket queue routed to checked-in operators with live SLA response metrics',
      'Role-based admin permissions, message templates, and automated end-of-shift performance digests',
    ],
    resultUk: 'Контролює дисципліну змін і звернення клієнтів у 10+ робочих групах одночасно',
    resultEn: 'Automates attendance & ticket SLA across 10+ active Telegram workgroups',
    links: [
      {
        labelUk: 'Інтерактивний симулятор ↗',
        labelEn: 'Interactive Simulator ↗',
        href: '/demos/support/index.html',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'rilumi',
    num: '08',
    cat: 'ext',
    accent: '#7dd3fc',
    title: 'RILUMI — Trading & Focus Deck',
    preview: '/previews/rilumi.jpg',
    stack: ['Chrome Side Panel', 'WebGL Canvas', 'TypeScript', 'Risk Math'],
    roleUk: 'Розширення бічної панелі браузера + Вебдодаток',
    roleEn: 'Chrome Side-Panel Workspace + Web App',
    summaryUk:
      'Робоча панель трейдера й розробника у Chrome: фінансові калькулятори позиції та ризику (R:R), конвертер активів, нотатник із автозбереженням, музика й AI-помічник.',
    summaryEn:
      'All-in-one browser side-panel combining position & risk/reward calculators, live asset converter, local scratchpad, streaming player, and AI assistant.',
    bulletsUk: [
      'Калькулятор ризику угоди: миттєво рахує профіт/стоп у $ та % і співвідношення Risk/Reward',
      'Вбудований аудіоплеєр (радіо, YouTube, Spotify, локальні MP3) та режим фокусування без виходу з вкладки',
      'Захисний anti-drainer щит, VHS-фільтр сторінок та синхронізована вебверсія',
    ],
    bulletsEn: [
      'Instant Position & Risk Calculator computing target profit, stop-loss dollar impact, and R:R ratio',
      'Embedded Nightride/YouTube/Spotify audio deck and auto-saved local scratchpad for wallets & levels',
      'Anti-drainer warning layer, monochrome focus mode, and hosted web companion',
    ],
    resultUk: 'Замінює 5 окремих вкладок єдиною панеллю поруч із робочим сайтом',
    resultEn: 'Replaces 5 separate utility tabs with one persistent browser side panel',
    links: [
      {
        labelUk: 'Відкрити RILUMI Web ↗',
        labelEn: 'Open RILUMI Web ↗',
        href: 'https://vesper-mempool.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'bay',
    num: '09',
    cat: 'web',
    accent: '#2dd4bf',
    title: 'BayFinder — eBay Deal Parser',
    preview: '/previews/bay.jpg',
    stack: ['TypeScript', 'SerpApi', 'Vercel Serverless', 'Deal Scoring'],
    roleUk: 'Парсер та аналітика вигідних угод eBay',
    roleEn: 'Live eBay Listing Parser & Deal Scorer',
    summaryUk:
      'Сервіс пошуку недооцінених товарів на міжнародних доменах eBay із прозорим алгоритмом оцінки кожного лота від 0 до 100 балів.',
    summaryEn:
      'Real-time eBay search & arbitrage analyzer that scores listings 0–100 against market median price, shipping cost, and seller reputation.',
    bulletsUk: [
      'Серверний проксі-парсинг живої видачі eBay (.com, .de, .co.uk) з кешуванням і захистом ключів',
      'Розрахунок медіанної ціни вибірки та автоматичне підсвічування лотів на 20–35% дешевше ринку',
      'Фільтрація за мінімальним відсотком позитивних відгуків продавця, кількістю рев’ю, станом і доставкою',
    ],
    bulletsEn: [
      'Serverless API route querying live eBay marketplaces (.com, .de, .co.uk) with response normalization',
      'Computes sample price medians to highlight underpriced listings with high seller trust',
      'Granular filters for minimum deal score, seller feedback %, review count, price range, and saved lots',
    ],
    resultUk: 'Знаходить вигідні пропозиції серед десятків оголошень за один запит',
    resultEn: 'Surfaces underpriced, trusted-seller deals across 60+ live listings per query',
    links: [
      {
        labelUk: 'Відкрити BayFinder ↗',
        labelEn: 'Launch BayFinder ↗',
        href: '/demos/ebay/index.html',
        kind: 'live',
      },
    ],
  },
  {
    id: 'ascent',
    num: '10',
    cat: 'web',
    accent: '#38bdf8',
    title: 'MNEO // ASCENT',
    preview: '/previews/ascent.jpg',
    stack: ['TypeScript', 'HTML5 Canvas', 'Web3 / Chain City', 'Interactive Fiction'],
    roleUk: 'Крипто-нуар детективна вебгра',
    roleEn: 'Crypto-Noir Detective Web Game',
    summaryUk:
      'Інтерактивне розслідування у піксельному мегаполісі Chain City 2029: збір доказів на дошці ниток (Yarn Board), аналіз транзакцій-спогадів і механіка WIPE.',
    summaryEn:
      'Playable pixel-noir memory investigation set in Chain City 2029 featuring WASD exploration, clue-threading yarn board, and on-chain lore mechanics.',
    bulletsUk: [
      'Повноцінний ігровий рушій у браузері: пересування локаціями (WASD / клік), діалоги, інвентар і дошка зачіпок',
      'Працює одразу без гаманця (Play with no wallet) або з підключенням Web3 для збереження прогресу',
      'Авторський піксель-арт, звуковий супровід та нелінійне розслідування',
    ],
    bulletsEn: [
      'Custom browser game loop with WASD/click navigation, NPC interrogation, inventory, and interactive clue board',
      'Zero-friction instant play without a wallet, plus optional Web3 wallet sync',
      'Atmospheric pixel-noir skyline, terminal UI, and branching case files',
    ],
    resultUk: 'Повністю грабельний білд у браузері без встановлення',
    resultEn: 'Playable directly in the browser at 60 FPS with zero install',
    links: [
      {
        labelUk: 'Грати в MNEO ↗',
        labelEn: 'Play MNEO Live ↗',
        href: 'https://ascent-beta-taupe.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'nexus',
    num: '11',
    cat: 'web',
    accent: '#f472b6',
    title: 'NEXUS / CELLS',
    preview: '/previews/nexus.jpg',
    stack: ['Next.js', 'Three.js', 'Base / EVM', 'Shared Memory'],
    roleUk: '3D Web3-платформа зі спільною пам’яттю',
    roleEn: '3D Honeycomb Shared-Memory Platform',
    summaryUk:
      'Експериментальний вебпроєкт цифрової свідомості зі 128 комірок-стільників: кожен власник комірки записує правило або спогад у спільну пам’ять персонажа.',
    summaryEn:
      'Interactive 128-cell 3D honeycomb entity where cell holders write persistent memories and behavioral traits into a shared digital mind.',
    bulletsUk: [
      'Інтерактивна 3D-сфера зі 128 стільників із вибором та переглядом стану кожної комірки',
      'Інтеграція смартконтрактів і гаманців (MetaMask, Rabby, Coinbase) та живий журнал змін',
      'Швидкий SSR/ клієнтський інтерфейс на Next.js з вкладками Essence, Memory, Console і Lore',
    ],
    bulletsEn: [
      ' Procedural 3D honeycomb sphere visualizing 128 individually claimable memory cells',
      'Wallet integration (Base / EVM) with real-time cell ownership and public memory ledger',
      'Multi-view Next.js architecture spanning Essence, Memory inspector, Console, and Lore',
    ],
    resultUk: 'Живий деплой на Vercel + відкритий репозиторій на GitHub',
    resultEn: 'Live deployment on Vercel backed by an open GitHub repository',
    links: [
      {
        labelUk: 'Відкрити NEXUS ↗',
        labelEn: 'Open NEXUS ↗',
        href: 'https://nexus-nine-wine-41.vercel.app/',
        kind: 'live',
      },
      {
        labelUk: 'GitHub ↗',
        labelEn: 'GitHub ↗',
        href: 'https://github.com/mishashish/nexus',
        kind: 'git',
      },
    ],
  },
  {
    id: 'ink',
    num: '12',
    cat: 'web',
    accent: '#f59e0b',
    title: 'INKWARD — Neo-Tribal Studio',
    preview: '/previews/ink.jpg',
    stack: ['HTML5 / CSS3', 'Vanilla JS', 'CMS Admin Mode', 'UA / EN'],
    roleUk: 'Брендовий сайт тату-студії + Міні-CMS',
    roleEn: 'Tattoo Studio Brand Experience + Admin CMS',
    summaryUk:
      'Кінематографічний сайт neo-tribal студії з повноекранною галереєю робіт, інтерактивним вибором зон тіла, журналом, формою запису та вбудованою адмінкою.',
    summaryEn:
      'Editorial website for a neo-tribal tattoo studio featuring a filterable work archive, body-zone estimator, studio journal, booking flow, and inline admin editor.',
    bulletsUk: [
      'Інтерактивний селектор зон нанесення з орієнтовною тривалістю сеансу та підготовкою до процедури',
      'Вбудована клієнтська адмін-панель (кнопка ADMIN) для редагування робіт і контенту без коду',
      'Миттєве двомовне перемикання UA / EN та плавна типографіка',
    ],
    bulletsEn: [
      'Interactive body-zone guide calculating session duration, healing notes, and booking briefs',
      'Built-in browser Admin CMS allowing the studio to edit gallery works and copy live',
      'Bilingual UA / EN toggle with high-contrast editorial art direction',
    ],
    resultUk: 'Готовий комерційний шаблон преміум-студії з адмін-режимом',
    resultEn: 'Turnkey studio website combining luxury branding with self-service content editing',
    links: [
      {
        labelUk: 'Відкрити INKWARD ↗',
        labelEn: 'Open INKWARD ↗',
        href: '/demos/tribal/index.html',
        kind: 'live',
      },
    ],
  },
  {
    id: 'cafe',
    num: '13',
    cat: 'web',
    accent: '#fb923c',
    title: 'KŌHI — Specialty Coffee Bar',
    preview: '/previews/cafe.jpg',
    stack: ['JavaScript', 'Bento UI', 'Cart & QR Checkout', 'UA / EN'],
    roleUk: 'Вебменю кав’ярні та QR-замовлення до столика',
    roleEn: 'Coffee Shop Storefront & QR Table Ordering',
    summaryUk:
      'Яскравий вебзастосунок міської кав’ярні: bento-вітрина напоїв і випічки, кастомізація молока/об’єму, кошик з промокодами та оплата за номером столика.',
    summaryEn:
      'Warm bento-grid storefront for an urban espresso bar with drink customization, slide-over cart, table QR checkout, and order history.',
    bulletsUk: [
      'Каталог із фільтрами категорій (еспресо-бар, фільтр, матча, випічка, зерно) та вибором опцій напою',
      'Інтерактивний кошик із збереженням замовлень, вибором столика або самовивозу та симуляцією mono-оплати',
      'Адаптивний інтерфейс для замовлення зі смартфона за QR-кодом у закладі (UA / EN)',
    ],
    bulletsEn: [
      'Filterable menu across espresso, pour-over, matcha, bakery, and retail beans with modifier options',
      'Persistent cart drawer supporting table-number delivery, pickup timing, and instant checkout receipt',
      'Mobile-first layout engineered for fast in-cafe QR scanning (UA / EN)',
    ],
    resultUk: 'Повний цикл e-commerce замовлення від меню до чека оплати',
    resultEn: 'Complete hospitality ordering flow from menu browse to table receipt',
    links: [
      {
        labelUk: 'Відкрити KŌHI ↗',
        labelEn: 'Open KŌHI ↗',
        href: '/demos/cafe/index.html',
        kind: 'live',
      },
    ],
  },
  {
    id: 'market',
    num: '14',
    cat: 'web',
    accent: '#60a5fa',
    title: 'Roblox Item Market',
    preview: '/previews/market.jpg',
    stack: ['React', 'TypeScript', 'Catalog Filters', 'Price Analytics'],
    roleUk: 'Ігровий маркетплейс та каталог предметів',
    roleEn: 'Gaming Item Marketplace & Demand Tracker',
    summaryUk:
      'Вебплатформа для пошуку, оцінки ліквідності та купівлі внутрішньоігрових предметів зі швидкими фільтрами рідкісності, ціни й трендів попиту.',
    summaryEn:
      'Fast web marketplace for browsing, filtering, and evaluating in-game items with rarity tiers, price trends, and instant cart management.',
    bulletsUk: [
      'Миттєвий клієнтський пошук і сортування сотень позицій без затримок перезавантаження',
      'Індикатори попиту, рідкісності та динаміки вартості кожного предмета',
      'Адаптивна вітрина з підключенням профілю та швидким оформленням угоди',
    ],
    bulletsEn: [
      'Zero-latency client search and multi-parameter sorting across item rarities and categories',
      'Demand badges and valuation metrics helping traders spot liquid items quickly',
      'Responsive storefront deployed on Vercel',
    ],
    resultUk: 'Живий деплой маркетплейсу на Vercel',
    resultEn: 'Live responsive marketplace build hosted on Vercel',
    links: [
      {
        labelUk: 'Відкрити маркетплейс ↗',
        labelEn: 'Open Marketplace ↗',
        href: 'https://roblox-market-weld.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'void',
    num: '15',
    cat: 'web',
    accent: '#a3e635',
    title: 'VOID.OS — Plot Grid',
    preview: '/previews/void.jpg',
    stack: ['React', 'Canvas / WebGL', 'Web3 State', 'Activity Ledger'],
    roleUk: 'Інтерактивна карта цифрових ділянок',
    roleEn: 'Interactive Digital Plot Map & Ledger',
    summaryUk:
      'Вебсистема у стилі термінала для перегляду, захоплення (claim) та кастомізації координатних ділянок на інтерактивній спіральній карті.',
    summaryEn:
      'Terminal-styled spatial web app where users inspect coordinates, claim plots on an interactive spiral map, and track live ledger mutations.',
    bulletsUk: [
      'Масштабована інтерактивна карта лотів із миттєвим інспектором координат і власника',
      'Публічний журнал подій (Activity Ledger), що фіксує кожну зміну стану ділянки',
      'Висококонтрастний кібер-інтерфейс з миттєвим відгуком на наведення й кліки',
    ],
    bulletsEn: [
      'Zoomable interactive coordinate map with live lot inspector and ownership metadata',
      'Real-time mutation ledger logging claims, transfers, and coordinate updates',
      'Crisp terminal UI engineered for instant spatial navigation',
    ],
    resultUk: 'Публічний інтерактивний білд на Vercel',
    resultEn: 'Live interactive spatial web app on Vercel',
    links: [
      {
        labelUk: 'Відкрити VOID.OS ↗',
        labelEn: 'Open VOID.OS ↗',
        href: 'https://ashy-gamma-42.vercel.app/',
        kind: 'live',
      },
    ],
  },
]

export const STACK_GROUPS = [
  {
    labelUk: 'Фронтенд & 3D',
    labelEn: 'Frontend & 3D',
    items: ['React 19', 'TypeScript', 'Next.js', 'Three.js / WebGL', 'Chrome Extensions MV3'],
  },
  {
    labelUk: 'Боти, Фінанси & Бекенд',
    labelEn: 'Bots, Finance & Backend',
    items: ['Python', 'aiogram 3', 'FastAPI', 'PostgreSQL / SQLAlchemy', 'TON / Solana / EVM'],
  },
  {
    labelUk: 'Парсинг & Автоматизація',
    labelEn: 'Scraping & Automation',
    items: ['Playwright', 'PDF / XLSX / OCR Парсери', 'SerpApi & REST', 'Windows Desktop (PyInstaller)'],
  },
]

export const DICT = {
  uk: {
    docTitle: 'MYDANCHIK — Веброзробка, Фінанс-боти та Автоматизація',
    statusBadge: 'ВІДКРИТИЙ ДО ЗАМОВЛЕНЬ · ВІДПОВІДАЮ ЗА 15 ХВ',
    navWorks: 'Кейси (15)',
    navWhat: 'Що роблю',
    navProcess: 'Як працюємо',
    navFaq: 'FAQ',
    navCta: 'Написати в Telegram ↗',
    heroKicker: 'FULL-STACK РОЗРОБНИК · МІША (MYDANCHIK)',
    heroLine1: 'Збираю продукти,',
    heroLine2: 'ботів і софт, які',
    heroHighlight: 'реально працюють',
    heroLead:
      'Вебзастосунки на React/Next.js, фінансові та платіжні Telegram-боти (ФОП-бухгалтерія, TON-білінг, CRM), парсери маркетплейсів, Chrome-розширення й програми під Windows. Від ідеї — до готового інструменту з чистим кодом.',
    ctaPrimary: 'Дивитися всі 15 проєктів ↓',
    ctaSecondary: 'Обговорити задачу в TG ↗',
    quickStats: [
      { val: '5+ років', lbl: 'комерційної розробки' },
      { val: '25+ білдів', lbl: 'запущено під клієнтів' },
      { val: '2–7 днів', lbl: 'середній старт MVP / бота' },
      { val: 'Git + Live', lbl: 'реальні демо без заглушок' },
    ],
    whatKicker: '01 // СПЕЦІАЛІЗАЦІЯ',
    whatTitle: 'Зрозуміло, що саме я можу для вас зібрати',
    pillars: [
      {
        tag: 'TELEGRAM & FINTECH',
        title: 'Фінансові, платіжні та CRM-боти',
        desc: 'Автоматизація обліку ФОП (розбір PDF/Excel виписок банків і чеків ПРРО у готову Книгу доходів), прийом криптооплат у TON/USDT з Mini App, боти техпідтримки та контролю змін команди.',
        chips: ['aiogram 3', 'Telegram Mini Apps', 'Monobank / NovaPay PDF', 'TON / USDT Billing'],
      },
      {
        tag: 'WEB & 3D INTERFACES',
        title: 'Сайти, маркетплейси та вебзастосунки',
        desc: 'Швидкі продуктові сайти, e-commerce вітрини з кошиком і QR-оплатою, аналітичні дашборди та інтерактивні 3D/WebGL-сцени з високою конверсією.',
        chips: ['React & Next.js', 'TypeScript', 'Three.js / WebGL', 'Адмін-панелі'],
      },
      {
        tag: 'PARSERS, EXTENSIONS & APPS',
        title: 'Парсери даних, Chrome-розширення й ПК-софт',
        desc: 'Збір і скоринг товарів із маркетплейсів (eBay, DEX, каталоги) з обходом блокувань, браузерні розширення Chrome (Side Panel, Web3-сканери) та настільні утиліти під Windows.',
        chips: ['Playwright / SerpApi', 'Chrome MV3', 'Python Desktop', 'REST / ETL'],
      },
    ],
    worksKicker: '02 // ПОРТФОЛІО З ДЕТАЛЬНИМ РОЗБОРОМ',
    worksTitle: 'Реальні проєкти, код і живі білди',
    worksSub:
      'Кожна робота нижче має детальний опис задачі, стеку та реалізованих функцій. У всіх вебпроєктів, розширень і програм є пряме посилання на живий сайт або GitHub.',
    catAll: 'Усі проєкти',
    catBots: 'TG Боти & Фінанси',
    catWeb: 'Вебзастосунки',
    catExt: 'Chrome Розширення',
    catApp: 'Windows Програми',
    lblResult: 'Результат:',
    btnDetails: 'Детальніше про кейс',
    botPrivateBadge: 'Приватний клієнтський Telegram-бот',
    processKicker: '03 // ПРОЦЕС БЕЗ БЮРОКРАТІЇ',
    processTitle: 'Як ми запускаємо проєкт за 4 кроки',
    steps: [
      {
        n: '01',
        t: 'Короткий бриф у Telegram',
        d: 'Ви описуєте задачу своїми словами або кидаєте приклад. За 15–30 хвилин фіксуємо функціонал, фінальну вартість і точний термін.',
      },
      {
        n: '02',
        t: 'Робочий прототип / MVP',
        d: 'Замість довгих презентацій швидко збираю тестовий білд або демо-бота, який вже можна поклікати й перевірити на реальних даних.',
      },
      {
        n: '03',
        t: 'Чистий код, тести й деплой',
        d: 'Доводжу логіку, обробку помилок та UI до продакшену, налаштовую сервер / Vercel / БД та інтеграції з API.',
      },
      {
        n: '04',
        t: 'Передача ключів і підтримка',
        d: 'Віддаю повний репозиторій з кодом, зрозумілу інструкцію й залишаюся на зв’язку для доопрацювань та масштабування.',
      },
    ],
    faqKicker: '04 // ВІДПОВІДІ',
    faqTitle: 'Часті питання перед стартом',
    faqs: [
      {
        q: 'Чи можна замовити фінансового бота під мій банк або CRM?',
        a: 'Так. Я вже реалізовував парсери виписок Monobank, PrivatBank, A-Bank, PUMB, NovaPay та фіскальних чеків ПРРО з вивантаженням у Excel, Google Sheets або вашу БД. Адаптую формули й категорії під ваш бізнес.',
      },
      {
        q: 'Чому у деяких Telegram-ботів немає публічного посилання на клієнтський бот?',
        a: 'Фінансові та внутрішні операційні боти працюють із банківськими виписками й закритими робочими групами замовників (доступ за білим списком ID). Спеціально для портфоліо я зібрав інтерактивні вебсимулятори цих ботів, щоб ви могли безпечно протестувати їхню логіку.',
      },
      {
        q: 'Скільки часу займає розробка?',
        a: 'Парсер, лендінг або стандартний Telegram-бот — 2–5 днів. Складний бот із білінгом/Mini App, браузерне розширення або повноцінний вебзастосунок — від 1 до 2.5 тижнів.',
      },
      {
        q: 'Чи передаєте ви вихідний код?',
        a: 'Обов’язково. Ви отримуєте 100% вихідного коду в Git, доступи до сервера/хостингу та документацію з запуску.',
      },
    ],
    contactKicker: '05 // ПРЯМИЙ ЗВ’ЯЗОК',
    contactTitle: 'Потрібен бот, сайт, парсер чи автоматизація?',
    contactDesc:
      'Напишіть мені в Telegram @mydanchik_o — відповім особисто, підкажу найкраще технічне рішення і назву чесну оцінку.',
    modalArch: 'Що реалізовано всередині:',
    modalStack: 'Технології:',
    modalClose: 'Закрити ✕',
    repoSource: 'Код цього портфоліо (GitHub) ↗',
  },
  en: {
    docTitle: 'MYDANCHIK — Web Apps, Finance Telegram Bots & Automation',
    statusBadge: 'AVAILABLE FOR PROJECTS · REPLIES WITHIN 15 MIN',
    navWorks: 'Case Studies (15)',
    navWhat: 'Capabilities',
    navProcess: 'How I Work',
    navFaq: 'FAQ',
    navCta: 'Message on Telegram ↗',
    heroKicker: 'FULL-STACK ENGINEER · MISHA (MYDANCHIK)',
    heroLine1: 'I engineer web apps,',
    heroLine2: 'bots & software that',
    heroHighlight: 'ship and perform',
    heroLead:
      'React/Next.js web applications, financial & crypto-billing Telegram bots (bank statement parsers, tax ledgers, TON Mini Apps, SLA CRM), marketplace scrapers, Chrome extensions, and Windows desktop tools.',
    ctaPrimary: 'Explore all 15 case studies ↓',
    ctaSecondary: 'Discuss your task on TG ↗',
    quickStats: [
      { val: '5+ Years', lbl: 'hands-on production engineering' },
      { val: '25+ Builds', lbl: 'shipped for real workflows' },
      { val: '2–7 Days', lbl: 'typical MVP / bot turnaround' },
      { val: 'Git + Live', lbl: 'verifiable code & live apps' },
    ],
    whatKicker: '01 // CAPABILITIES',
    whatTitle: 'Clear, end-to-end engineering across 3 core areas',
    pillars: [
      {
        tag: 'TELEGRAM & FINTECH',
        title: 'Financial, Billing & Team CRM Bots',
        desc: 'Automated accounting bots (parsing PDF/XLSX bank statements & POS receipts into formula-ready Excel tax books), on-chain TON/USDT subscription Mini Apps, SLA support queues, and shift trackers.',
        chips: ['aiogram 3', 'Telegram Mini Apps', 'Bank PDF / OCR', 'TON / USDT Billing'],
      },
      {
        tag: 'WEB & 3D INTERFACES',
        title: 'Web Applications, Storefronts & 3D UI',
        desc: 'Fast product sites, e-commerce menus with cart & QR checkout, real-time analytics terminals, and interactive Three.js/WebGL experiences.',
        chips: ['React & Next.js', 'TypeScript', 'Three.js / WebGL', 'Admin Dashboards'],
      },
      {
        tag: 'PARSERS, EXTENSIONS & APPS',
        title: 'Scrapers, Chrome Extensions & PC Apps',
        desc: 'Marketplace deal parsers (eBay, DEX, gaming catalogs) with anti-ban & scoring, Chrome MV3 extensions (Side Panels, X/Twitter overlays), and native Windows utilities in Python.',
        chips: ['Playwright / SerpApi', 'Chrome MV3', 'Python Desktop', 'REST / ETL'],
      },
    ],
    worksKicker: '02 // DETAILED CASE STUDIES',
    worksTitle: 'Shipped software, live apps & source code',
    worksSub:
      'Every project below breaks down the problem, architecture, and stack. Every web app, browser extension, and desktop utility links directly to its live deployment or GitHub repository.',
    catAll: 'All Projects',
    catBots: 'TG Bots & Finance',
    catWeb: 'Web Apps',
    catExt: 'Chrome Extensions',
    catApp: 'Desktop Apps',
    lblResult: 'Outcome:',
    btnDetails: 'Full breakdown',
    botPrivateBadge: 'Private Client Telegram Bot',
    processKicker: '03 // ZERO-FLUFF WORKFLOW',
    processTitle: 'From brief to production in 4 clear steps',
    steps: [
      {
        n: '01',
        t: 'Direct Telegram Brief',
        d: 'Share your task or reference in plain words. Within 15–30 minutes we lock the scope, fixed price, and delivery date.',
      },
      {
        n: '02',
        t: 'Clickable MVP / Prototype',
        d: 'No weeks of silence — I spin up a working build or test bot early so you can verify real data flow right away.',
      },
      {
        n: '03',
        t: 'Hardening & Cloud Deploy',
        d: 'Edge-case handling, clean UI polish, database setup, API integrations, and production deployment on your VPS or Vercel.',
      },
      {
        n: '04',
        t: 'Full Code Handover & Support',
        d: 'You get 100% of the Git repository, clear admin instructions, and direct post-launch support.',
      },
    ],
    faqKicker: '04 // ANSWERS',
    faqTitle: 'Common questions before we start',
    faqs: [
      {
        q: 'Can you build a custom finance or statement-parsing bot for our bank or ERP?',
        a: 'Yes. I have built multi-bank PDF/XLSX/OCR parsers (Monobank, PrivatBank, NovaPay, acquiring registries, POS receipts) exporting to Excel, Google Sheets, or PostgreSQL. All rules and formulas are tailored to your accounting workflow.',
      },
      {
        q: 'Why don’t private Telegram bots link directly to the client’s production @bot?',
        a: 'Financial accounting and internal shift-management bots handle sensitive bank statements and private company groups gated by Telegram user IDs. I provide interactive browser simulators so you can test their exact workflows safely.',
      },
      {
        q: 'What is the typical delivery timeline?',
        a: 'A scraper, landing page, or focused Telegram bot ships in 2–5 days. Complex crypto-billing Mini Apps, Chrome extensions, or full-stack web apps take 1–2.5 weeks.',
      },
      {
        q: 'Do I own the full source code?',
        a: '100%. Every project includes complete Git repository ownership, deployment configs, and setup documentation.',
      },
    ],
    contactKicker: '05 // DIRECT CONTACT',
    contactTitle: 'Need a bot, web app, scraper, or custom tool?',
    contactDesc:
      'Drop a message on Telegram @mydanchik_o — I reply personally with a concrete architecture proposal, timeline, and estimate.',
    modalArch: 'Key engineering highlights:',
    modalStack: 'Tech stack:',
    modalClose: 'Close ✕',
    repoSource: 'Portfolio Source (GitHub) ↗',
  },
} as const

export function getDict(lang: Lang) {
  return DICT[lang]
}
