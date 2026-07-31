# Таямніцы Беларусі

Интерактивная виртуальная экскурсия по заповедной природе Беларуси.

**Стек:** Next.js (App Router) · TypeScript · Tailwind CSS · Leaflet · Framer Motion

## Локальный запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # проверка production-сборки
npm start       # запуск после build
```

## Возможности

- Интерактивная карта Беларуси (схема / спутник)
- 12 объектов (заповедники, парки, заказники)
- Маршруты: Поозерье · Полесье · Символы страны
- Модалки: история, факты, медиа, значение для Беларуси
- Прогресс посещений + ссылка `?visited=…`
- Квиз и диплом
- Языки: **РУС** / **БЕЛ**

## Деплой (бесплатно на Vercel)

### 1. GitHub

1. Создайте репозиторий на [github.com/new](https://github.com/new) (можно **Private**).
2. Не добавляйте README/license при создании (репозиторий уже готов локально).
3. В папке проекта выполните (подставьте свой URL):

```bash
git remote add origin https://github.com/ВАШ_ЛОГИН/szyazhynkami.git
git branch -M main
git push -u origin main
```

### 2. Vercel

1. [vercel.com](https://vercel.com) → Sign up with **GitHub**
2. **Add New Project** → выберите репозиторий
3. Framework: **Next.js** (авто)
4. **Deploy** (env-переменные не нужны)

Сайт будет по адресу вида `https://szyazhynkami.vercel.app`.  
Каждый `git push` в `main` обновляет сайт.

## Лицензии фото

Снимки в `public/images/` — с **Wikimedia Commons** (свободные лицензии). См. `public/images/CREDITS.md`.
