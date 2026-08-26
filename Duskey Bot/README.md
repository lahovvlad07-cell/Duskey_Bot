# Duskey Bot

Отдельный Telegram-бот для проекта Duskey. Его единственная задача —
открывать уже задеплоенный сайт (каталог) как Mini App по кнопке.
Никакой логики оплаты/заказов тут нет — это всё на сайте (`duskey.zip`).

## Структура

```
bot.js          — вся логика бота (long polling)
package.json
.env.example
```

## Запуск

```bash
npm install
cp .env.example .env     # впишите BOT_TOKEN и SITE_URL
npm start                 # node bot.js
```

Переменные в `.env`:

- `BOT_TOKEN` — токен бота из [@BotFather](https://t.me/BotFather) (`/newbot`
  или `/token`, если бот уже создан).
- `SITE_URL` — адрес вашего задеплоенного сайта, например
  `https://duskey.vercel.app` (тот же домен, что вы указали в
  `SITE_URL` сайта, без слэша на конце).
- `SUPPORT_URL` — необязательно, ссылка на поддержку (по умолчанию
  `https://t.me/Duskey_Support`).

После `npm start` бот должен написать в консоль `✅ Duskey bot запущен`.
Проверьте `/start` в самом боте в Telegram.

## Как это работает

- `/start` — приветствие + кнопка «🛍 Открыть каталог», которая открывает
  `SITE_URL` прямо внутри Telegram (Mini App, тип кнопки `web_app`).
  Для этого **не нужно** ничего регистрировать в BotFather — работает сразу.
- `/help` — короткая справка со ссылкой на поддержку.
- Кнопка «💬 Поддержка» ведёт на `SUPPORT_URL`.

## Хостинг (бот должен работать постоянно)

Бот использует long polling — значит процесс должен быть запущен
круглосуточно (в отличие от сайта на Vercel, куда его нельзя положить —
serverless-функции Vercel не держат постоянное соединение). Варианты:

- Простой VPS: `npm install`, затем держать процесс через `pm2` или
  `systemd` (`pm2 start bot.js --name duskey-bot`).
- Railway / Render (Background Worker, не Web Service) / Fly.io — задать
  `BOT_TOKEN`, `SITE_URL`, `SUPPORT_URL` как переменные окружения, команда
  запуска `npm start`.

## Необязательно: кнопка меню бота (≡ рядом со строкой ввода)

Чтобы «Открыть каталог» было доступно не только через `/start`, но и как
постоянная кнопка меню бота, один раз настройте в @BotFather:

```
/mybots → выбрать Duskey → Bot Settings → Menu Button → Configure Menu Button
```

и укажите тот же `SITE_URL`. Это делается один раз в личном кабинете
BotFather и не требует изменений в коде.
