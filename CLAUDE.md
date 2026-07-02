# CLAUDE.md — Portfolio of Vladislav Dyachkov (Frontend Developer)

> Context handoff from the design phase. Read this fully at the start of each session.
> All copy lives in `src/data/content.ts` — never hardcode text in components, import it.

## 1. Project

One-page portfolio site. Stack: **Vite + React 18 + TypeScript**. Russian UI text,
English for the big display words (role, labels). Goal: land a junior/mid frontend role.
Emphasis is on **pet projects** (the portfolio replaces thin work experience).

## 2. Visual identity (APPROVED — do not change without asking)

- **Monochrome / black & white + metallic-silver**, premium-dark. Reference vibe:
  sleek SaaS dark (SEOtalos) + oversized editorial typography.
- **No purple, no other accent colors.** Accent = silver/chrome (`--accent`).
- Tokens are in `src/styles/index.css`:
  bg `#070707`, panel `#111114`, border `#262626`, text `#f4f4f5`,
  muted `#9a9aa2`, faint `#6e6e76`, accent `#dcdcdc`.
- Fonts: display = **Archivo** (huge bold headings), body = **Inter**, mono = **JetBrains Mono**
  (labels/eyebrows are mono uppercase with letter-spacing). Self-host before production.
- Signature treatments:
  - Oversized role headline with **outline + filled** contrast
    (e.g. `FRONTEND` outlined via `-webkit-text-stroke`, `DEVELOPER` filled silver gradient).
  - **Chrome 4-point sparkles** and thin **orbit arcs** as decoration (subtle, never busy).
  - Glassmorphism / soft borders on cards.

## 3. Styling & libs (defaults — switch if you prefer)

- Styling: **CSS Modules** per component (`Section.module.css`) using the CSS variables.
  Scaffold currently uses a single `index.css`; split into modules as you build.
  (If the owner prefers Tailwind, migrate — tokens map cleanly to a theme.)
- Animations: **framer-motion** (installed) for reveals + the coverflow/fan.
- Icons: **lucide-react** (installed). Brand marks (GitHub/Telegram) from lucide.
- Keep it accessible: real buttons/links, alt text, `prefers-reduced-motion` fallback
  for the heavier animations.

## 4. Sections (in order) — build these

Anchors/components already wired in `src/App.tsx` and `src/sections/*`.

1. **Navbar** (sticky) — `DV` monogram left; nav (Главная, Обо мне, Навыки, Проекты, Контакты);
   right: socials + "Связаться" button. Active-link highlight on scroll. Mobile burger.
2. **Hero** (`#hero`) — the showpiece:
   - Status pill "AVAILABLE FOR WORK".
   - Giant role headline `FRONTEND` (outline) over `DEVELOPER` (filled silver gradient).
   - Name line under it (mono, letter-spaced).
   - Tagline (`profile.tagline`) + CTAs: "View projects" (scroll) and "Download CV"
     (`contacts.cvPath`).
   - Right side: **portrait** (`/public` image) framed by **orbit arcs + 2 sparkles on the ring**
     (the arcs must read as ONE cohesive element, sparkles sit ON the ring — learned this in design).
3. **About** (`#about`) — `profile.about` (2 paragraphs) + portrait/visual.
4. **Skills** (`#skills`) — grouped list from `skills` (NO percentages — deliberate),
   tech icons, plus `languages` and `education` nearby (or education can be its own block).
5. **Projects** (`#projects`) — THE main block, two parts:
   - **Deployed** (`deployedProjects`): big feature cards, large preview + description + stack
     chips + **Live demo** & **GitHub** buttons. Todo App: highlight the **Telegram integration**
     (`features` + `telegramBot`) as a distinct badge/strip — it's the key differentiator.
   - **Pet projects** (`petProjects`): interactive **coverflow** (3D carousel). Center card forward,
     sides angled in depth; clickable arrows/dots to rotate. On hover of the active card:
     dim the rest and burst its **gallery** — a main screenshot with 2–3 smaller ones around it
     (images come from `petProjects[].images`, add to `/public/projects/<name>/`). GitHub link per card.
     (This exact interaction was approved in design — keep it.)
6. **Process** (`#process` inside projects/main flow) — `process` steps as a horizontal chain with arrows.
7. **Contact** (`#contact`) — big CTA + `contacts` (email, telegram, github) as links.
8. **Footer** — name, github, year, dup nav/socials.

## 5. Content rules

- Import everything from `src/data/content.ts`. Update that file, not components, for copy changes.
- Real assets to drop in `/public`: the CV PDF (`contacts.cvPath`), the Hero portrait,
  and project screenshots under `/public/projects/<slug>/`.
- The owner's processed portrait + PDF résumé already exist (delivered separately) — place them in `/public`.

## 6. Conventions

- Functional components, hooks, named files matching component (`Hero.tsx` → `export default Hero`).
- One section = one folder/file + its `.module.css`. Shared bits in `src/components/`.
- Strict TypeScript (already on). No `any`. Type props.
- Keep the bundle lean; lazy-load heavy/below-the-fold pieces if needed.
- Commit in small focused steps; conventional-ish messages.

## 7. Build order suggestion

1. Layout primitives + Navbar + tokens split into modules.
2. Hero (typography + portrait + orbit arcs).
3. Projects deployed cards.
4. Projects pet coverflow + hover gallery.
5. About, Skills, Process, Contact, Footer.
6. Responsive pass (mobile burger, stacking), reduced-motion, polish.

## 8. Commands

`npm install` · `npm run dev` · `npm run build` · `npm run preview`

# Описание архитектуры и стандартов проекта

Этот файл содержит строгие правила по стеку технологий, структуре директорий и написанию кода. Всегда следуй этим инструкциям при генерации, рефакторинге или анализе кода.

## 1. Стек технологий

- **Frontend:** React, TypeScript, Vite.
- **Стилизация:** SCSS.

## 2. Глобальная структура репозитория

Проект представляет собой монорепозиторий. В корневой папке всегда создаются две основные директории:

- `client/` — frontend-часть (React/Vite).
- `server/` — backend-часть (Node.js/Express или др.).

Все команды, касающиеся фронтенда, должны выполняться внутри папки `client/`.

## 3. Структура папки Client

Фронтенд-приложение имеет следующую архитектуру внутри `client/src/`:

- `api/` — запросы к серверу.
- `assets/` — статические файлы (картинки, иконки, шрифты).
- `components/` — переиспользуемые UI-компоненты.
- `context/` — React Context.
- `hooks/` — кастомные React-хуки.
- `layouts/` — компоненты-обертки для страниц.
- `pages/` — компоненты целых страниц.
- `styles/` — глобальные стили и переменные (добавляются вручную).

В корне `client/src/` находятся точки входа: `App.tsx` и `main.tsx`.

## 4. Правила создания компонентов, страниц и лейаутов

Каждый компонент (а также страница или лейаут) должен располагаться в собственной папке.
Обязательный состав папки компонента `ComponentName`:

1. `ComponentName.tsx` — логика и разметка компонента.
2. `ComponentName.module.scss` (или `.scss`) — стили компонента.
3. `index.ts` — файл для удобного импорта с реэкспортом следующего вида:
   export { default } from "./ComponentName";

_Пример импорта такого компонента:_ `import ComponentName from '@/components/ComponentName';`

никогда не пиши комментарии в коде!

## 5. Настройка импортов (Path Aliases)

В проекте используются алиасы путей для чистоты импортов. Знак `@` всегда ссылается на директорию `client/src/`.
При генерации конфигураций (`vite.config.ts` и `tsconfig.json`) обязательно добавляй настройку алиасов:

- В `tsconfig.json`: `"paths": { "@/*": ["./src/*"] }`
- В `vite.config.ts`: настройка `resolve.alias` для `@`.
  Всегда используй абсолютные импорты через `@` вместо длинных относительных путей (напр., `../../`).
  обязательно настрой автоимпорт, чтобы по дефолту он использовал `@`

## 6. Базовая стилизация

Глобальная папка `styles` закидывается в проект вручную.
Для правильной работы стилей и сброса дефолтных настроек браузера обязательно подключение библиотеки. При инициализации проекта (или при обновлении зависимостей) учитывай, что должна быть установлена и импортирована следующая библиотека:
`npm install @a1rth/css-normalize@latest`

## 7. нейминг элементов в разметке

всю стилизацию делаем по методолгии BEM :
`block__element--modificator`

Все компоненты пишутся в camelCase нотации, но стили пишуться в kebab-case нотации
пример:
`ComponentName` - tsx
`component-name` - scss

если компонент переиспользуемый, то что бы обьеденить несколько классов используем библиотеку classNames
`npm install classNames`

## типизация

если интерфейсы или типы используеются в разных частях проекта, то пишем их в отдельной папке Interfaces, если же нужно протипизировать к примеру пропсы, то пишем их в самом начале компонента(после импортов само собой)
