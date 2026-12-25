export type Lang = 'uk' | 'en'
export type ProjectCategory = 'tg' | 'web' | 'ext' | 'app'

export const LANGS: { id: Lang; label: string }[] = [
  { id: 'uk', label: 'UK' },
  { id: 'en', label: 'EN' },
]

export type ProjectLink = {
  labelUk: string
  labelEn: string
  href: string
  kind?: 'live' | 'git'
}

export type ProjectItem = {
  id: string
  cat: ProjectCategory
  year: string
  accent: string
  title: string
  preview: string
  stack: string[]
  typeUk: string
  typeEn: string
  shortUk: string
  shortEn: string
  detailsUk: string[]
  detailsEn: string[]
  links: ProjectLink[]
}

export const PROJECTS: ProjectItem[] = [
  /* ===================== REAL TELEGRAM BOTS & MINI APPS ===================== */
  {
    id: 'fop-bot',
    cat: 'tg',
    year: '2026',
    accent: '#2dd4bf',
    title: 'ФОП Бухгалтер Бот',
    preview: '/previews/fop-bot.jpg',
    stack: ['Python', 'aiogram 3', 'OpenPyXL', 'PDF / OCR ПРРО', 'NBU API'],
    typeUk: 'Фінансовий Telegram-бот',
    typeEn: 'FOP Finance & Tax Telegram Bot',
    shortUk:
      'Автоматичний облік доходів ФОП 2 та 3 групи: приймає PDF/Excel виписки 11 банків і Z-звіти ПРРО та формує готову Книгу обліку доходів у Excel.',
    shortEn:
      'Automated accounting Telegram bot for sole proprietors: parses PDF/XLSX statements from 11 banks and POS Z-reports into official Excel tax ledgers.',
    detailsUk: [
      'Автоматичне розпізнавання виписок Monobank, ПриватБанк, A-Bank, ПУМБ, Укрсиббанк, ОТП, Таскомбанк та реєстрів/актів NovaPay',
      'OCR-парсинг фото та PDF фіскальних чеків Checkbox ПРРО (готівка, безготівка, повернення) + перерахунок валюти за курсом НБУ',
      'Точна класифікація: відділяє перекази власних коштів (колонка 8) і повернення (колонка 7), додає комісії еквайрингу WayForPay/NovaPay (колонка 6) і генерує .xlsx з формулами',
    ],
    detailsEn: [
      'Auto-detects statements across 11 Ukrainian banks (Monobank, PrivatBank, A-Bank, PUMB, etc.) and NovaPay acts/registries',
      'OCR extraction for Checkbox POS fiscal Z-reports (cash vs. card turnover) plus NBU FX rate conversion',
      'Separates own-account transfers and refunds, restores gross acquiring fees, tracks annual tax limits, and generates formula-verified Excel books',
    ],
    links: [],
  },
  {
    id: 'konsol',
    cat: 'app',
    year: '2026',
    accent: '#4f86ff',
    title: 'Konsol — Windows Gamepad Utility',
    preview: '/previews/konsol.jpg',
    stack: ['Python', 'DirectInput', 'ViGEmBus', 'Windows GUI', 'PyInstaller'],
    typeUk: 'Настільна програма під Windows',
    typeEn: 'Windows Desktop Application',
    shortUk:
      'Десктопна утиліта для USB-геймпадів на Windows: емулює контролер Xbox 360, DualShock 4 або клавіатуру з мишею та показує натискання кнопок наживо.',
    shortEn:
      'Windows desktop app turning any generic DirectInput USB gamepad into an Xbox 360 pad, DualShock 4, or keyboard & mouse in one click.',
    detailsUk: [
      'Інтерактивна схема геймпада у вікні програми для миттєвої перевірки всіх кнопок, хрестовини, тригерів і стіків',
      'Перемикання профілю емуляції (Xbox 360 / PlayStation 4 / Клавіатура та миша) та перепризначення переплутаних кнопок',
      'Згортання у системний трей без переривання гри та автозапуск разом із Windows',
    ],
    detailsEn: [
      'Real-time visual controller diagram testing sticks, triggers, D-pad, and face buttons',
      'One-click switching between Xbox 360, DualShock 4, and Keyboard + Mouse emulation modes plus custom button remapping',
      'Background system-tray execution, Steam compatibility tools, and Windows autostart installer',
    ],
    links: [
      {
        labelUk: 'GitHub ↗',
        labelEn: 'GitHub ↗',
        href: 'https://github.com/mishashish/konsol',
        kind: 'git',
      },
    ],
  },
  {
    id: 'ops-bot',
    cat: 'tg',
    year: '2026',
    accent: '#34d399',
    title: 'TIMING — Shift & Group Ops Bot',
    preview: '/previews/ops-bot.jpg',
    stack: ['Python', 'aiogram 3', 'SQLAlchemy Async', 'FSM', 'Timezones'],
    typeUk: 'Telegram-бот керування змінами й командами',
    typeEn: 'Team Shift & Group Management Bot',
    shortUk:
      'Робочий Telegram-бот для адміністрування команд і чатерів по групах: графіки та види змін, автоматичні переклички присутності, шаблони завдань і ролі адмінів.',
    shortEn:
      'Operations Telegram bot managing remote teams across workgroups: custom shift schedules, automated attendance pings, task templates, and admin roles.',
    detailsUk: [
      'Керування десятками робочих груп з одного меню: призначення адмінів за ролями, додавання чатерів зміни та гнучкі часові пояси',
      'Налаштування видів змін (час початку/завершення, інтервали нагадувань) та автоматичний контроль присутності в чаті',
      'Спільні та групові шаблони завдань із автопідстановкою тегів працівників і швидким запуском зміни в один клік',
    ],
    detailsEn: [
      'Centralized multi-group control panel with role-based admin permissions, operator rosters, and per-group timezone offsets',
      'Configurable shift types and reminder intervals with automated attendance verification inside Telegram groups',
      'Reusable task templates with dynamic @username formatting and one-tap shift launch/stop controls',
    ],
    links: [],
  },
  {
    id: 'ton-bot',
    cat: 'tg',
    year: '2025',
    accent: '#38bdf8',
    title: 'TON Access & Billing Bot',
    preview: '/previews/ton-bot.jpg',
    stack: ['Python', 'aiogram', 'Telegram Mini App', 'TON Mainnet', 'Tonkeeper'],
    typeUk: 'Платіжний Telegram-бот + WebApp доступу',
    typeEn: 'TON Payment & Gated Access Bot',
    shortUk:
      'Бот і вбудований WebApp для продажу закритого доступу за TON: автоматична перевірка хешу транзакції в TON Mainnet і миттєва видача статусу ALLOWED.',
    shortEn:
      'Telegram bot and payment WebApp gating private content behind on-chain TON Mainnet transfers with instant transaction hash verification.',
    detailsUk: [
      'Вбудований інтерфейс оплати з прямим редіректом у Tonkeeper / @wallet та копіюванням реквізитів і коментаря платежу',
      'Автоматична перевірка статусу транзакції в мережі TON Mainnet із відображенням TX Hash та посиланням на експлорер',
      'Миттєва активація доступу за командами /start, /status, /portfolio без ручної модерації скріншотів',
    ],
    detailsEn: [
      'Native dark WebApp checkout launching Tonkeeper or @wallet via deep links with pre-filled recipient and memo',
      'On-chain TON Mainnet verification displaying confirmed TX hashes and direct block explorer links',
      'Instant automated access unlocking across bot commands without manual admin review',
    ],
    links: [],
  },
  {
    id: 'robin',
    cat: 'ext',
    year: '2026',
    accent: '#22c55e',
    title: 'ROBIN — On-Chain Terminal',
    preview: '/previews/robin.jpg',
    stack: ['Chrome MV3', 'TypeScript', 'Solana / EVM RPC', 'DEX Screener API'],
    typeUk: 'Браузерне розширення Chrome + Вебтермінал',
    typeEn: 'Chrome Extension + Web On-Chain Terminal',
    shortUk:
      'Криптотермінал у бічній панелі Chrome: anti-rug аудит смартконтрактів Solana/EVM, моніторинг гаманця, бейджі токенів у стрічці X/Twitter і демо-торгівля.',
    shortEn:
      'Chrome crypto terminal with deep Solana/EVM anti-rug token audits, wallet tracking, automatic X/Twitter contract badges, and paper trading.',
    detailsUk: [
      'Перевірка контрактів за секунду: статус DEX Paid/Boosts, Mint & Freeze authority, концентрація топ-10 холдерів і slippage',
      'Контент-скрипт для X/Twitter, який автоматично підсвічує знайдені адреси токенів прямо в постах',
      'Вкладки Market, Wallet, Scanner, Focus і Tools із синхронізованим вебтерміналом',
    ],
    detailsEn: [
      'Audits DEX Paid status, Mint/Freeze authority, top-10 holder concentration, and SOL slippage impact from any contract or link',
      'In-feed X/Twitter overlay automatically badging contract addresses as you scroll',
      'Full 5-tab workspace (Market, Wallet, Scanner, Focus, Tools) running both in Chrome Side Panel and on the web',
    ],
    links: [
      {
        labelUk: 'Відкрити термінал ↗',
        labelEn: 'Open Web Terminal ↗',
        href: 'https://yuzuha-robinhood.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'yuzu',
    cat: 'web',
    year: '2026',
    accent: '#a78bfa',
    title: 'Yuzuha 3D Terminal',
    preview: '/previews/yuzu.jpg',
    stack: ['React', 'Three.js', 'WebGL / VRM', 'TypeScript', 'Vite'],
    typeUk: 'Інтерактивний 3D-вебзастосунок',
    typeEn: 'Interactive 3D Web Application',
    shortUk:
      'Тривимірна вебсцена в реальному часі з анімованим VRM-персонажем, перемиканням ракурсів камери, позами та HUD-панелями телеметрії.',
    shortEn:
      'Real-time Three.js / WebGL character terminal with interactive VRM animations, camera presets, X-Ray wireframe mode, and telemetry HUD.',
    detailsUk: [
      'Плавний 3D-рендеринг моделі у браузері зі слідкуванням погляду за курсором та інтерактивними реакціями',
      'Панель керування камерою, позами, освітленням і скелетним X-Ray режимом',
      'Оптимізований бандл на React + Vite зі стабільними 60 FPS',
    ],
    detailsEn: [
      'Smooth browser VRM character rendering with cursor gaze tracking and interactive pose triggers',
      'HUD controls for camera zoom presets, lighting, wireframe X-Ray inspection, and live widgets',
      'Fast asset pipeline deployed on Vercel with open source code on GitHub',
    ],
    links: [
      {
        labelUk: 'Відкрити сайт ↗',
        labelEn: 'Live App ↗',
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
    id: 'crispets',
    cat: 'tg',
    year: '2026',
    accent: '#818cf8',
    title: 'CRISPETS — RPG Telegram Mini App',
    preview: '/previews/crispets.jpg',
    stack: ['React 19', 'TypeScript', 'TonConnect', 'STON.fi / Jettons', 'Vercel API'],
    typeUk: 'Ігровий Telegram Mini App з TonConnect',
    typeEn: 'Pixel RPG Telegram Mini App + TonConnect',
    shortUk:
      'Піксельна RPG-гра всередині Telegram у форматі ретро-консолі: відкритий світ, бої, риболовля, інкубація яєць, підключення гаманця TonConnect і клейм токенів.',
    shortEn:
      'Handheld-styled pixel RPG Telegram Mini App featuring open-world exploration, turn-based battles, egg hatching, TonConnect wallet linking, and token vesting.',
    detailsUk: [
      'Власний ігровий рушій на React + TypeScript: пересування картою, діалоги з NPC, покрокові битви, інвентар і 9-кроковий навчальний курс',
      'Інтеграція TonConnect для прив’язки TON-гаманця, щоденних бонусів холдерам та серверного обліку клейму (`/api/ledger`, `/api/claim`)',
      'Повна двомовна локалізація інтерфейсу на льоту зі збереженням прогресу гравця',
    ],
    detailsEn: [
      'Custom React + TypeScript game engine with tilemap exploration, NPC quests, turn-based battles, fishing, and real-time egg hatching',
      'TonConnect wallet bridge with serverless `/api/ledger` and `/api/claim` endpoints for token vesting and holder rewards',
      'Instant runtime language switching and persistent save architecture tailored for mobile Telegram WebViews',
    ],
    links: [
      {
        labelUk: 'Відкрити Mini App ↗',
        labelEn: 'Open Live Mini App ↗',
        href: 'https://poket-jade.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'rilumi',
    cat: 'ext',
    year: '2026',
    accent: '#67e8f9',
    title: 'RILUMI — Side-Panel Workspace',
    preview: '/previews/rilumi.jpg',
    stack: ['Chrome Side Panel', 'TypeScript', 'WebGL', 'Risk Calculators'],
    typeUk: 'Розширення Chrome Side Panel + Вебдодаток',
    typeEn: 'Chrome Side-Panel Extension + Web App',
    shortUk:
      'Робоча бічна панель браузера з калькулятором ризику й розміру позиції (R:R), криптоконвертером, локальним нотатником, аудіоплеєром і AI-чатом.',
    shortEn:
      'Browser side-panel workspace packing a position & risk calculator (R:R), asset converter, auto-saved scratchpad, music deck, and AI assistant.',
    detailsUk: [
      'Position & Risk Calculator: миттєвий розрахунок цілі/стопу у $ та % і співвідношення Risk/Reward перед входом в угоду',
      'Вбудований програвач потоків (радіо, YouTube, Spotify, локальні MP3) та записник із автозбереженням',
      'Монохромний режим фокусування та захист від фішингових дрейнерів',
    ],
    detailsEn: [
      'Instant Position & Risk Calculator computing target profit, stop-loss dollar impact, and R:R ratio',
      'Built-in streaming deck (Nightride FM, YouTube, Spotify, local MP3) and persistent local scratchpad',
      'Monochrome focus filter and anti-drainer security layer',
    ],
    links: [
      {
        labelUk: 'Відкрити RILUMI ↗',
        labelEn: 'Open RILUMI ↗',
        href: 'https://vesper-mempool.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'blink',
    cat: 'ext',
    year: '2026',
    accent: '#bef264',
    title: 'BLINK VPN',
    preview: '/previews/blink.jpg',
    stack: ['JavaScript', 'Chrome Proxy API', 'Web Dashboard', 'IP Check'],
    typeUk: 'Браузерний VPN та продуктовий сайт',
    typeEn: 'Browser VPN Extension & Web Platform',
    shortUk:
      'Керування захищеним VPN-підключенням прямо в браузері зі швидкою зміною локацій та перевіркою реального IP і стану з’єднання.',
    shortEn:
      'Browser VPN interface and product platform with instant node switching and built-in real-time IP & tunnel status verification.',
    detailsUk: [
      'Підключення проксі-тунелю в один клік без встановлення важких системних драйверів',
      'Перевірка поточного IP, країни та затримки з’єднання прямо на головному екрані',
      'Продуктовий сайт із тарифами, інструкцією налаштування та кабінетом користувача',
    ],
    detailsEn: [
      'One-click encrypted browser proxy routing without OS-level bloatware',
      'Live IP address, region, and connection health inspector built into the UI',
      'Production web platform with plans, setup guides, and wallet login',
    ],
    links: [
      {
        labelUk: 'Сайт BLINK ↗',
        labelEn: 'Visit Site ↗',
        href: 'https://blinkvpn.sbs/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'bay',
    cat: 'web',
    year: '2026',
    accent: '#14b8a6',
    title: 'BayFinder — eBay Deal Parser',
    preview: '/previews/bay.jpg',
    stack: ['TypeScript', 'SerpApi', 'Vercel Serverless', 'Deal Score'],
    typeUk: 'Парсер та скоринг вигідних лотів eBay',
    typeEn: 'Live eBay Parser & Deal Scorer',
    shortUk:
      'Пошук і аналітика живих оголошень eBay через SerpApi з автоматичною оцінкою вигідності угоди (0–100) відносно медіани ринку, доставки й продавця.',
    shortEn:
      'Live eBay listing analyzer scoring items 0–100 against sample median price, shipping cost, condition, and seller feedback.',
    detailsUk: [
      'Серверний API-маршрут для запитів до регіональних доменів eBay (.com, .de, .co.uk) у реальному часі',
      'Алгоритм Deal Score, який підсвічує лоти суттєво дешевші за медіану вибірки від надійних продавців',
      'Гнучкі фільтри за рейтингом продавця, кількістю відгуків, ціновим діапазоном і збереженими товарами',
    ],
    detailsEn: [
      'Serverless proxy querying live eBay marketplaces (.com, .de, .co.uk) and normalizing listing metadata',
      'Transparent Deal Score algorithm comparing total landed cost against sample price medians and seller trust',
      'Instant filtering by min deal score, feedback %, review count, and price ceiling',
    ],
    links: [
      {
        labelUk: 'Відкрити BayFinder ↗',
        labelEn: 'Open BayFinder ↗',
        href: '/demos/ebay/index.html',
        kind: 'live',
      },
    ],
  },
  {
    id: 'nexus',
    cat: 'web',
    year: '2026',
    accent: '#f472b6',
    title: 'NEXUS / CELLS',
    preview: '/previews/nexus.jpg',
    stack: ['Next.js', 'Three.js', 'EVM / Base', 'TypeScript'],
    typeUk: '3D-платформа зі спільною пам’яттю',
    typeEn: '3D Honeycomb Shared-Memory App',
    shortUk:
      'Вебплатформа цифрового персонажа зі спільною пам’яттю на 128 комірок-стільників, тривимірною сферою та журналом станів.',
    shortEn:
      'Next.js + Three.js web platform visualizing a 128-cell collective memory sphere with cell claiming and live state inspection.',
    detailsUk: [
      'Інтерактивна 3D-структура зі 128 комірок із переглядом вмісту та власника кожного стільника',
      'Підключення EVM-гаманців та публічний реєстр записаних спогадів',
      'Багатосторінкова архітектура на Next.js (Essence, Memory, Console, Lore)',
    ],
    detailsEn: [
      'Interactive 3D honeycomb sphere rendering 128 individually inspectable memory cells',
      'Wallet integration and real-time public memory ledger',
      'Clean Next.js multi-tab interface with open source repository on GitHub',
    ],
    links: [
      {
        labelUk: 'Відкрити сайт ↗',
        labelEn: 'Live App ↗',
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
    cat: 'web',
    year: '2026',
    accent: '#f59e0b',
    title: 'INKWARD — Tattoo Studio',
    preview: '/previews/ink.jpg',
    stack: ['JavaScript', 'Editorial UI', 'Inline Admin CMS', 'UA / EN'],
    typeUk: 'Сайт тату-студії з адмін-панеллю',
    typeEn: 'Studio Website & Booking + Inline CMS',
    shortUk:
      'Сайт neo-tribal студії з фільтрованою галереєю робіт, інтерактивним гідом по зонах тіла, онлайн-записом на сеанс і вбудованим редактором контенту.',
    shortEn:
      'Editorial tattoo studio website featuring a filterable portfolio, interactive body-zone session guide, booking form, and inline admin CMS.',
    detailsUk: [
      'Калькулятор-гід по зонах тіла з орієнтовною тривалістю сеансу та рекомендаціями догляду',
      'Режим ADMIN прямо на сайті для додавання/редагування робіт без розробника',
      'Повна двомовність (UA / EN) та швидка адаптивна верстка',
    ],
    detailsEn: [
      'Interactive body-zone selector estimating session time and prep notes before booking',
      'Built-in Admin mode allowing studio staff to update gallery items and copy in place',
      'Bilingual UA / EN toggle and responsive high-contrast layout',
    ],
    links: [
      {
        labelUk: 'Відкрити сайт ↗',
        labelEn: 'Open Site ↗',
        href: '/demos/tribal/index.html',
        kind: 'live',
      },
    ],
  },
  {
    id: 'cafe',
    cat: 'web',
    year: '2026',
    accent: '#fb923c',
    title: 'KŌHI — Coffee Shop Ordering',
    preview: '/previews/cafe.jpg',
    stack: ['JavaScript', 'E-Commerce Cart', 'QR Table Order', 'UA / EN'],
    typeUk: 'Вебменю кав’ярні та онлайн-замовлення',
    typeEn: 'Coffee Bar Storefront & QR Table Checkout',
    shortUk:
      'Вебзастосунок міської кав’ярні з bento-каталогом напоїв і випічки, кастомізацією замовлення, кошиком та оплатою за номером столика.',
    shortEn:
      'Specialty coffee bar web app with customizable drink modifiers, slide-over cart, promo codes, and QR table checkout.',
    detailsUk: [
      'Фільтрація меню за категоріями та вибір молока, розміру й додатків для кожного напою',
      'Кошик зі збереженням стану, вибором номера столика або самовивозу та генерацією чека замовлення',
      'Зручна мобільна навігація під QR-меню в закладі та перемикач UA / EN',
    ],
    detailsEn: [
      'Category filters and per-drink modifiers (milk, size, extras) in a clean bento grid',
      'Persistent cart drawer supporting dine-in table numbers, pickup slots, and instant order receipts',
      'Mobile-first UX built for QR table scanning with UA / EN localization',
    ],
    links: [
      {
        labelUk: 'Відкрити сайт ↗',
        labelEn: 'Open Site ↗',
        href: '/demos/cafe/index.html',
        kind: 'live',
      },
    ],
  },
  {
    id: 'market',
    cat: 'web',
    year: '2025',
    accent: '#60a5fa',
    title: 'Roblox Item Market',
    preview: '/previews/market.jpg',
    stack: ['React', 'TypeScript', 'Search & Filters', 'Demand Stats'],
    typeUk: 'Маркетплейс ігрових предметів',
    typeEn: 'Gaming Item Marketplace',
    shortUk:
      'Каталог ігрових предметів зі швидким пошуком, фільтрацією за рідкісністю й ціною та індикаторами ринкового попиту.',
    shortEn:
      'In-game item catalog and marketplace with instant search, rarity/price filters, and demand analytics.',
    detailsUk: [
      'Миттєва фільтрація й сортування каталогу на клієнті без перезавантажень',
      'Картки предметів з оцінкою ліквідності, рідкісності та динаміки ціни',
      'Адаптивний інтерфейс на React + TypeScript, задеплоєний на Vercel',
    ],
    detailsEn: [
      'Zero-latency client filtering and multi-criteria sorting across item tiers',
      'Item cards displaying demand indicators, rarity badges, and price metrics',
      'Responsive React + TypeScript storefront hosted on Vercel',
    ],
    links: [
      {
        labelUk: 'Відкрити сайт ↗',
        labelEn: 'Live App ↗',
        href: 'https://roblox-market-weld.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'void',
    cat: 'web',
    year: '2026',
    accent: '#a3e635',
    title: 'VOID.OS — Plot Grid',
    preview: '/previews/void.jpg',
    stack: ['React', 'Canvas / WebGL', 'Web3 State', 'Activity Ledger'],
    typeUk: 'Інтерактивна карта цифрових ділянок',
    typeEn: 'Interactive Digital Plot Map & Ledger',
    shortUk:
      'Вебсистема у стилі термінала для перегляду, захоплення (claim) та кастомізації координатних ділянок на інтерактивній спіральній карті.',
    shortEn:
      'Terminal-styled spatial web app where users inspect coordinates, claim plots on an interactive spiral map, and track live ledger mutations.',
    detailsUk: [
      'Масштабована інтерактивна карта лотів із миттєвим інспектором координат і власника',
      'Публічний журнал подій (Activity Ledger), що фіксує кожну зміну стану ділянки',
      'Висококонтрастний кібер-інтерфейс з миттєвим відгуком на наведення й кліки',
    ],
    detailsEn: [
      'Zoomable interactive coordinate map with live lot inspector and ownership metadata',
      'Real-time mutation ledger logging claims, transfers, and coordinate updates',
      'Crisp terminal UI engineered for instant spatial navigation',
    ],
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

export const STACK_LIST = [
  'Python',
  'aiogram 3',
  'Telegram Mini Apps',
  'FastAPI',
  'TypeScript',
  'React 19',
  'Next.js',
  'PostgreSQL',
  'Playwright',
  'TON / Solana / EVM',
  'Chrome Extensions MV3',
  'Three.js / WebGL',
  'Windows GUI (PyInstaller)',
]

export const DICT = {
  uk: {
    docTitle: 'MYDANCHIK — Веброзробка, Telegram-боти та Автоматизація',
    avail: 'Відкритий до проєктів',
    navProjects: 'Проєкти',
    navServices: 'Що роблю',
    navContact: 'Контакти',
    navTg: 'Написати ↗',
    heroRole: 'МІША · FULL-STACK ENGINEER',
    heroTitle1: 'Вебзастосунки,',
    heroTitle2: 'Telegram-боти та',
    heroTitleAccent: 'автоматизація під ключ.',
    heroSub:
      'Збираю живі продукти без посередників: фінансові боти для ФОП (виписки 11 банків і ПРРО → Excel), платіжні TON-системи, парсери маркетплейсів, Chrome-розширення та Windows-софт.',
    btnWorks: 'Дивитися 15 кейсів',
    btnWrite: 'Telegram · @mydanchik_o ↗',
    stageHint: 'Наведи або перемикай живі прев’ю',
    metrics: [
      { v: '5+', l: 'років у розробці' },
      { v: '25+', l: 'запущених продуктів' },
      { v: '15', l: 'реальних кейсів нижче' },
    ],
    worksKicker: 'ПОРТФОЛІО · РЕАЛЬНІ ЕКРАНИ ТА КОД',
    worksHeading: 'Вибрані роботи',
    worksNote:
      'Наведи на картку або натисни, щоб відкрити повний технічний розбір і великий скріншот.',
    catAll: 'Усі роботи',
    catTg: 'Telegram Боти & Mini Apps',
    catWeb: 'Вебзастосунки',
    catExt: 'Chrome Розширення',
    catApp: 'Програми Windows',
    privateBot: 'Приватний бот замовника',
    moreBtn: 'Детальний розбір',
    cursorOpen: 'Відкрити кейс ↗',
    srvKicker: 'СПЕЦІАЛІЗАЦІЯ',
    srvHeading: 'Що саме я розробляю',
    services: [
      {
        num: '01',
        title: 'Telegram-боти та Фінанси',
        text: 'Авторозбір PDF/Excel виписок банків і чеків ПРРО у готову Книгу доходів Excel, прийом оплат у TON Mainnet, боти контролю змін і команд по групах, інтерактивні Mini Apps.',
      },
      {
        num: '02',
        title: 'Вебзастосунки та 3D-інтерфейси',
        text: 'Швидкі продуктові сайти, e-commerce вітрини з кошиком і QR-замовленням до столика, маркетплейси, адмін-панелі та живі Three.js / WebGL сцени на React і Next.js.',
      },
      {
        num: '03',
        title: 'Парсери, Chrome-розширення й ПК-софт',
        text: 'Збір і скоринг вигідних лотів з маркетплейсів (eBay, DEX), розширення Chrome (Side Panel, сканери токенів, VPN) та настільні програми під Windows на Python.',
      },
    ],
    contactKicker: 'ПРЯМИЙ КОНТАКТ',
    contactHeading: 'Є задача на розробку або автоматизацію?',
    contactText:
      'Напиши кілька рядків у Telegram — відповім особисто за 15 хвилин, запропоную архітектуру і назву точний термін та бюджет.',
    modalInside: 'Що реалізовано всередині',
    modalStack: 'Стек технологій',
    modalClose: 'Закрити',
    repoLink: 'Код портфоліо',
  },
  en: {
    docTitle: 'MYDANCHIK — Web Apps, Telegram Bots & Automation',
    avail: 'Available for projects',
    navProjects: 'Work',
    navServices: 'Capabilities',
    navContact: 'Contact',
    navTg: 'Message ↗',
    heroRole: 'MISHA · FULL-STACK ENGINEER',
    heroTitle1: 'Web applications,',
    heroTitle2: 'Telegram bots &',
    heroTitleAccent: 'turnkey automation.',
    heroSub:
      'Direct engineering without middlemen: financial & bank-statement Telegram bots (PDF/XLSX/OCR → Excel), TON billing WebApps, marketplace scrapers, Chrome extensions, and Windows software.',
    btnWorks: 'Explore 15 case studies',
    btnWrite: 'Telegram · @mydanchik_o ↗',
    stageHint: 'Hover to tilt · switch live builds',
    metrics: [
      { v: '5+', l: 'years in production' },
      { v: '25+', l: 'shipped products' },
      { v: '15', l: 'real case studies' },
    ],
    worksKicker: 'PORTFOLIO · REAL PRODUCTION SCREENS & CODE',
    worksHeading: 'Selected work',
    worksNote:
      'Hover or click any project card to inspect the full-size screenshot and architecture breakdown.',
    catAll: 'All work',
    catTg: 'Telegram Bots & Mini Apps',
    catWeb: 'Web Apps',
    catExt: 'Chrome Extensions',
    catApp: 'Windows Apps',
    privateBot: 'Private client bot',
    moreBtn: 'Full breakdown',
    cursorOpen: 'Inspect case ↗',
    srvKicker: 'CAPABILITIES',
    srvHeading: 'What I build',
    services: [
      {
        num: '01',
        title: 'Telegram Bots & FinTech',
        text: 'Automated bank-statement & POS receipt parsers generating formula-verified Excel tax books, on-chain TON Mainnet access billing, multi-group team shift bots, and Mini Apps.',
      },
      {
        num: '02',
        title: 'Web Applications & 3D UI',
        text: 'High-speed product websites, QR table-ordering storefronts, item marketplaces, inline admin panels, and real-time Three.js / WebGL experiences on React & Next.js.',
      },
      {
        num: '03',
        title: 'Parsers, Extensions & Desktop Apps',
        text: 'Marketplace scrapers & deal scorers (eBay, DEX), custom Chrome MV3 extensions (Side Panels, contract scanners, VPN), and native Windows desktop tools in Python.',
      },
    ],
    contactKicker: 'DIRECT CONTACT',
    contactHeading: 'Have a product, bot, or workflow to build?',
    contactText:
      'Send a few lines on Telegram — I reply personally within 15 minutes with a concrete technical plan, timeline, and fixed estimate.',
    modalInside: 'Engineering highlights',
    modalStack: 'Technology stack',
    modalClose: 'Close',
    repoLink: 'Portfolio source',
  },
} as const

export function getDict(lang: Lang) {
  return DICT[lang]
}
