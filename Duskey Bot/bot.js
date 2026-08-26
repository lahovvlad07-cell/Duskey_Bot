// bot.js — Telegram-бот Duskey. Единственная задача: приветствовать
// пользователя и открывать каталог (уже задеплоенный сайт) кнопкой Mini App.
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = process.env.BOT_TOKEN;
const SITE_URL = process.env.SITE_URL;
const SUPPORT_URL = process.env.SUPPORT_URL || 'https://t.me/Duskey_Support';

if (!BOT_TOKEN) {
  console.error('❌ Не задан BOT_TOKEN в .env (токен получить у @BotFather)');
  process.exit(1);
}
if (!SITE_URL) {
  console.error('❌ Не задан SITE_URL в .env (адрес задеплоенного сайта, напр. https://your-project.vercel.app)');
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

console.log('✅ Duskey bot запущен (long polling)');
console.log('   SITE_URL =', SITE_URL);

// Render (и другие "Web Service"-хостинги) ожидают, что процесс слушает
// HTTP-порт — иначе считают деплой неудачным и перезапускают его по кругу.
// Сам бот работает через long polling и порт ему не нужен, поэтому просто
// поднимаем пустой HTTP-сервер-заглушку, отвечающую "ok" на любой запрос.
if (process.env.PORT) {
  require('http')
    .createServer((req, res) => res.end('ok'))
    .listen(process.env.PORT, () => {
      console.log('   HTTP-заглушка для Render слушает порт', process.env.PORT);
    });
}

function mainKeyboard() {
  return {
    inline_keyboard: [
      [{ text: '🛍 Открыть каталог', web_app: { url: SITE_URL } }],
      [{ text: '💬 Поддержка', url: SUPPORT_URL }],
    ],
  };
}

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    'Добро пожаловать в *Duskey* 👋\n\n' +
      'Здесь можно пополнить Steam, купить Telegram Stars, Premium, подписки и игры.\n\n' +
      'Жми кнопку ниже, чтобы открыть каталог.',
    { parse_mode: 'Markdown', reply_markup: mainKeyboard() }
  );
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    'Команды:\n/start — открыть каталог\n/help — эта справка\n\n' +
      `По вопросам — ${SUPPORT_URL}`
  );
});

// Кнопка каталога также доступна из главного меню бота (иконка ≡ рядом со
// строкой ввода), если её один раз настроить через @BotFather — см. README.
bot.on('polling_error', (err) => {
  console.error('Polling error:', err.message);
});
