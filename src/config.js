import "dotenv/config";

function richiesta(nome) {
  const valore = process.env[nome];
  if (!valore) throw new Error(`Variabile d'ambiente mancante: ${nome}`);
  return valore;
}

function leggiCredenziali() {
  try {
    return JSON.parse(richiesta("GOOGLE_CREDS_JSON"));
  } catch (err) {
    throw new Error(
      "GOOGLE_CREDS_JSON non è un JSON valido (incollalo su una sola riga)."
    );
  }
}

export const config = {
  telegramToken: richiesta("TELEGRAM_TOKEN"),
  sheetId: richiesta("SHEET_ID"),
  sheetName: process.env.SHEET_NAME || "Foglio1",
  googleCreds: leggiCredenziali(),
};