// Génère les MP3 de l'audioguide avec Voxtral TTS (voix naturelle).
// Usage : MISTRAL_API_KEY=... node generate-audio.mjs [--force]
// Voix surchargeables : VOXTRAL_VOICE (défaut voice_592 = Marie, français), VOXTRAL_MODEL.
// Appelle curl plutôt que fetch : dans cet environnement seul curl emprunte le proxy authentifié.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";

const ici = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(ici, "data.js"), "utf8");
const ETAPES = new Function(`${source}; return ETAPES;`)();

const CLE = process.env.MISTRAL_API_KEY;
const MODELE = process.env.VOXTRAL_MODEL || "voxtral-mini-tts-3-0";
const VOIX = process.env.VOXTRAL_VOICE || "voice_592";
const DOSSIER = join(ici, "audio");
const FORCER = process.argv.includes("--force");
const CONCURRENCE = 6;

if (!CLE) {
  console.error("MISTRAL_API_KEY manquant : ex. MISTRAL_API_KEY=... node generate-audio.mjs");
  process.exit(1);
}
mkdirSync(DOSSIER, { recursive: true });

// Même choix de texte que app.js, avec des pauses pour un débit de guide naturel.
function texte(e, mode) {
  const corps = mode === "enfant" ? `${e.enfant[0]} [pause] ${e.voir}` : `${e.voir} [pause] ${e.recit}`;
  return `[emotion=calm]${e.titre}. [pause] ${corps}`;
}

function appelApi(corps) {
  return new Promise((resolve, reject) => {
    const p = spawn("bash", ["-c", 'curl -sS -m 180 -w "\n%{http_code}" https://api.mistral.ai/v1/audio/speech -H "Authorization: Bearer $MISTRAL_API_KEY" -H "Content-Type: application/json" -d @-']);
    let sortie = "", erreur = "";
    p.stdout.on("data", d => (sortie += d));
    p.stderr.on("data", d => (erreur += d));
    p.on("error", reject);
    p.on("close", code => {
      if (code !== 0) return reject(new Error(`curl ${code} : ${erreur}`));
      const i = sortie.lastIndexOf("\n");
      const statut = +sortie.slice(i + 1);
      const brut = sortie.slice(0, i);
      if (statut !== 200) return reject(new Error(`HTTP ${statut} : ${brut.slice(0, 200)}`));
      resolve(JSON.parse(brut));
    });
    p.stdin.end(corps);
  });
}

async function generer(e, mode) {
  const fichier = join(DOSSIER, `${e.id}-${mode}.mp3`);
  if (!FORCER && existsSync(fichier)) {
    console.log(`déjà présent : ${e.id}-${mode}.mp3`);
    return;
  }
  const d = await appelApi(JSON.stringify({
    model: MODELE,
    input: texte(e, mode),
    voice_id: VOIX,
    response_format: "mp3"
  }));
  const audio = Buffer.from(d.audio_data, "base64");
  writeFileSync(fichier, audio);
  console.log(`ok : ${e.id}-${mode}.mp3 (${audio.length} octets)`);
}

const taches = [];
for (const e of ETAPES) {
  for (const mode of ["adulte", "enfant"]) {
    taches.push(() => generer(e, mode));
  }
}

let index = 0;
async function worker() {
  while (index < taches.length) {
    const t = taches[index++];
    await t();
  }
}
await Promise.all(Array.from({ length: Math.min(CONCURRENCE, taches.length) }, worker));
console.log(`Terminé : ${taches.length} fichiers dans audio/`);
