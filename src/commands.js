import { aggiungiSegnalazione } from "./sheets.js";

const USO = "Uso: /segnala <ID Plot> <Nickname> <Postino>";

// Data di oggi nel formato AAAA-MM-GG, fuso orario italiano
function oggi() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" });
}

export function registraComandi(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(`Ciao! Per registrare una segnalazione scrivi:\n${USO}`)
  );

  bot.command("segnala", async (ctx) => {
    const args = ctx.match.trim().split(/\s+/).filter(Boolean);
    if (args.length < 3) return ctx.reply(USO);

    const [plot, nick, ...resto] = args;
    const postino = resto.join(" ");

    try {
      await aggiungiSegnalazione({ plot, nick, data: oggi(), postino });
      await ctx.reply(`Salvato: plot ${plot}, ${nick}, postino ${postino}`);
    } catch (err) {
      console.error(err);
      await ctx.reply("Errore nel salvataggio sul foglio.");
    }
  });
}