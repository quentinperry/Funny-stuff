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

/* ---------- Visite ---------- */
let paris = stock.lire("paris", {});
let vus = new Set(stock.lire("vus", []));
let mode = stock.lire("mode", "adulte");
let actif = Math.max(0, ETAPES.findIndex(e => e.id === (location.hash.slice(1) || stock.lire("etape", ""))));
const voix = "speechSynthesis" in window;
let audio = null;

function dessinerListe() {
  $("#liste").innerHTML = NIVEAUX.map((n, i) => `<li class="niveau"><h3>${n}</h3><ol>${ETAPES.map((e, k) => e.n !== i ? "" :
    `<li><button type="button" data-k="${k}" ${k === actif ? 'aria-current="step"' : ""}><span class="num">${k + 1}</span><span>${e.titre}</span>${vus.has(e.id) ? '<span class="vu">vu</span>' : ""}</button></li>`).join("")}</ol></li>`).join("");
  $("#choix").innerHTML = NIVEAUX.map((n, i) => `<optgroup label="${n}">${ETAPES.map((e, k) => e.n !== i ? "" : `<option value="${k}" ${k === actif ? "selected" : ""}>${k + 1}. ${e.titre}${vus.has(e.id) ? " (vu)" : ""}</option>`).join("")}</optgroup>`).join("");
  $("#jauge i").style.width = vus.size / ETAPES.length * 100 + "%";
  $("#compte").textContent = vus.size === ETAPES.length ? "Dossier complet : rendez votre verdict" : vus.size ? `${vus.size} indice${vus.size > 1 ? "s" : ""} sur ${ETAPES.length}` : "Aucun indice pour l'instant";
  $("#raz").hidden = !vus.size;
}
const revele = e => mode === "enfant" ? vus.has(e.id) : paris[e.id] !== undefined;
function dessinerFiche() {
  const e = ETAPES[actif], q = ENQUETE[e.id], enfant = mode === "enfant", ouvert = revele(e), choix = paris[e.id];
  const [question, options, bon] = q.pari;
  const pari = enfant
    ? `<p class="question">${e.enfant[0]}</p>${ouvert ? `<p class="resultat">${e.enfant[1]}</p>` : '<div class="paris"><button type="button" data-pari="-1">Voir la réponse</button></div>'}`
    : `<p class="question">${question}</p>${ouvert
      ? `<p class="resultat"><strong>${choix === bon ? "Bien vu." : choix < 0 ? "La réponse :" : "Eh non."}</strong> ${options[bon]}.</p>`
      : `<div class="paris">${options.map((o, i) => `<button type="button" data-pari="${i}">${o}</button>`).join("")}<button type="button" class="langue" data-pari="-1">Je donne ma langue au chat</button></div>`}`;
  $("#fiche").innerHTML = `
    <header>${icone(e.icone)}<div><p class="lieu">${NIVEAUX[e.n]}${e.phare ? ", à ne pas manquer" : ""}</p><h3 tabindex="-1">${e.titre}</h3></div></header>
    ${enfant ? "" : `<p class="accroche">${q.accroche}</p>`}
    <div class="corps"><div class="textes">${pari}
      ${!ouvert ? "" : `<div id="revelation" tabindex="-1">${enfant ? `<h4>Ouvre l'œil</h4><p>${e.voir}</p>` : `<p class="scene">${q.scene}</p><h4>À vous de voir</h4><p>${q.oeil}</p>`}
      <p class="piece ${q.piece[1]}"><span>Ajouté au dossier</span><strong>${q.piece[0]}</strong>${CAMPS[q.piece[1]]}</p>
      <div class="commentaire"><button type="button" id="ecouter" class="second">Écouter</button><details><summary>Lire le commentaire audio</summary><p>${enfant ? `${e.enfant[0]} ${e.voir}` : `${e.voir} ${e.recit}`}</p></details></div>
      <p class="suite"><strong>Et maintenant ?</strong> ${q.suite}</p></div>`}
    </div><figure>${plan({ parties: TOUTES, repere: e.zone })}<figcaption>${e.zone ? "Emplacement approximatif" : "Le plan officiel ne situe pas cette salle : suivez le guide"}</figcaption></figure></div>
    <nav aria-label="Étapes"><button type="button" class="second" data-pas="-1" ${actif ? "" : "disabled"}>Précédent</button><button type="button" class="second" data-pas="1" ${actif < ETAPES.length - 1 ? "" : "disabled"}>Suivant</button></nav>`;
}
function taire() {
  if (voix) speechSynthesis.cancel();
  if (audio) { audio.pause(); audio = null; }
}
function aller(k, focus = true) {
  taire();
  actif = Math.min(ETAPES.length - 1, Math.max(0, k));
  stock.ecrire("etape", ETAPES[actif].id);
  dessinerListe(); dessinerFiche();
  if (focus) { $("#fiche h3").focus({ preventScroll: true }); $("#fiche").scrollIntoView({ block: "start" }); }
}
function ecouter(b) {
  if ((audio && !audio.paused) || (voix && speechSynthesis.speaking)) { taire(); b.textContent = "Écouter"; return; }
  const e = ETAPES[actif];
  const a = new Audio(`audio/${e.id}-${mode}.mp3`);
  audio = a;
  let replie = false;
  const fin = () => { if (audio === a) audio = null; b.textContent = "Écouter"; };
  const secours = () => {
    if (replie) return; replie = true;
    if (audio === a) audio = null;
    if (!voix) { b.textContent = "Écouter"; return; }
    const m = new SpeechSynthesisUtterance(`${e.titre}. ` + (mode === "enfant" ? `${e.enfant[0]} ${e.voir}` : `${e.voir} ${e.recit}`));
    m.lang = "fr-FR"; m.rate = .95;
    m.onend = m.onerror = () => { b.textContent = "Écouter"; };
    speechSynthesis.speak(m); b.textContent = "Arrêter";
  };
  a.onended = fin;
  a.onerror = secours;
  a.play().then(() => { b.textContent = "Arrêter"; }).catch(secours);
}
$("#liste").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) aller(+b.dataset.k); });
$("#choix").addEventListener("change", e => aller(+e.target.value, false));
$("#fiche").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.pas) aller(actif + +b.dataset.pas);
  else if (b.id === "ecouter") ecouter(b);
  else if (b.dataset.pari) {
    const id = ETAPES[actif].id;
    if (mode !== "enfant") { paris[id] = +b.dataset.pari; stock.ecrire("paris", paris); }
    vus.add(id); stock.ecrire("vus", [...vus]);
    dessinerListe(); dessinerFiche(); dessinerDossier();
    $("#revelation").focus({ preventScroll: true });
  }
});
$("#raz").addEventListener("click", () => { vus.clear(); paris = {}; verdict = null; stock.ecrire("vus", []); stock.ecrire("paris", paris); stock.ecrire("verdict", null); aller(0, false); dessinerDossier(); });
document.querySelectorAll("[name=mode]").forEach(r => {
  r.checked = r.value === mode;
  r.addEventListener("change", () => { taire(); mode = r.value; stock.ecrire("mode", mode); dessinerFiche(); });
});
addEventListener("pagehide", taire);

/* ---------- Le château à travers les siècles ---------- */
let partie = null;
function dessinerEpoque(i) {
  let p = [];
  EPOQUES.slice(0, i + 1).forEach(e => { p = p.concat(e.neuf).filter(x => !(e.sans || []).includes(x)); });
  const e = EPOQUES[i];
  if (!p.includes(partie)) partie = null;
  $("#grandplan").innerHTML = plan({ parties: p, neuf: e.neuf, cliquable: true });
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
    return `<div><h3>${nom}</h3>${p.length ? `<ul>${p.map(e => `<li><a href="#fiche" data-aller="${ETAPES.indexOf(e)}">${ENQUETE[e.id].piece[0]}</a></li>`).join("")}</ul>` : "<p>Rien pour l'instant.</p>"}</div>`;
  }).join("");
  const reste = SEUIL - vus.size;
  $("#verdict").innerHTML = reste > 0
    ? `<p>Encore ${reste} indice${reste > 1 ? "s" : ""} avant de pouvoir vous prononcer.</p><div class="actions"><button type="button" data-aller="${Math.max(0, ETAPES.findIndex(e => !vus.has(e.id)))}">Chercher un indice</button></div>`
    : `<div class="actions">${VERDICTS.map((v, i) => `<button type="button" data-v="${i}" aria-pressed="${verdict === i}">${v[0]}</button>`).join("")}</div>${verdict === null ? "" : `<p class="sentence">${VERDICTS[verdict][1]}</p><p>Aucune réponse n'est fausse. Défendez la vôtre devant quelqu'un qui en a choisi une autre.</p>`}`;
}
$("#dossier").addEventListener("click", e => {
  const b = e.target.closest("[data-aller],[data-v]"); if (!b) return;
  if (b.dataset.aller) { e.preventDefault(); aller(+b.dataset.aller); }
  else { verdict = +b.dataset.v; stock.ecrire("verdict", verdict); dessinerDossier(); $(`[data-v="${verdict}"]`).focus({ preventScroll: true }); }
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

aller(actif, false);
dessinerEpoque(EPOQUES.length - 1);
dessinerDossier();
dessinerStatut(); setInterval(dessinerStatut, 60000);
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
