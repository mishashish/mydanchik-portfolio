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
}

export type ProjectItem = {
  id: string
  cat: ProjectCategory
  title: string
  preview: string
  techUk: string
  techEn: string
  descUk: string
  descEn: string
  links: ProjectLink[]
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fop-bot',
    cat: 'bots',
    title: 'FOP Finance & Tax Bot',
    preview: '/previews/fop-bot.jpg',
    techUk: 'Telegram-боти · Фінанси ФОП · Monobank / Privat / NovaPay / ПРРО',
    techEn: 'Telegram Bot · FOP Finance & Tax · Monobank / Privat / NovaPay / OCR',
    descUk:
      'Фінансовий бот-бухгалтер для ФОП: парсить PDF/Excel виписки банків і чеки ПРРО, відділяє власні перекази, додає комісії еквайрингу, рахує ЄП 5%, ліміт 3 групи та формує Книгу доходів.',
    descEn:
      'Automated accounting & tax Telegram bot: parses PDF/XLSX bank statements and POS receipts, excludes own-account transfers, restores acquiring fees, tracks tax limits, and generates Excel ledgers.',
    links: [
      { labelUk: 'Інтерактивне демо ↗', labelEn: 'Interactive demo ↗', href: '/demos/buh/index.html' },
    ],
  },
  {
    id: 'konsol',
    cat: 'app',
    title: 'Konsol',
    preview: '/previews/konsol.jpg',
    techUk: 'Програми · Python · DirectInput · Windows',
    techEn: 'Desktop App · Python · DirectInput · Windows',
    descUk:
      'Десктопна Windows-програма для будь-яких USB-геймпадів: емуляція Xbox 360, DualShock 4 або клавіатури й миші з живою перевіркою кнопок, перепризначенням та автозапуском у треї.',
    descEn:
      'Windows desktop utility for USB gamepads: emulates Xbox 360, DualShock 4, or keyboard & mouse with live button tester, custom remapping, and system tray autostart.',
    links: [
      { labelUk: 'GitHub ↗', labelEn: 'GitHub ↗', href: 'https://github.com/mishashish/konsol' },
    ],
  },
  {
    id: 'ton-bot',
    cat: 'bots',
    title: 'TON Billing & Private Club Bot',
    preview: '/previews/ton-bot.jpg',
    techUk: 'Telegram-боти · TON / USDT Білінг · Telegram Mini App',
    techEn: 'Telegram Bot · TON / USDT Billing · Telegram Mini App',
    descUk:
      'Платіжний бот і Mini App для закритих каналів: генерує інвойси з Memo, перевіряє оплату в блокчейні TON у реальному часі, видає одноразові інвайти й контролює термін підписки.',
    descEn:
      'Subscription billing bot & Mini App for private communities: generates memo invoices, verifies on-chain TON transfers in real time, issues single-use invite links, and manages expiry.',
    links: [
      { labelUk: 'Інтерактивне демо ↗', labelEn: 'Interactive demo ↗', href: '/demos/bot/index.html' },
      { labelUk: 'TON WebApp ↗', labelEn: 'TON WebApp ↗', href: '/demos/pay/index.html?to=UQBx7k9mF4vault&amount_ton=15&amount_nanoton=15000000000&text=INV-8492-PRO&tier=gold&usd=79' },
    ],
  },
  {
    id: 'blink',
    cat: 'ext',
    title: 'BLINK VPN',
    preview: '/previews/blink.jpg',
    techUk: 'Розширення · Вебінтерфейс захищеного VPN',
    techEn: 'Extension · Web VPN Control Interface',
    descUk:
      'Керування захищеним VPN-тунелем, вибір серверів та миттєва перевірка IP і стану з’єднання прямо в браузері.',
    descEn:
      'Browser VPN control panel with instant server switching and real-time IP & connection protection status.',
    links: [
      { labelUk: 'Відкрити сайт ↗', labelEn: 'Visit site ↗', href: 'https://blinkvpn.sbs/' },
    ],
  },
  {
    id: 'ops-bot',
    cat: 'bots',
    title: 'Team Shifts & Support CRM Bot',
    preview: '/previews/ops-bot.jpg',
    techUk: 'Telegram-боти · aiogram + SQLAlchemy · Зміни та SLA-підтримка',
    techEn: 'Telegram Bot · aiogram + SQLAlchemy · Shift Roster & SLA CRM',
    descUk:
      'Операційний бот для команд: автоматичні переклички змін за часовими поясами, ескалація відсутності, черга SLA-тікетів підтримки та звіти для адмінів.',
    descEn:
      'Team operations & CRM bot: automated group shift attendance checks across timezones, absence alerts, SLA customer ticket routing, and shift digests.',
    links: [
      { labelUk: 'Інтерактивне демо ↗', labelEn: 'Interactive demo ↗', href: '/demos/support/index.html' },
    ],
  },
  {
    id: 'yuzu',
    cat: 'web',
    title: 'Yuzuha 3D Terminal',
    preview: '/previews/yuzu.jpg',
    techUk: 'Веб · Three.js · 3D VRM · React',
    techEn: 'Web · Three.js · 3D VRM · React',
    descUk:
      'Інтерактивна 3D-сцена в реальному часі з анімованим VRM-персонажем, телеметрією та панеллю керування.',
    descEn:
      'Real-time interactive 3D terminal featuring an animated VRM character, telemetry widgets, and camera controls.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: 'https://yuzuha-simulator.vercel.app/' },
      { labelUk: 'GitHub ↗', labelEn: 'GitHub ↗', href: 'https://github.com/mishashish/yuzu-3d-terminal' },
    ],
  },
  {
    id: 'robin',
    cat: 'ext',
    title: 'ROBIN Crypto Terminal',
    preview: '/previews/robin.jpg',
    techUk: 'Розширення · Chrome · Аудит смартконтрактів Solana / EVM',
    techEn: 'Extension · Chrome · Solana / EVM Token Security Audit',
    descUk:
      'Криптотермінал у браузері: anti-rug перевірка токенів і ліквідності, трекер гаманця, бейджі контрактів у X/Twitter та демо-торгівля.',
    descEn:
      'Chrome crypto terminal with deep Solana/EVM anti-rug token audit, wallet tracker, in-feed X/Twitter badges, and paper trading.',
    links: [],
  },
  {
    id: 'rilumi',
    cat: 'ext',
    title: 'RILUMI Workspace',
    preview: '/previews/rilumi.jpg',
    techUk: 'Розширення · Chrome Side Panel · Фінансові калькулятори та AI',
    techEn: 'Extension · Chrome Side Panel · Risk Calculators & AI',
    descUk:
      'Бічна панель браузера з калькулятором ризику й розміру позиції (R:R), конвертером активів, музичним плеєром і режимом фокусування.',
    descEn:
      'Browser side-panel workspace featuring a position & risk calculator (R:R), crypto converter, streaming deck, and focus mode.',
    links: [],
  },
  {
    id: 'bay',
    cat: 'web',
    title: 'BayFinder eBay Analytics',
    preview: '/previews/bay.jpg',
    techUk: 'Веб · Парсинг eBay · SerpApi · Deal Score',
    techEn: 'Web · eBay Parser · SerpApi · Deal Analytics',
    descUk:
      'Живий пошук та аналітика лотів eBay через SerpApi з автоматичним розрахунком вигідності угоди, доставки й рейтингу продавця.',
    descEn:
      'Live eBay listing parser powered by SerpApi with automated deal scoring across price median, shipping cost, and seller trust.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: '/demos/ebay/index.html' },
    ],
  },
  {
    id: 'ink',
    cat: 'web',
    title: 'INKWARD Studio',
    preview: '/previews/ink.jpg',
    techUk: 'Веб · Neo-Tribal студія · Онлайн-запис',
    techEn: 'Web · Neo-Tribal Studio · Session Booking',
    descUk:
      'Атмосферний сайт тату-студії з галереєю робіт, інтерактивною картою зон тіла, журналом та онлайн-записом на сеанс.',
    descEn:
      'Cinematic neo-tribal tattoo studio website with portfolio gallery, body-zone selector, journal, and session booking.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: '/demos/tribal/index.html' },
    ],
  },
  {
    id: 'cafe',
    cat: 'web',
    title: 'KŌHI Coffee',
    preview: '/previews/cafe.jpg',
    techUk: 'Веб · E-Commerce · Замовлення до столика',
    techEn: 'Web · E-Commerce · QR Table Ordering',
    descUk:
      'Вебзастосунок міської кав’ярні з інтерактивним bento-меню, кошиком та швидкою оплатою замовлення до столика.',
    descEn:
      'Specialty coffee shop web app with interactive bento menu, cart drawer, and instant QR table ordering.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: '/demos/cafe/index.html' },
    ],
  },
  {
    id: 'market',
    cat: 'web',
    title: 'Roblox Market',
    preview: '/previews/market.jpg',
    techUk: 'Веб · Маркетплейс · Аналітика попиту',
    techEn: 'Web · Item Marketplace · Demand Analytics',
    descUk:
      'Каталог ігрових предметів зі швидкою фільтрацією, відстеженням цін та аналізом ринкового попиту.',
    descEn:
      'Gaming item marketplace with instant search filters, price tracking, and real-time demand analytics.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: 'https://roblox-market-weld.vercel.app/' },
    ],
  },
  {
    id: 'void',
    cat: 'web',
    title: 'VOID.OS',
    preview: '/previews/void.jpg',
    techUk: 'Веб · React · Web3 · Інтерактивна карта ділянок',
    techEn: 'Web · React · Web3 · Interactive Plot Ledger',
    descUk:
      'Інтерактивна координатна карта цифрових ділянок із бронюванням комірок та публічним журналом змін.',
    descEn:
      'Interactive coordinate grid of digital plots with live cell claiming and an on-chain style activity ledger.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: 'https://ashy-gamma-42.vercel.app/' },
    ],
  },
  {
    id: 'nexus',
    cat: 'web',
    title: 'NEXUS / CELLS',
    preview: '/previews/nexus.jpg',
    techUk: 'Веб · Next.js · 3D Honeycomb · Спільна пам’ять',
    techEn: 'Web · Next.js · 3D Honeycomb · Shared Memory',
    descUk:
      'Вебплатформа цифрового персонажа зі спільною пам’яттю зі 128 комірок та інтерактивною 3D-структурою.',
    descEn:
      'Shared digital entity platform backed by a 128-cell collective memory matrix and interactive 3D honeycomb.',
    links: [
      { labelUk: 'Відкрити ↗', labelEn: 'Live demo ↗', href: 'https://nexus-nine-wine-41.vercel.app/' },
      { labelUk: 'GitHub ↗', labelEn: 'GitHub ↗', href: 'https://github.com/mishashish/nexus' },
    ],
  },
]

export const STACK_ITEMS = [
  'React',
  'TypeScript',
  'Next.js',
  'Python',
  'aiogram 3',
  'Telegram Bot API',
  'FastAPI',
  'PostgreSQL',
  'Playwright',
  'TON / Web3',
  'Chrome Extensions',
]

export const DICT = {
  uk: {
    docTitle: 'MYDANCHIK — Веброзробка, Telegram-боти та автоматизація',
    menu: 'Меню',
    navWorks: 'Проєкти',
    navServices: 'Послуги',
    navContact: 'Контакти',
    navCta: 'Зв’язатися',
    specialty: 'Веб, Фінанс-боти та автоматизація · Україна',
    openStatus: 'Відкритий до проєктів',
    writeTg: 'Написати в Telegram',
    closeMenu: 'Згорнути ↑',
    heroTitleBefore: 'Я Міша, ',
    heroMark: 'MYDANCHIK',
    heroTitleAfter: 'Веброзробка, боти та автоматизація під ключ.',
    heroLead:
      'Без роздутих команд і нескінченних погоджень. Створюю вебзастосунки, фінансових і платіжних Telegram-ботів, парсери та браузерні розширення — там, де важливий робочий результат.',
    expYears: 'років досвіду',
    expProjects: 'реалізованих проєктів',
    heroWorks: 'Дивитися роботи',
    showcaseBadge: 'Інтерактивні білди',
    worksKicker: 'Портфоліо · Живі білди та боти',
    worksTitle: 'Вибрані роботи',
    catAll: 'Усі',
    catBots: 'TG Боти & Фінанси',
    catWeb: 'Веб',
    catExt: 'Розширення',
    catApp: 'Програми',
    viewLens: 'Стрічка',
    viewGrid: 'Сітка',
    btnOverview: 'Огляд',
    cursorView: 'Дивитися проєкт →',
    servicesKicker: 'Послуги',
    servicesTitle: 'Що я роблю',
    services: [
      {
        title: 'Telegram-боти та Фінанси',
        desc: 'Фінансовий облік ФОП (парсинг виписок банків і ПРРО), крипто-білінг у TON/USDT, Mini Apps, CRM-підтримка та боти контролю змін на aiogram.',
      },
      {
        title: 'Вебзастосунки та Сайти',
        desc: 'Швидкі лендінги, інтернет-магазини, інтерактивні 3D-сцени та аналітичні панелі керування на React, Next.js і TypeScript.',
      },
      {
        title: 'Парсери, Розширення й Софт',
        desc: 'Збір даних із маркетплейсів з антибаном, браузерні розширення Chrome (Popup, Side Panel) і настільні утиліти під Windows на Python.',
      },
    ],
    faqTitle: 'Часті питання.',
    faqs: [
      {
        q: 'Яких Telegram-ботів ви розробляєте?',
        a: 'Від фінансових ботів для ФОП (авторозбір PDF/Excel виписок Monobank, PrivatBank, NovaPay, розрахунок податків і генерація таблиць) до платіжних ботів із TON/USDT, Mini Apps, CRM-підтримки та обліку змін команди.',
      },
      {
        q: 'Як швидко стартує робота і які терміни?',
        a: 'Фіксуємо ТЗ у день звернення. Невеликі боти, парсери й лендінги займають 2–5 днів, комплексні вебпродукти, Mini Apps та розширення — від 1–2 тижнів із проміжними демо.',
      },
      {
        q: 'Що я отримаю після завершення проєкту?',
        a: 'Задеплоєний на сервер робочий продукт, чистий вихідний код у Git-репозиторії, інструкцію з адміністрування та подальшу технічну підтримку.',
      },
      {
        q: 'Як почати співпрацю?',
        a: 'Напишіть у Telegram @mydanchik_o кілька речень про задачу або скиньте референс — швидко оціню бюджет, терміни та запропоную архітектуру.',
      },
    ],
    pixelHint: 'Клікни або проведи курсором — інтерактивні пікселі',
    contactKicker: 'Контакти',
    contactTitle: 'Є задача чи ідея?',
    contactDesc:
      'Напишіть кілька рядків у Telegram — обговоримо деталі, оцінимо терміни й зберемо робочий інструмент під ваш бізнес.',
    repoLink: 'Код портфоліо',
    footerTag: 'Веброзробка · Telegram-боти · Автоматизація',
    modalClose: 'Закрити ✕',
  },
  en: {
    docTitle: 'MYDANCHIK — Web Development, Telegram Bots & Automation',
    menu: 'Menu',
    navWorks: 'Work',
    navServices: 'Services',
    navContact: 'Contact',
    navCta: 'Get in touch',
    specialty: 'Web, Finance Bots & Automation · Ukraine',
    openStatus: 'Available for projects',
    writeTg: 'Message on Telegram',
    closeMenu: 'Collapse ↑',
    heroTitleBefore: 'I’m Misha, aka ',
    heroMark: 'MYDANCHIK',
    heroTitleAfter: 'End-to-end web apps, bots & automation.',
    heroLead:
      'No bloated teams, no endless approvals. I build web apps, financial & payment Telegram bots, marketplace parsers, and Chrome extensions — focused on shipping products that work.',
    expYears: 'years of experience',
    expProjects: 'shipped projects',
    heroWorks: 'View selected work',
    showcaseBadge: 'Interactive builds',
    worksKicker: 'Portfolio · Live Builds & Bots',
    worksTitle: 'Selected work',
    catAll: 'All',
    catBots: 'TG Bots & Finance',
    catWeb: 'Web',
    catExt: 'Extensions',
    catApp: 'Desktop Apps',
    viewLens: 'Stream',
    viewGrid: 'Grid',
    btnOverview: 'Overview',
    cursorView: 'View project →',
    servicesKicker: 'Services',
    servicesTitle: 'What I do',
    services: [
      {
        title: 'Telegram Bots & Finance',
        desc: 'Automated bank-statement & tax bots (PDF/XLSX/OCR → Excel ledger), TON/USDT crypto billing, Telegram Mini Apps, SLA support CRM, and team shift bots on aiogram.',
      },
      {
        title: 'Web Apps & Websites',
        desc: 'High-converting landing pages, storefronts, interactive 3D experiences, and data dashboards built with React, Next.js, and TypeScript.',
      },
      {
        title: 'Parsers, Extensions & Tools',
        desc: 'Resilient marketplace scrapers with anti-ban & API export, custom Chrome extensions (Popup, Side Panel), and Windows desktop apps in Python.',
      },
    ],
    faqTitle: 'A few answers.',
    faqs: [
      {
        q: 'What kind of Telegram bots do you build?',
        a: 'Everything from financial & tax accounting bots (parsing bank PDFs/XLSX, OCR receipts, fee calculation, Excel export) to TON/USDT subscription billing, Telegram Mini Apps, support ticketing CRMs, and shift attendance trackers.',
      },
      {
        q: 'How fast can we start and what’s the turnaround?',
        a: 'We lock the scope on day one. Compact bots, parsers, and landing pages ship in 2–5 days; full web apps, Mini Apps, and extensions take 1–2+ weeks with live progress demos.',
      },
      {
        q: 'What deliverables do we receive?',
        a: 'A deployed production-ready build on your server/cloud, clean Git repository, concise admin documentation, and post-launch support.',
      },
      {
        q: 'How do we start?',
        a: 'Send a short brief or reference to @mydanchik_o on Telegram — I’ll reply with a clear timeline, estimate, and technical approach.',
      },
    ],
    pixelHint: 'Click or drag across — interactive pixel pile',
    contactKicker: 'Contact',
    contactTitle: 'Have a project in mind?',
    contactDesc:
      'Send a few lines on Telegram — we’ll align on the scope, lock the timeline, and ship a working tool for your business.',
    repoLink: 'Portfolio source',
    footerTag: 'Web Development · Telegram Bots · Automation',
    modalClose: 'Close ✕',
  },
} as const

export function getDict(lang: Lang) {
  return DICT[lang]
}
