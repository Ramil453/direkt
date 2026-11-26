# Direkt Site

Новый фронтенд direkt.ink: Next.js (App Router) + TypeScript + SCSS.

## Требования
- Node.js 24.x (проверено на 24.19.0)
- npm

## Запуск
1. `npm install`
2. `cp .env.example .env.local` и при необходимости заполнить значения
3. `npm run dev` — dev-сервер на http://localhost:3000

## Команды
- `npm run dev` — разработка
- `npm run build` — продакшен-сборка
- `npm run start` — запуск собранной версии
- `npm run lint` — проверка ESLint

## Данные
Данные приходят из API Битрикса (JSON). Пока API нет, в `.env.local` стоит
`NEXT_PUBLIC_USE_MOCKS=true`, и данные берутся из `src/mocks`.
Формат ответов API описывается в `src/features/*/dto.ts`, преобразование в модели
фронта — в `mappers.ts`.

## Структура
- `src/app` — страницы и роутинг
- `src/components` — ui / layout / sections
- `src/features` — данные и логика по сущностям (проекты, статьи)
- `src/shared` — API-клиент, конфиг
- `src/styles` — токены, миксины, reset
- `src/mocks` — моки данных
