/*
 * The Passenger — ALL personal data and page text lives here.
 * main.js only renders it. Edit this file to update the site.
 *
 * Every visible text is { en: "...", uz: "..." }.
 * A plain string (names, brands, URLs, "HTML, CSS, JavaScript") is the same in both languages.
 * Uzbek is written in Latin script with ‘ for o‘/g‘ and ’ for the tutuq belgisi (ta’lim).
 *
 * Rule: only real facts. No invented achievements, numbers or titles.
 */
const DATA = {
  site: {
    brand: "The Passenger",
    year: 2026
  },

  // Interface texts: menu, section headings, language switch.
  ui: {
    nav: [
      { href: "#about",    label: { en: "About",    uz: "Men haqimda" } },
      { href: "#route",    label: { en: "Route",    uz: "Yo‘lim" } },
      { href: "#projects", label: { en: "Projects", uz: "Loyihalar" } },
      { href: "#skills",   label: { en: "Skills",   uz: "Ko‘nikmalar" } },
      { href: "#next",     label: { en: "Next stop", uz: "Keyingi bekat" } },
      { href: "#contact",  label: { en: "Contact",  uz: "Aloqa" } }
    ],
    navLabel: { en: "Sections", uz: "Bo‘limlar" },
    languageSwitch: { en: "Language", uz: "Til" },
    sections: {
      about:     { en: "About me",   uz: "Men haqimda" },
      route:     { en: "The route",  uz: "Bosib o‘tgan yo‘lim" },
      projects:  { en: "Projects",   uz: "Loyihalar" },
      skills:    { en: "Skills",     uz: "Ko‘nikmalar" },
      languages: { en: "Languages",  uz: "Tillar" },
      goals:     { en: "Next stop",  uz: "Keyingi bekat" }
    }
  },

  // Contact links. Used in the hero, the contact section and the mobile bottom buttons.
  contacts: [
    { name: "Telegram",  url: "https://t.me/a_janibekovich",             handle: "@a_janibekovich" },
    { name: "Instagram", url: "https://www.instagram.com/a_janibekov1ch/", handle: "@a_janibekov1ch" }
  ],

  // Hero (top of the page). Name is shown on two lines.
  hero: {
    firstName: "Abubakir",
    lastName: "Abdurahmonov",
    // Photo: put the file at this path and it appears automatically.
    // Until then a monogram of the initials ("AA") is shown.
    photo: "assets/photo.jpg",
    location: { en: "Tashkent, Uzbekistan", uz: "Toshkent, O‘zbekiston" },
    age: 19,
    role: { en: "Management student · Technology · Business · AI", uz: "Menejment talabasi · Texnologiya · Biznes · AI" },
    motto: { en: "Still learning. Still exploring.", uz: "Hamon o‘rganyapman. Hamon izlanyapman." },
    routeButton: { en: "My route ↓", uz: "Yo‘limni ko‘rish ↓" }
  },

  // Labels for the transit map drawing (used by the previous design; kept for reuse).
  // `stops` go in this order along the line: Cashier, IELTS, TDTU, Knowledge LCC, Frontend certificate.
  map: {
    label: {
      en: "Life route drawn as a transit line with stops: Cashier, IELTS 6.0, TDTU, Knowledge LCC, School 21, and the next stop Data and Business Analysis",
      uz: "Hayot yo‘li metro chizig‘i ko‘rinishida. Bekatlar: kassir, IELTS 6.0, TDTU, Knowledge LCC, School 21 va keyingi bekat — ma’lumotlar va biznes-tahlil"
    },
    caption: { en: "The route so far", uz: "Hozirgacha bosib o‘tgan yo‘lim" },
    stops: [
      { title: { en: "Cashier", uz: "Kassir" },  sub: { en: "2 years with customers", uz: "2 yil mijozlar bilan" } },
      { title: "IELTS Academic 6.0",            sub: { en: "June 2025", uz: "2025-yil, iyun" } },
      { title: "TDTU",                          sub: { en: "Management, 2nd year", uz: "Menejment, 2-kurs" } },
      { title: "Knowledge LCC",                 sub: { en: "English teacher", uz: "Ingliz tili ustozi" } },
      { title: "Frontend",                      sub: { en: "certificate", uz: "sertifikati" } }
    ],
    now:  { en: "School 21 — now", uz: "School 21 — hozir" },
    next: { en: "Next: Data & Business Analysis", uz: "Keyingi: ma’lumotlar va biznes-tahlil" }
  },

  // Numbers strip under the hero. `accent` is shown in yellow after `value`.
  numbers: [
    { value: "6", accent: ".0", label: "IELTS Academic" },
    { value: "2", accent: "+",  label: { en: "years of work experience", uz: "yillik ish tajribasi" } },
    { value: "4", accent: "+",  label: { en: "languages spoken", uz: "tilda so‘zlashaman" } },
    { value: "3",               label: { en: "certificates", uz: "ta sertifikat" } }
  ],

  // About me: one big lead sentence, normal paragraphs, and the pill tags.
  about: {
    lead: {
      en: "I'm a management student who sits where business meets technology — and I like to learn by building real things.",
      uz: "Men menejment talabasiman. Biznes va texnologiya tutashgan joyda turaman va real narsalar yaratib o‘rganishni yaxshi ko‘raman."
    },
    paragraphs: [
      {
        en: "My path mixes management, education, digital services and IT. I study Management at Tashkent State Technical University and software at School 21. At Knowledge Learning Center I teach English grammar to beginner groups and help create the center's visual content.",
        uz: "Yo‘limda menejment, ta’lim, raqamli xizmatlar va IT bir-biriga ulanib ketgan. Toshkent davlat texnika universitetida menejment, School 21’da esa dasturlash bo‘yicha o‘qiyman. Knowledge Learning Center’da boshlang‘ich guruhlarga ingliz tili grammatikasidan dars beraman va markazning vizual kontentini yaratishga yordamlashaman."
      },
      {
        en: "I believe that people who understand both how a business works and how technology works can solve real problems. That's why I'm focusing on Data Analytics, Business Analysis and AI — and working on my first real e-commerce product.",
        uz: "Biznes qanday ishlashini ham, texnologiya qanday ishlashini ham tushunadigan odam haqiqiy muammolarni hal qila oladi, deb ishonaman. Shu sababli ma’lumotlar tahlili, biznes-tahlil va sun’iy intellektga e’tibor qaratyapman — hamda ilk haqiqiy e-commerce mahsulotim ustida ishlayapman."
      }
    ],
    pillars: [
      { en: "Management", uz: "Menejment" },
      { en: "Education",  uz: "Ta’lim" },
      { en: "Technology", uz: "Texnologiya" },
      { en: "Business",   uz: "Biznes" },
      "AI"
    ]
  },

  // The route (timeline), newest first. `now: true` marks the current stop (yellow dot).
  route: [
    {
      label: { en: "Now", uz: "Hozir" },
      title: "School 21",
      text: {
        en: "Passed the 14-day Intensive and entered the core program in summer 2026.",
        uz: "14 kunlik intensivdan o‘tib, 2026-yil yozida asosiy dasturga qabul qilindim."
      },
      items: [
        { en: "Peer-to-peer IT projects and teamwork", uz: "Peer-to-peer IT loyihalar va jamoada ishlash" },
        { en: "Frontend & backend fundamentals", uz: "Frontend va backend asoslari" },
        { en: "Interest in Business, System and Data Analysis", uz: "Biznes, tizim va ma’lumotlar tahliliga qiziqish" }
      ],
      now: true
    },
    {
      label: { en: "2nd year", uz: "2-kurs" },
      title: { en: "Tashkent State Technical University", uz: "Toshkent davlat texnika universiteti" },
      text: { en: "Management (full-time), Faculty of Oil and Gas.", uz: "Menejment (kunduzgi ta’lim), Neft va gaz fakulteti." },
      items: [
        { en: "Management, economics and business fundamentals", uz: "Menejment, iqtisodiyot va biznes asoslari" }
      ]
    },
    {
      label: { en: "Teaching", uz: "O‘qituvchilik" },
      title: "Knowledge Learning Center",
      text: {
        en: "English teacher and assistant in organizing the learning process.",
        uz: "Ingliz tili o‘qituvchisi, o‘quv jarayonini tashkil qilishda ham yordam beraman."
      },
      items: [
        { en: "Starter and Beginner groups", uz: "Starter va Beginner guruhlari" },
        { en: "Grammar lessons, materials and tests", uz: "Grammatika darslari, materiallar va testlar" },
        { en: "Assessing students' progress", uz: "O‘quvchilarning o‘sishini baholash" },
        { en: "Visual content for the center", uz: "Markaz uchun vizual kontent" }
      ]
    },
    {
      label: { en: "Freelance", uz: "Frilans" },
      title: { en: "Smart Services — digital services", uz: "Smart Services — raqamli xizmatlar" },
      text: {
        en: "Ran my own digital services for students via Telegram.",
        uz: "Telegram orqali talabalarga o‘zimning raqamli xizmatlarimni ko‘rsatganman."
      },
      items: [
        { en: "Word & Excel documents, presentations", uz: "Word va Excel hujjatlari, taqdimotlar" },
        { en: "Video editing and audio (Adobe Audition)", uz: "Video montaj va audio (Adobe Audition)" },
        { en: "Graphic design", uz: "Grafik dizayn" }
      ]
    },
    {
      label: { en: "2 years", uz: "2 yil" },
      title: { en: "Cashier", uz: "Kassir" },
      text: {
        en: "Where I learned responsibility, speed and how to work with people every day.",
        uz: "Shu yerda mas’uliyatni, tezkorlikni va har kuni odamlar bilan ishlashni o‘rgandim."
      },
      items: [
        { en: "Customer service and payments", uz: "Mijozlarga xizmat ko‘rsatish va to‘lovlar" },
        { en: "Daily operations", uz: "Kundalik ishlar" }
      ]
    }
  ],

  // Project cards. `highlight: true` makes the card yellow.
  projects: [
    {
      title: { en: "Men's clothing e-commerce platform", uz: "Erkaklar kiyimi uchun onlayn-do‘kon platformasi" },
      status: { en: "In progress", uz: "Jarayonda" },
      items: [
        { en: "3 branches, separate stock for each", uz: "3 ta filial, har biriga alohida ombor" },
        { en: "Sizes & colours management", uz: "O‘lcham va ranglarni boshqarish" },
        { en: "Payme payments and reservations", uz: "Payme orqali to‘lov va bron qilish" },
        { en: "Delivery and staff dashboard", uz: "Yetkazib berish va xodimlar paneli" }
      ],
      highlight: true
    },
    {
      title: { en: "Knowledge LCC — digital branding", uz: "Knowledge LCC — raqamli brending" },
      status: { en: "Done", uz: "Tayyor" },
      items: [
        { en: "Brand GIFs and stickers", uz: "Brend GIF va stikerlari" },
        { en: "Published on GIPHY", uz: "GIPHY’da e’lon qilingan" },
        { en: "Visuals for Instagram", uz: "Instagram uchun vizuallar" }
      ]
    },
    {
      title: { en: "Games: chess, checkers, tic-tac-toe", uz: "O‘yinlar: shaxmat, shashka, X-O" },
      status: { en: "Live", uz: "Onlayn" },
      items: [
        { en: "Telegram Mini App", uz: "Telegram Mini App" },
        { en: "Play online with a friend", uz: "Do‘stingiz bilan onlayn o‘ynang" }
      ],
      link: { url: "oyin/", label: { en: "Play ↗", uz: "O‘ynash ↗" } }
    },
    {
      title: "The Passenger",
      status: { en: "Live", uz: "Onlayn" },
      items: [
        { en: "This personal portfolio website", uz: "Siz ko‘rib turgan shaxsiy portfolio sayt" },
        { en: "Built with HTML, CSS, JavaScript and AI tools", uz: "HTML, CSS, JavaScript va AI vositalari yordamida yaratilgan" }
      ]
    }
  ],

  // Skill groups: name + description.
  skills: [
    { name: "Frontend", text: "HTML, CSS, JavaScript" },
    { name: "Backend", text: { en: "Fundamentals (School 21)", uz: "Asoslari (School 21)" } },
    { name: { en: "AI tools", uz: "AI vositalari" }, text: { en: "Claude, ChatGPT, Claude Code, AI-assisted workflows", uz: "Claude, ChatGPT, Claude Code, AI yordamida ishlash" } },
    { name: { en: "Dev tools", uz: "Dasturlash vositalari" }, text: "VS Code, Git, GitLab, OpenCode" },
    { name: { en: "Data & business", uz: "Ma’lumotlar va biznes" }, text: { en: "Data analytics, business processes, management", uz: "Ma’lumotlar tahlili, biznes jarayonlari, menejment" } },
    { name: "Microsoft Office", text: "Word, Excel, PowerPoint" },
    { name: { en: "Design", uz: "Dizayn" }, text: "Canva, Photoshop" },
    { name: { en: "Video & audio", uz: "Video va audio" }, text: "CapCut, Adobe Audition" }
  ],

  // Languages: `level` is the bar width in percent (0–100).
  languages: [
    { name: { en: "Uzbek",   uz: "O‘zbekcha" },  level: 100, note: { en: "Native", uz: "Ona tili" } },
    { name: { en: "English", uz: "Inglizcha" },  level: 72,  note: "IELTS 6.0 · B2" },
    { name: { en: "Turkish", uz: "Turkcha" },    level: 50,  note: { en: "Conversational", uz: "Suhbat darajasi" } },
    { name: { en: "Russian", uz: "Ruscha" },     level: 25,  note: "A1–A2" },
    { name: { en: "Tajik",   uz: "Tojikcha" },   level: 15,  note: { en: "Basic", uz: "Boshlang‘ich" } }
  ],

  // "Next stop" goals.
  goals: [
    { en: "Become a professional in Data Analytics and Business Analysis", uz: "Ma’lumotlar tahlili va biznes-tahlil bo‘yicha professional bo‘lish" },
    { en: "Combine management and IT knowledge", uz: "Menejment va IT bilimlarini birlashtirish" },
    { en: "Use AI to build useful digital products", uz: "AI yordamida foydali raqamli mahsulotlar yaratish" },
    { en: "Reach C1 English", uz: "Ingliz tilini C1 darajasiga olib chiqish" },
    { en: "Work with international companies", uz: "Xalqaro kompaniyalar bilan ishlash" }
  ],

  // Contact section at the bottom (yellow).
  contact: {
    heading: { en: "Let's talk.", uz: "Keling, gaplashamiz." },
    text: {
      en: "Open to internships, projects, teaching and new ideas in business and technology.",
      uz: "Amaliyot, loyihalar, o‘qituvchilik hamda biznes va texnologiyadagi yangi g‘oyalar uchun ochiqman."
    }
  }
};
