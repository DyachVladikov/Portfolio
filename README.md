# Dyachkov Vladislav — Portfolio (Vite + React + TS)

## Запуск
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # прод-сборка в dist/
npm run preview
```

## Где что лежит
- `src/data/content.ts` — все тексты, проекты, контакты (единый источник правды).
- `src/sections/*` — секции страницы (пока заготовки, собираются по `CLAUDE.md`).
- `src/styles/index.css` — дизайн-токены (ч/б палитра, шрифты).
- `public/` — положи сюда: `Dyachkov_Vladislav_Frontend_Developer_CV.pdf`,
  портрет для Hero, и скриншоты проектов в `public/projects/<name>/`.

## Дальше — в VS Code с Claude Code
1. Установи расширение **Claude Code** (издатель Anthropic) из Extensions.
2. Открой эту папку как workspace (один корень, режим Trusted).
3. В панели Claude Code напиши: «Продолжай сборку по CLAUDE.md, начни с Hero».
   Агент прочитает `CLAUDE.md` автоматически в начале сессии.
