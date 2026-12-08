import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pkg = require("../package.json");

const REPO = "SoSparkles/ipnbot";

function numeri(versione) {
  return (versione.match(/\d+/g) || []).map(Number);
}

function ePiuNuova(remota, locale) {
  const a = numeri(remota);
  const b = numeri(locale);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
  }
  return false;
}

export async function controllaAggiornamenti() {
  try {
    // /releases (e non /releases/latest) include anche le pre-release
    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases?per_page=1`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return;
    const [ultima] = await res.json();
    if (ultima && ePiuNuova(ultima.tag_name, pkg.version)) {
      console.log(
        `\nNuova versione disponibile: ${ultima.tag_name} (tu hai ${pkg.version})\n` +
          `Scaricala da: ${ultima.html_url}\n`
      );
    }
  } catch {
    // niente internet o GitHub non risponde: il bot parte comunque
  }
}