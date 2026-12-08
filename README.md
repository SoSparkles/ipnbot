# Telegram Bot Segnalazioni

Bot Telegram che registra automaticamente le segnalazioni su un foglio Google (Google Sheets).

Per ogni segnalazione salva:

| ID Plot | Nickname | Data Segnalazione | Postino |
|---------|----------|-------------------|---------|

## Comandi

```
/segnala <ID Plot> <Nickname> <Postino>
```

Esempio:

```
/segnala 123 Mario Luca
```

La data della segnalazione viene aggiunta automaticamente.

## Requisiti

- Node.js 18 o superiore
- Un bot Telegram (token da [@BotFather](https://t.me/BotFather))
- Un progetto Google Cloud con la Google Sheets API abilitata e un service account
- (Opzionale) una chiave [GroqCloud](https://console.groq.com) per interpretare messaggi in testo libero

## Installazione

```bash
git clone https://github.com/<tuo-utente>/<tuo-repo>.git
cd <tuo-repo>
npm install
```

## Configurazione

### 1. Bot Telegram
Scrivi a [@BotFather](https://t.me/BotFather), usa `/newbot` e copia il token.

### 2. Foglio Google
1. Crea un foglio con queste colonne nella prima riga:
   `ID Plot | Nickname | Data Segnalazione | Postino`
2. Copia l'ID del foglio dall'URL:
   `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`
3. Verifica che il nome della scheda coincida con quello usato in `src/sheets.js` (di default `Foglio1`).

### 3. Service account Google
1. Su [Google Cloud Console](https://console.cloud.google.com) crea un progetto e abilita la **Google Sheets API**.
2. Crea un **service account** e genera una chiave in formato JSON.
3. Condividi il foglio, con permesso di **Editor**, con l'email del service account.

### 4. Variabili d'ambiente
Copia il file di esempio e compilalo:

```bash
cp .env.example .env
```

| Variabile | Descrizione |
|-----------|-------------|
| `TELEGRAM_TOKEN` | Token del bot fornito da BotFather |
| `SHEET_ID` | ID del foglio Google |
| `GOOGLE_CREDS_JSON` | Contenuto del file JSON del service account, su una sola riga |
| `GROQ_API_KEY` | (Opzionale) chiave GroqCloud |

## Avvio

```bash
npm start
```

## Struttura del progetto

```
src/
├─ config.js     # lettura e validazione delle variabili d'ambiente
├─ index.js      # avvio del bot
├─ commands.js   # comandi Telegram
├─ sheets.js     # integrazione con Google Sheets
└─ groq.js       # (opzionale) interpretazione del testo libero
```

## Sicurezza

- Non pubblicare mai `.env` né il file JSON delle credenziali (sono già nel `.gitignore`).
- Se un token viene esposto, revocalo subito: per il bot usa `/revoke` su BotFather, per Google elimina la chiave del service account dalla console e creane una nuova.

## Licenza

Vedi il file [LICENSE](LICENSE).