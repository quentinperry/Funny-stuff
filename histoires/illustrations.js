/* =========================================================
   Illustrations en SVG, dessinées en code.
   Repère de chaque scène : 800 x 500.
   Les personnages sont dessinés « pieds » en (0,0).
   ========================================================= */

const INK = '#2d2a32';

/* ---------- Outils ---------- */
function place(x, y, s, inner, { flip = false, cls = '', rot = 0, style = '' } = {}) {
  return `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${flip ? -s : s} ${s})">` +
    `<g class="${cls}" style="${style}">${inner}</g></g>`;
}

function face({ ex = 18, ey = 0, er = 6, my = 18, mood = 'happy', mouth = true, cheeks = true } = {}) {
  const eye = (x, r = er) =>
    `<circle cx="${x}" cy="${ey}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${ey - r * 0.4}" r="${r * 0.35}" fill="#fff"/>`;
  const closed = (x) =>
    `<path d="M${x - er - 1} ${ey} Q${x} ${ey + er + 3} ${x + er + 1} ${ey}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const arc = (x) =>
    `<path d="M${x - er - 1} ${ey + 2} Q${x} ${ey - er - 4} ${x + er + 1} ${ey + 2}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const smile = `<path d="M-10 ${my} Q0 ${my + 10} 10 ${my}" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  let eyes = '', m = '', extra = '';
  switch (mood) {
    case 'sleepy':
      eyes = closed(-ex) + closed(ex);
      m = `<ellipse cx="0" cy="${my + 2}" rx="4" ry="3" fill="${INK}"/>`;
      break;
    case 'yawn':
      eyes = closed(-ex) + closed(ex);
      m = `<ellipse cx="0" cy="${my + 4}" rx="9" ry="12" fill="#7a2a2a"/>`;
      break;
    case 'laugh':
      eyes = arc(-ex) + arc(ex);
      m = `<path d="M-12 ${my - 2} Q0 ${my + 16} 12 ${my - 2} Z" fill="#7a2a2a"/>`;
      break;
    case 'sad':
    case 'cry':
      eyes = eye(-ex) + eye(ex);
      extra = `<path d="M${-ex - 9} ${ey - 10} L${-ex + 6} ${ey - 16}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
        `<path d="M${ex + 9} ${ey - 10} L${ex - 6} ${ey - 16}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      m = `<path d="M-9 ${my + 6} Q0 ${my - 3} 9 ${my + 6}" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      if (mood === 'cry') extra += `<path class="tear" d="M${-ex - 3} ${ey + 9} q-6 10 0 14 q6 -4 0 -14 Z" fill="#6ec3ff"/>`;
      break;
    case 'surprised':
      eyes = eye(-ex, er + 1.5) + eye(ex, er + 1.5);
      m = `<ellipse cx="0" cy="${my + 3}" rx="6" ry="8" fill="${INK}"/>`;
      break;
    default:
      eyes = eye(-ex) + eye(ex);
      m = smile;
  }
  const ch = cheeks
    ? `<ellipse cx="${-ex - 9}" cy="${ey + 14}" rx="8" ry="5" fill="#ff8fa3" opacity=".55"/><ellipse cx="${ex + 9}" cy="${ey + 14}" rx="8" ry="5" fill="#ff8fa3" opacity=".55"/>`
    : '';
  return ch + eyes + extra + (mouth ? m : '');
}

function arms(type, c, sx, sy, len, w) {
  const one = (sg) => {
    if (type === 'up') {
      const cx = sg * (sx + 6), cy = sy - len * 0.4;
      return `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${len / 2}" fill="${c}" transform="rotate(${sg * 25} ${cx} ${cy})"/>`;
    }
    if (type === 'wide') {
      const cx = sg * (sx + len * 0.45), cy = sy;
      return `<ellipse cx="${cx}" cy="${cy}" rx="${len / 2}" ry="${w / 2}" fill="${c}" transform="rotate(${-sg * 15} ${cx} ${cy})"/>`;
    }
    const cx = sg * (sx + 2), cy = sy + len * 0.4;
    return `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${len / 2}" fill="${c}" transform="rotate(${-sg * 18} ${cx} ${cy})"/>`;
  };
  return one(-1) + one(1);
}

function starPath(r, inner = 0.5, n = 5) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI / n) * i - Math.PI / 2;
    const rr = i % 2 ? r * inner : r;
    d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1);
  }
  return d + 'Z';
}

/* ---------- Personnages ---------- */

/* Léon l'ourson */
function bearHead(mood = 'happy', { hat = false } = {}) {
  const c = '#b07a4a', l = '#e8c9a0';
  return `
    <circle cx="-38" cy="-38" r="18" fill="${c}"/><circle cx="-38" cy="-38" r="9" fill="${l}"/>
    <circle cx="38" cy="-38" r="18" fill="${c}"/><circle cx="38" cy="-38" r="9" fill="${l}"/>
    <circle cx="0" cy="0" r="52" fill="${c}"/>
    <ellipse cx="0" cy="16" rx="25" ry="19" fill="${l}"/>
    <ellipse cx="0" cy="6" rx="9" ry="6.5" fill="#3a2516"/>
    ${face({ ex: 20, ey: -12, my: 20, mood })}
    ${hat ? `<path d="M-48 -24 C-44 -72 8 -88 54 -104 C42 -74 46 -52 46 -34 Z" fill="#5c7fd6"/>
      <path d="M-50 -24 Q0 -48 48 -32" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>
      <circle cx="56" cy="-104" r="11" fill="#fff"/>` : ''}`;
}
function bear(x, y, s = 1, mood = 'happy', { flip = false, cls = '', arm = 'down', pyjama = false, hat = false } = {}) {
  const c = pyjama ? '#7fb2e5' : '#b07a4a', d = '#8a5a33', l = pyjama ? '#a9cdf0' : '#e8c9a0';
  const inner = `
    <ellipse cx="-28" cy="-9" rx="23" ry="12" fill="${d}"/>
    <ellipse cx="28" cy="-9" rx="23" ry="12" fill="${d}"/>
    <ellipse cx="0" cy="-66" rx="56" ry="60" fill="${c}"/>
    <ellipse cx="0" cy="-58" rx="34" ry="38" fill="${l}"/>
    ${pyjama ? `<circle cx="-12" cy="-80" r="5" fill="#fff"/><circle cx="14" cy="-55" r="5" fill="#fff"/><circle cx="-6" cy="-35" r="5" fill="#fff"/>` : ''}
    ${arms(arm, c === '#b07a4a' ? '#a06c3e' : '#6aa0d6', 40, -98, 58, 30)}
    <g transform="translate(0 -150)">${bearHead(mood, { hat })}</g>`;
  return place(x, y, s, inner, { flip, cls });
}

/* Pompon le lapin */
function rabbit(x, y, s = 1, mood = 'happy', { flip = false, cls = '', arm = 'down' } = {}) {
  const c = '#f4efe9', o = '#d9cfc4', p = '#f7b6c8';
  const inner = `
    <circle cx="44" cy="-40" r="15" fill="#fff" stroke="${o}" stroke-width="3"/>
    <ellipse cx="-22" cy="-8" rx="21" ry="10" fill="${c}" stroke="${o}" stroke-width="3"/>
    <ellipse cx="22" cy="-8" rx="21" ry="10" fill="${c}" stroke="${o}" stroke-width="3"/>
    <ellipse cx="0" cy="-58" rx="44" ry="52" fill="${c}" stroke="${o}" stroke-width="3"/>
    <ellipse cx="0" cy="-50" rx="27" ry="33" fill="#fff"/>
    ${arms(arm, '#ece5dc', 28, -84, 44, 22)}
    <g transform="translate(0 -138)">
      <g transform="rotate(-12)"><ellipse cx="-18" cy="-74" rx="16" ry="50" fill="${c}" stroke="${o}" stroke-width="3"/><ellipse cx="-18" cy="-70" rx="7" ry="37" fill="${p}"/></g>
      <g transform="rotate(12)"><ellipse cx="18" cy="-74" rx="16" ry="50" fill="${c}" stroke="${o}" stroke-width="3"/><ellipse cx="18" cy="-70" rx="7" ry="37" fill="${p}"/></g>
      <circle cx="0" cy="0" r="45" fill="${c}" stroke="${o}" stroke-width="3"/>
      ${face({ ex: 17, ey: -6, my: 18, mood })}
      <ellipse cx="0" cy="8" rx="6" ry="4.5" fill="#f28aa8"/>
      <path d="M-12 12 L-40 6 M-12 15 L-40 18 M12 12 L40 6 M12 15 L40 18" stroke="${o}" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  return place(x, y, s, inner, { flip, cls });
}

/* Moustache le chat */
function cat(x, y, s = 1, mood = 'happy', { flip = false, cls = '', arm = 'down', wet = false } = {}) {
  const c = '#f4a259', d = '#d9822b', l = '#fde3c5';
  const inner = `
    <path d="M38 -28 Q100 -40 84 -112" stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <ellipse cx="-22" cy="-8" rx="20" ry="10" fill="${c}"/>
    <ellipse cx="22" cy="-8" rx="20" ry="10" fill="${c}"/>
    <ellipse cx="0" cy="-56" rx="45" ry="50" fill="${c}"/>
    <ellipse cx="0" cy="-48" rx="26" ry="32" fill="${l}"/>
    ${arms(arm, d, 30, -82, 44, 22)}
    <g transform="translate(0 -128)">
      <polygon points="-44,-12 -36,-66 -6,-38" fill="${c}"/><polygon points="-37,-22 -33,-52 -16,-36" fill="#f7b6c8"/>
      <polygon points="44,-12 36,-66 6,-38" fill="${c}"/><polygon points="37,-22 33,-52 16,-36" fill="#f7b6c8"/>
      <ellipse cx="0" cy="0" rx="52" ry="45" fill="${c}"/>
      <path d="M-8 -44 L-6 -30 M0 -45 L0 -30 M8 -44 L6 -30" stroke="${d}" stroke-width="4" stroke-linecap="round"/>
      ${face({ ex: 19, ey: -4, my: 16, mood })}
      <polygon points="-6,4 6,4 0,11" fill="#f28aa8"/>
      <path d="M-14 10 L-46 4 M-14 14 L-46 18 M14 10 L46 4 M14 14 L46 18" stroke="${d}" stroke-width="2" stroke-linecap="round"/>
      ${wet ? `<path d="M-30 -40 q-5 9 0 12 q5 -3 0 -12Z M34 -30 q-5 9 0 12 q5 -3 0 -12Z" fill="#6ec3ff"/>` : ''}
    </g>`;
  return place(x, y, s, inner, { flip, cls });
}

/* Piquant le hérisson (regarde vers la droite) */
function sideFace(mood) {
  const ex = 56, ey = -56;
  let e, m, extra = '';
  switch (mood) {
    case 'sleepy':
      e = `<path d="M${ex - 7} ${ey} Q${ex} ${ey + 7} ${ex + 7} ${ey}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      m = `<path d="M64 -30 Q72 -26 79 -31" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      break;
    case 'laugh':
      e = `<path d="M${ex - 7} ${ey + 2} Q${ex} ${ey - 8} ${ex + 7} ${ey + 2}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      m = `<path d="M60 -32 Q72 -14 84 -32 Z" fill="#7a2a2a"/>`;
      break;
    case 'sad':
    case 'cry':
      e = `<circle cx="${ex}" cy="${ey}" r="6" fill="${INK}"/><circle cx="${ex + 2}" cy="${ey - 2.5}" r="2" fill="#fff"/>`;
      extra = `<path d="M${ex - 8} ${ey - 10} L${ex + 6} ${ey - 15}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      m = `<path d="M64 -26 Q72 -34 80 -26" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      if (mood === 'cry') extra += `<path class="tear" d="M${ex - 2} ${ey + 9} q-6 10 0 14 q6 -4 0 -14 Z" fill="#6ec3ff"/>`;
      break;
    case 'surprised':
      e = `<circle cx="${ex}" cy="${ey}" r="7.5" fill="${INK}"/><circle cx="${ex + 2.5}" cy="${ey - 3}" r="2.5" fill="#fff"/>`;
      m = `<ellipse cx="72" cy="-27" rx="5" ry="6" fill="${INK}"/>`;
      break;
    default:
      e = `<circle cx="${ex}" cy="${ey}" r="6" fill="${INK}"/><circle cx="${ex + 2}" cy="${ey - 2.5}" r="2" fill="#fff"/>`;
      m = `<path d="M62 -32 Q72 -22 81 -32" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  return `<ellipse cx="50" cy="-38" rx="9" ry="5.5" fill="#ff8fa3" opacity=".55"/>` + e + extra + m;
}
function hedgehog(x, y, s = 1, mood = 'happy', { flip = false, cls = '', blanket = false } = {}) {
  const cx = -10, cy = -55, rx = 72, ry = 55, N = 26;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const a = (-15 - i * (195 / N)) * Math.PI / 180;
    const k = i % 2 ? 1.3 : 1.0;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  const back = blanket
    ? `<path d="M-92 -20 Q-104 -128 -6 -126 Q72 -122 66 -60 Q60 -14 -10 -8 Q-60 -4 -92 -20 Z" fill="#f7a8c4"/>
       <path d="M-80 -40 Q-40 -60 20 -40" stroke="#e98bb0" stroke-width="4" fill="none" stroke-linecap="round"/>
       <circle cx="-50" cy="-95" r="6" fill="#fff"/><circle cx="-10" cy="-105" r="6" fill="#fff"/><circle cx="30" cy="-90" r="6" fill="#fff"/>
       <circle cx="-70" cy="-60" r="6" fill="#fff"/><circle cx="-30" cy="-70" r="6" fill="#fff"/><circle cx="10" cy="-62" r="6" fill="#fff"/>`
    : `<polygon points="${pts.join(' ')}" fill="#6b4a32"/>
       <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#8b6343"/>
       <path d="M-50 -80 l-8 -10 M-20 -95 l-4 -12 M10 -90 l2 -12 M-60 -50 l-10 -6" stroke="#6b4a32" stroke-width="4" stroke-linecap="round"/>`;
  const inner = `
    <ellipse cx="-34" cy="-6" rx="15" ry="8" fill="#d9b48a"/>
    <ellipse cx="26" cy="-6" rx="15" ry="8" fill="#d9b48a"/>
    ${back}
    <path d="M8 -74 Q62 -82 94 -44 Q62 -8 2 -12 Z" fill="#efd3a8"/>
    <circle cx="30" cy="-72" r="9" fill="#d9b48a"/>
    <circle cx="94" cy="-44" r="8" fill="${INK}"/>
    ${sideFace(mood)}`;
  return place(x, y, s, inner, { flip, cls });
}

/* Coin-Coin le canard */
function duck(x, y, s = 1, mood = 'happy', { flip = false, cls = '', wings = 'down' } = {}) {
  const c = '#ffd23f', d = '#f4b400', o = '#ff8c1a';
  const wing = (sg) => wings === 'up'
    ? `<ellipse cx="${sg * 58}" cy="-78" rx="14" ry="32" fill="${d}" transform="rotate(${sg * 40} ${sg * 58} -78)"/>`
    : `<ellipse cx="${sg * 46}" cy="-52" rx="14" ry="30" fill="${d}" transform="rotate(${-sg * 15} ${sg * 46} -52)"/>`;
  const beak = mood === 'laugh' || mood === 'surprised'
    ? `<ellipse cx="0" cy="10" rx="22" ry="8" fill="${o}"/><ellipse cx="0" cy="22" rx="17" ry="7" fill="#e0700a"/>`
    : `<ellipse cx="0" cy="14" rx="22" ry="10" fill="${o}"/><path d="M-18 14 Q0 18 18 14" stroke="#d96b00" stroke-width="2.5" fill="none"/>`;
  const inner = `
    <ellipse cx="-20" cy="-4" rx="17" ry="7" fill="${o}"/>
    <ellipse cx="20" cy="-4" rx="17" ry="7" fill="${o}"/>
    <ellipse cx="0" cy="-50" rx="52" ry="48" fill="${c}"/>
    ${wing(-1)}${wing(1)}
    <g transform="translate(0 -118)">
      <path d="M-4 -38 Q0 -60 10 -44" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="40" fill="${c}"/>
      ${face({ ex: 15, ey: -10, er: 5.5, mood, mouth: false })}
      ${beak}
    </g>`;
  return place(x, y, s, inner, { flip, cls });
}

/* Petite étoile */
function starChar(x, y, s = 1, mood = 'happy', { cls = '', glow = true } = {}) {
  const inner = `
    ${glow ? `<circle cx="0" cy="0" r="78" fill="#fff6b0" opacity=".28" class="glow"/>` : ''}
    <path d="${starPath(55, 0.5)}" fill="#ffd93b" stroke="#f4b400" stroke-width="5" stroke-linejoin="round"/>
    ${face({ ex: 12, ey: 0, er: 5, my: 10, mood })}`;
  return place(x, y, s, inner, { cls });
}

/* La Lune */
function moon(x, y, r = 50, mood = 'happy') {
  return `<g transform="translate(${x} ${y})">
    <circle r="${r * 1.5}" fill="#fff6c8" opacity=".15"/>
    <circle r="${r}" fill="#fff2a8"/>
    <circle cx="${-r * 0.45}" cy="${-r * 0.4}" r="${r * 0.13}" fill="#f2e08a"/>
    <circle cx="${r * 0.5}" cy="${r * 0.45}" r="${r * 0.1}" fill="#f2e08a"/>
    <g transform="scale(${r / 50})">${face({ ex: 16, ey: -4, er: 5, my: 14, mood })}</g>
  </g>`;
}

/* ---------- Décors ---------- */
function sky(type) {
  return `<rect width="800" height="500" fill="url(#sky-${type})"/>`;
}
function sun(x, y, r = 42) {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30) * Math.PI / 180;
    rays += `<line x1="${(Math.cos(a) * (r + 10)).toFixed(1)}" y1="${(Math.sin(a) * (r + 10)).toFixed(1)}" x2="${(Math.cos(a) * (r + 26)).toFixed(1)}" y2="${(Math.sin(a) * (r + 26)).toFixed(1)}" stroke="#ffd93b" stroke-width="7" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x} ${y})"><g class="spin">${rays}</g>
    <circle r="${r}" fill="#ffd93b"/>
    <g transform="scale(${r / 50})">${face({ ex: 15, ey: -4, er: 4.5, my: 12 })}</g></g>`;
}
function cloud(x, y, s = 1, color = '#fff', cls = 'drift') {
  return place(x, y, s, `
    <circle cx="-40" cy="0" r="28" fill="${color}"/>
    <circle cx="0" cy="-18" r="38" fill="${color}"/>
    <circle cx="42" cy="-2" r="30" fill="${color}"/>
    <rect x="-40" y="-4" width="82" height="32" rx="16" fill="${color}"/>`, { cls });
}
const STAR_SPOTS = [[60, 50], [150, 110], [240, 40], [330, 90], [430, 30], [520, 120], [610, 55], [700, 100], [760, 30], [90, 170], [380, 160], [680, 190], [200, 200], [560, 210], [30, 250], [470, 70]];
function stars(count = 16, skip = []) {
  return STAR_SPOTS.slice(0, count).filter((_, i) => !skip.includes(i)).map(([x, y], i) =>
    `<g transform="translate(${x} ${y})"><path class="twinkle" style="animation-delay:${(i % 5) * 0.4}s" d="${starPath(i % 3 ? 7 : 10, 0.45)}" fill="#fff6b0"/></g>`
  ).join('');
}
function hills(c1, c2) {
  return `<ellipse cx="170" cy="440" rx="330" ry="120" fill="${c1}"/><ellipse cx="660" cy="450" rx="320" ry="130" fill="${c2}"/>`;
}
function ground(c, yy = 400) {
  return `<path d="M0 ${yy} Q200 ${yy - 28} 400 ${yy} T800 ${yy - 6} V500 H0Z" fill="${c}"/>`;
}
function tree(x, y, s = 1, { apples = false, autumn = false } = {}) {
  const g1 = autumn ? '#e76f51' : '#5cb85c', g2 = autumn ? '#f4a259' : '#4aa64a', g3 = autumn ? '#e9c46a' : '#6cc56c';
  return place(x, y, s, `
    <rect x="-15" y="-130" width="30" height="130" rx="8" fill="#8b5a2b"/>
    <circle cx="-52" cy="-150" r="52" fill="${g2}"/>
    <circle cx="52" cy="-150" r="52" fill="${g2}"/>
    <circle cx="0" cy="-185" r="70" fill="${g1}"/>
    <circle cx="-20" cy="-225" r="40" fill="${g3}"/>
    ${apples ? `<circle cx="-40" cy="-160" r="11" fill="#e63946"/><circle cx="30" cy="-200" r="11" fill="#e63946"/><circle cx="50" cy="-140" r="11" fill="#e63946"/><circle cx="-5" cy="-130" r="11" fill="#e63946"/>` : ''}`);
}
function flower(x, y, color = '#ff7aa2', s = 1) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    petals += `<circle cx="${(Math.cos(a) * 11).toFixed(1)}" cy="${(Math.sin(a) * 11 - 46).toFixed(1)}" r="9" fill="${color}"/>`;
  }
  return place(x, y, s, `<path d="M0 0 Q4 -24 0 -46" stroke="#3f9142" stroke-width="4" fill="none"/>
    <ellipse cx="8" cy="-18" rx="9" ry="4" fill="#4aa64a" transform="rotate(-30 8 -18)"/>
    ${petals}<circle cx="0" cy="-46" r="7" fill="#ffd93b"/>`);
}
function sleepyFlower(x, y, color = '#c89be0', s = 1) {
  return place(x, y, s, `<path d="M0 0 Q6 -24 14 -38" stroke="#2f6b43" stroke-width="4" fill="none"/>
    <path d="M14 -38 q10 -6 14 6 q-6 10 -16 6 q-6 -8 2 -12Z" fill="${color}"/>`);
}
function grass(x, y, c = '#4aa64a') {
  return `<path d="M${x - 10} ${y} q4 -18 6 -2 q3 -22 6 0 q4 -16 8 2 Z" fill="${c}"/>`;
}
function bush(x, y, s = 1, c = '#4aa64a') {
  return place(x, y, s, `<circle cx="-30" cy="-25" r="30" fill="${c}"/><circle cx="25" cy="-28" r="32" fill="${c}"/><circle cx="0" cy="-45" r="34" fill="${c}"/><rect x="-55" y="-30" width="110" height="30" rx="14" fill="${c}"/>`);
}
function house(x, y, s = 1, { lit = true } = {}) {
  return place(x, y, s, `
    <rect x="-70" y="-110" width="140" height="110" fill="#f6d9a8"/>
    <polygon points="-90,-105 0,-180 90,-105" fill="#d95d4a"/>
    <rect x="-18" y="-60" width="36" height="60" rx="16" fill="#8b5a2b"/>
    <rect x="30" y="-90" width="28" height="28" rx="4" fill="${lit ? '#ffe680' : '#7aa7d6'}"/>
    <rect x="-58" y="-90" width="28" height="28" rx="4" fill="${lit ? '#ffe680' : '#7aa7d6'}"/>
    <rect x="45" y="-170" width="18" height="40" fill="#a0463a"/>`);
}
function carrot(x, y, s = 1, rot = 0) {
  return place(x, y, s, `
    <path d="M-4 -2 Q-14 -30 -26 -40 M0 -2 Q2 -34 0 -48 M4 -2 Q14 -30 26 -40" stroke="#3f9142" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-16 0 Q-4 80 2 96 Q10 80 16 0 Q0 -6 -16 0Z" fill="#ff8c1a"/>
    <path d="M-10 22 l9 2 M4 40 l8 -2 M-6 58 l7 2" stroke="#e0700a" stroke-width="3" stroke-linecap="round"/>`, { rot });
}
function butterfly(x, y, s = 1, c = '#9b7bff') {
  return place(x, y, s, `<g class="flutter">
    <ellipse cx="-14" cy="-10" rx="14" ry="18" fill="${c}"/><ellipse cx="-12" cy="12" rx="10" ry="12" fill="${c}" opacity=".8"/>
    <ellipse cx="14" cy="-10" rx="14" ry="18" fill="${c}"/><ellipse cx="12" cy="12" rx="10" ry="12" fill="${c}" opacity=".8"/>
    <circle cx="-14" cy="-10" r="5" fill="#fff" opacity=".7"/><circle cx="14" cy="-10" r="5" fill="#fff" opacity=".7"/></g>
    <ellipse cx="0" cy="0" rx="4" ry="18" fill="${INK}"/>
    <path d="M-2 -16 q-6 -12 -10 -12 M2 -16 q6 -12 10 -12" stroke="${INK}" stroke-width="2" fill="none"/>`, { cls: 'float' });
}
function heart(x, y, s = 1, c = '#ff6b8a', delay = 0) {
  return place(x, y, s, `<path d="M0 12 C-28 -12 -14 -38 0 -22 C14 -38 28 -12 0 12Z" fill="${c}"/>`, { cls: 'pulse', style: `animation-delay:${delay}s` });
}
function zzz(x, y, color = '#fff') {
  return [0, 1, 2].map(i =>
    `<text x="${x + i * 22}" y="${y - i * 26}" font-size="${22 + i * 8}" font-weight="800" fill="${color}" font-family="Fredoka, sans-serif" class="zzz" style="animation-delay:${i * 0.6}s">Z</text>`
  ).join('');
}
function rain(n = 46, c = '#4f86c6') {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = (i * 137) % 820 - 10, y = (i * 71) % 460 - 20;
    s += `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 20}" stroke="${c}" stroke-width="3.5" stroke-linecap="round" class="drop" style="animation-delay:${((i * 0.13) % 0.9).toFixed(2)}s"/>`;
  }
  return `<g opacity=".75">${s}</g>`;
}
function puddle(x, y, rx = 90) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.2}" fill="#7fb8e8"/><ellipse cx="${x - rx * 0.3}" cy="${y - 3}" rx="${rx * 0.3}" ry="${rx * 0.06}" fill="#bfe0ff"/>`;
}
function splash(x, y) {
  return `<g class="splash" transform="translate(${x} ${y})">
    <path d="M-60 -10 q-10 -30 -30 -40 M-40 -20 q-4 -36 -10 -56 M40 -20 q4 -36 10 -56 M60 -10 q10 -30 30 -40" stroke="#7fb8e8" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-95" cy="-55" r="7" fill="#7fb8e8"/><circle cx="95" cy="-55" r="7" fill="#7fb8e8"/><circle cx="-52" cy="-82" r="6" fill="#7fb8e8"/><circle cx="52" cy="-82" r="6" fill="#7fb8e8"/></g>`;
}
function rainbow(cx, cy, r) {
  const cols = ['#ff5e5e', '#ffa64d', '#ffe14d', '#7ed957', '#4fb3ff', '#9b7bff'];
  return `<g opacity=".9">${cols.map((c, i) => {
    const rr = r - i * 18;
    return `<path d="M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" stroke="${c}" stroke-width="18" fill="none"/>`;
  }).join('')}</g>`;
}
function bigLeaf(x, y, s = 1, rot = 0, c = '#5cb85c') {
  return place(x, y, s, `<path d="M-95 0 Q0 -80 95 0 Q0 -22 -95 0Z" fill="${c}"/>
    <path d="M-88 -2 Q0 -40 88 -2" stroke="#3f9142" stroke-width="4" fill="none"/>
    <path d="M-40 -18 l-6 -14 M0 -24 l0 -18 M40 -18 l6 -14" stroke="#3f9142" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M0 -18 L0 100" stroke="#3f9142" stroke-width="6" stroke-linecap="round"/>`, { rot });
}
function fallingLeaves() {
  const cols = ['#e76f51', '#f4a259', '#e9c46a'];
  return [[120, 60], [300, 20], [470, 80], [640, 40], [740, 120], [220, 140]].map(([x, y], i) =>
    `<g transform="translate(${x} ${y})"><path class="leaf" style="animation-delay:${i * 0.9}s" d="M0 0 q10 -14 20 0 q-10 14 -20 0Z" fill="${cols[i % 3]}"/></g>`).join('');
}
function mushroom(x, y, s = 1) {
  return place(x, y, s, `<rect x="-8" y="-28" width="16" height="28" rx="6" fill="#fff3e0"/>
    <path d="M-30 -24 Q0 -64 30 -24 Z" fill="#e63946"/><circle cx="-10" cy="-38" r="5" fill="#fff"/><circle cx="10" cy="-34" r="4" fill="#fff"/>`);
}

/* Chambre de Léon */
function bedroom({ toys = false } = {}) {
  return `
    <rect width="800" height="500" fill="#f6e3c7"/>
    <g opacity=".35">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${50 + i * 100}" cy="${40 + (i % 2) * 50}" r="6" fill="#e8b98a"/>`).join('')}</g>
    <rect x="520" y="60" width="200" height="170" rx="14" fill="#8b5a2b"/>
    <rect x="532" y="72" width="176" height="146" rx="8" fill="#25306a"/>
    <g transform="translate(532 72)">${moon(120, 60, 32, 'happy')}<g transform="translate(-30 -20) scale(.9)">${stars(2)}</g></g>
    <path d="M620 72 V218 M532 145 H708" stroke="#8b5a2b" stroke-width="8"/>
    <path d="M505 50 Q520 150 500 250 L535 250 Q545 150 535 50Z" fill="#e76f6f"/>
    <path d="M735 50 Q720 150 740 250 L705 250 Q695 150 705 50Z" fill="#e76f6f"/>
    <rect x="490" y="44" width="260" height="12" rx="6" fill="#8b5a2b"/>
    <rect x="0" y="390" width="800" height="110" fill="#c89b6d"/>
    <path d="M0 430 H800 M0 470 H800" stroke="#b5875a" stroke-width="3"/>
    <ellipse cx="600" cy="440" rx="150" ry="30" fill="#9fd3a8"/>
    ${toys ? `<g transform="translate(690 395)"><circle r="30" fill="#ff6b6b"/><path d="M-30 0 Q0 -14 30 0 M0 -30 Q-12 0 0 30" stroke="#fff" stroke-width="6" fill="none"/></g>
      <rect x="470" y="345" width="50" height="50" rx="6" fill="#4fb3ff"/><text x="495" y="382" font-size="34" font-weight="800" text-anchor="middle" fill="#fff" font-family="Fredoka, sans-serif">A</text>
      <rect x="525" y="355" width="40" height="40" rx="6" fill="#ffd23f"/><text x="545" y="385" font-size="28" font-weight="800" text-anchor="middle" fill="#fff" font-family="Fredoka, sans-serif">B</text>` : ''}`;
}
function bedWithBear(mood) {
  return `
    <rect x="70" y="220" width="34" height="200" rx="12" fill="#8b5a2b"/>
    <rect x="450" y="300" width="28" height="120" rx="10" fill="#8b5a2b"/>
    <rect x="90" y="330" width="380" height="56" rx="14" fill="#fff"/>
    <rect x="90" y="378" width="380" height="20" rx="6" fill="#a8754a"/>
    <ellipse cx="170" cy="322" rx="66" ry="28" fill="#fff" stroke="#e8dccd" stroke-width="3"/>
    <g transform="translate(178 292) rotate(-12) scale(.82)">${bearHead(mood, { hat: true })}</g>
    <path d="M220 300 Q300 286 470 298 L474 392 L216 392 Z" fill="#7fb2e5"/>
    <path d="M220 300 Q300 286 470 298 L470 316 Q300 304 220 318Z" fill="#fff" opacity=".6"/>
    <g fill="#fff" opacity=".8"><circle cx="280" cy="345" r="7"/><circle cx="350" cy="365" r="7"/><circle cx="420" cy="340" r="7"/><circle cx="320" cy="330" r="5"/><circle cx="440" cy="372" r="5"/></g>`;
}

/* ---------- Fonds de scène ---------- */
function dayScene({ sunPos = [680, 90], clouds = [[160, 90, 1], [470, 70, 0.8]] } = {}) {
  return sky('day') + (sunPos ? sun(...sunPos) : '') + clouds.map(c => cloud(...c)).join('') +
    hills('#a8dc8f', '#97d17c') + ground('#7cc66b') +
    grass(60, 470) + grass(330, 480) + grass(560, 470) + grass(760, 485);
}
function nightScene({ moonPos = [650, 100], moonMood = 'happy', starCount = 16, starSkip = [6, 7, 11] } = {}) {
  return sky('night') + stars(starCount, starSkip) + (moonPos ? moon(...moonPos, 50, moonMood) : '') +
    hills('#2f5d50', '#2a5448') + ground('#3f7a5f') +
    grass(80, 470, '#2f6b43') + grass(420, 482, '#2f6b43') + grass(700, 470, '#2f6b43');
}
function rainScene({ raining = true } = {}) {
  return sky(raining ? 'rain' : 'day') +
    (raining ? cloud(150, 70, 1.3, '#8796a8', '') + cloud(420, 50, 1.1, '#7a899b', '') + cloud(680, 80, 1.3, '#8796a8', '') : '') +
    hills('#8fc77e', '#7fbb6e') + ground('#6aa65a') +
    grass(60, 470, '#4f8f45') + grass(740, 480, '#4f8f45') +
    (raining ? rain() : '');
}
function autumnScene() {
  return sky('autumn') + `<circle cx="660" cy="110" r="46" fill="#ffd27a" opacity=".9"/>` +
    tree(90, 400, 0.95, { autumn: true }) + tree(720, 410, 0.85, { autumn: true }) +
    hills('#d9b56f', '#cfa760') + ground('#c8a165') +
    mushroom(200, 450, 0.9) + mushroom(640, 470, 0.7) + fallingLeaves();
}

/* Définitions partagées (dégradés) */
const SVG_DEFS = `
  <linearGradient id="sky-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcaff"/><stop offset="1" stop-color="#d9f2ff"/></linearGradient>
  <linearGradient id="sky-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16204a"/><stop offset="1" stop-color="#3d4c91"/></linearGradient>
  <linearGradient id="sky-rain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e9cad"/><stop offset="1" stop-color="#cfd8e1"/></linearGradient>
  <linearGradient id="sky-autumn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc98f"/><stop offset="1" stop-color="#fff0d1"/></linearGradient>`;

function svgScene(inner, label = '') {
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label.replace(/"/g, '')}">${inner}</svg>`;
}
