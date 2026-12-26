/*
  Loyihalar. Yangi loyiha uchun bitta obyektni nusxalab, matnlarini almashtiring.
  cover:   { src, width, height, logo } — logo: true bo'lsa, rasm kesilmaydi
  github / demo: havola bo'lmasa, "" qoldiring (tugma chiqmaydi)
  screenshots: bo'sh ro'yxat bo'lsa, skrinshotlar bo'limi chiqmaydi
*/
window.DX = window.DX || {};

DX.projects = [
  {
    id: "uquv",
    name: "UQUV",
    year: "2026",
    subtitle: { uz: "Zamonaviy ta’lim platformasi", en: "Modern Education Platform", ru: "Современная образовательная платформа" },
    summary: {
      uz: "Dasturlashni o‘zbek tilida o‘rgatadigan platforma: kurslar, guruhlar, kod yozib yechiladigan masalalar va musobaqalar bitta joyda.",
      en: "A platform for learning programming in Uzbek, with courses, cohorts, coding problems and contests in one place.",
      ru: "Платформа для изучения программирования на узбекском языке: курсы, группы, задачи с кодом и соревнования в одном месте.",
    },
    cover: { src: "assets/img/uquv-logo.webp", width: 900, height: 259, logo: true },
    tech: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Next.js", "WebSocket", "Gemini API", "Docker"],
    github: "",
    demo: "",
    features: {
      uz: [
        "Modul, dars, test va sertifikatlardan iborat kurslar",
        "Muhokama kanallari bor o‘quv guruhlari",
        "Test holatlari bilan tekshiriladigan masalalar, musobaqalar va reyting",
        "Yozilgan kodga Gemini API orqali izoh",
        "Bo‘lim va amal darajasida boshqariladigan rollar va ruxsatlar",
        "Telegram orqali kirish va bildirishnomalar",
      ],
      en: [
        "Courses made of modules, lessons, quizzes and certificates",
        "Study cohorts with their own discussion channels",
        "Problems checked against test cases, contests and a leaderboard",
        "Feedback on submitted code through the Gemini API",
        "Roles and permissions controlled per section and per action",
        "Sign-in and notifications through Telegram",
      ],
      ru: [
        "Курсы из модулей, уроков, тестов и сертификатов",
        "Учебные группы с собственными каналами обсуждения",
        "Задачи с проверкой на тестах, соревнования и рейтинг",
        "Комментарии к отправленному коду через Gemini API",
        "Роли и права доступа на уровне раздела и действия",
        "Вход и уведомления через Telegram",
      ],
    },
    architecture: [
      { name: "Next.js", role: { uz: "Foydalanuvchi interfeysi", en: "User interface", ru: "Пользовательский интерфейс" } },
      { name: "Nginx", role: { uz: "So‘rovlarni yo‘naltirish", en: "Request routing", ru: "Маршрутизация запросов" } },
      { name: "Django, DRF, Channels", role: { uz: "REST API va WebSocket", en: "REST API and WebSocket", ru: "REST API и WebSocket" } },
      { name: "PostgreSQL, Redis", role: { uz: "Ma’lumotlar, kesh va sessiyalar", en: "Data, cache and sessions", ru: "Данные, кэш и сессии" } },
    ],
    screenshots: [],
  },
  {
    id: "blundex",
    name: "Blundex",
    year: "2026",
    subtitle: { uz: "Shaxmat tahlili va o‘rganish platformasi", en: "Chess Analysis & Learning Platform", ru: "Платформа для анализа и изучения шахмат" },
    summary: {
      uz: "Chess.com’dagi o‘yinlarni Stockfish bilan telefonning o‘zida tahlil qiladigan va har bir xatoni oddiy so‘z bilan tushuntiradigan Android ilova.",
      en: "An Android app that analyses your chess.com games with Stockfish on the phone itself and explains every mistake in plain words.",
      ru: "Android-приложение, которое анализирует партии с chess.com движком Stockfish прямо на телефоне и объясняет каждую ошибку простыми словами.",
    },
    cover: { src: "assets/img/blundex-cover.webp", width: 1000, height: 964, logo: false },
    tech: ["Flutter", "Dart", "Stockfish", "SQLite", "Riverpod"],
    github: "https://github.com/Diyorbek-tech/Blundex",
    demo: "",
    features: {
      uz: [
        "Xato sababini so‘z bilan yozadi: himoyasiz figura, vilka, o‘tkazib yuborilgan mat",
        "Debyut, mittelshpil va endshpil uchun alohida xulosa",
        "Xatodan oldingi holatga qaytib, kompyuterga qarshi davom ettirish",
        "O‘z xatolaringizdan tuzilgan va takrorlanadigan masalalar",
        "O‘zbek, rus va ingliz tillaridagi interfeys",
      ],
      en: [
        "Puts the reason for a mistake into words: a hanging piece, a fork, a missed mate",
        "Separate summaries for the opening, middlegame and endgame",
        "Go back to the position before a mistake and play on against the computer",
        "Repeating puzzles built from your own mistakes",
        "Interface in Uzbek, Russian and English",
      ],
      ru: [
        "Объясняет причину ошибки словами: незащищённая фигура, вилка, пропущенный мат",
        "Отдельные выводы по дебюту, миттельшпилю и эндшпилю",
        "Возврат к позиции до ошибки и продолжение игры против компьютера",
        "Повторяющиеся задачи, составленные из ваших собственных ошибок",
        "Интерфейс на узбекском, русском и английском языках",
      ],
    },
    architecture: [
      { name: "chess.com", role: { uz: "O‘yinlar manbasi", en: "Source of games", ru: "Источник партий" } },
      { name: "Flutter, Riverpod", role: { uz: "Interfeys va holat", en: "Interface and state", ru: "Интерфейс и состояние" } },
      { name: "Stockfish", role: { uz: "Telefondagi tahlil", en: "On-device analysis", ru: "Анализ на устройстве" } },
      { name: "SQLite", role: { uz: "O‘yinlar va tahlillar bazasi", en: "Games and analysis storage", ru: "Хранение партий и анализа" } },
    ],
    screenshots: [
      {
        src: "assets/img/blundex-analysis.webp", width: 1400, height: 732,
        alt: { uz: "Blundex: yurish tahlili, aniqlik va baho grafigi", en: "Blundex: move analysis, accuracy and evaluation graph", ru: "Blundex: анализ хода, точность и график оценки" },
      },
      {
        src: "assets/img/blundex-practice.webp", width: 1400, height: 732,
        alt: { uz: "Blundex: xatolardan masala, kompyuterga qarshi o‘yin va statistika", en: "Blundex: puzzle from a mistake, game against the computer and statistics", ru: "Blundex: задача из ошибки, игра с компьютером и статистика" },
      },
    ],
  },
];
