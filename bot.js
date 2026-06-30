const TelegramBot = require('node-telegram-bot-api').default;
const translate = require('google-translate-api-x');

const token = 'ТОКЕН ТЕЛЕГРАММ НАХОДТЬСЯ В ПРИКРЕПЛЕННОМ К ЗАДАНИЮ txt ФАЙЛЕ';

const bot = new TelegramBot(token, { polling: true });

const userLanguages = {};

bot.onText(/\/start/i, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, ' Привет! Я бот-переводчик!\n\nОтправь мне текст, и я переведу его на выбранный язык.\n\nИспользуй /help для списка команд.');
});

bot.onText(/\/help/i, (msg) => {
    const chatId = msg.chat.id;
    const helpText = `
 Список команд:

/lang [код языка] - установить целевой язык
Примеры:
/lang ru - русский
/lang en - английский
/lang de - немецкий
/lang fr - французский
/lang es - испанский
/lang zh - китайский
/lang ja - японский

/translate текст - перевести текст
Или просто отправь текст!

/langs - показать список языков
    `;
    bot.sendMessage(chatId, helpText);
});

bot.onText(/\/langs/i, (msg) => {
    const chatId = msg.chat.id;
    const langs = `
 Доступные языки:

ru - Русский
en - English (Английский)
de - Deutsch (Немецкий)
fr - Français (Французский)
es - Español (Испанский)
it - Italiano (Итальянский)
pt - Português (Португальский)
zh - 中文 (Китайский)
ja - 日本語 (Японский)
ko - 한국어 (Корейский)
ar - العربية (Арабский)
hi - हिन्दी (Хинди)
    `;
    bot.sendMessage(chatId, langs);
});

bot.onText(/\/lang\s+(\w+)/i, (msg, match) => {
    const chatId = msg.chat.id;
    const langCode = match[1].toLowerCase();
    
    userLanguages[chatId] = langCode;
    bot.sendMessage(chatId, `Целевой язык установлен: ${langCode}`);
});

bot.onText(/\/translate\s+(.+)/i, async (msg, match) => {
    const chatId = msg.chat.id;
    const text = match[1];
    
    try {
        const targetLang = userLanguages[chatId] || 'ru';
        
        const result = await translate(text, { to: targetLang });
        
        bot.sendMessage(chatId, ` Перевод (${targetLang}):\n\n${result.text}`);
    } catch (error) {
        console.error('Translation Error:', error);
        bot.sendMessage(chatId, ' Ошибка при переводе. Попробуйте другой текст.');
    }
});

bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    
    if (!text || text.startsWith('/')) {
        return;
    }
    
    try {
        const targetLang = userLanguages[chatId] || 'ru';
        
        const result = await translate(text, { to: targetLang });
        
        bot.sendMessage(chatId, ` Перевод (${targetLang}):\n\n${result.text}`);
    } catch (error) {
        console.error('Translation Error:', error);
        bot.sendMessage(chatId, ' Ошибка при переводе.');
    }
});

console.log(' Бот-переводчик запущен!');