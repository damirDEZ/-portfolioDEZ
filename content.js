/*
  =====================================================================
  КОНТЕНТ САЙТА — всё, что ты видишь на сайте, редактируется здесь.
  Меняй текст внутри кавычек, сохраняй файл и обновляй страницу.

  Языки: у текста может быть три варианта — { ru: "...", en: "...", uk: "..." }.
  Если написать просто строку "...", она будет одинаковой на всех языках
  (так удобно для имени, ссылок, названий инструментов).
  =====================================================================
*/
window.SITE = {
  // true — сверху висит плашка «Черновик» и подпись на заглушке фото.
  draft: false,

  // ---------- КТО ТЫ ----------
  name: "Damir Mamedkhanov",
  age: 18, // маленькие цифры рядом с фамилией; поменяй, когда исполнится 19
  role: {
    ru: "Technical Product Manager в Rozholos",
    en: "Technical Product Manager at Rozholos",
    uk: "Technical Product Manager у Rozholos",
  },
  location: { ru: "Висагинас, Литва", en: "Visaginas, Lithuania", uk: "Висагінас, Литва" },
  status: {   // "" — скрыть статус
    ru: "Открыт к фрилансу и сотрудничеству",
    en: "Open to freelance and collaboration",
    uk: "Відкритий до фрилансу та співпраці",
  },
  intro: {
    ru: "AI-разработчик: делаю сайты, веб-приложения и игры, монтирую видео и работаю в 3D.",
    en: "AI-powered developer: I build websites, web apps and games, edit video and work in 3D.",
    uk: "AI-розробник: створюю сайти, вебзастосунки та ігри, монтую відео й працюю в 3D.",
  },

  // Фото: положи файл в папку assets и впиши путь, например "assets/photo.jpg".
  // Пока пусто — в карточке надпись из nickname. Лучше всего вертикальное фото 3:4.
  photo: "",
  // Надпись в карточке вместо фото (пока фото нет) — идёт снизу вверх.
  nickname: "DEZIK",

  // ---------- ОБО МНЕ ----------
  about: {
    lead: {
      ru: "Превращаю идеи в работающие продукты с помощью AI.",
      en: "I turn ideas into working products with AI.",
      uk: "Перетворюю ідеї на робочі продукти за допомогою AI.",
    },
    text: {
      ru: [
        "Делаю сайты, веб-приложения и игры. Каждый день работаю с ChatGPT, Claude и Claude Code — так разрабатываю цифровые продукты и решаю задачи.",
        "Монтирую видео, делаю моушн-графику и посты для соцсетей. Работаю полностью в ArtCraft — бесплатной замене Adobe, о нём ниже.",
        "Моделирую и анимирую в Blender — в нём готовим 3D для нашей игры «Последний сигнал», кооп-хоррора на Unreal Engine 5.",
        "Открыт к фриланс-проектам, сотрудничеству и новым предложениям.",
      ],
      en: [
        "I build websites, web applications and games. I work with ChatGPT, Claude and Claude Code every day to develop digital products and solve problems.",
        "I edit video and make motion graphics and social media posts. I work fully in ArtCraft — a free alternative to Adobe, more on it below.",
        "I model and animate in Blender — we use it for the 3D in our game “Last Signal”, a co-op horror on Unreal Engine 5.",
        "Open to freelance projects, collaboration and new opportunities.",
      ],
      uk: [
        "Створюю сайти, вебзастосунки та ігри. Щодня працюю з ChatGPT, Claude і Claude Code — так розробляю цифрові продукти й розв'язую задачі.",
        "Монтую відео, роблю моушн-графіку та пости для соцмереж. Працюю повністю в ArtCraft — безкоштовній заміні Adobe, про нього нижче.",
        "Моделюю й анімую в Blender — у ньому готуємо 3D для нашої гри «Останній сигнал», кооп-хорору на Unreal Engine 5.",
        "Відкритий до фриланс-проєктів, співпраці та нових пропозицій.",
      ],
    },
    skills: {
      ru: ["Управление продуктом", "Разработка с AI-агентами", "Разработка игр", "3D в Blender", "Анимация в Blender", "Монтаж видео", "Моушн-графика", "Компьютерные сети", "Системное администрирование", "Поиск и устранение неполадок"],
      en: ["Product management", "Development with AI agents", "Game development", "3D in Blender", "Animation in Blender", "Video editing", "Motion graphics", "Computer networking", "System administration", "Troubleshooting"],
      uk: ["Управління продуктом", "Розробка з AI-агентами", "Розробка ігор", "3D у Blender", "Анімація в Blender", "Монтаж відео", "Моушн-графіка", "Комп'ютерні мережі", "Системне адміністрування", "Пошук і усунення несправностей"],
    },
    tools: ["Claude Code", "Claude", "ChatGPT", "GitHub", "ArtCraft", "FilmCraft", "EffectCraft", "PhotoCraft", "FigCraft", "GridCraft", "WordCraft", "Blender", "Unreal Engine", "Higgsfield"],

    // ArtCraft — блок с пояснением на странице «Обо мне».
    artcraft: {
      title: "ArtCraft",
      text: {
        ru: "Бесплатный набор программ для видео, фото, дизайна и документов — замена Adobe, Figma и Microsoft Office. У него открытый код: программы развивает сообщество, поэтому платить за них и оформлять подписку не нужно. Умеют то же, что привычные платные программы. Я работаю во всех:",
        en: "A free suite of apps for video, photo, design and documents — an alternative to Adobe, Figma and Microsoft Office. It's open source: the apps are built by a community, so there's nothing to pay and no subscription. They do what the familiar paid apps do. I work in all of them:",
        uk: "Безкоштовний набір програм для відео, фото, дизайну й документів — заміна Adobe, Figma та Microsoft Office. У нього відкритий код: програми розвиває спільнота, тож платити за них і оформлювати підписку не потрібно. Вміють те саме, що й звичні платні програми. Я працюю в усіх:",
      },
      // mono — две буквы на значке программы
      apps: [
        { name: "FilmCraft", mono: "Fm", does: { ru: "монтаж видео", en: "video editing", uk: "монтаж відео" }, like: "Premiere Pro" },
        { name: "EffectCraft", mono: "Ef", does: { ru: "эффекты и моушн-графика", en: "effects and motion graphics", uk: "ефекти й моушн-графіка" }, like: "After Effects" },
        { name: "PhotoCraft", mono: "Ph", does: { ru: "фото и графика", en: "photo and graphics", uk: "фото та графіка" }, like: "Photoshop" },
        { name: "FigCraft", mono: "Fg", does: { ru: "дизайн сайтов и приложений", en: "website and app design", uk: "дизайн сайтів і застосунків" }, like: "Figma" },
        { name: "GridCraft", mono: "Gr", does: { ru: "таблицы", en: "spreadsheets", uk: "таблиці" }, like: "Excel" },
        { name: "WordCraft", mono: "Wd", does: { ru: "тексты и документы", en: "texts and documents", uk: "тексти й документи" }, like: "Word" },
      ],
    },
  },

  // ---------- РАБОТЫ ----------
  // Внутри карточки «Работы» разделы: продукты, видео и фото, 3D, в разработке.
  // Пустой раздел (без items/groups) на сайте не показывается.
  works: {
    // ПРОДУКТЫ. status: "live" — работает, "done" — готово, "wip" — в работе.
    // logo — логотип (assets/media/logos/...), url — живой сайт, repo — код.
    products: {
      title: { ru: "Продукты", en: "Products", uk: "Продукти" },
      sub: {
        ru: "Мои сервисы — запущены и работают.",
        en: "My services — launched and live.",
        uk: "Мої сервіси — запущені й працюють.",
      },
      items: [
        {
          title: "GOO Fashion",
          year: "2026",
          status: "live",
          description: {
            ru: "Мой продукт — AI-стилист и конструктор образов. Один каталог вещей из сотен брендов: собираешь образ сам или с AI-стилистом, сравниваешь цены и покупаешь каждую вещь в её магазине.",
            en: "My product — an AI stylist and outfit builder. One catalogue of pieces from hundreds of brands: build a look yourself or with the AI stylist, compare prices and buy each piece in its own store.",
            uk: "Мій продукт — AI-стиліст і конструктор образів. Один каталог речей із сотень брендів: збираєш образ сам або з AI-стилістом, порівнюєш ціни й купуєш кожну річ у її магазині.",
          },
          tags: [{ ru: "AI-стилист", en: "AI stylist", uk: "AI-стиліст" }, "E-commerce"],
          url: "https://goo-fashion.com",
          logo: "assets/media/logos/goo.png",
        },
        {
          title: "Rozholos",
          year: "2026",
          status: "live",
          description: {
            ru: "Мониторинг Telegram-каналов, новостных сайтов и YouTube-эфиров для Украины: сводит шум в сюжеты и показывает, что о вас говорят и как это восприняли люди. Веду продукт как Technical Product Manager.",
            en: "Monitoring of Telegram channels, news sites and YouTube streams for Ukraine: it turns the noise into stories and shows what is said about you and how people took it. I lead the product as Technical Product Manager.",
            uk: "Моніторинг Telegram-каналів, новинних сайтів і YouTube-ефірів для України: зводить шум у сюжети й показує, що про вас кажуть і як це сприйняли люди. Веду продукт як Technical Product Manager.",
          },
          tags: ["AI", "Telegram", { ru: "Аналитика", en: "Analytics", uk: "Аналітика" }],
          url: "https://rozholos.com",
          logo: "assets/media/logos/rozholos.png",
          icon: "assets/media/logos/rozholos-icon.png", // иконка-«приложение» на главной (без неё — логотип на белом)
        },
      ],
    },

    // ВИДЕО И ФОТО — группы роликов и картинок.
    // Ролик: файл assets/media/video/ИМЯ.mp4 + обложка assets/media/poster/ИМЯ.jpg → video: "ИМЯ".
    // tall: true — вертикальный ролик 9:16.
    // Картинки: файлы assets/media/img/ИМЯ.jpg → photos: ["ИМЯ", ...]. layout: "posts" — посты 4:5 в ряд.
    media: {
      title: { ru: "Видео и фото", en: "Video & photo", uk: "Відео та фото" },
      sub: {
        ru: "Промо-ролики, посты и анимация для GOO. Всё делаю в ArtCraft.",
        en: "Promo videos, posts and animation for GOO. All made in ArtCraft.",
        uk: "Промо-ролики, пости та анімація для GOO. Усе роблю в ArtCraft.",
      },
      groups: [
        {
          title: { ru: "GOO Fashion — промо", en: "GOO Fashion — promo", uk: "GOO Fashion — промо" },
          meta: { ru: "4 ролика · 9:16", en: "4 videos · 9:16", uk: "4 ролики · 9:16" },
          text: {
            ru: "Вертикальные ролики для соцсетей: каталог, AI-стилист, образы на каждый сезон и разбор образа.",
            en: "Vertical videos for social media: the catalogue, the AI stylist, looks for every season and a style breakdown.",
            uk: "Вертикальні ролики для соцмереж: каталог, AI-стиліст, образи на кожен сезон і розбір образу.",
          },
          videos: [
            { video: "goo-fashion", title: "Your style. All in one place", time: "0:19", tall: true },
            { video: "goo-stylist", title: "Ask the AI stylist", time: "0:29", tall: true },
            { video: "goo-looks", title: "A look for every season", time: "0:23", tall: true },
            { video: "goo-breakdown", title: "Style breakdown", time: "0:10", tall: true },
          ],
        },
        {
          title: { ru: "GOO Fashion — посты", en: "GOO Fashion — posts", uk: "GOO Fashion — пости" },
          meta: { ru: "карусель · 4:5", en: "carousel · 4:5", uk: "карусель · 4:5" },
          text: {
            ru: "Карусель «Test your taste»: готовый образ, а дальше выбор A или B по каждой вещи — подписчики пишут свою комбинацию в комментариях.",
            en: "The “Test your taste” carousel: a finished look, then an A-or-B choice for each piece — followers comment their combo.",
            uk: "Карусель «Test your taste»: готовий образ, а далі вибір A чи B для кожної речі — підписники пишуть свою комбінацію в коментарях.",
          },
          photos: ["goo-post-1", "goo-post-2", "goo-post-3", "goo-post-4"],
          layout: "posts",
        },
        {
          title: { ru: "Анимация", en: "Animation", uk: "Анімація" },
          meta: "0:04",
          text: {
            ru: "Смайлик без ручных ключей: всю сцену — движения, тайминг и звук — собирает скрипт.",
            en: "A smiley with no hand-set keyframes: a script builds the whole scene — motion, timing and sound.",
            uk: "Смайлик без ручних ключів: усю сцену — рухи, таймінг і звук — збирає скрипт.",
          },
          videos: [{ video: "smiley", title: { ru: "Смайлик", en: "Smiley", uk: "Смайлик" }, time: "0:04" }],
        },
      ],
    },

    // 3D — модели. Картинка: assets/media/3d/ИМЯ.jpg → image: "assets/media/3d/ИМЯ.jpg".
    models: {
      title: { ru: "3D и анимация в Blender", en: "3D & animation in Blender", uk: "3D та анімація в Blender" },
      sub: {
        ru: "Моделирую и анимирую в Blender. Здесь — предметы для нашей игры, собранные без готовых моделей.",
        en: "I model and animate in Blender. Here are props for our game, built without stock models.",
        uk: "Моделюю й анімую в Blender. Тут — предмети для нашої гри, зібрані без готових моделей.",
      },
      // image: файл assets/media/3d/ИМЯ.jpg (4:3)
      items: [
        {
          title: { ru: "Полевой планшет", en: "Field tablet", uk: "Польовий планшет" },
          text: {
            ru: "Защищённый корпус, резиновые углы, физические кнопки и сканер отпечатка.",
            en: "Rugged shell, rubber corners, physical keys and a fingerprint pad.",
            uk: "Захищений корпус, гумові кути, фізичні кнопки й сканер відбитка.",
          },
          image: "tablet",
        },
        {
          title: { ru: "Рация", en: "Radio", uk: "Рація" },
          text: {
            ru: "Светящийся экран частот, клавиатура, кнопка PTT и антенна.",
            en: "Glowing frequency display, keypad, PTT button and antenna.",
            uk: "Екран частот, що світиться, клавіатура, кнопка PTT і антена.",
          },
          image: "radio",
        },
        {
          title: { ru: "Видеокамера", en: "Camcorder", uk: "Відеокамера" },
          text: {
            ru: "Камера в духе 90-х: ею игроки снимают всё, что видят на станции.",
            en: "A 90s-style camcorder: players film everything they see on the station.",
            uk: "Камера в дусі 90-х: нею гравці знімають усе, що бачать на станції.",
          },
          image: "videocamera",
        },
        {
          title: { ru: "Фонарик", en: "Flashlight", uk: "Ліхтарик" },
          text: {
            ru: "Тяжёлый фонарь с широкой линзой — главный свет в тёмных коридорах.",
            en: "A heavy torch with a wide lens — the main light in dark corridors.",
            uk: "Важкий ліхтар із широкою лінзою — головне світло в темних коридорах.",
          },
          image: "flashlight",
        },
      ],
    },

    // В РАЗРАБОТКЕ — незаконченные проекты. note — подпись мелким шрифтом.
    dev: {
      title: { ru: "В разработке", en: "In development", uk: "У розробці" },
      sub: {
        ru: "Над этим работаю прямо сейчас.",
        en: "What I'm working on right now.",
        uk: "Над цим працюю просто зараз.",
      },
      items: [
        {
          title: { ru: "Последний сигнал", en: "Last Signal", uk: "Останній сигнал" },
          note: { ru: "хоррор-игра · Unreal\u00a0Engine\u00a05", en: "horror game · Unreal\u00a0Engine\u00a05", uk: "хорор-гра · Unreal\u00a0Engine\u00a05" },
          description: {
            ru: "Разрабатываю свою хоррор-игру на Unreal Engine 5: кооп от первого лица на загадочной космической станции. Кадры — из свежей сборки.",
            en: "I'm developing my own horror game on Unreal Engine 5: first-person co-op on a mysterious space station. Shots from the latest build.",
            uk: "Розробляю свою хорор-гру на Unreal Engine 5: кооп від першої особи на загадковій космічній станції. Кадри — зі свіжої збірки.",
          },
          tags: ["Unreal Engine 5", "Blender", "Claude Code"],
          photos: ["game-corridor", "game-suit", "game-tablet", "game-radio"],
          layout: "shots", // первый кадр крупно, остальные в ряд
          url: "",
        },
        {
          title: "Ping",
          note: { ru: "мессенджер", en: "messenger", uk: "месенджер" },
          description: {
            ru: "Своя альтернатива Discord и TeamSpeak для общения. Уже есть макеты лендинга и регистрации, мобильная версия, темы оформления и прототип на Rust.",
            en: "My own alternative to Discord and TeamSpeak. So far: landing and sign-up mockups, a mobile version, themes and a Rust prototype.",
            uk: "Власна альтернатива Discord і TeamSpeak для спілкування. Вже є макети лендингу й реєстрації, мобільна версія, теми оформлення та прототип на Rust.",
          },
          tags: ["Rust", "Claude Code"],
          photos: [],
          url: "",
        },
      ],
    },
  },

  // ---------- ОПЫТ ----------
  // points — список достижений (необязательно).
  experience: [
    {
      period: { ru: "Октябрь 2026 — сейчас", en: "October 2026 — present", uk: "Жовтень 2026 — дотепер" },
      role: "Technical Product Manager",
      place: { ru: "Rozholos · Украина", en: "Rozholos · Ukraine", uk: "Rozholos · Україна" },
      text: {
        ru: "Rozholos — AI-платформа мониторинга медиа для Украины. Отслеживает Telegram-каналы, новостные сайты, комментарии и соцсети и показывает публичным людям и их командам, что о них говорят, как реагируют люди и что набирает обороты.",
        en: "Rozholos is an AI-powered media monitoring platform for Ukraine. It tracks Telegram channels, news sites, comments and social media, and shows public figures and their teams what is being said about them, how people react and what is gaining momentum.",
        uk: "Rozholos — AI-платформа моніторингу медіа для України. Відстежує Telegram-канали, новинні сайти, коментарі та соцмережі й показує публічним людям та їхнім командам, що про них кажуть, як реагують люди і що набирає обертів.",
      },
      points: {
        ru: [
          "Веду разработку аналитических функций от начала до конца — от требований и макетов до релиза и проверки в продакшене.",
          "Управляю командой AI-агентов для разработки: планирую роадмап, разбиваю работу на задачи, проверяю и выкатываю изменения.",
          "Улучшаю качество данных: выявление скоординированных сетей, разделение похожих сущностей, сопоставление данных из разных источников.",
          "Строю автоматическую проверку — health-checks и ночные прогоны тестов, — чтобы каждый релиз проверялся в продакшене без ручного QA.",
        ],
        en: [
          "Leading development of analytics features end to end — from requirements and mockups to release and verification in production.",
          "Managing a team of AI coding agents: planning the roadmap, breaking work into tasks, reviewing and shipping changes.",
          "Improving data quality: detection of coordinated networks, entity disambiguation, cross-source matching.",
          "Building automated verification — health checks and nightly test runs — so every release is checked in production without manual QA.",
        ],
        uk: [
          "Веду розробку аналітичних функцій від початку до кінця — від вимог і макетів до релізу та перевірки в продакшені.",
          "Керую командою AI-агентів для розробки: планую роадмап, розбиваю роботу на задачі, перевіряю та викочую зміни.",
          "Покращую якість даних: виявлення скоординованих мереж, розрізнення схожих сутностей, зіставлення даних із різних джерел.",
          "Будую автоматичну перевірку — health-checks і нічні прогони тестів, — щоб кожен реліз перевірявся в продакшені без ручного QA.",
        ],
      },
    },
  ],

  // ---------- КОНТАКТЫ ----------
  contacts: {
    note: {
      ru: "Открыт к фриланс-проектам, сотрудничеству и новым предложениям.",
      en: "Open to freelance projects, collaboration and new opportunities.",
      uk: "Відкритий до фриланс-проєктів, співпраці та нових пропозицій.",
    },
    email: "damirnikola5@gmail.com",
    links: [
      { label: "LinkedIn", text: "Damir Mamedkhanov", url: "https://www.linkedin.com/in/damir-mamedkhanov-405a41451/" },
      { label: "Telegram", text: "@Dasifor", url: "https://t.me/Dasifor" },
      { label: "GitHub", text: "damirDEZ", url: "https://github.com/damirDEZ" },
    ],
  },
};
