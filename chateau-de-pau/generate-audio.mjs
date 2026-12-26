// Génère les MP3 de l'audioguide avec Voxtral TTS (voix naturelle).
// Usage : MISTRAL_API_KEY=... node generate-audio.mjs [--force] [--textes]
// Ne refait que les pistes dont le texte, la voix ou le modèle a changé (empreintes dans audio/empreintes.json).
// --force refait tout ; --textes affiche les textes sans rien générer (aucune clé nécessaire).
// Voix surchargeables : VOXTRAL_VOICE (défaut voice_592 = Marie, français), VOXTRAL_MODEL.
// Appelle curl plutôt que fetch : dans cet environnement seul curl emprunte le proxy authentifié.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";

const ici = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(ici, "data.js"), "utf8");
const { ETAPES, texteAudio } = new Function(`${source}; return { ETAPES, texteAudio };`)();

const CLE = process.env.MISTRAL_API_KEY;
const MODELE = process.env.VOXTRAL_MODEL || "voxtral-mini-tts-3-0";
const VOIX = process.env.VOXTRAL_VOICE || "voice_592";
const DOSSIER = join(ici, "audio");
const FORCER = process.argv.includes("--force");
const APERCU = process.argv.includes("--textes");
const CONCURRENCE = 6;
const REGISTRE = join(DOSSIER, "empreintes.json");

if (!CLE && !APERCU) {
  console.error("MISTRAL_API_KEY manquant : ex. MISTRAL_API_KEY=... node generate-audio.mjs");
  process.exit(1);
}
mkdirSync(DOSSIER, { recursive: true });

// Écrit les chiffres romains et les ordinaux en toutes lettres pour que la voix ne trébuche pas.
const NOMBRES = { I: "premier", II: "deux", III: "trois", IV: "quatre", IX: "neuf", XIII: "treize", XVIII: "dix-huit" };
const SIECLES = { XII: "douzième", XIII: "treizième", XIV: "quatorzième", XV: "quinzième", XVI: "seizième", XVII: "dix-septième", XVIII: "dix-huitième", XIX: "dix-neuvième" };
function prononcer(t) {
  return t
    .replace(/\b([XVI]+)e siècle/g, (m, r) => (SIECLES[r] ? `${SIECLES[r]} siècle` : m))
    .replace(/\b(Henri|Louis|François|Charles|Napoléon) (Ier|[XVI]+)\b/g, (m, nom, r) => {
      const n = NOMBRES[r === "Ier" ? "I" : r];
      return n ? `${nom} ${n}` : m;
    })
    .replace(/\b1er\b/g, "premier")
    .replace(/\bm²/g, "mètres carrés")
    .replace(/[«»]\s?|\s?(?=»)/g, "")
    .replace(/ {2,}/g, " ")
    .trim();
}

// Même texte que celui de la page (texteAudio, dans data.js), avec une pause entre les passages.
function texte(e, mode) {
  return "[emotion=calm]" + texteAudio(e, mode).map(prononcer).join(" [pause] ");
}

const empreinte = t => createHash("sha256").update([MODELE, VOIX, t].join("\n")).digest("hex").slice(0, 16);
const registre = existsSync(REGISTRE) ? JSON.parse(readFileSync(REGISTRE, "utf8")) : {};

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
  const nom = `${e.id}-${mode}`, fichier = join(DOSSIER, `${nom}.mp3`);
  const t = texte(e, mode), marque = empreinte(t);
  if (!FORCER && existsSync(fichier) && registre[nom] === marque) {
    console.log(`à jour : ${nom}.mp3`);
    return;
  }
  const d = await appelApi(JSON.stringify({ model: MODELE, input: t, voice_id: VOIX, response_format: "mp3" }));
  const audio = Buffer.from(d.audio_data || "", "base64");
  if (!audio.length) throw new Error("réponse sans audio");
  writeFileSync(fichier, audio);
  registre[nom] = marque;
  writeFileSync(REGISTRE, JSON.stringify(registre, null, 2) + "\n");
  console.log(`ok : ${nom}.mp3 (${audio.length} octets)`);
}

const taches = ETAPES.flatMap(e => ["adulte", "enfant"].map(mode => [e, mode]));

if (APERCU) {
  const textes = taches.map(([e, mode]) => [`${e.id}-${mode}`, texte(e, mode)]);
  for (const [nom, t] of textes) console.log(`${nom}\n${t}\n`);
  console.log(`${textes.length} pistes, ${textes.reduce((n, [, t]) => n + t.length, 0)} caractères`);
  process.exit(0);
}

const echecs = [];
let index = 0;
async function worker() {
  while (index < taches.length) {
    const [e, mode] = taches[index++];
    try { await generer(e, mode); }
    catch (err) { echecs.push(`${e.id}-${mode}`); console.error(`échec : ${e.id}-${mode} : ${err.message}`); }
  }
}
await Promise.all(Array.from({ length: Math.min(CONCURRENCE, taches.length) }, worker));
if (echecs.length) {
  console.error(`${echecs.length} piste(s) en échec. Relancez la même commande : seules celles-ci seront refaites.`);
  process.exit(1);
}
console.log(`Terminé : ${taches.length} pistes à jour dans audio/`);
