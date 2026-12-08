import { google } from "googleapis";
import { config } from "./config.js";

const auth = new google.auth.GoogleAuth({
  credentials: config.googleCreds,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});
const sheets = google.sheets({ version: "v4", auth });

export async function aggiungiSegnalazione({ plot, nick, data, postino }) {
  await sheets.spreadsheets.values.append({
    spreadsheetId: config.sheetId,
    range: `${config.sheetName}!A:D`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [[plot, nick, data, postino]] },
  });
}