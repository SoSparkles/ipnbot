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

La data della segnalazione viene aggiunta automaticamente (fuso orario italiano).

## Requisiti

- Node.js 18 o superiore (non necessario se usi l'eseguibile)
- Un bot Telegram (token da [@BotFather](https://t.me/BotFather))
- Un progetto Google Cloud con la Google Sheets API abilitata e un service account

## Installazione

```bash
git clone [https://github.com/](https://github.com/)<tuo-utente>/<tuo-repo>.git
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
3. Controlla il nome della scheda in basso (di solito `Foglio1` in italiano, `Sheet1` in inglese).

### 3. Service account Google

1. Su [Google Cloud Console](https://console.cloud.google.com) crea un progetto e abilita la **Google Sheets API**.
2. Crea un **service account** e genera una chiave in formato JSON.
3. Condividi il foglio, con permesso di **Editor**, con l'email del service account.

### 4. Variabili d'ambiente

Crea un file `.env` nella cartella principale del progetto (oppure nella stessa cartella di `bot-ipn.exe` se usi l'eseguibile) e incolla questo contenuto:

```env
TELEGRAM_TOKEN=
SHEET_ID=
GOOGLE_CREDS_JSON=
SHEET_NAME=Foglio1
```

| Variabile | Descrizione |
|-----------|-------------|
| `TELEGRAM_TOKEN` | Token del bot fornito da BotFather |
| `SHEET_ID` | ID del foglio Google |
| `GOOGLE_CREDS_JSON` | Contenuto del file JSON del service account, su una sola riga |
| `SHEET_NAME` | Nome della scheda del foglio (default: `Foglio1`) |

## Avvio

```bash
npm start
```

Il bot resta attivo finché il processo è in esecuzione: se chiudi il terminale o spegni il PC, smette di rispondere.

## Eseguibile (.exe)

Se non vuoi installare Node.js, puoi usare l'eseguibile per Windows.

### Uso

1. Scarica `bot-ipn.exe` dalla sezione **Releases** della repo.
2. Nella stessa cartella crea un file `.env` con le variabili descritte sopra.
3. Avvia `bot-ipn.exe`.

Il token e le credenziali **non sono incluse nell'eseguibile**: ognuno usa le proprie, tramite il file `.env`.

### Compilarlo da solo

Con [Bun](https://bun.sh):

```bash
bun install
bun build --compile --target=bun-windows-x64 src/index.js --outfile bot-ipn.exe
```

Nota: l'eseguibile impacchetta il codice ma non lo protegge, e può essere estratto da chi sa come fare.

### Compilazione automatica con GitHub Actions

Il workflow in `.github/workflows/release.yml` compila `bot-ipn.exe` e lo allega alla release ogni volta che pubblichi un tag di versione:

```bash
git tag v1.0.0
git push origin v1.0.0
```

## Hosting

GitHub ospita il codice, ma non fa girare il bot in modo continuativo. Per tenerlo sempre acceso puoi usare:

- un servizio come **Railway**, **Render** o **Fly.io**, collegando la repo per il deploy automatico (imposta le variabili d'ambiente dal pannello del servizio)
- un **VPS** o un **Raspberry Pi**
- il tuo PC, con `npm start` o con l'eseguibile

## Struttura del progetto

```
src/
├─ config.js     # lettura e validazione delle variabili d'ambiente
├─ index.js      # avvio del bot
├─ commands.js   # comandi Telegram
├─ sheets.js     # integrazione con Google Sheets
└─ update.js     # controllo aggiornamenti su GitHub Releases
```

## Sicurezza

- Non pubblicare mai `.env` né il file JSON delle credenziali (sono già nel `.gitignore`).
- Non distribuire mai un eseguibile compilato con segreti dentro: token e credenziali devono stare solo nel `.env`.
- Se un token viene esposto, revocalo subito: per il bot usa `/revoke` su BotFather, per Google elimina la chiave del service account dalla console e creane una nuova.

## Licenza

Vedi il file [LICENSE](LICENSE).