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
  // Пока пусто — стоит чёрно-белая картинка-заглушка. Лучше всего вертикальное фото 3:4.
  photo: "",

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
        "Монтирую видео и делаю моушн-графику. Полностью сижу на ArtCraft — это те же программы Adobe, только бесплатные и с открытым кодом: FilmCraft вместо Premiere Pro, EffectCraft вместо After Effects. Умею работать во всех программах пакета.",
        "Умею работать в Blender — в нём готовим 3D для нашей игры «Последний сигнал», кооп-хоррора на Unreal Engine 5.",
        "Открыт к фриланс-проектам, сотрудничеству и новым предложениям.",
      ],
      en: [
        "I build websites, web applications and games. I work with ChatGPT, Claude and Claude Code every day to develop digital products and solve problems.",
        "I edit video and make motion graphics. I'm fully on ArtCraft — the same kind of apps as Adobe, only free and open source: FilmCraft instead of Premiere Pro, EffectCraft instead of After Effects. I can work in every app of the suite.",
        "I can work in Blender — we use it for the 3D in our game “Last Signal”, a co-op horror on Unreal Engine 5.",
        "Open to freelance projects, collaboration and new opportunities.",
      ],
      uk: [
        "Створюю сайти, вебзастосунки та ігри. Щодня працюю з ChatGPT, Claude і Claude Code — так розробляю цифрові продукти й розв'язую задачі.",
        "Монтую відео та роблю моушн-графіку. Повністю сиджу на ArtCraft — це ті самі програми Adobe, тільки безкоштовні та з відкритим кодом: FilmCraft замість Premiere Pro, EffectCraft замість After Effects. Вмію працювати в усіх програмах пакета.",
        "Вмію працювати в Blender — у ньому готуємо 3D для нашої гри «Останній сигнал», кооп-хорору на Unreal Engine 5.",
        "Відкритий до фриланс-проєктів, співпраці та нових пропозицій.",
      ],
    },
    skills: {
      ru: ["Управление продуктом", "Разработка с AI-агентами", "Разработка игр", "3D в Blender", "Монтаж видео", "Моушн-графика", "Компьютерные сети", "Системное администрирование", "Поиск и устранение неполадок"],
      en: ["Product management", "Development with AI agents", "Game development", "3D in Blender", "Video editing", "Motion graphics", "Computer networking", "System administration", "Troubleshooting"],
      uk: ["Управління продуктом", "Розробка з AI-агентами", "Розробка ігор", "3D у Blender", "Монтаж відео", "Моушн-графіка", "Комп'ютерні мережі", "Системне адміністрування", "Пошук і усунення несправностей"],
    },
    tools: ["Claude Code", "Claude", "ChatGPT", "GitHub", "ArtCraft", "FilmCraft", "EffectCraft", "Blender", "Unreal Engine", "Higgsfield"],
  },

  // ---------- РАБОТЫ ----------
  // Внутри карточки «Работы» три раздела: продукты, видео и фото, в разработке.
  works: {
    // ПРОДУКТЫ — сайты и сервисы.
    // status: "live" — работает, "done" — готово, "wip" — в работе.
    // url — живой сайт, repo — код. Пустая строка — кнопка не показывается.
    // image — скриншот (assets/media/sites/...). Пусто — рисуется макет сайта.
    products: {
      title: { ru: "Продукты", en: "Products", uk: "Продукти" },
      sub: {
        ru: "Сайты и сервисы, которые веду и делаю.",
        en: "Websites and services I lead and build.",
        uk: "Сайти та сервіси, які веду й роблю.",
      },
      items: [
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
          repo: "",
          image: "assets/media/sites/rozholos.jpg",
        },
        {
          title: "GOO Fashion",
          year: "2026",
          status: "live",
          description: {
            ru: "AI-стилист и конструктор образов: один каталог вещей из многих магазинов. Собираешь образ сам или с AI-стилистом и покупаешь каждую вещь в её магазине. Командный проект, сделан с Claude Code.",
            en: "An AI stylist and outfit builder: one catalogue of pieces from many stores. Build a look yourself or with the AI stylist, then buy each piece in its own store. A team project built with Claude Code.",
            uk: "AI-стиліст і конструктор образів: один каталог речей із багатьох магазинів. Збираєш образ сам або з AI-стилістом і купуєш кожну річ у її магазині. Командний проєкт, зроблений із Claude Code.",
          },
          tags: ["AI", "E-commerce", "Claude Code"],
          url: "https://goo-fashion.com",
          repo: "",
          image: "assets/media/sites/goo-fashion.jpg",
        },
        {
          title: { ru: "Панель для монтажа", en: "Editing panel", uk: "Панель для монтажу" },
          year: "2026",
          status: "done",
          description: {
            ru: "Своё расширение для EffectCraft и FilmCraft. Пять вкладок: библиотека пресетов (карточки, переходы, персонажи, фоны), текст, который следует за движущимся предметом, мем-титры в шести стилях, всплывающие фото с тенью и звуковые пресеты — от шумодава до эха.",
            en: "My own extension for EffectCraft and FilmCraft. Five tabs: a preset library (cards, transitions, characters, backgrounds), text that follows a moving object, meme captions in six styles, pop-up photos with a shadow and sound presets from noise reduction to echo.",
            uk: "Власне розширення для EffectCraft і FilmCraft. П'ять вкладок: бібліотека пресетів (картки, переходи, персонажі, фони), текст, що слідує за рухомим предметом, мем-титри в шести стилях, спливаючі фото з тінню та звукові пресети — від шумодава до луни.",
          },
          tags: ["JSX", "PowerShell", "ArtCraft"],
          url: "",
          repo: "",
          image: "",
        },
        {
          title: { ru: "Портфолио", en: "Portfolio", uk: "Портфоліо" },
          year: "2026",
          status: "wip",
          description: {
            ru: "Этот сайт: цветные карточки на чёрном фоне, которые раскрываются по клику. Три языка. Сделан вместе с Claude Code, живёт на GitHub.",
            en: "This website: colour cards on a black background that expand on click. Three languages. Built together with Claude Code, hosted on GitHub.",
            uk: "Цей сайт: кольорові картки на чорному тлі, які розкриваються по кліку. Три мови. Зроблений разом із Claude Code, живе на GitHub.",
          },
          tags: ["HTML", "CSS", "JavaScript"],
          url: "",
          repo: "https://github.com/damirDEZ/-portfolioDEZ",
          image: "assets/media/sites/portfolio.jpg",
        },
      ],
    },

    // ВИДЕО И ФОТО — группы роликов и кадров.
    // Ролик: положи файл в assets/media/video/ИМЯ.mp4, обложку — в assets/media/poster/ИМЯ.jpg
    // и впиши video: "ИМЯ". tall: true — вертикальный ролик 9:16.
    // Фото: файл в assets/media/img/ИМЯ.jpg и photos: ["ИМЯ", ...].
    media: {
      title: { ru: "Видео и фото", en: "Video & photo", uk: "Відео та фото" },
      sub: {
        ru: "Промо-ролики, короткие видео и AI-фильм. Монтирую и делаю графику в ArtCraft.",
        en: "Promo videos, short pieces and an AI film. I edit and do motion graphics in ArtCraft.",
        uk: "Промо-ролики, короткі відео та AI-фільм. Монтую й роблю графіку в ArtCraft.",
      },
      groups: [
        {
          title: { ru: "GOO Fashion — промо", en: "GOO Fashion — promo", uk: "GOO Fashion — промо" },
          meta: { ru: "9 роликов · 9:16 и 16:9", en: "9 videos · 9:16 and 16:9", uk: "9 роликів · 9:16 і 16:9" },
          text: {
            ru: "Рекламные ролики для AI-стилиста GOO: каталог вещей из разных магазинов, конструктор образов, AI-стилист и где всё купить.",
            en: "Promo videos for the GOO AI stylist: a catalogue of pieces from many stores, the outfit builder, the AI stylist and where to buy.",
            uk: "Рекламні ролики для AI-стиліста GOO: каталог речей із різних магазинів, конструктор образів, AI-стиліст і де все купити.",
          },
          videos: [
            { video: "goo-fashion", title: "Your style. All in one place", time: "0:19", tall: true },
            { video: "goo-stylist", title: "Ask the AI stylist", time: "0:29", tall: true },
            { video: "goo-looks", title: "A look for every season", time: "0:23", tall: true },
            { video: "goo-tutorial", title: { ru: "Туториал", en: "Tutorial", uk: "Туторіал" }, time: "0:27", tall: true },
            { video: "goo-build", title: "Build your look", time: "0:12", tall: true },
            { video: "goo-breakdown", title: "Style breakdown", time: "0:10", tall: true },
            { video: "goo-meme", title: "I need a fit. But where?", time: "0:12", tall: true },
            { video: "goo-wide", title: "Every store. One wardrobe.", time: "0:29" },
            { video: "goo-text", title: "Choose it. Get it.", time: "0:14" },
          ],
        },
        {
          title: { ru: "Фильм о супергероях", en: "Superhero film", uk: "Фільм про супергероїв" },
          meta: { ru: "21:19 · кадры", en: "21:19 · stills", uk: "21:19 · кадри" },
          text: {
            ru: "AI-фильм на 21 минуту, больше 10 персонажей с лицами друзей. Сам придумал и написал сценарий, срежиссировал, сгенерировал кадры, смонтировал, сделал цвет и звук в FilmCraft.",
            en: "A 21-minute AI film with more than 10 characters wearing my friends' faces. Concept, script, direction, shot generation, editing, colour and sound in FilmCraft — all by me.",
            uk: "AI-фільм на 21 хвилину, понад 10 персонажів з обличчями друзів. Сам придумав і написав сценарій, зрежисерував, згенерував кадри, змонтував, зробив колір і звук у FilmCraft.",
          },
          photos: ["film-02", "film-00", "film-01", "film-03", "film-04", "film-05", "film-06", "film-07", "film-08", "film-09"],
        },
        {
          title: { ru: "Короткие ролики", en: "Short pieces", uk: "Короткі ролики" },
          meta: "0:04 · 0:10 · 0:06",
          text: {
            ru: "Небольшие работы, на которых пробую приёмы монтажа и анимации.",
            en: "Small pieces where I try out editing and animation techniques.",
            uk: "Невеликі роботи, на яких пробую прийоми монтажу та анімації.",
          },
          videos: [
            {
              video: "smiley",
              title: { ru: "Смайлик", en: "Smiley", uk: "Смайлик" },
              time: "0:04",
              text: {
                ru: "Анимация без ручных ключей: всю сцену собирает скрипт.",
                en: "Animation with no hand-set keyframes: a script builds the whole scene.",
                uk: "Анімація без ручних ключів: усю сцену збирає скрипт.",
              },
            },
            {
              video: "cs2",
              title: "CS2",
              time: "0:10",
              text: {
                ru: "Хайлайты с AWP и плавным замедлением на каждом попадании.",
                en: "AWP highlights with smooth slow motion on every hit.",
                uk: "Хайлайти з AWP і плавним сповільненням на кожному влучанні.",
              },
            },
            {
              video: "intro",
              title: { ru: "Интро", en: "Intro", uk: "Інтро" },
              time: "0:06",
              text: { ru: "Чёрно-белые портреты.", en: "Black-and-white portraits.", uk: "Чорно-білі портрети." },
            },
          ],
        },
      ],
    },

    // В РАЗРАБОТКЕ — незаконченные проекты. note — подпись мелким шрифтом.
    dev: {
      title: { ru: "В разработке", en: "In development", uk: "У розробці" },
      sub: {
        ru: "Незаконченные проекты — работаю над ними прямо сейчас.",
        en: "Unfinished projects I'm working on right now.",
        uk: "Незавершені проєкти — працюю над ними просто зараз.",
      },
      items: [
        {
          title: { ru: "Последний сигнал", en: "Last Signal", uk: "Останній сигнал" },
          note: { ru: "игра · рабочее название", en: "game · working title", uk: "гра · робоча назва" },
          description: {
            ru: "Кооп-хоррор от первого лица на Unreal Engine 5. Ноябрь 2011 года: группа из 2–6 игроков летит на секретную «спецоперацию» на огромную космическую станцию Abyss. Задание засчитывается, только если снято на старую видеокамеру, а на записях мелькает то, чего не видно вживую. Гаснет свет, в рации помехи, по станции бродит монстр — и домой вернётся только один. Веду разработку: ставлю задачи команде AI-агентов Claude Code, проверяю и принимаю их работу.",
            en: "A first-person co-op horror game on Unreal Engine 5. November 2011: a group of 2–6 players flies on a secret “special operation” to the huge space station Abyss. A task only counts once it's filmed on an old camcorder, and the tapes show things you didn't see with your own eyes. The lights die, the radio hisses, a monster roams the station — and only one will make it home. I lead development: I set tasks for a team of Claude Code AI agents, review and accept their work.",
            uk: "Кооп-хорор від першої особи на Unreal Engine 5. Листопад 2011 року: група з 2–6 гравців летить на секретну «спецоперацію» на величезну космічну станцію Abyss. Завдання зараховується, лише якщо його знято на стару відеокамеру, а на записах миготить те, чого не видно наживо. Гасне світло, у рації перешкоди, станцією блукає монстр — і додому повернеться лише один. Веду розробку: ставлю задачі команді AI-агентів Claude Code, перевіряю й приймаю їхню роботу.",
          },
          tags: ["Unreal Engine 5", "Blender", "Claude Code", { ru: "Кооп-хоррор", en: "Co-op horror", uk: "Кооп-хорор" }, { ru: "Мультиплеер", en: "Multiplayer", uk: "Мультиплеєр" }],
          photos: ["station-quarters", "station-hall", "station-lights", "station-lab", "station-engine", "station-cameras"],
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
