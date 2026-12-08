import { Bot } from "grammy";
import { config } from "./config.js";
import { registraComandi } from "./commands.js";
import { controllaAggiornamenti } from "./update.js";

const bot = new Bot(config.telegramToken);
registraComandi(bot);

bot.catch((err) => console.error("Errore del bot:", err.error));

bot.start({
  onStart: () => console.log("Bot avviato."),
});
controllaAggiornamenti();