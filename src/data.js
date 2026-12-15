import {
  Brain,
  ChatCircleDots,
  CirclesThreePlus,
  ImageSquare,
  Sparkle,
  Target,
  UsersThree,
  VideoCamera,
} from "@phosphor-icons/react";

/* ================================================================ data */

/* Кінематографічний проїзд «хаос → система».
   Чотири кліпи склеєні кадр-у-кадр: останній кадр кліпу N дорівнює
   першому кадру кліпу N+1, тому кожен грає один раз і завмирає на
   останньому кадрі — перехід між стадіями непомітний. */
/* Один суцільний проїзд «хаос → система»: чотири кадри склеєні в
   один файл, тому сцен більше немає — є єдиний рух, який веде скрол. */
export const hero = {
  poster: "/assets/journey/hero.jpg",
  // landscape screens get the full frame; portrait phones get a native
  // centre crop instead of an upscaled slice of the 16:9 take
  media: {
    wide: { video: "/assets/journey/hero-wide.mp4", poster: "/assets/journey/hero.jpg" },
    tall: { video: "/assets/journey/hero-tall.mp4", poster: "/assets/journey/hero-tall.jpg" },
  },
  eyebrow: "AI-СИСТЕМИ ДЛЯ БІЗНЕСУ · КИЇВ × ЦЮРИХ",
  lines: ["Ваш бізнес уже", "готовий до AI."],
  promise: "Побудуємо систему.",
  lede: "AI-агенти, які відповідають клієнтам, і автоматизація, яка прибирає ручну роботу. Починаємо з одного процесу, що з’їдає найбільше часу.",
  stages: [
    ["Хаос", "Заявки в чатах, Excel і ручні переноси між системами."],
    ["Маршрут", "Знаходимо процес, що коштує найдорожче, і рахуємо ефект."],
    ["Система", "Агенти й автоматизація працюють щодня — без ручного контролю."],
  ],
  // real numbers from published cases — nothing aggregated or estimated
  proof: [
    ["539", "задач під контролем — операційна система агенції", "/cases/operatsiina-systema-kreatyvnoi-ahentsii"],
    ["500+", "AI-відео на місяць — Content Factory", "/cases/content-factory-ai-video"],
    ["12+", "активних проєктів веде один AI-рекрутер", "/cases/ai-rekruter-dlia-ahentsii"],
  ],
};

// figures published on the case pages — keep in sync with CaseDetail results
export const proof = [
  ["539", "задач під контролем в операційній системі агенції"],
  ["45 с", "на звіт замість 4 хвилин вручну"],
  ["12+", "активних проєктів веде один AI-рекрутер"],
  ["500+", "AI-відео на місяць у Content Factory"],
];

export const answers = [
  {
    index: "01",
    title: "Підтримка й продажі",
    copy: "Агент відповідає на звернення й передає менеджеру тільки складні випадки.",
    art: "/assets/capability-orb.png",
  },
  {
    index: "02",
    title: "Операційна рутина",
    copy: "Документи, узгодження й перенесення даних ідуть без участі людини.",
    tone: "is-accent",
    art: "/assets/capability-system.png",
  },
  {
    index: "03",
    title: "Знання компанії",
    copy: "Одне місце для пошуку замість десяти папок і трьох чатів.",
    art: "/assets/hero-glass.png",
  },
  {
    index: "04",
    title: "Рішення на даних",
    copy: "Рішення на цифрах, а не на відчуттях на нараді.",
    art: "/assets/delivery-wave-crop.png",
  },
];

export const caseItems = [
  {
    index: "01",
    slug: "operatsiina-systema-kreatyvnoi-ahentsii",
    kicker: "ОПЕРАЦІЙНА АВТОМАТИЗАЦІЯ",
    title: "Конвеєр замість таблиць",
    metric: "539",
    metricLabel: "задач під контролем",
    image: "/assets/case-industrial.png",
    seoTitle: "Операційна система для креативної агенції на ClickUp | AI Insider",
    seoDescription:
      "Кейс операційної системи для креативної агенції: 539 задач під контролем у ClickUp і n8n, звіт за 45 с замість 4 хв, 0 втрат при переносі.",
  },
  {
    index: "02",
    slug: "ai-rekruter-dlia-ahentsii",
    kicker: "AI-АГЕНТ · РЕКРУТИНГ",
    title: "Рекрутер, який веде кандидата до тестового",
    metric: "12+",
    metricLabel: "активних проєктів в одному агенті",
    image: "/assets/cases/ai-recruiter-demo-poster.webp",
    seoTitle: "AI-рекрутер для агенції: Telegram-бот — кейс | AI Insider",
    seoDescription:
      "Кейс AI-рекрутера в Telegram: створення вакансій, кваліфікація кандидатів, розсилка, shortlist, тестові завдання й контроль дедлайнів.",
    published: "2026-08-21",
    updated: "2026-09-24",
    video: {
      name: "AI-рекрутер у Telegram — демонстрація робочої системи",
      description:
        "64-секундна демонстрація AI-рекрутера: налаштування вакансії, критерії відбору, розсилка, shortlist, тестові завдання та зведення результатів.",
      thumbnail: "/assets/cases/ai-recruiter-demo-poster.webp",
      contentUrl: "/assets/cases/ai-recruiter-demo.mp4",
      uploadDate: "2026-09-03T10:00:00+02:00",
      duration: "PT1M5S",
    },
  },
  {
    index: "03",
    slug: "content-factory-ai-video",
    kicker: "CONTENT FACTORY · AI-ВІДЕО",
    title: "Контент-завод без знімальної зміни",
    metric: "500+",
    metricLabel: "відео на місяць",
    image: "/assets/studio/influencers.jpg",
    seoTitle: "AI-відео для брендів: Content Factory, 500+ роликів | AI Insider",
    seoDescription:
      "Content Factory: 500+ AI-відео на місяць, адаптація на 10+ мов, вартість креативу на 80% нижча. Reels, UGC і реклама без нової зйомки.",
  },
];

export const modules = [
  {
    id: "agents",
    hue: "#4fe3ff",
    visual: "chat",
    tab: "AI-агенти",
    icon: ChatCircleDots,
    kicker: "AI-АГЕНТИ",
    title: "Відповідають клієнтам замість оператора",
    copy: "Агент приймає звернення в чаті або по телефону, відповідає на типові питання й оформлює заявку. Складне питання передає менеджеру разом з історією розмови. Говорить українською, англійською та німецькою.",
    metrics: [
      ["68%", "звернень без оператора"],
      ["−42 с", "до першої відповіді"],
      ["24/7", "робота без змін"],
    ],
    flow: [
      "Чат і телефон",
      "Пам’ятає контекст",
      "Передає менеджеру",
      "Пише в CRM",
    ],
  },
  {
    id: "automation",
    hue: "#8b5cff",
    visual: "flow",
    tab: "Автоматизація",
    icon: CirclesThreePlus,
    kicker: "АВТОМАТИЗАЦІЯ",
    title: "Прибираємо ручне перенесення даних",
    copy: "Заявка з сайту сама потрапляє в CRM. Документ формується без копіпасту. Керівник бачить статус, не питаючи в чаті. Ми з’єднуємо системи, між якими зараз ходять люди.",
    metrics: [
      ["41%", "нижча вартість операції"],
      ["3.4×", "швидший процес"],
      ["0", "копіпасту між вікнами"],
    ],
    flow: ["З’єднуємо системи", "Документи", "Узгодження", "Перевірка помилок"],
  },
  {
    id: "custom",
    hue: "#2b4bff",
    visual: "graph",
    tab: "Власний AI",
    icon: Brain,
    kicker: "ВЛАСНИЙ AI",
    title: "Пошук по ваших документах і базах",
    copy: "Співробітник питає звичайною мовою, система шукає відповідь у ваших договорах, інструкціях і таблицях і показує, звідки її взяла. Дані не виходять за межі вашого сервера.",
    metrics: [
      ["96%", "точність відповідей"],
      ["1", "місце, де шукати"],
      ["100%", "дані лишаються у вас"],
    ],
    flow: [
      "Пошук по документах",
      "Помічник у роботі",
      "Прогнози",
      "Ваш сервер",
    ],
  },
  {
    id: "strategy",
    hue: "#5ff0c8",
    visual: "roadmap",
    tab: "AI-стратегія",
    icon: Target,
    kicker: "AI-СТРАТЕГІЯ",
    title: "Рахуємо, що автоматизувати першим",
    copy: "Дивимось на ваші процеси й рахуємо, де автоматизація окупиться швидше. Потім збираємо прототип на реальних даних, щоб перевірити розрахунок до великих витрат.",
    metrics: [
      ["2–3", "тижні до прототипу"],
      ["1", "план із цінами й строками"],
      ["до старту", "рахуємо окупність"],
    ],
    flow: [
      "Аудит процесів",
      "Пріоритети",
      "Розрахунок окупності",
      "План запуску",
    ],
  },
];

/* Справжні екрани застосунку зі /public/assets/sweezy/ — WebP, 750px
   по ширині, із запасом під retina для 272px макета телефона. */
export const sweezyScreens = [
  {
    id: "home",
    src: "/assets/sweezy/home.webp",
    tab: "Головна",
    title: "Твій шлях у Швейцарії",
    note: "Сім кроків із прогресом і планом на сьогодні.",
  },
  {
    id: "guides",
    src: "/assets/sweezy/guides.webp",
    tab: "Довідник",
    title: "Знайди потрібну відповідь",
    note: "Гайди, інструменти та чек-листи з пошуком і фільтрами.",
  },
  {
    id: "tools",
    src: "/assets/sweezy/tools.webp",
    tab: "Інструменти",
    title: "Обери завдання",
    note: "Кар'єрний хаб, готовність документів, німецька щодня.",
  },
  {
    id: "career",
    src: "/assets/sweezy/career.webp",
    tab: "Робота",
    title: "Знайди роботу, яка тобі підходить",
    note: "AI Match, збережені вакансії та трекер заявок.",
  },
];

export const studio = [
  {
    id: "influencers",
    video: "/assets/studio/influencers.mp4",
    poster: "/assets/studio/influencers.jpg",
    hue: "#4fe3ff",
    icon: UsersThree,
    title: "AI-інфлюенсери",
    sub: "Віртуальні амбасадори бренду",
    metric: "3M+",
    metricLabel: "переглядів",
    handle: "@brand.ai",
    screenKicker: "ЖИВИЙ ЕФІР",
    screenTitle: "Персонаж, який ніколи не втомлюється",
    screenNote: "Один образ — усі майданчики й усі мови.",
    stats: [
      ["Залучення", "+340%"],
      ["Дописів/міс", "500+"],
      ["Вартість", "−80%"],
    ],
  },
  {
    id: "video",
    video: "/assets/studio/video.mp4",
    poster: "/assets/studio/video.jpg",
    hue: "#8b5cff",
    icon: VideoCamera,
    title: "AI-відео",
    sub: "Ролики без знімальної групи",
    metric: "500+",
    metricLabel: "відео/міс",
    handle: "@brand.reels",
    screenKicker: "РЕНДЕР 04 / 12",
    screenTitle: "Від брифу до готового ролика",
    screenNote: "Сценарій, озвучка, монтаж і субтитри — за годину.",
    stats: [
      ["Час на ролик", "−94%"],
      ["Мов озвучки", "10+"],
      ["Форматів", "6"],
    ],
  },
  {
    id: "ugc",
    video: "/assets/studio/ugc.mp4",
    poster: "/assets/studio/ugc.jpg",
    hue: "#2b4bff",
    icon: Sparkle,
    title: "UGC-реклама",
    sub: "Креативи, що масштабуються",
    metric: "−80%",
    metricLabel: "вартість креативу",
    handle: "@brand.ugc",
    screenKicker: "ВАРІАНТ B · ТЕСТ",
    screenTitle: "Сотня версій одного офера",
    screenNote: "Ротація гіпотез без нової зйомки щотижня.",
    stats: [
      ["Гіпотез/тиждень", "40+"],
      ["CPA", "−37%"],
      ["Час на партію", "1 день"],
    ],
  },
  {
    id: "creative",
    video: null,
    poster: "/assets/studio/creative.webp",
    hue: "#5ff0c8",
    icon: ImageSquare,
    title: "Креативна студія",
    sub: "Банери й пости без дизайнера",
    metric: "100+",
    metricLabel: "креативів/міс",
    handle: "@brand.studio",
    screenKicker: "ПАРТІЯ 07",
    screenTitle: "Уся сітка форматів за один прогін",
    screenNote: "Айдентика тримається сама — без правок від руки.",
    stats: [
      ["Форматів", "24"],
      ["Правок", "−70%"],
      ["Узгодження", "1 крок"],
    ],
  },
  {
    id: "product-shampoo",
    video: "/assets/studio/product-shampoo.mp4",
    poster: "/assets/studio/product-shampoo.webp",
    hue: "#4fe3ff",
    icon: ImageSquare,
    title: "Product CGI",
    sub: "Предметні ролики без павільйону",
    metric: "1:1",
    metricLabel: "формат",
    handle: "@brand.product",
    screenKicker: "PRODUCT FILM · 04 С",
    screenTitle: "Продукт, який неможливо пропустити",
    screenNote: "Контрастна предметна сцена для beauty та e-commerce кампаній.",
    stats: [
      ["Формат", "1:1"],
      ["Хронометраж", "4 с"],
      ["Аудіо", "без звуку"],
    ],
  },
  {
    id: "beauty-spf",
    video: "/assets/studio/beauty-spf.mp4",
    poster: "/assets/studio/beauty-spf.webp",
    hue: "#a9c8ff",
    icon: VideoCamera,
    title: "Beauty-рілси",
    sub: "Нативний product storytelling",
    metric: "9:16",
    metricLabel: "social first",
    handle: "@brand.beauty",
    screenKicker: "BEAUTY REEL · 08 С",
    screenTitle: "Продукт у природному контексті",
    screenNote:
      "Вертикальна історія для Reels, Shorts і TikTok без зайвого шуму.",
    stats: [
      ["Формат", "9:16"],
      ["Хронометраж", "8 с"],
      ["Категорія", "beauty"],
    ],
  },
  {
    id: "interior-entryway",
    video: "/assets/studio/interior-entryway.mp4",
    poster: "/assets/studio/interior-entryway.webp",
    hue: "#8b5cff",
    icon: VideoCamera,
    title: "Інтер’єрні рілси",
    sub: "Простір, світло й деталі в русі",
    metric: "37 с",
    metricLabel: "story reel",
    handle: "@brand.interior",
    screenKicker: "INTERIOR STORY · 37 С",
    screenTitle: "Дизайн-простір як жива історія",
    screenNote:
      "Спокійний монтаж для архітектури, девелопменту й декор-брендів.",
    stats: [
      ["Формат", "9:16"],
      ["Хронометраж", "37 с"],
      ["Категорія", "interior"],
    ],
  },
  {
    id: "interior-apartment",
    video: "/assets/studio/interior-apartment.mp4",
    poster: "/assets/studio/interior-apartment.webp",
    hue: "#2b4bff",
    icon: VideoCamera,
    title: "Lifestyle spaces",
    sub: "Атмосферні ролики для нерухомості",
    metric: "7 с",
    metricLabel: "short form",
    handle: "@brand.space",
    screenKicker: "SPACE REEL · 07 С",
    screenTitle: "Атмосфера, яка продає простір",
    screenNote:
      "Мінімалістичний короткий формат для Pinterest, Reels і каталогів.",
    stats: [
      ["Формат", "9:16"],
      ["Хронометраж", "7 с"],
      ["Категорія", "lifestyle"],
    ],
  },
];

export const values = [
  {
    index: "01",
    label: "ЧІТКІСТЬ",
    title: "Знаєте, що буде далі",
    copy: "У кожного етапу є дата, результат і людина, яка за нього відповідає. Ви завжди знаєте, на чому стоїмо.",
    tone: "is-paper",
  },
  {
    index: "02",
    label: "ШВИДКІСТЬ",
    title: "Прототип за 2–3 тижні",
    copy: "Перший робочий прототип працює на ваших даних уже через два-три тижні.",
    tone: "is-accent",
  },
  {
    index: "03",
    label: "КОНТРОЛЬ",
    title: "Дані лишаються вашими",
    copy: "Система стоїть на вашому сервері або у вашому хмарному акаунті. Ми не тримаємо ваші дані в себе.",
    tone: "is-cobalt",
  },
  {
    index: "04",
    label: "ЕФЕКТ",
    title: "Цифри, а не демо",
    copy: "Рахуємо ефект до старту й перевіряємо після запуску. Якщо не спрацювало, кажемо про це прямо.",
    tone: "is-sky",
  },
];

export const method = [
  [
    "01",
    "Розкажіть ситуацію",
    "Що у вас за процеси, де зараз найбільше ручної роботи й що болить сильніше за все.",
    "тиждень 1",
  ],
  [
    "02",
    "Отримайте маршрут",
    "Показуємо, що автоматизувати першим, скільки це коштує і за скільки окупиться.",
    "тижні 2–3",
  ],
  [
    "03",
    "Запускайте систему",
    "Під’єднуємо до ваших систем, навчаємо команду й лишаємось на підтримці.",
    "тижні 4–8",
  ],
];

export const faqItems = [
  {
    q: "Скільки часу до першого результату?",
    a: "Перший робочий прототип — 2–3 тижні. Він працює на ваших реальних даних, тому вже на цьому етапі видно ефект і вартість масштабування.",
  },
  {
    q: "Де зберігаються наші дані?",
    a: "У вашому контурі: власний хмарний акаунт, приватний хостинг або on-premise. Ми проєктуємо систему так, щоб чутливі дані не залишали вашу інфраструктуру.",
  },
  {
    q: "Ми не маємо технічної команди. Це проблема?",
    a: "Ні. Ми беремо на себе архітектуру, розробку та інтеграцію, навчаємо вашу команду й залишаємо документацію та зрозумілі процеси підтримки.",
  },
  {
    q: "Скільки це коштує?",
    a: "AI Sprint — від CHF 15 000. Власна AI-система — від CHF 75 000. Точна цифра залежить від обсягу інтеграцій і рівня невизначеності; ми називаємо її після першої розмови.",
  },
  {
    q: "Що, якщо AI не дасть результату?",
    a: "Тому ми й починаємо зі спринту. Він коштує менше, ніж помилка на повному впровадженні, і завершується чесною відповіддю: масштабувати, переробити чи зупинитись.",
  },
];

export const navLinks = [
  ["/services", "Послуги"],
  ["/cases", "Кейси"],
  ["/insights", "Insights"],
  ["/studio", "AI-контент"],
  ["/about", "Про нас"],
];

/* ------------------------------------------------ homepage signature */

// Lit word by word on scroll; `keys` turn cyan. Proof comes from published cases.
export const manifesto = {
  eyebrow: "ЯК МИ ДУМАЄМО",
  text: "Ми не продаємо AI заради AI. Ми знаходимо процес, який щодня з’їдає години команди, будуємо систему, що робить рутину сама, і лишаємо людині рішення, де потрібна відповідальність.",
  keys: ["процес,", "рутину", "людині"],
  proof: [
    ["539", "задач під контролем"],
    ["0", "втрат при передачі"],
    ["45 с", "на звіт замість 4 хв"],
  ],
};

// Simplified versions of the systems we build. Node kinds:
// trigger · ai · rule · sys · human (human = the decision stays with a person).
export const xrayProcesses = [
  {
    id: "leads",
    label: "Заявки з сайту",
    nodes: [
      ["Форма на сайті", "trigger"],
      ["Перевірка даних", "rule"],
      ["Пошук дубля в CRM", "sys"],
      ["Оцінка ліда", "ai"],
      ["Угода в CRM", "sys"],
      ["Менеджер у Telegram", "human"],
    ],
    branch: { from: 1, node: ["Черга на перевірку", "human"] },
    system: [
      "Нормалізує контакти й відсіює спам",
      "Не створює дублів у CRM",
      "Оцінює пріоритет за бюджетом і джерелом",
      "Ставить задачу з дедлайном",
    ],
    human: [
      "Дзвонить клієнту з готовим контекстом",
      "Розбирає заявки без контактів",
    ],
    link: ["/solutions/crm-automation", "Автоматизація CRM"],
  },
  {
    id: "calls",
    label: "Вхідні дзвінки",
    nodes: [
      ["Дзвінок клієнта", "trigger"],
      ["Голосовий асистент", "ai"],
      ["Тема і терміновість", "ai"],
      ["Типове питання?", "rule"],
      ["Відповідь і запис", "sys"],
      ["Картка в CRM", "sys"],
    ],
    branch: { from: 3, node: ["Менеджер з транскриптом", "human"] },
    system: [
      "Відповідає вночі й у вихідні",
      "Записує на зустріч у вільне вікно",
      "Транскрибує й класифікує кожен дзвінок",
    ],
    human: [
      "Скарги, переговори й нестандартні запити",
      "Кожен, хто попросив «з’єднайте з людиною»",
    ],
    link: ["/solutions/ai-inbound-call-automation", "AI-обробка дзвінків"],
  },
  {
    id: "recruit",
    label: "Рекрутинг",
    nodes: [
      ["Нова вакансія", "trigger"],
      ["Розсилка кандидатам", "sys"],
      ["Кваліфікація в Telegram", "ai"],
      ["Shortlist за критеріями", "rule"],
      ["Тестове й дедлайн", "sys"],
      ["Рекрутер", "human"],
    ],
    branch: { from: 2, node: ["Сумнівна відповідь", "human"] },
    system: [
      "Пам’ятає критерії кожної вакансії",
      "Ставить уточнення й фіксує відповіді",
      "Видає тестове й нагадує про дедлайн",
    ],
    human: [
      "Інтерв’ю й фінальне рішення",
      "Кандидати, де сигналів недостатньо",
    ],
    link: ["/cases/ai-rekruter-dlia-ahentsii", "Кейс AI-рекрутера"],
  },
  {
    id: "content",
    label: "AI-контент",
    nodes: [
      ["Бриф бренду", "trigger"],
      ["Сценарій і хук", "ai"],
      ["Генерація відео", "ai"],
      ["Перевірка бренду", "human"],
      ["Адаптація мовами", "ai"],
      ["Черга публікацій", "sys"],
    ],
    branch: null,
    system: [
      "Пише варіанти сценаріїв під формат",
      "Генерує й монтує ролики",
      "Адаптує під 10+ мов без нової зйомки",
    ],
    human: ["Затверджує кожен ролик перед публікацією"],
    link: ["/studio", "AI-контент студія"],
  },
  {
    id: "report",
    label: "Щотижневий звіт",
    nodes: [
      ["Понеділок, 09:00", "trigger"],
      ["Дані з CRM і таблиць", "sys"],
      ["Розрахунок метрик", "rule"],
      ["Що змінилося і чому", "ai"],
      ["Звіт у Telegram", "sys"],
      ["Керівник", "human"],
    ],
    branch: null,
    system: [
      "Збирає цифри з усіх систем",
      "Рахує маржу, SLA і завантаження",
      "Пише короткий висновок",
    ],
    human: ["Ухвалює рішення за звітом"],
    link: [
      "/cases/operatsiina-systema-kreatyvnoi-ahentsii",
      "Кейс операційної системи",
    ],
  },
];

export const xrayKinds = {
  trigger: "ПОДІЯ",
  ai: "AI",
  rule: "ПРАВИЛО",
  sys: "СИСТЕМА",
  human: "ЛЮДИНА",
};

// Homepage case index: one stage per published case. Every fact below is
// already published on the matching case page.
export const caseShowcase = {
  "operatsiina-systema-kreatyvnoi-ahentsii": {
    scene: "image",
    image: "/assets/case-industrial.png",
    stages: ["Вхід", "Production", "QA", "Фінанси"],
    facts: [
      ["539", "задач під контролем"],
      ["0", "втрат при передачі"],
      ["45 с", "звіт замість 4 хв"],
    ],
    stack: ["ClickUp", "n8n", "Google Sheets", "Telegram"],
    built: [
      "ClickUp — єдине джерело правди для статусів, QA, ревізій і відповідальності",
      "n8n синхронізує задачі, переносить файли, контролює SLA й фіксує помилки",
      "Google Sheets рахує собівартість, виплати й маржу в момент закриття задачі",
    ],
  },
  "ai-rekruter-dlia-ahentsii": {
    scene: "phone",
    image: "/assets/cases/ai-recruiter-demo-v2-poster.jpg",
    stages: ["Вакансія", "Відбір", "Контакт", "Тестове"],
    facts: [
      ["12+", "активних проєктів"],
      ["10/11", "здали тестове в демо"],
      ["9–11", "днів планового запуску"],
    ],
    stack: ["Telegram", "AI-агент", "CRM"],
    built: [
      "Керування вакансіями через чат без участі розробника",
      "Адаптивна кваліфікація, shortlist і коректна відмова",
      "Автоматична видача тестового, дедлайн, нагадування й передача рекрутеру",
    ],
  },
  "content-factory-ai-video": {
    scene: "video",
    image: "/assets/studio/influencers.jpg",
    video: "/assets/studio/influencers.mp4",
    stages: ["Бриф", "AI-виробництво", "Локалізація", "Публікація"],
    facts: [
      ["500+", "відео на місяць"],
      ["10+", "мов адаптації"],
      ["−80%", "вартість креативу"],
    ],
    stack: ["AI-відео", "Голос", "Монтаж"],
    built: [
      "Єдина бібліотека героїв, продуктів, сцен і перевірених форматів",
      "AI-відео, UGC-подача, AI-інфлюенсери та продуктові креативи в одному потоці",
      "Локалізація й адаптація переможних концептів без повторної зйомки",
    ],
  },
};

// What each part of the team does — from the published office roles and
// services. People join `teamMembers` only with real names the user confirms.
export const teamDisciplines = [
  {
    id: "strategy",
    title: "Стратегія й аудит процесів",
    city: "Цюрих",
    copy: "Розбираємо, як процес працює зараз, рахуємо ціну ручної роботи й вирішуємо, що автоматизувати першим. Ведемо проєкт з боку клієнта від першої розмови до запуску.",
    tools: ["Карта процесу", "Розрахунок ефекту", "Воркшоп"],
  },
  {
    id: "automation",
    title: "Інженерія автоматизації",
    city: "Київ",
    copy: "Будуємо workflow в n8n, інтеграції з CRM, таблицями й API, тести на дублі й помилки, моніторинг і інструкції відновлення.",
    tools: ["n8n", "API", "PostgreSQL", "Docker"],
  },
  {
    id: "ai",
    title: "AI-агенти й дані",
    city: "Київ",
    copy: "Агенти, пошук по документах компанії, класифікація й витяг даних — завжди з перевірками й людиною там, де потрібна відповідальність.",
    tools: ["LLM", "RAG", "Векторні бази", "Тестові набори"],
  },
  {
    id: "studio",
    title: "AI-контент студія",
    city: "Київ × Цюрих",
    copy: "AI-відео, UGC-реклама, AI-інфлюенсери й локалізація для брендів — від брифу до черги публікацій.",
    tools: ["AI-відео", "Голос", "Монтаж", "Локалізація"],
  },
];

// Add real people only: { name, role, city, photo, linkedin }.
export const teamMembers = [];

export const projectTeam = [
  ["Стратег", "Веде розмову, фіксує процес і ефект, який будемо вимірювати."],
  ["Інженер", "Будує workflow та інтеграції, пише тести на дублі й помилки."],
  ["AI-спеціаліст", "Підключає моделі там, де правил недостатньо, і перевіряє їх на ваших прикладах."],
  ["Власник з вашого боку", "Людина, яка отримує сповіщення про збій і ухвалює рішення."],
];

/* Описи (alt) і розміри смислових зображень. Ключ — шлях у /public.
   Декоративні кадри мають alt: "" навмисно: поруч уже є заголовок або підпис.
   width/height — природні розміри файлу; у всіх місцях, де їх використовують,
   CSS сам задає width/height 100% + object-fit, тож вигляд не змінюється. */
export const imageMeta = {
  "/assets/sweezy/home.webp": {
    alt: "Екран «Головна» у застосунку Sweezy: «Твій шлях у Швейцарії», прогрес 0 з 7 кроків і план на сьогодні",
    width: 750,
    height: 1630,
  },
  "/assets/sweezy/guides.webp": {
    alt: "Екран «Довідник» у застосунку Sweezy: пошук, фільтри та картки гайдів про життя у Швейцарії",
    width: 750,
    height: 1630,
  },
  "/assets/sweezy/tools.webp": {
    alt: "Екран «Інструменти» у застосунку Sweezy: Кар’єрний хаб, готовність документів, німецька щодня",
    width: 750,
    height: 1630,
  },
  "/assets/sweezy/career.webp": {
    alt: "Екран «Робота» у застосунку Sweezy: AI Match, збережені вакансії та трекер заявок",
    width: 750,
    height: 1630,
  },
  "/assets/cases/ai-recruiter-demo-v2-poster.jpg": {
    alt: "Екран блокування смартфона зі сповіщеннями Telegram від кандидатів і заголовком «Хто відповість кожному?»",
    width: 720,
    height: 1280,
  },
  "/assets/cases/ai-recruiter-demo-poster.webp": {
    alt: "",
    width: 640,
    height: 1310,
  },
  "/assets/studio/influencers.jpg": {
    alt: "Кадр ролика AI-інфлюенсера: жінка в білому халаті з патчами під очима показує упаковку, внизу субтитри",
    width: 576,
    height: 1024,
  },
  "/assets/studio/video.jpg": {
    alt: "Кадр AI-відео: вигляд зверху на заросле подвір’я перед цегляним будинком",
    width: 576,
    height: 1036,
  },
  "/assets/studio/ugc.jpg": {
    alt: "Кадр UGC-реклами: сіра туба крему з написом rhode, знята під кутом на бежевому тлі",
    width: 576,
    height: 1024,
  },
  "/assets/studio/creative.webp": {
    alt: "Креатив студії: чорний флакон із піпеткою на кам’яному п’єдесталі в диму біля скляної панелі",
    width: 900,
    height: 1600,
  },
  "/assets/studio/product-shampoo.webp": {
    alt: "Кадр Product CGI: чорна туба шампуню серед чорних кульок, чорно-біла предметна сцена",
    width: 720,
    height: 720,
  },
  "/assets/studio/beauty-spf.webp": {
    alt: "Кадр beauty-рілса: відбиток флакона сонцезахисного спрею SPF 50 на мокрому піску, на нього набігає хвиля",
    width: 720,
    height: 1280,
  },
  "/assets/studio/interior-entryway.webp": {
    alt: "Кадр інтер’єрного рілса: вітальня з рифленою стіною, телевізором, круглим дерев’яним столиком і сходами",
    width: 720,
    height: 1280,
  },
  "/assets/studio/interior-apartment.webp": {
    alt: "Кадр рілса про простір: мінімалістична вітальня в бежевих тонах з обіднім столом і стільцями",
    width: 720,
    height: 1280,
  },
  "/assets/case-industrial.png": { alt: "", width: 1672, height: 941 },
  "/assets/case-retail.jpg": { alt: "", width: 1672, height: 941 },
  "/assets/editorial-insights.webp": { alt: "", width: 1920, height: 1080 },
};

/* Props для <img>: alt + width/height. Невідомий файл — порожній alt без розмірів. */
export function imgProps(src) {
  const meta = imageMeta[src];
  return meta
    ? { alt: meta.alt, width: meta.width, height: meta.height }
    : { alt: "" };
}

/* Для зображень, що вже мають заголовок або підпис поруч: alt порожній, розміри є. */
export function decorativeImgProps(src) {
  const meta = imageMeta[src];
  return meta
    ? { alt: "", width: meta.width, height: meta.height }
    : { alt: "" };
}
