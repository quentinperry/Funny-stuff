"use strict";
const $ = s => document.querySelector(s);
const stock = {
  lire(c, d) { try { return JSON.parse(localStorage.getItem("pau-" + c)) ?? d; } catch { return d; } },
  ecrire(c, v) { try { localStorage.setItem("pau-" + c, JSON.stringify(v)); } catch { /* navigation privée */ } }
};

/* ---------- Plan schématique (nord en haut) ---------- */
const PARTIES = {
  nord: "M104 84L186 62L192 88L114 112Z",
  ouest: "M84 104L116 104L124 208L84 208Z",
  sud: "M84 204L300 214L300 250L84 240Z",
  est: "M292 104L318 104L322 204L296 204Z",
  ailenap: "M204 60L288 78L284 104L204 86Z",
  cour: "M130 118L196 98L284 112L292 206L132 198Z",
  mazeres: "M58 214h34v34h-34z",
  louisphilippe: "M58 164h34v34h-34z",
  billere: "M80 72h34v34h-34z",
  montauser: "M176 44h34v48h-34z",
  napoleon: "M282 66h34v38h-34z",
  portique: "M298 108h14v64h-14z",
  chapelle: "M296 176h32v24h-32z",
  donjon: "M296 202h52v42h-52z",
  monnaie: "M262 284h26v24h-26z"
};
const REPERES = {
  portique: [305, 140], cour: [212, 152], sud: [196, 227], ouest: [102, 146],
  terrasse: [180, 266], parc: [26, 272]
};
const TOUTES = Object.keys(PARTIES).filter(p => p !== "est");
function plan({ parties, neuf = [], repere, cliquable }) {
  const ordre = Object.keys(PARTIES).filter(p => parties.includes(p));
  return `<svg viewBox="0 0 400 320" role="${cliquable ? "group" : "img"}" aria-label="Plan schématique du château, nord en haut">
    <path class="terre" d="M40 40L200 20L345 50L372 230L340 262L44 262Z"/>
    ${repere === "terrasse" || cliquable ? '<path class="jardin" d="M44 262H340V278H44Z"/>' : ""}
    ${ordre.map(p => `<path class="partie ${p} ${neuf.includes(p) ? "neuf" : ""}" d="${PARTIES[p]}" ${cliquable ? `data-partie="${p}" tabindex="0" role="button" aria-label="${FICHES[p][0]}"` : ""}/>`).join("")}
    ${repere ? `<g class="repere"><circle cx="${REPERES[repere][0]}" cy="${REPERES[repere][1]}" r="15"/><circle class="coeur" cx="${REPERES[repere][0]}" cy="${REPERES[repere][1]}" r="6"/></g>` : ""}
    <text x="378" y="28" class="nord-t">N</text><path class="nord-f" d="M382 34l5 14h-10z"/>
    <text x="352" y="140">Ville</text><text x="8" y="304">Parc</text><text x="140" y="304">Gave et Pyrénées</text></svg>`;
}

/* ---------- Emblèmes des étapes ---------- */
const ICONES = {
  arche: "M10 54V24a10 10 0 0 1 20 0v30M34 54V24a10 10 0 0 1 20 0v30M6 10h52M6 54h52",
  medaillon: "M32 8a24 24 0 1 0 .1 0M26 46c0-6 2-6 2-9-6-4-5-17 5-17 8 0 9 7 8 10l3 5h-3c0 6-3 6-5 6v5",
  feu: "M8 56V14h48v42M4 14h56M32 52c-12 0-13-12-6-18 0 5 4 5 4 1 0-5 1-8 5-11 0 8 9 10 9 18 0 6-5 10-12 10",
  epee: "M32 6v36M26 42h12M32 42v14M28 58h8M32 6l-4 7v29M32 6l4 7v29",
  table: "M4 30h56M10 30v24M54 30v24M20 30v-9h-5v-7h10v7h-5M44 30v-9h-5v-7h10v7h-5M32 30V16M28 16h8",
  escalier: "M6 56h12V44h12V32h12V20h16M6 42L42 8h16",
  lustre: "M32 4v14M32 18c-4 8-4 14 0 20 4-6 4-12 0-20M32 38c-10 8-22 4-22-6M32 38c10 8 22 4 22 6v-12M10 32v-8M54 32v-8M32 38v12",
  couronne: "M8 48L6 18l14 14L32 10l12 22 14-14-2 30ZM8 55h48",
  berceau: "M10 24h44l-6 20H16ZM8 54c14-8 34-8 48 0M10 24c0-12 16-16 20-4",
  aigle: "M32 14c-3-6 5-8 6-3l4 2-5 2c0 6-2 8-2 8 8 0 16-4 22-12 0 14-8 24-20 25l4 14H23l4-14C15 35 7 25 7 11c6 8 14 12 22 12",
  miroir: "M32 6c12 0 17 9 17 19S43 44 32 44 15 35 15 25 20 6 32 6M32 44v14M22 58h20M25 28l9-10",
  cadre: "M6 10h52v44H6ZM13 17h38v30H13ZM13 42l12-12 8 8 6-6 12 11",
  portrait: "M10 6h44v52H10ZM32 16a8 9 0 1 0 .1 0M18 52c0-12 6-16 14-16s14 4 14 16",
  panache: "M14 56C10 30 26 6 54 8 44 12 52 18 42 20c6 3 0 9-8 8 5 4-2 9-9 7M14 56C20 40 28 28 42 18",
  lit: "M8 58V6M56 58V6M4 10h56M8 16c6 6 10 6 12 0 4 6 20 6 24 0 2 6 6 6 12 0M8 38h48v12H8ZM14 38v-7h14v7",
  tortue: "M32 6C46 6 54 20 54 34S44 58 32 58 10 48 10 34 18 6 32 6M32 14l10 8v12l-10 8-10-8V22ZM32 6v8M42 22l9-4M42 34l11 6M32 42v16M22 34l-11 6M22 22l-9-4",
  fleur: "M32 58V32M32 32c-14 2-14-12-4-10-6-10 10-16 10-4 12-4 12 12-6 14M32 50c-10 0-14-6-14-10 8 0 14 4 14 10M32 54c8 0 13-5 13-9-7 0-13 3-13 9",
  arbre: "M32 58V28M32 44l-9-8M32 38l9-8M20 42C6 42 4 26 16 24 14 10 30 4 36 12c10-4 18 6 13 14 10 4 6 17-5 16"
};
const icone = n => `<svg class="icone" viewBox="0 0 64 64" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;

/* ---------- État ---------- */
const ECRANS = ["accueil", "visite", "plan", "dossier", "infos"];
const ANCIENS = { intro: "accueil", siecles: "plan", pratique: "infos" };
let paris = stock.lire("paris", {});
let vus = new Set(stock.lire("vus", []));
let mode = stock.lire("mode", "adulte");
let actif = Math.max(0, ETAPES.findIndex(e => e.id === stock.lire("etape", "")));
let ecran = "";
const revele = e => mode === "enfant" ? vus.has(e.id) : paris[e.id] !== undefined;

/* ---------- Navigation : un écran à la fois, le bouton Retour du téléphone fonctionne ---------- */
function router() {
  const h = location.hash.slice(1), k = ETAPES.findIndex(e => e.id === h);
  const cible = k >= 0 ? "visite" : ECRANS.includes(h) ? h : ANCIENS[h] || "accueil";
  if (k >= 0 && k !== actif) { arreter(); actif = k; }
  if (k >= 0) stock.ecrire("etape", ETAPES[actif].id);
  document.querySelectorAll("dialog[open]").forEach(d => d.close());
  ecran = cible;
  document.body.dataset.ecran = ecran;
  ECRANS.forEach(e => { $("#ecran-" + e).hidden = e !== ecran; });
  document.querySelectorAll(".onglets a").forEach(a => a.hash === "#" + ecran ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = (ecran === "visite" ? ETAPES[actif].titre + ", " : "") + "Château de Pau, le guide de visite";
  dessiner();
  scrollTo({ top: 0, behavior: "instant" });
  const ici = $("#liste [aria-current]");
  if (ecran === "visite" && ici.offsetParent) $("#liste").scrollTop += ici.getBoundingClientRect().top - $("#liste").getBoundingClientRect().top - 120;
}
function aller(k) { location.hash = ETAPES[Math.min(ETAPES.length - 1, Math.max(0, k))].id; }
function dessiner() {
  dessinerListes(); dessinerFiche(); dessinerDock(); dessinerDossier();
  dessinerEpoque(+$("#curseur").value);
  const commence = vus.size > 0 || actif > 0;
  $("#commencer").textContent = commence ? `Reprendre : ${ETAPES[actif].titre.replace(/^L(a|e|es) |^L'/, m => m.toLowerCase())}` : "Commencer la visite";
  $("#raz").hidden = !vus.size;
}

/* ---------- Choix de la salle ---------- */
function dessinerListes() {
  const html = NIVEAUX.map((n, i) => `<section><h3>${n}</h3><ul>${ETAPES.map((e, k) => e.n !== i ? "" :
    `<li><a href="#${e.id}" ${k === actif ? 'aria-current="true"' : ""}>${icone(e.icone)}<span><strong>${k + 1}. ${e.titre}</strong>${REPERER[e.id]}</span>${vus.has(e.id) ? '<svg class="coche" viewBox="0 0 24 24" role="img" aria-label="Vu"><path d="M4 13l5 5L20 6"/></svg>' : ""}</a></li>`).join("")}</ul></section>`).join("");
  $("#liste").innerHTML = html; $("#salles-liste").innerHTML = html;
  $("#jauge").innerHTML = ETAPES.map((e, k) => `<i class="${vus.has(e.id) ? "vu" : ""} ${k === actif ? "ici" : ""} ${k && ETAPES[k - 1].n !== e.n ? "etage" : ""}"></i>`).join("");
  $("#ou").innerHTML = `<strong>${actif + 1}/${ETAPES.length}</strong> ${NIVEAUX[ETAPES[actif].n]}`;
  $("#compte").textContent = vus.size || ""; $("#compte").hidden = !vus.size;
}

/* ---------- La salle ---------- */
function dessinerFiche() {
  const e = ETAPES[actif], q = ENQUETE[e.id], enfant = mode === "enfant", ouvert = revele(e), choix = paris[e.id];
  const [question, options, bon] = q.pari;
  const pari = enfant
    ? `<p class="question">${e.enfant[0]}</p>${ouvert ? `<p class="resultat">${e.enfant[1]}</p>` : '<div class="paris"><button type="button" data-pari="-1">Voir la réponse</button></div>'}`
    : `<p class="question">${question}</p>${ouvert
      ? `<p class="resultat"><strong>${choix === bon ? "Bien vu." : choix < 0 ? "La réponse :" : "Eh non."}</strong> ${options[bon]}.</p>`
      : `<div class="paris">${options.map((o, i) => `<button type="button" data-pari="${i}">${o}</button>`).join("")}<button type="button" class="langue" data-pari="-1">Voir la réponse sans parier</button></div>`}`;
  $("#fiche").innerHTML = `
    <header>${icone(e.icone)}<div><h2 tabindex="-1">${e.titre}</h2><p class="reperer">${REPERER[e.id]}</p></div></header>
    ${enfant ? "" : `<p class="accroche">${q.accroche}</p>`}
    ${pari}
    ${!ouvert ? "" : `<div id="revelation" tabindex="-1">${enfant ? `<div class="oeil"><h3>Ouvre l'œil</h3><p>${e.voir}</p></div>` : `<p class="scene">${q.scene}</p><div class="oeil"><h3>À vous de voir</h3><p>${q.oeil}</p></div>`}
    <p class="piece"><span>Ajouté au dossier</span><strong>${q.piece[0]}</strong>${CAMPS[q.piece[1]]}</p>
    ${enfant ? "" : `<details><summary>Quelques détails de plus</summary><p>${e.voir} ${e.recit}</p></details>`}
    <p class="suite">${q.suite}</p></div>`}
    ${e.zone ? '<p class="lien-plan"><a href="#plan">Situer sur le plan</a></p>' : ""}`;
}
function decouvrir(choix, focus = true) {
  const id = ETAPES[actif].id;
  if (mode !== "enfant" && paris[id] === undefined) { paris[id] = choix; stock.ecrire("paris", paris); }
  vus.add(id); stock.ecrire("vus", [...vus]);
  dessiner();
  if (focus) { $("#revelation").focus({ preventScroll: true }); $("#fiche .question").scrollIntoView({ block: "start" }); }
}
$("#fiche").addEventListener("click", e => { const b = e.target.closest("[data-pari]"); if (b) decouvrir(+b.dataset.pari); });

// Balayage latéral, sauf depuis le bord où il sert au Retour du téléphone.
let touche = null;
$("#fiche").addEventListener("touchstart", e => { const t = e.touches[0]; touche = e.touches.length === 1 && t.clientX > 30 && t.clientX < innerWidth - 30 ? [t.clientX, t.clientY] : null; }, { passive: true });
$("#fiche").addEventListener("touchend", e => {
  if (!touche) return;
  const t = e.changedTouches[0], dx = t.clientX - touche[0], dy = t.clientY - touche[1];
  touche = null;
  if (Math.abs(dx) > 80 && Math.abs(dx) > 2.5 * Math.abs(dy) && !String(getSelection())) aller(actif + (dx < 0 ? 1 : -1));
}, { passive: true });

/* ---------- Audioguide ---------- */
const son = new Audio();
son.preload = "none";
let piste = "", erreur = false;
const VITESSES = [1, 1.25, 1.5, .8];
let vitesse = stock.lire("vitesse", 1);
const duree = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "";
function arreter() { son.pause(); piste = ""; erreur = false; }
function jouer() {
  const e = ETAPES[actif], voulue = `audio/${e.id}-${mode}.mp3`;
  if (piste !== voulue) { piste = voulue; son.src = voulue; }
  else if (erreur) son.load();
  erreur = false;
  son.playbackRate = son.defaultPlaybackRate = vitesse;
  son.play().catch(x => { if (x.name !== "AbortError") { erreur = true; dessinerDock(); } });
  if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: e.titre, artist: "Château de Pau", album: NIVEAUX[e.n], artwork: [{ src: "icones/icone-512.png", sizes: "512x512", type: "image/png" }] });
}
const basculer = () => son.paused || !piste ? jouer() : son.pause();
const sauter = s => { if (piste) son.currentTime = Math.max(0, Math.min(son.duration || 0, son.currentTime + s)); };
function dessinerDock() {
  const joue = piste && !son.paused;
  $("#lecteur").hidden = !piste || erreur;
  $("#lire").innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${joue ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"}"/></svg>${erreur ? "Réessayer" : joue ? "Pause" : piste && son.currentTime ? "Reprendre" : "Écouter"}`;
  $("#etat-son").textContent = erreur ? "Piste indisponible. Vérifiez le réseau, ou téléchargez l'audio depuis l'accueil." : "";
  $("#vitesse").textContent = `×${String(vitesse).replace(".", ",")}`;
  $("#avant").disabled = !actif;
  const fin = actif === ETAPES.length - 1;
  $("#apres").textContent = fin ? "Verdict" : "Suivant";
  $("#apres").setAttribute("aria-label", fin ? "Rendre mon verdict" : `Suivant : ${ETAPES[actif + 1].titre}`);
}
function dessinerTemps() {
  if (!isFinite(son.duration)) return;
  $("#temps").max = son.duration; $("#temps").value = son.currentTime;
  $("#temps").setAttribute("aria-valuetext", `${duree(son.currentTime)} sur ${duree(son.duration)}`);
  $("#minutes").textContent = `${duree(son.currentTime)} / ${duree(son.duration)}`;
}
["play", "pause", "loadedmetadata"].forEach(n => son.addEventListener(n, () => { dessinerDock(); dessinerTemps(); }));
son.addEventListener("timeupdate", dessinerTemps);
son.addEventListener("error", () => { if (piste) { erreur = true; dessinerDock(); } });
// Écouter jusqu'au bout vaut découverte : on peut faire la visite téléphone en poche.
son.addEventListener("ended", () => { if (!revele(ETAPES[actif])) decouvrir(-1, false); son.currentTime = 0; dessinerDock(); });
$("#lire").addEventListener("click", basculer);
$("#recul").addEventListener("click", () => sauter(-10));
$("#temps").addEventListener("input", e => { son.currentTime = +e.target.value; });
$("#vitesse").addEventListener("click", () => { vitesse = VITESSES[(VITESSES.indexOf(vitesse) + 1) % VITESSES.length]; son.playbackRate = son.defaultPlaybackRate = vitesse; stock.ecrire("vitesse", vitesse); dessinerDock(); });
$("#avant").addEventListener("click", () => aller(actif - 1));
$("#apres").addEventListener("click", () => { if (actif === ETAPES.length - 1) location.hash = "dossier"; else aller(actif + 1); });
if ("mediaSession" in navigator) {
  const enchainer = p => () => { const k = actif + p; if (!ETAPES[k]) return; aller(k); addEventListener("hashchange", jouer, { once: true }); };
  Object.entries({ play: jouer, pause: () => son.pause(), seekbackward: () => sauter(-10), seekforward: () => sauter(10), previoustrack: enchainer(-1), nexttrack: enchainer(1) })
    .forEach(([n, f]) => { try { navigator.mediaSession.setActionHandler(n, f); } catch { /* action non gérée */ } });
}

/* ---------- Panneaux et réglages ---------- */
document.addEventListener("click", e => {
  const o = e.target.closest("[data-ouvre]");
  if (o) { const d = $("#" + o.dataset.ouvre); d.showModal(); d.querySelector('[aria-current]')?.scrollIntoView({ block: "center" }); return; }
  const f = e.target.closest("dialog [data-ferme]");
  if (f) return f.closest("dialog").close();
  if (e.target.matches("dialog")) return e.target.close();
  if (e.target.closest("dialog a, #liste a")?.hash === location.hash) $("#salles").close();
  const r = e.target.closest("[data-regle]");
  if (r) regler(r.dataset.regle, r.dataset.val);
});
let veille = null;
async function garderAllume() {
  try {
    if (stock.lire("ecran", "non") === "oui" && document.visibilityState === "visible") veille = await navigator.wakeLock.request("screen");
    else { await veille?.release(); veille = null; }
  } catch { /* refusé, par exemple batterie faible */ }
}
function regler(cle, val) {
  stock.ecrire(cle, val);
  if (cle === "mode" && val !== mode) { arreter(); mode = val; dessiner(); etatHorsLigne(); }
  if (cle === "theme" || cle === "taille") document.documentElement.dataset[cle] = val;
  if (cle === "ecran") garderAllume();
  dessinerReglages();
}
function dessinerReglages() {
  const v = { mode, theme: stock.lire("theme", "auto"), taille: stock.lire("taille", "1"), ecran: stock.lire("ecran", "non") };
  document.querySelectorAll("[data-regle]").forEach(b => b.setAttribute("aria-pressed", v[b.dataset.regle] === b.dataset.val));
}
$("#bloc-ecran").hidden = !("wakeLock" in navigator);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") garderAllume(); });
$("#raz").addEventListener("click", () => { $("#raz").hidden = true; $("#raz-sur").hidden = false; $("#raz-oui").focus(); });
$("#raz-non").addEventListener("click", () => { $("#raz-sur").hidden = true; $("#raz").hidden = false; });
$("#raz-oui").addEventListener("click", () => {
  vus.clear(); paris = {}; verdict = null; actif = 0; arreter();
  ["vus", "paris", "verdict", "etape"].forEach(c => stock.ecrire(c, c === "vus" ? [] : c === "paris" ? {} : null));
  $("#raz-sur").hidden = true; $("#options").close();
  if (location.hash === "#visite") dessiner(); else location.hash = "visite";
});

/* ---------- Hors connexion ---------- */
const CACHE_AUDIO = "chateau-de-pau-audio";
const pistes = () => ETAPES.map(e => new URL(`audio/${e.id}-${mode}.mp3`, location.href).href);
const horsLignePossible = "serviceWorker" in navigator && "caches" in window && location.protocol === "https:";
let telecharge = false;
async function etatHorsLigne() {
  if (!horsLignePossible) return;
  $("#hors-ligne").hidden = false;
  const c = await caches.open(CACHE_AUDIO), la = await Promise.all(pistes().map(u => c.match(u)));
  if (telecharge) return;
  const pret = la.every(Boolean);
  $("#telecharger").hidden = pret;
  $("#telecharger").textContent = `Télécharger l'audio (environ ${mode === "enfant" ? 2 : 5} Mo)`;
  $("#etat-hl").textContent = pret ? "Tout est sur votre téléphone. Vous pouvez passer en mode avion." : "Le réseau peut manquer derrière des murs épais. Prenez l'audio avant d'entrer.";
}
$("#telecharger").addEventListener("click", async () => {
  telecharge = true; $("#telecharger").disabled = true;
  const urls = pistes(), c = await caches.open(CACHE_AUDIO);
  let n = 0, rates = 0;
  const suite = [...urls];
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let u; (u = suite.shift());) {
      try { const r = await fetch(u, { cache: "no-cache" }); if (r.status !== 200) throw 0; await c.put(u, r); n++; } catch { rates++; }
      $("#telecharger").textContent = `${n} pistes sur ${urls.length}`;
    }
  }));
  telecharge = false; $("#telecharger").disabled = false;
  await etatHorsLigne();
  if (rates) $("#etat-hl").textContent = `${rates} piste${rates > 1 ? "s n'ont" : " n'a"} pas pu être téléchargée${rates > 1 ? "s" : ""}. Réessayez avec un meilleur réseau.`;
});

/* ---------- Le château à travers les siècles ---------- */
let partie = null;
function dessinerEpoque(i) {
  let p = [];
  EPOQUES.slice(0, i + 1).forEach(e => { p = p.concat(e.neuf).filter(x => !(e.sans || []).includes(x)); });
  const e = EPOQUES[i];
  if (!p.includes(partie)) partie = null;
  $("#grandplan").innerHTML = plan({ parties: p, neuf: e.neuf, cliquable: true, repere: i === EPOQUES.length - 1 ? ETAPES[actif].zone : null });
  $("#an").textContent = e.an; $("#epoque").textContent = e.texte;
  $("#curseur").setAttribute("aria-valuetext", e.an);
  montrer(partie);
}
function montrer(p) {
  partie = p;
  document.querySelectorAll("#grandplan [data-partie]").forEach(x => x.classList.toggle("choisi", x.dataset.partie === p));
  $("#partie").innerHTML = p ? `<strong>${FICHES[p][0]}</strong> ${FICHES[p][1]}` : "Touchez une tour ou une aile pour l'identifier.";
}
$("#curseur").max = EPOQUES.length - 1;
$("#curseur").value = EPOQUES.length - 1;
$("#curseur").addEventListener("input", e => dessinerEpoque(+e.target.value));
$("#grandplan").addEventListener("click", e => { const p = e.target.closest("[data-partie]"); if (p) montrer(p.dataset.partie); });
$("#grandplan").addEventListener("keydown", e => {
  const p = e.target.closest("[data-partie]");
  if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); montrer(p.dataset.partie); }
});

/* ---------- Le dossier ---------- */
const SEUIL = 6;
let verdict = stock.lire("verdict", null);
function dessinerDossier() {
  $("#pieces").innerHTML = Object.entries(CAMPS).map(([c, nom]) => {
    const p = ETAPES.filter(e => vus.has(e.id) && ENQUETE[e.id].piece[1] === c);
    return `<div><h3>${nom}</h3>${p.length ? `<ul>${p.map(e => `<li><a href="#${e.id}">${ENQUETE[e.id].piece[0]}</a></li>`).join("")}</ul>` : "<p>Rien pour l'instant.</p>"}</div>`;
  }).join("");
  const reste = SEUIL - vus.size;
  $("#verdict").innerHTML = reste > 0
    ? `<p>Encore ${reste} indice${reste > 1 ? "s" : ""} avant de pouvoir vous prononcer.</p><div class="actions"><button type="button" data-aller="${Math.max(0, ETAPES.findIndex(e => !vus.has(e.id)))}">Chercher un indice</button></div>`
    : `<div class="actions">${VERDICTS.map((v, i) => `<button type="button" data-v="${i}" aria-pressed="${verdict === i}">${v[0]}</button>`).join("")}</div>${verdict === null ? "" : `<p class="sentence">${VERDICTS[verdict][1]}</p><p>Aucune réponse n'est fausse. Défendez la vôtre devant quelqu'un qui en a choisi une autre.</p>`}`;
}
$("#verdict").addEventListener("click", e => {
  const b = e.target.closest("[data-aller],[data-v]"); if (!b) return;
  if (b.dataset.aller) return aller(+b.dataset.aller);
  verdict = +b.dataset.v; stock.ecrire("verdict", verdict); dessinerDossier(); $(`[data-v="${verdict}"]`).focus({ preventScroll: true });
});

/* ---------- Ouvert ou fermé, à l'heure de Paris ---------- */
function statut(d = new Date()) {
  const f = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).map(x => [x.type, x.value]));
  const j = f.month + "-" + f.day, m = +f.hour * 60 + +f.minute;
  if (["01-01", "05-01", "12-25"].includes(j)) return ["Fermé aujourd'hui", "Le château ferme les 1er janvier, 1er mai et 25 décembre."];
  if (j >= "06-15" && j <= "09-22") return ["Horaires d'été", "Ils sont plus larges qu'en hiver et changent selon les années : vérifiez sur chateau-pau.fr."];
  const tot = j === "12-24" || j === "12-31", fin = tot ? 945 : 1020, hf = tot ? "15h45" : "17h";
  if (m < 570) return ["Ouvre à 9h30", `Entrées de 9h30 à 11h45, puis de 14h à ${hf}.`];
  if (m <= 705) return ["Ouvert", "Dernière entrée du matin à 11h45."];
  if (m < 840) return ["Pause de midi", `Les visites reprennent à 14h, dernière entrée à ${hf}.`];
  if (m <= fin) return ["Ouvert", `Dernière entrée à ${hf}${tot ? ", plus tôt que d'habitude" : ""}.`];
  return ["Fermé pour ce soir", "Prochaines visites à 9h30, sauf 1er janvier, 1er mai et 25 décembre."];
}
function dessinerStatut() { const [a, b] = statut(); $("#statut").innerHTML = `<strong>${a}</strong> ${b}`; }

addEventListener("hashchange", router);
dessinerReglages();
router();
dessinerStatut(); setInterval(dessinerStatut, 60000);
garderAllume();
if (horsLignePossible) navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
etatHorsLigne();
