// Single source of truth for all site content (real data).
import type { DeployedProject, PetProject } from "@/shared/config/types";

export const profile = {
  firstName: "VLADISLAV",
  lastName: "DYACHKOV",
  role: "FRONTEND DEVELOPER",
  available: true,
  tagline:
    "Разрабатываю веб-приложения от интерфейса до рабочей логики и связки с данными.",
  about: [
    "Frontend-разработчик, специализируюсь на современных, быстрых и отзывчивых интерфейсах на React и TypeScript. Делаю так, чтобы интерфейсом было удобно пользоваться, а код оставался чистым и понятным.",
    "Основную базу собрал на собственных проектах — от витрины недвижимости до полноценного таск-менеджера с авторизацией и Telegram-ботом. Быстро разбираюсь в новом, не боюсь незнакомых задач и довожу начатое до рабочего результата. Сейчас получаю высшее образование и ищу возможность расти как frontend-разработчик в команде.",
    "В техническом плане уверенно работаю с современным стеком инструментов, включая Next.js и Vite, настраиваю процессы CI/CD и деплой через GitHub Actions и Vercel, а для стилизации применяю SCSS, строго придерживаясь методологии BEM. Помимо уверенной работы с визуальной частью и бизнес-логикой, имею прочную базу в алгоритмах и структурах данных — это помогает мне находить элегантные решения для сложных задач и писать производительный, масштабируемый код. Я стремлюсь не просто выполнять поставленные таски, а глубоко понимать архитектуру приложения, применять лучшие инженерные практики и приносить реальную пользу продукту.",
  ],
};

export const contacts = {
  email: "dyachvladikov08@gmail.com",
  telegram: "@Whatsislove08",
  telegramUrl: "https://t.me/Whatsislove08",
  github: "https://github.com/DyachVladikov",
  cvPath: "/Dyachkov_Vladislav_Frontend_Developer_CV.pdf", // put PDF in /public
};

// Skills: grouped, NO percentages (deliberate decision).
export const skills = [
  { group: "Языки", items: ["JavaScript", "TypeScript"] },
  { group: "Frontend", items: ["React", "HTML", "CSS / SCSS", "Тесты"] },
  { group: "Backend / Data", items: ["Node.js", "MongoDB"] },
  { group: "Инструменты", items: ["Git", "Figma"] },
];

export const testKinds = [
  "Unit (Jest)",
  "Интеграционные / e2e",
  "React Testing Library",
];

export const languages = [
  { name: "Русский", level: "родной" },
  { name: "English", level: "A2" },
];

export const education = [
  {
    place: "НИУ «БелГУ»",
    detail: "Информационные системы и технологии",
    note: "в процессе",
  },
  {
    place: "Среднее профессиональное (с отличием)",
    detail: "Специалист по информационным сетям и программированию",
    note: "",
  },
];

// Deployed projects -> big "feature" cards with live demo + github.
export const deployedProjects: DeployedProject[] = [
  {
    name: "Estatein",
    subtitle: "Магазин недвижимости",
    description:
      "Адаптивная многостраничная витрина с подключённым бэкендом и базой данных.",
    stack: ["React", "TypeScript", "Vite", "MongoDB", "Vercel"],
    demo: "https://estatein-plo1.vercel.app",
    github: "https://github.com/DyachVladikov/Estatein",
    preview: "/projects/estatein/cover.png",
    features: [],
  },
  {
    name: "Todo App",
    subtitle: "Таск-менеджер с Telegram-ботом",
    description:
      "Полностью рабочее приложение: открытие и авторизация через Telegram-бота, рассылка уведомлений через бота, удобный UI.",
    stack: ["React", "TypeScript", "Vite", "MongoDB", "Vercel", "Telegram"],
    demo: "https://todo-y2j9.vercel.app",
    github: "https://github.com/DyachVladikov/TODO",
    preview: "/projects/todo-app/cover.png",
    features: [
      "Открытие через Telegram-бота",
      "Авторизация через Telegram",
      "Рассылки через бота",
    ],
    telegramBot: "https://t.me/do_now_manager_bot",
  },
];

// Non-deployed pet projects -> coverflow / fan with hover gallery (images only + GitHub).
export const petProjects: PetProject[] = [
  {
    name: "Stream-Vibe",
    description: "Сайт для просмотра фильмов и сериалов",
    github: "https://github.com/DyachVladikov/Stream-vibe",
    images: [
      "/projects/stream-vibe/stream-main.png",
      "/projects/stream-vibe/stream-1.png",
      "/projects/stream-vibe/stream-2.png",
      "/projects/stream-vibe/stream-3.png",
    ] as string[],
  },
  {
    name: "Shop-Go",
    description: "Интернет-магазин одежды",
    github: "https://github.com/DyachVladikov/Shop-Go",
    images: [
      "/projects/shop-go/shopGo-main.png",
      "/projects/shop-go/shopGo-1.png",
      "/projects/shop-go/shopGo-2.png",
      "/projects/shop-go/shopGo-3.png",
    ] as string[], // add screenshots to /public/projects/shop-go/*
  },
  {
    name: "Planto",
    description: "Интернет-магазин по покупке растений",
    github: "https://github.com/quitovsky/Planto",
    images: [
      "/projects/planto/planto-main.png",
      "/projects/planto/planto-1.png",
      "/projects/planto/planto-2.png",
      "/projects/planto/planto-3.png",
    ] as string[],
  },
];

export const experience = [
  {
    title: "Freelance / частные заказы",
    text: "Разработка и доработка сайтов и веб-приложений под заказ.",
  },
  {
    title: "Собственные проекты (pet projects)",
    text: "Full-cycle разработка от интерфейса до бэкенда и базы данных.",
  },
];

// Work process (4–5 steps).
export const process = [
  { n: "01", title: "Обсуждение", text: "Анализ задачи и пожеланий" },
  { n: "02", title: "Проектирование", text: "Структура и прототип" },
  { n: "03", title: "Разработка", text: "Вёрстка и программирование" },
  { n: "04", title: "Тестирование", text: "Проверка и исправление ошибок" },
  { n: "05", title: "Запуск", text: "Публикация и поддержка" },
];

export const nav = [
  { label: "Главная", href: "#hero" },
  { label: "Обо мне", href: "#about" },
  { label: "Навыки", href: "#skills" },
  { label: "Проекты", href: "#projects" },
  { label: "Контакты", href: "#contact" },
];

export const sections = {
  about: {
    eyebrow: "Обо мне",
    title: "Коротко о себе",
  },
  skills: {
    eyebrow: "Навыки",
    title: "Стек и инструменты",
    languagesTitle: "Языки общения",
    educationTitle: "Образование",
  },
  projects: {
    eyebrow: "Проекты",
    title: "Избранные проекты",
    deployedTitle: "Задеплоено",
    petTitle: "Pet-проекты",
  },
  process: {
    eyebrow: "Процесс",
    title: "Как я работаю",
  },
  contact: {
    eyebrow: "Контакты",
    title: "Давайте поработаем вместе",
    text: "Открыт к junior/middle frontend-позициям, фрилансу и интересным задачам. Напишите удобным способом — отвечу быстро.",
  },
};
