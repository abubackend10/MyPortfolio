    /* -------------------------------------------------------
       1. TRILINGUAL DICTIONARY (RU | EN | UZ)
       ------------------------------------------------------- */
    const TRANSLATIONS = {
      ru: {
        brandName: 'Абубакр',
        locationLabel: 'Ош, Кыргызстан',
        menuBtn: 'Меню',
        closeBtn: 'Закрыть',
        navHome: 'Главная',
        navAbout: 'Обо мне',
        navWork: 'Проекты',
        navContact: 'Контакты',

        heroName: '<span>Абубакр</span><span>Муродилжонов</span>',
        heroRole: 'Python / Django Backend',
        heroBio:
          'Backend-разработчик из Оша. Проектирую надёжные REST API, базы данных PostgreSQL, Telegram-ботов и веб-сервисы на Python, Django и DRF.',

        selectedWorksTitle: 'Избранные проекты',
        viewAllBtn: 'Смотреть все',
        servicesLabel: 'Направления',
        servicesIntro:
          'Полный цикл серверной разработки: от архитектуры моделей и миграций до деплоя, документации API и поддержки в продакшене.',

        whoAmITitle: 'Кто я?',
        whoAmIP1:
          'Я строю чистую, предсказуемую и масштабируемую серверную логику на Python и Django — чтобы фронтенд и мобильные приложения работали быстро и без сбоев.',
        whoAmIP2:
          'Внимание к архитектуре базы данных, безопасности эндпоинтов и читаемости кода позволяет легко развивать проект и добавлять новые функции без переписывания основы.',
        statProjects: 'активных проекта',
        statYears: 'год в разработке',
        statApi: 'чистый REST API',
        learnMoreBtn: 'Подробнее обо мне',

        aboutKicker: 'Обо мне',
        aboutHeading: 'Обо мне',
        aboutP1:
          'Меня зовут Абубакр, я Python / Django Backend-разработчик из Оша. Прошёл профильное обучение с сертификатом Django Python Developer и сейчас развиваю коммерческие и собственные веб-проекты.',
        aboutP2:
          'Фокусируюсь на разработке REST API, проектировании реляционных баз данных PostgreSQL, настройке авторизации (JWT/OAuth), интеграциях с Telegram-ботами и аккуратном деплое сервисов.',
        contactBtn: 'Связаться',
        experienceTitle: 'Опыт и обучение',

        workHeading:
          'Мои backend-проекты: от готовых продакшн API до сервисов, которые сейчас в активной разработке.',
        filterAll: 'Все',
        filterLive: 'В сети',
        filterProgress: 'В разработке',
        statusLive: 'В сети',
        statusProgress: 'В разработке',

        contactHeading:
          'Любой сильный сервис начинается с разговора. Опишите вашу задачу, и мы вместе спроектируем надёжное backend-решение.',
        formNameLabel: 'Имя',
        formNamePh: 'Алишер Каримов',
        formEmailLabel: 'Электронная почта',
        formEmailPh: 'alisher@company.com',
        formScopeLabel: 'Тип задачи',
        formScopeOpt0: 'Выберите направление',
        formScopeOpt1: 'Django / DRF REST API',
        formScopeOpt2: 'Telegram-бот (aiogram)',
        formScopeOpt3: 'База данных / Оптимизация',
        formScopeOpt4: 'Веб-сервис под ключ',
        formDetailsLabel: 'Сообщение',
        formDetailsPh: 'Расскажите о проекте, сроках и стеке...',
        formSubmitBtn: 'Отправить сообщение',
        formNote: 'Ответ вы получите в течение одного рабочего дня.',
        formSuccessToast: 'Спасибо! Сообщение успешно отправлено.',
        formErrorToast: 'Пожалуйста, заполните обязательные поля корректно.',

        footerCta: 'Давайте<br />обсудим',
        footerTagline: 'Нужен надёжный backend для проекта?<br />Давайте обсудим архитектуру.',
        footerMenuTitle: 'Меню',
        footerSocialTitle: 'Ссылки',
        footerTimeTitle: 'Местное время',
        copyrightText: 'Все права защищены.',
        footerPillContact: 'Связаться',
        footerPillWork: 'Проекты',

        modalStackLabel: 'Технологии',
        backBtn: '← Назад к проектам',
        liveDemoBtn: 'Live Demo ↗',
        certificateModalTitle: 'Сертификат о завершении курса',
        certificateDownload: 'Скачать',
      },

      en: {
        brandName: 'Abubakr',
        locationLabel: 'Osh, Kyrgyzstan',
        menuBtn: 'Menu',
        closeBtn: 'Close',
        navHome: 'Home',
        navAbout: 'About',
        navWork: 'Work',
        navContact: 'Contact',

        heroName: '<span>Abubakr</span><span>Murodilzhonov</span>',
        heroRole: 'Python / Django Backend',
        heroBio:
          'Backend developer based in Osh. I build reliable REST APIs, PostgreSQL databases, Telegram bots, and web services using Python, Django, and DRF.',

        selectedWorksTitle: 'Selected Works',
        viewAllBtn: 'View All',
        servicesLabel: 'Services',
        servicesIntro:
          'Full-cycle backend engineering: from database schema design and migrations to API documentation, deployment, and production maintenance.',

        whoAmITitle: 'Who am I?',
        whoAmIP1:
          'I write clean, predictable, and scalable server-side logic with Python and Django so frontend and mobile apps stay fast and reliable.',
        whoAmIP2:
          'Caring about database architecture, endpoint security, and code clarity makes it easy to grow projects and ship new features smoothly.',
        statProjects: 'active projects',
        statYears: 'year coding',
        statApi: 'clean REST API',
        learnMoreBtn: 'More about me',

        aboutKicker: 'About',
        aboutHeading: 'About me',
        aboutP1:
          "My name is Abubakr, a Python / Django Backend Developer from Osh. I hold a Django Python Developer certificate and currently build real-world web services and APIs.",
        aboutP2:
          'I focus on REST API architecture, PostgreSQL relational databases, JWT/OAuth authentication, Telegram bot integrations, and smooth cloud deployment.',
        contactBtn: 'Contact',
        experienceTitle: 'Experience & Education',

        workHeading:
          'My backend projects: from live production APIs to services currently in active development.',
        filterAll: 'All',
        filterLive: 'Live',
        filterProgress: 'In Progress',
        statusLive: 'Live',
        statusProgress: 'In Progress',

        contactHeading:
          "Every solid product starts with a conversation. Share your requirements and let's architect a reliable backend together.",
        formNameLabel: 'Name',
        formNamePh: 'Jane Cooper',
        formEmailLabel: 'Email',
        formEmailPh: 'jane@company.com',
        formScopeLabel: 'Project Scope',
        formScopeOpt0: 'Select scope',
        formScopeOpt1: 'Django / DRF REST API',
        formScopeOpt2: 'Telegram Bot (aiogram)',
        formScopeOpt3: 'Database / Optimization',
        formScopeOpt4: 'Full Backend Service',
        formDetailsLabel: 'Message',
        formDetailsPh: 'Tell me about your project, timeline, and stack...',
        formSubmitBtn: 'Send message',
        formNote: 'You will hear back within one business day.',
        formSuccessToast: 'Thank you! Your message has been sent.',
        formErrorToast: 'Please fill in the required fields correctly.',

        footerCta: "Let's<br />Talk",
        footerTagline: 'Need a reliable backend?<br />Let’s talk architecture.',
        footerMenuTitle: 'Menu',
        footerSocialTitle: 'Links',
        footerTimeTitle: 'Local Time',
        copyrightText: 'All rights reserved.',
        footerPillContact: 'Contact',
        footerPillWork: 'Projects',

        modalStackLabel: 'Tech Stack',
        backBtn: '← Back to projects',
        liveDemoBtn: 'Live Demo ↗',
        certificateModalTitle: 'Course completion certificate',
        certificateDownload: 'Download',
      },

      uz: {
        brandName: 'Abubakr',
        locationLabel: "O'sh, Qirg'iziston",
        menuBtn: 'Menyu',
        closeBtn: 'Yopish',
        navHome: 'Bosh sahifa',
        navAbout: 'Men haqimda',
        navWork: 'Loyihalar',
        navContact: "Bog'lanish",

        heroName: '<span>Abubakr</span><span>Murodilzhonov</span>',
        heroRole: 'Python / Django Backend',
        heroBio:
          "O'shlik backend dasturchiman. Python, Django va DRF yordamida ishonchli REST API, PostgreSQL ma'lumotlar bazasi, Telegram-botlar va veb-xizmatlar yarataman.",

        selectedWorksTitle: 'Tanlangan loyihalar',
        viewAllBtn: "Hammasini ko'rish",
        servicesLabel: "Yo'nalishlar",
        servicesIntro:
          "Server qismini to'liq ishlab chiqish: ma'lumotlar bazasi arxitekturasidan tortib API hujjatlari va serverga joylashgacha.",

        whoAmITitle: 'Men kimman?',
        whoAmIP1:
          "Frontend va mobil ilovalar tez va uzluksiz ishlashi uchun Python va Django asosida toza, tushunarli va kengayuvchan server mantiqini yozaman.",
        whoAmIP2:
          "Ma'lumotlar bazasi arxitekturasi, xavfsizlik va kod sifatiga e'tibor berish loyihani keyinchalik oson rivojlantirish imkonini beradi.",
        statProjects: 'faol loyiha',
        statYears: 'yil tajriba',
        statApi: 'toza REST API',
        learnMoreBtn: "Men haqimda batafsil",

        aboutKicker: 'Men haqimda',
        aboutHeading: 'Men haqimda',
        aboutP1:
          "Ismim Abubakr, O'shdan Python / Django Backend dasturchiman. Django Python Developer sertifikatiga egaman va hozirda real veb-xizmatlar hamda API’lar ustida ishlayapman.",
        aboutP2:
          "Asosiy e'tiborim REST API arxitekturasi, PostgreSQL relyatsion bazalari, JWT/OAuth autentifikatsiya, Telegram-bot integratsiyalari va bulutli serverlarga joylashga qaratilgan.",
        contactBtn: "Bog'lanish",
        experienceTitle: "Tajriba va ta'lim",

        workHeading:
          "Mening backend loyihalarim: tayyor ishlaydigan API’lardan tortib hozirda ishlab chiqilayotgan xizmatlargacha.",
        filterAll: 'Barchasi',
        filterLive: 'Onlayn',
        filterProgress: 'Jarayonda',
        statusLive: 'Onlayn',
        statusProgress: 'Jarayonda',

        contactHeading:
          "Har bir kuchli loyiha suhbatdan boshlanadi. Vazifangizni yozing va birga ishonchli backend yechim yaratamiz.",
        formNameLabel: 'Ism',
        formNamePh: 'Alisher Karimov',
        formEmailLabel: 'Elektron pochta',
        formEmailPh: 'alisher@company.com',
        formScopeLabel: "Yo'nalish",
        formScopeOpt0: "Yo'nalishni tanlang",
        formScopeOpt1: 'Django / DRF REST API',
        formScopeOpt2: 'Telegram-bot (aiogram)',
        formScopeOpt3: "Ma'lumotlar bazasi / Optimallashtirish",
        formScopeOpt4: "To'liq backend xizmat",
        formDetailsLabel: 'Xabar',
        formDetailsPh: "Loyiha, muddat va stek haqida yozing...",
        formSubmitBtn: 'Xabar yuborish',
        formNote: 'Bir ish kuni ichida javob olasiz.',
        formSuccessToast: 'Rahmat! Xabaringiz muvaffaqiyatli yuborildi.',
        formErrorToast: "Iltimos, majburiy maydonlarni to'g'ri to'ldiring.",

        footerCta: 'Gaplashamiz',
        footerTagline: "Loyihangiz uchun ishonchli backend kerakmi?<br />Arxitekturani muhokama qilaylik.",
        footerMenuTitle: 'Menyu',
        footerSocialTitle: 'Havolalar',
        footerTimeTitle: 'Mahalliy vaqt',
        copyrightText: 'Barcha huquqlar himoyalangan.',
        footerPillContact: "Bog'lanish",
        footerPillWork: 'Loyihalar',

        modalStackLabel: 'Texnologiyalar',
        backBtn: '← Loyihalarga qaytish',
        liveDemoBtn: 'Live Demo ↗',
        certificateModalTitle: 'Kursni tamomlaganlik sertifikati',
        certificateDownload: 'Yuklab olish',
      },
    };

    /* -------------------------------------------------------
       2. REAL BACKEND PROJECT
       ------------------------------------------------------- */
    const DEFAULT_PROJECTS = [
      {
        id: 'eec-backend-api',
        status: 'live',
        year: '2026',
        image: 'https://eec.geekspro.kg/back_media/banner/560da7a7f3653166422f9d2de1b1e2419f27a76d.png',
        fallback: 'https://placehold.co/900x675/161616/FFFFFF?text=EEC+Backend+API',
        title: {
          ru: 'Экотуристический образовательный центр',
          en: 'Ecotourism Educational Center',
          uz: 'Ekoturistik ta’lim markazi',
        },
        subtitle: {
          ru: 'Образовательный экотуристический портал',
          en: 'Educational Ecotourism Portal',
          uz: 'Ta’limiy ekoturizm portali',
        },
        role: {
          ru: 'Backend-разработка и API',
          en: 'Backend Development & API',
          uz: 'Backend dasturlash va API',
        },
        stack: ['Python', 'Django', 'DRF', 'React', 'REST API', 'PostgreSQL'],
        desc: {
          ru: 'Образовательная платформа для изучения природы и родного края, участия в экспедициях и экологических инициативах, развития исследовательских навыков и реализации общественно значимых проектов. Сайт объединяет детей, подростков, педагогов, исследователей и партнёров.',
          en: 'An educational platform for exploring nature and the local region, joining expeditions and environmental initiatives, developing research skills, and implementing socially meaningful projects. It connects children, teenagers, educators, researchers, and partners.',
          uz: 'Tabiat va ona yurtni o‘rganish, ekspeditsiyalar hamda ekologik tashabbuslarda ishtirok etish, tadqiqot ko‘nikmalarini rivojlantirish va ijtimoiy ahamiyatga ega loyihalarni amalga oshirish uchun ta’lim platformasi.',
        },
        githubUrl: 'https://github.com/abubackend10',
        liveUrl: 'https://eec.geekspro.kg/ru',
         result: {
           ru: 'Проект развернут в сети. Реализованы разделы новостей, галереи, образовательных направлений и управляемый контент через админ-панель.',
           en: 'The project is live. It includes news, gallery, educational sections, and managed content through an admin panel.',
           uz: 'Loyiha onlayn ishlayapti. Yangiliklar, galereya, ta’lim yo‘nalishlari va admin panel orqali boshqariladigan kontent mavjud.',
         },
      },
      {
        id: 'renessans-catalog',
        status: 'progress',
        year: '2027',
        image: 'https://placehold.co/900x506/20382f/FFFFFF?text=RENESSANS',
        fallback: 'https://placehold.co/900x506/20382f/FFFFFF?text=RENESSANS',
        title: {
          ru: 'Renessans — корпоративный каталог',
          en: 'Renessans — Corporate Catalog',
          uz: 'Renessans — korporativ katalog',
        },
        subtitle: {
          ru: 'Сайт-каталог металлоконструкций',
          en: 'Metal Structures Catalog Website',
          uz: 'Metall konstruktsiyalar katalogi',
        },
        role: {
          ru: 'Проектирование, Backend, Админка',
          en: 'Planning, Backend, Admin Panel',
          uz: 'Loyiha, Backend, Admin panel',
        },
        stack: ['Python', 'Django', 'PostgreSQL', 'REST API', 'Каталог', 'Админка'],
        desc: {
          ru: 'Корпоративный B2B/B2C каталог ОсОО «Ренессанс Сервис». Производство пожарных щитов, электрических щитов, шкафов, кабельных корзинок и металлоконструкций под заказ. Планируются каталог по категориям, заявки с параметрами и чертежами, портфолио объектов, контакты и простой Telegram/WhatsApp-контакт.',
          en: 'Corporate B2B/B2C catalog for Renessans Service. The company manufactures fire panels, electrical cabinets, cable trays, and custom metal structures. Planned features include category catalog, quote requests with drawings, project portfolio, contact tools, and WhatsApp/Telegram integration.',
          uz: 'Renessans Service uchun korporativ B2B/B2C katalog. Kompaniya yong‘inga qarshi, elektr shkaflari, kabel savatlari va buyurtma bo‘yicha metall konstruktsiyalar ishlab chiqaradi. Loyiha katalog, chizma ilovali so‘rov, ishlar portfeli, kontaktlar va WhatsApp/Telegram integratsiyasini o‘z ichiga oladi.',
        },
        githubUrl: '',
        liveUrl: '',
        result: {
          ru: 'Проект находится в разработке. MVP запланирован на январь 2027 года: каталог продукции, заявка с параметрами и чертежом, портфолио работ, русская и кыргызская версии и админка для контента и заявок.',
          en: 'The project is in development. MVP is planned for January 2027: product catalog, quote requests with drawings, project portfolio, Russian and Kyrgyz versions, and an admin panel for content and requests.',
          uz: 'Loyiha ishlab chiqilmoqda. MVP 2027-yil yanvariga rejalashtirilgan: mahsulot katalogi, chizmali buyurtma, ishlangan loyihalar portfeli, rus va qirg‘iz tillari hamda kontent va so‘rovlarni boshqaruvchi admin panel.',
        },
      },
    ];
    let CMS_DATA = null;
    let PROJECTS = DEFAULT_PROJECTS;

    /* -------------------------------------------------------
       3. BACKEND SERVICES (01–06)
       ------------------------------------------------------- */
    const DEFAULT_SERVICES = [
      { ru: 'Django & DRF API', en: 'Django & DRF API', uz: 'Django & DRF API' },
      { ru: 'Архитектура баз данных (PostgreSQL)', en: 'Database Architecture (PostgreSQL)', uz: "Ma'lumotlar bazasi arxitekturasi (PostgreSQL)" },
      { ru: 'Аутентификация и права доступа (JWT/OAuth)', en: 'Authentication & Permissions (JWT/OAuth)', uz: 'Autentifikatsiya va ruxsatlar (JWT/OAuth)' },
      { ru: 'Telegram-боты (aiogram)', en: 'Telegram Bots (aiogram)', uz: 'Telegram-botlar (aiogram)' },
      { ru: 'Платежи и внешние интеграции', en: 'Payment & Hardware Integrations', uz: "To'lov va tashqi integratsiyalar" },
      { ru: 'Деплой и CI/CD', en: 'Deployment & CI/CD', uz: 'Deploy va CI/CD' },
    ];
    let SERVICES = DEFAULT_SERVICES;

    /* -------------------------------------------------------
       4. EXPERIENCE & EDUCATION TIMELINE
       ------------------------------------------------------- */
    const DEFAULT_EXPERIENCES = [
      {
        period: { ru: '2025 — н.в.', en: '2025 — Present', uz: '2025 — hozirgacha' },
        role: { ru: 'Python / Django Backend-разработчик', en: 'Python / Django Backend Developer', uz: 'Python / Django Backend dasturchi' },
        desc: {
          ru: 'Проектирование REST API, работа с PostgreSQL, разработка Telegram-ботов и деплой веб-приложений на облачные серверы.',
          en: 'Designing REST APIs, modeling PostgreSQL schemas, building Telegram bots, and deploying web services to cloud platforms.',
          uz: 'REST API loyihalash, PostgreSQL bazalari bilan ishlash, Telegram-botlar yaratish va veb-ilovalarni bulutli serverlarga joylash.',
        },
        company: { ru: 'Ош / Удалённо', en: 'Osh / Remote', uz: "O'sh / Masofaviy" },
      },
      {
        period: { ru: '2024 — 2025', en: '2024 — 2025', uz: '2024 — 2025' },
        role: { ru: 'Курс Django Python Developer', en: 'Django Python Developer Course', uz: 'Django Python Developer kursi' },
        desc: {
          ru: 'Успешно завершил обучение backend-разработке на Python и Django. Сертификат специалиста.',
          en: 'Completed intensive training in Python & Django backend engineering. Certified Django Python Developer.',
          uz: 'Python va Django bo‘yicha backend dasturlash kursini muvaffaqiyatli tamomladim. Mutaxassis sertifikati.',
        },
        company: { ru: 'Сертификат', en: 'Certified', uz: 'Sertifikat' },
        certificateUrl: './assets/media/Backend-разработка certificate.pdf',
      },
    ];
    let EXPERIENCES = DEFAULT_EXPERIENCES;

    /* -------------------------------------------------------
       5. STATE & HELPERS
       ------------------------------------------------------- */
    let currentLang = 'ru';
    let currentFilter = 'all';

    let toastTimer = null;
    function showToast(message) {
      const toast = document.getElementById('toast');
      document.getElementById('toastMessage').textContent = message;
      toast.classList.add('is-open');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-open'), 3200);
    }

    function updateClock() {
      const now = new Date();
      try {
        const hhmm = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Bishkek',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        const hhmmss = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Bishkek',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        document.getElementById('headerClock').textContent = hhmm;
        document.getElementById('footerClock').textContent = hhmmss;
        const contactClock = document.getElementById('contactClock');
        if (contactClock) contactClock.textContent = hhmm;
      } catch (e) {
        const fallback = now.toTimeString().slice(0, 5);
        document.getElementById('headerClock').textContent = fallback;
        document.getElementById('footerClock').textContent = fallback;
      }
    }

    function getStatusBadgeHTML(status) {
      const t = TRANSLATIONS[currentLang];
      if (status === 'live') {
        return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-emerald-200 text-[11px] font-medium">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>${t.statusLive}
        </span>`;
      }
      return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-300/40 text-amber-100 text-[11px] font-medium">
        <span class="w-1.5 h-1.5 rounded-full bg-amber-300"></span>${t.statusProgress}
      </span>`;
    }

    function createProjectCard(project) {
      return `
        <article
          class="project-card group relative rounded-2xl overflow-hidden bg-surface aspect-[16/9] cursor-pointer border border-hairline"
          data-project-id="${project.id}"
        >
          <img
            src="${project.image}"
            alt="${project.title[currentLang]}"
            onerror="this.src='${project.fallback}'"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"></div>

          <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
            ${getStatusBadgeHTML(project.status)}
            <div class="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white text-xs group-hover:bg-white group-hover:text-ink transition-all duration-300">
              &#8599;
            </div>
          </div>

          <div class="absolute bottom-5 left-5 right-5 text-white">
            <h3 class="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-tight">
              ${project.title[currentLang]}
            </h3>
            <p class="text-xs text-white/75 mt-1">
              ${project.subtitle[currentLang]}
            </p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              ${project.stack.slice(0, 4).map(s => `<span class="text-[10px] px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white/90">${s}</span>`).join('')}
            </div>
          </div>
        </article>
      `;
    }

    function renderHomeProjects() {
      const container = document.getElementById('homeProjectsGrid');
      container.innerHTML = PROJECTS.map(createProjectCard).join('');
      bindProjectCardClicks(container);
    }

    function renderServices() {
      const container = document.getElementById('servicesList');
      container.innerHTML = SERVICES.map(
        (service, idx) => `
          <div class="flex items-center gap-6 sm:gap-10 py-5 sm:py-6 border-b border-hairline ${idx === 0 ? 'border-t' : ''} group">
            <span class="text-[11px] text-muted tabular-nums w-6 shrink-0">${String(idx + 1).padStart(2, '0')}</span>
            <span class="font-display text-lg sm:text-xl lg:text-[22px] font-medium tracking-[-0.02em] text-ink group-hover:translate-x-1.5 transition-transform duration-300">
              ${service[currentLang]}
            </span>
          </div>
        `
      ).join('');
    }

    function renderExperience() {
      const container = document.getElementById('experienceList');
      container.innerHTML = EXPERIENCES.map(
        (item) => `
          <div class="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-7 border-b border-hairline items-start">
            <div class="md:col-span-3 text-xs text-muted tabular-nums pt-1">${item.period[currentLang]}</div>
            <div class="md:col-span-7">
              <h3 class="font-display text-base sm:text-lg font-medium text-ink">${item.role[currentLang]}</h3>
              <p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed max-w-[540px]">${item.desc[currentLang]}</p>
            </div>
            <div class="md:col-span-2 md:text-right text-xs font-medium text-ink pt-1">
              ${item.certificateUrl
                ? `<button type="button" class="certificate-trigger inline-flex items-center justify-end gap-1.5 text-ink hover:text-muted transition-colors" data-certificate="${item.certificateUrl}">
                    <span>${item.company[currentLang]}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </button>`
                : item.company[currentLang]}
            </div>
          </div>
        `
      ).join('');
    }

    function renderWorkFilters() {
      const t = TRANSLATIONS[currentLang];
      const filters = [
        { key: 'all', label: t.filterAll },
        { key: 'live', label: t.filterLive },
        { key: 'progress', label: t.filterProgress },
      ];
      const container = document.getElementById('workFilters');
      container.innerHTML = filters
        .map(
          (f) => `
            <button
              type="button"
              data-filter="${f.key}"
              class="px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
                currentFilter === f.key
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink border border-hairline hover:border-ink'
              }"
            >
              ${f.label}
            </button>
          `
        )
        .join('');

      container.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentFilter = btn.dataset.filter;
          renderWorkFilters();
          renderWorkProjects();
          if (document.getElementById('view-project').classList.contains('is-active')) {
            const projectId = (history.state && history.state.projectId) || null;
            if (projectId) renderProjectDetail(projectId);
          }
        });
      });
    }

    function renderWorkProjects() {
      const container = document.getElementById('workProjectsGrid');
      const filtered =
        currentFilter === 'all'
          ? PROJECTS
          : PROJECTS.filter((p) => p.status === currentFilter);
      container.innerHTML = filtered.map(createProjectCard).join('');
      bindProjectCardClicks(container);
    }

    function setLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;

      document.querySelectorAll('.lang-btn').forEach((btn) => {
        const isActive = btn.dataset.langBtn === lang;
        btn.classList.toggle('bg-ink', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('text-muted', !isActive);
      });

      const dict = TRANSLATIONS[lang];
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.innerHTML = dict[key];
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.placeholder = dict[key];
      });

      if (CMS_DATA) {
        const profile = CMS_DATA.profile;
        if (profile) {
          document.title = `${profile.fullName} - ${profile.role}`;
          document.querySelectorAll('[data-i18n="brandName"]').forEach((el) => {
            el.textContent = profile.name;
          });
          document.querySelectorAll('[data-i18n="locationLabel"]').forEach((el) => {
            el.textContent = profile.location[currentLang];
          });
          document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
            el.href = `mailto:${profile.email}`;
            if (el.textContent.trim() !== 'Email') el.textContent = profile.email;
          });
          document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
            el.href = `tel:${profile.phone}`;
            el.textContent = profile.phoneDisplay;
          });
          document.querySelectorAll('[data-social]').forEach((el) => {
            const social = el.dataset.social;
            if (social === 'email') {
              el.href = `mailto:${profile.email}`;
            } else if (profile[social]) {
              el.href = profile[social];
              el.classList.remove('hidden');
              const wrap = el.closest('[data-social-wrap]');
              if (wrap) wrap.classList.remove('hidden');
            } else {
              el.classList.add('hidden');
              const wrap = el.closest('[data-social-wrap]');
              if (wrap) wrap.classList.add('hidden');
            }
          });
        }

        if (CMS_DATA.hero && CMS_DATA.hero[currentLang]) {
          const heroBio = document.querySelector('[data-i18n="heroBio"]');
          if (heroBio) heroBio.textContent = CMS_DATA.hero[currentLang];
        }

        const heroName = document.querySelector('[data-i18n="heroName"]');
        if (heroName && profile && profile.fullName) {
          const nameParts = profile.fullName.trim().split(/\s+/);
          const firstName = nameParts.shift() || profile.fullName;
          heroName.innerHTML = `<span>${firstName}</span><span>${nameParts.join(' ')}</span>`;
        }

        if (CMS_DATA.stats) {
          const statProjects = document.querySelector('[data-stat="projects"]');
          const statYears = document.querySelector('[data-stat="years"]');
          const statApi = document.querySelector('[data-stat="api"]');
          if (statProjects) statProjects.textContent = CMS_DATA.stats.projects;
          if (statYears) statYears.textContent = CMS_DATA.stats.years;
          if (statApi) statApi.textContent = CMS_DATA.stats.apiQuality;
        }

        if (CMS_DATA.contact) {
          const contactForm = document.getElementById('contactForm');
          if (contactForm) contactForm.action = CMS_DATA.contact.formspreeEndpoint;
          dict.formSuccessToast = CMS_DATA.contact.successMessage[currentLang];
          dict.formErrorToast = CMS_DATA.contact.errorMessage[currentLang];
        }
      }

      renderHomeProjects();
      renderServices();
      renderExperience();
      renderWorkFilters();
      renderWorkProjects();
    }

    /* -------------------------------------------------------
       6. PROJECT DETAIL MODAL
       ------------------------------------------------------- */
    const modal = document.getElementById('projectModal');
    function openProjectModal(projectId) {
      const project = PROJECTS.find((p) => p.id === projectId);
      if (!project) return;
      const t = TRANSLATIONS[currentLang];

      const img = document.getElementById('modalProjectImage');
      img.src = project.image;
      img.onerror = function () { this.src = project.fallback; };

      const statusEl = document.getElementById('modalProjectStatus');
      if (project.status === 'live') {
        statusEl.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-medium';
        statusEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>${t.statusLive}`;
      } else {
        statusEl.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-medium';
        statusEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>${t.statusProgress}`;
      }

      document.getElementById('modalProjectYear').textContent = project.year;
      document.getElementById('modalProjectRole').textContent = project.role[currentLang];
      document.getElementById('modalProjectTitle').textContent = project.title[currentLang];
      document.getElementById('modalProjectDesc').textContent = project.desc[currentLang];

      document.getElementById('modalProjectStack').innerHTML = project.stack
        .map((s) => `<span class="px-3 py-1 rounded-full bg-surface border border-hairline text-xs font-medium text-ink">${s}</span>`)
        .join('');

      const githubBtn = document.getElementById('modalGithubBtn');
      if (project.githubUrl) {
        githubBtn.href = project.githubUrl;
        githubBtn.classList.remove('hidden');
      } else {
        githubBtn.classList.add('hidden');
      }
      const liveBtn = document.getElementById('modalLiveBtn');
      if (project.liveUrl) {
        liveBtn.href = project.liveUrl;
        liveBtn.classList.remove('hidden');
      } else {
        liveBtn.classList.add('hidden');
      }

      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function bindProjectCardClicks(scope) {
      scope.querySelectorAll('[data-project-id]').forEach((card) => {
        card.addEventListener('click', () => {
          navigateRoute('project', card.dataset.projectId);
        });
      });
    }

    document.getElementById('modalCloseBtn').addEventListener('click', closeProjectModal);
    document.getElementById('modalBackBtn').addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeProjectModal(); });

    /* -------------------------------------------------------
       7. CERTIFICATE MODAL
       ------------------------------------------------------- */
    const certificateModal = document.getElementById('certificateModal');
    const certificateFrame = document.getElementById('certificateFrame');
    const certificateDownloadBtn = document.getElementById('certificateDownloadBtn');

    function openCertificateModal(certificateUrl) {
      certificateFrame.src = certificateUrl;
      certificateDownloadBtn.href = certificateUrl;
      certificateModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeCertificateModal() {
      certificateModal.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('.certificate-trigger');
      if (trigger) openCertificateModal(trigger.dataset.certificate);
    });
    document.getElementById('certificateCloseBtn').addEventListener('click', closeCertificateModal);
    certificateModal.addEventListener('click', (event) => {
      if (event.target === certificateModal) closeCertificateModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && certificateModal.classList.contains('is-open')) {
        closeCertificateModal();
      }
    });

    /* -------------------------------------------------------
       8. MENU DRAWER
       ------------------------------------------------------- */
    const menuDrawer = document.getElementById('menuDrawer');
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const menuCloseBtn = document.getElementById('menuCloseBtn');

    function openMenu() {
      menuDrawer.classList.add('is-open');
      menuToggleBtn.setAttribute('aria-expanded', 'true');
      menuDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      menuDrawer.classList.remove('is-open');
      menuToggleBtn.setAttribute('aria-expanded', 'false');
      menuDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    menuToggleBtn.addEventListener('click', openMenu);
    menuCloseBtn.addEventListener('click', closeMenu);
    menuDrawer.addEventListener('click', (event) => {
      if (event.target === menuDrawer) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuDrawer.classList.contains('is-open')) closeMenu();
    });
    document.querySelectorAll('.drawer-link').forEach((link) => link.addEventListener('click', closeMenu));
    document.getElementById('projectBackBtn').addEventListener('click', () => {
      navigateRoute('work');
    });

    /* -------------------------------------------------------
       9. CLEAN ROUTING & SCROLL REVEAL
       ------------------------------------------------------- */
    function renderProjectDetail(projectId) {
      const project = PROJECTS.find((item) => item.id === projectId) || PROJECTS[0];
      document.getElementById('projectDetailKicker').textContent = project.subtitle[currentLang];
      document.getElementById('projectDetailTitle').textContent = project.title[currentLang];
      document.getElementById('projectDetailSubtitle').textContent = project.desc[currentLang];
      document.getElementById('projectDetailYear').textContent = project.year;
      document.getElementById('projectDetailRole').textContent = project.role[currentLang];
      document.getElementById('projectDetailStack').textContent = project.stack.join(' / ');
      document.getElementById('projectDetailDesc').textContent = project.desc[currentLang];

      const image = document.getElementById('projectDetailImage');
      image.src = project.image;
      image.alt = project.title[currentLang];
      image.onerror = function () { this.src = project.fallback; };

      document.getElementById('projectDetailResult').textContent =
        project.result ? project.result[currentLang] : '';

      const moreProjects = PROJECTS.filter((item) => item.id !== project.id);
      document.getElementById('projectDetailMore').innerHTML = moreProjects.map((item) => `
        <article class="project-card relative rounded-2xl overflow-hidden bg-surface aspect-[4/3] cursor-pointer" data-project-id="${item.id}">
          <img src="${item.image}" alt="${item.title[currentLang]}" onerror="this.src='${item.fallback}'" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
          <div class="absolute left-5 bottom-5 right-5 text-white">
            <h3 class="font-display text-xl sm:text-2xl font-semibold">${item.title[currentLang]}</h3>
            <p class="text-xs text-white/70 mt-1">${item.subtitle[currentLang]}</p>
          </div>
        </article>
      `).join('');
      bindProjectCardClicks(document.getElementById('projectDetailMore'));
    }

    const VALID_ROUTES = ['home', 'about', 'work', 'contact', 'project'];
    function navigateRoute(route, projectId) {
      if (!VALID_ROUTES.includes(route)) route = 'home';
      history.pushState({ route, projectId: projectId || null }, '', window.location.pathname);
      handleRoute();
    }

    function handleRoute() {
      const state = history.state || {};
      const route = VALID_ROUTES.includes(state.route) ? state.route : 'home';
      const projectId = state.projectId || null;
      const activeRoute = VALID_ROUTES.includes(route) ? route : 'home';
      document.querySelectorAll('.page-view').forEach((view) => {
        view.classList.toggle('is-active', view.id === (activeRoute === 'project' ? 'view-project' : `view-${activeRoute}`));
      });
      if (route === 'project') renderProjectDetail(projectId);
      window.scrollTo({ top: 0, behavior: 'instant' });
      observeReveals();
    }

    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-route]');
      if (!link) return;
      event.preventDefault();
      navigateRoute(link.dataset.route);
    });

    window.addEventListener('popstate', handleRoute);

    if (window.location.hash) {
      const hashParts = window.location.hash.replace('#', '').split('/');
      const route = hashParts[0] === 'project' ? 'project' : hashParts[0];
      history.replaceState(
        { route: VALID_ROUTES.includes(route) ? route : 'home', projectId: hashParts[1] || null },
        '',
        window.location.pathname
      );
    } else if (!history.state || !history.state.route) {
      history.replaceState({ route: 'home', projectId: null }, '', window.location.pathname);
    }

    let revealObserver = null;
    function observeReveals() {
      if (revealObserver) revealObserver.disconnect();
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      document.querySelectorAll('.page-view.is-active .reveal').forEach((el) => {
        el.classList.remove('is-visible');
        revealObserver.observe(el);
      });
    }

    /* -------------------------------------------------------
       9. CONTACT FORM VALIDATION
       ------------------------------------------------------- */
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const name = document.getElementById('inputName').value.trim();
      const email = document.getElementById('inputEmail').value.trim();
      const scope = document.getElementById('inputScope');
      const scopeText = scope.options[scope.selectedIndex]?.text || '';
      const details = document.getElementById('inputDetails').value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !details) {
        showToast(TRANSLATIONS[currentLang].formErrorToast);
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.classList.add('opacity-60', 'cursor-not-allowed');

      fetch(form.action, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: new FormData(form),
      })
        .then(async (response) => {
          const data = await response.json().catch(() => ({}));
          if (!response.ok) {
            throw new Error(data.error || data.message || 'Form submission failed');
          }
          showToast(TRANSLATIONS[currentLang].formSuccessToast);
          form.reset();
        })
        .catch(() => {
          showToast(TRANSLATIONS[currentLang].formErrorToast);
        })
        .finally(() => {
          submitButton.disabled = false;
          submitButton.classList.remove('opacity-60', 'cursor-not-allowed');
        });
    });

    /* -------------------------------------------------------
       10. HEADER BORDER & INIT
       ------------------------------------------------------- */
    window.addEventListener('scroll', () => {
      const header = document.getElementById('siteHeader');
      if (window.scrollY > 12) {
        header.classList.add('border-hairline');
        header.classList.remove('border-transparent');
      } else {
        header.classList.remove('border-hairline');
        header.classList.add('border-transparent');
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.langBtn));
    });

    async function loadPortfolioData() {
      try {
        const response = await fetch('./data/site.json', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Could not load site data: ${response.status}`);
        CMS_DATA = await response.json();

        if (CMS_DATA.projects) {
          PROJECTS = CMS_DATA.projects.map((project) => ({
            ...project,
            desc: project.description || project.desc || {},
            fallback: project.fallback || project.image,
          }));
        }
        if (CMS_DATA.services) SERVICES = CMS_DATA.services;
        if (CMS_DATA.experience) {
          EXPERIENCES = CMS_DATA.experience.map((item) => ({
            ...item,
            desc: item.description || item.desc || {},
          }));
        }
      } catch (error) {
        console.warn(error);
      }
    }

    document.getElementById('copyrightYear').textContent = new Date().getFullYear();
    loadPortfolioData().finally(() => {
      setLanguage('ru');
      handleRoute();
      updateClock();
      setInterval(updateClock, 1000);
    });

