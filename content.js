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
    ru: "AI-разработчик: делаю сайты, веб-приложения и небольшие игры с помощью современных AI-инструментов.",
    en: "AI-powered developer: I build websites, web apps and small games with modern AI tools.",
    uk: "AI-розробник: створюю сайти, вебзастосунки та невеликі ігри за допомогою сучасних AI-інструментів.",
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
        "Делаю сайты, веб-приложения и небольшие игры. Каждый день работаю с ChatGPT, Claude и Claude Code — так разрабатываю цифровые продукты и решаю задачи.",
        "Есть практический опыт монтажа видео и создания цифрового контента. Люблю изучать новые технологии и возможности AI.",
        "Открыт к фриланс-проектам, сотрудничеству и новым предложениям.",
      ],
      en: [
        "I build websites, web applications and small games. I work with ChatGPT, Claude and Claude Code every day to develop digital products and solve problems.",
        "I also have hands-on experience in video editing and creating digital content. I enjoy learning new technologies and exploring what AI can do.",
        "Open to freelance projects, collaboration and new opportunities.",
      ],
      uk: [
        "Створюю сайти, вебзастосунки та невеликі ігри. Щодня працюю з ChatGPT, Claude і Claude Code — так розробляю цифрові продукти й розв'язую задачі.",
        "Маю практичний досвід монтажу відео та створення цифрового контенту. Люблю вивчати нові технології та можливості AI.",
        "Відкритий до фриланс-проєктів, співпраці та нових пропозицій.",
      ],
    },
    skills: {
      ru: ["Управление продуктом", "Разработка с AI-агентами", "Компьютерные сети", "Системное администрирование", "Поиск и устранение неполадок", "Монтаж видео", "Цифровой контент"],
      en: ["Product management", "Development with AI agents", "Computer networking", "System administration", "Troubleshooting", "Video editing", "Digital content"],
      uk: ["Управління продуктом", "Розробка з AI-агентами", "Комп'ютерні мережі", "Системне адміністрування", "Пошук і усунення несправностей", "Монтаж відео", "Цифровий контент"],
    },
    tools: ["ChatGPT", "Claude", "Claude Code", "GitHub"],
  },

  // ---------- РАБОТЫ ----------
  // category — раздел для фильтра. status: "done" — готово, "wip" — в работе.
  // url — ссылка на живой сайт, repo — на код. Пустая строка — кнопка не показывается.
  // image — скриншот работы, например "assets/works/rozholos.jpg". Пусто — рисуется макет.
  works: [
    {
      title: "Rozholos",
      year: "2026",
      category: { ru: "Веб-приложения", en: "Web apps", uk: "Вебзастосунки" },
      status: "wip",
      description: {
        ru: "AI-платформа мониторинга медиа для Украины: Telegram-каналы, новости, комментарии и соцсети. Веду продукт как Technical Product Manager — аналитика, качество данных, автоматические проверки релизов.",
        en: "AI-powered media monitoring platform for Ukraine: Telegram channels, news, comments and social media. I lead the product as Technical Product Manager — analytics, data quality, automated release checks.",
        uk: "AI-платформа моніторингу медіа для України: Telegram-канали, новини, коментарі та соцмережі. Веду продукт як Technical Product Manager — аналітика, якість даних, автоматичні перевірки релізів.",
      },
      tags: { ru: ["AI", "Аналитика", "Продукт"], en: ["AI", "Analytics", "Product"], uk: ["AI", "Аналітика", "Продукт"] },
      url: "",
      repo: "",
      image: "",
    },
    {
      title: { ru: "Портфолио", en: "Portfolio", uk: "Портфоліо" },
      year: "2026",
      category: { ru: "Сайты", en: "Websites", uk: "Сайти" },
      status: "wip",
      description: {
        ru: "Этот сайт: цветные карточки на чёрном фоне, которые раскрываются по клику. Сделан вместе с Claude Code, живёт на GitHub.",
        en: "This website: colour cards on a black background that expand on click. Built together with Claude Code, hosted on GitHub.",
        uk: "Цей сайт: кольорові картки на чорному тлі, які розкриваються по кліку. Зроблений разом із Claude Code, живе на GitHub.",
      },
      tags: ["HTML", "CSS", "JavaScript", "Claude Code"],
      url: "",
      repo: "https://github.com/damirDEZ/-portfolioDEZ",
      image: "",
    },
  ],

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
      { label: "GitHub", text: "damirDEZ", url: "https://github.com/damirDEZ" },
    ],
  },
};
