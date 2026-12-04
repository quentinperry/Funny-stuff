/* =========================================================
   Les histoires.
   Chaque page : un texte court + une scène illustrée.
   ========================================================= */

const STORIES = [
  {
    id: 'leon-dodo',
    title: "Léon l'ourson ne veut pas dormir",
    color: '#5c7fd6',
    pages: [
      {
        text: "Il fait nuit. Léon l'ourson est dans son lit. Mais Léon ne veut pas dormir !",
        scene: () => bedroom() + bedWithBear('surprised'),
      },
      {
        text: "« Je veux jouer ! » dit Léon. Il saute, il saute… boing, boing, boing !",
        scene: () => bedroom({ toys: true }) + bear(300, 440, 1, 'laugh', { pyjama: true, hat: true, arm: 'up', cls: 'bounce' }),
      },
      {
        text: "Dehors, la Lune lui sourit : « Chut, petit Léon… Tout le monde va dormir. »",
        scene: () => nightScene({ moonPos: null }) +
          house(220, 420, 1.1) +
          `<g transform="translate(560 160) scale(1.7)"><g class="float">${moon(0, 0, 50, 'happy')}</g></g>`,
      },
      {
        text: "Le petit lapin dort. Le petit canard dort. Même les fleurs ferment les yeux.",
        scene: () => nightScene({ moonMood: 'sleepy' }) +
          rabbit(230, 450, 0.8, 'sleepy') + zzz(290, 230) +
          duck(540, 460, 0.8, 'sleepy') + zzz(590, 320) +
          sleepyFlower(90, 480, '#c89be0') + sleepyFlower(400, 490, '#ff9ec0') + sleepyFlower(720, 485, '#9ecbff'),
      },
      {
        text: "Léon bâille : « Aaaaah… » Ses yeux deviennent tout lourds.",
        scene: () => bedroom() + bedWithBear('yawn'),
      },
      {
        text: "Bonne nuit, Léon. Fais de beaux rêves !",
        scene: () => bedroom() + bedWithBear('sleepy') + zzz(240, 230, '#5c7fd6') + heart(390, 200, 1.1),
      },
    ],
  },

  {
    id: 'pompon-carotte',
    title: 'Pompon et la carotte perdue',
    color: '#ff8c1a',
    pages: [
      {
        text: "Voici Pompon, le petit lapin. Oh non ! Pompon a perdu sa carotte.",
        scene: () => dayScene() + flower(120, 470, '#ff7aa2') + flower(650, 465, '#9b7bff') + rabbit(400, 450, 1, 'cry'),
      },
      {
        text: "Est-elle derrière l'arbre ? Non… il y a seulement des pommes.",
        scene: () => dayScene() + tree(470, 430, 1.15, { apples: true }) + rabbit(280, 455, 0.95, 'surprised', { arm: 'up' }),
      },
      {
        text: "Est-elle dans les fleurs ? Non… il y a seulement un papillon.",
        scene: () => dayScene() +
          flower(420, 470, '#ff7aa2', 1.3) + flower(480, 480, '#ffd23f', 1.2) + flower(540, 468, '#9b7bff', 1.3) +
          flower(600, 482, '#ff7aa2', 1.2) + flower(660, 470, '#4fb3ff', 1.3) +
          butterfly(560, 240, 1.4) + rabbit(250, 455, 0.95, 'sad', { flip: true }),
      },
      {
        text: "Voici Moustache, le chat. « Ne pleure pas, Pompon. Je vais t'aider ! »",
        scene: () => dayScene() + bush(90, 440, 1) + rabbit(290, 455, 0.95, 'sad') + cat(520, 455, 1, 'happy', { flip: true, arm: 'wide' }),
      },
      {
        text: "Regarde ! Là, près du buisson… une grosse carotte orange !",
        scene: () => dayScene() + bush(620, 440, 1.2) +
          place(540, 450, 1, `<ellipse cx="0" cy="0" rx="60" ry="14" fill="#9b6b3d"/>`) +
          carrot(545, 330, 1.2, -25) +
          `<g class="sparkle">${[[490, 300], [640, 290], [565, 250]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="${starPath(14, 0.35, 4)}" fill="#fff"/>`).join('')}</g>` +
          rabbit(230, 455, 0.95, 'surprised', { arm: 'up' }) + cat(380, 455, 0.9, 'laugh'),
      },
      {
        text: "Crunch, crunch ! Pompon partage sa carotte avec son ami. Miam !",
        scene: () => dayScene() + flower(90, 470, '#ff7aa2') + flower(720, 470, '#ffd23f') +
          rabbit(310, 455, 0.95, 'laugh') + cat(500, 455, 0.95, 'laugh', { flip: true }) +
          carrot(385, 395, 0.8, 90) + heart(405, 200, 1.2),
      },
    ],
  },

  {
    id: 'petite-etoile',
    title: 'La petite étoile tombée du ciel',
    color: '#ffb703',
    pages: [
      {
        text: "Dans le ciel, il y a plein d'étoiles. Une toute petite étoile glisse… et tombe !",
        scene: () => nightScene({ moonPos: [120, 90], starSkip: [] }) +
          `<path d="M720 40 L520 200" stroke="#fff6b0" stroke-width="16" stroke-linecap="round" opacity=".25"/>
           <path d="M700 56 L520 200" stroke="#fff6b0" stroke-width="6" stroke-linecap="round" opacity=".7"/>` +
          starChar(510, 210, 0.7, 'surprised', { cls: 'wobble' }),
      },
      {
        text: "Plouf ! La petite étoile est tombée dans l'herbe. « Je veux rentrer chez moi… »",
        scene: () => nightScene({ moonPos: [650, 100], moonMood: 'sad' }) +
          grass(370, 455, '#2f6b43') + grass(440, 458, '#2f6b43') +
          starChar(400, 410, 0.75, 'cry', { glow: true }),
      },
      {
        text: "Piquant le hérisson la trouve. « N'aie pas peur, je suis là ! »",
        scene: () => nightScene() + starChar(540, 410, 0.7, 'sad') + hedgehog(300, 460, 1.1, 'surprised'),
      },
      {
        text: "Piquant appelle ses amis. Ensemble, ils font une très grande tour !",
        scene: () => nightScene({ moonPos: [110, 110] }) +
          bear(400, 470, 0.8, 'happy', { arm: 'up' }) +
          cat(400, 318, 0.6, 'laugh', { arm: 'up' }) +
          rabbit(400, 228, 0.5, 'happy', { arm: 'up' }) +
          starChar(400, 62, 0.5, 'laugh', { cls: 'float' }) +
          hedgehog(640, 470, 0.8, 'laugh', { flip: true }),
      },
      {
        text: "Hop ! La petite étoile remonte dans le ciel. « Merci, mes amis ! »",
        scene: () => nightScene({ moonPos: [110, 100] }) +
          `<path d="M440 330 Q520 260 560 140" stroke="#fff6b0" stroke-width="10" fill="none" stroke-dasharray="4 18" stroke-linecap="round" opacity=".8"/>` +
          starChar(570, 120, 0.65, 'laugh', { cls: 'float' }) +
          bear(220, 470, 0.7, 'laugh', { arm: 'up' }) + rabbit(330, 470, 0.55, 'laugh', { arm: 'up' }) +
          cat(430, 470, 0.6, 'laugh', { arm: 'up' }) + hedgehog(640, 470, 0.7, 'laugh', { flip: true }),
      },
      {
        text: "Maintenant, chaque soir, elle brille très fort… rien que pour eux !",
        scene: () => nightScene({ moonPos: null, starSkip: [] }) +
          starChar(400, 140, 0.9, 'happy', { cls: 'float' }) +
          bear(200, 470, 0.6, 'sleepy') + rabbit(300, 470, 0.45, 'happy') +
          cat(500, 470, 0.5, 'happy', { flip: true }) + hedgehog(620, 470, 0.6, 'happy', { flip: true }),
      },
    ],
  },

  {
    id: 'coin-coin-pluie',
    title: 'Coin-Coin aime la pluie',
    color: '#2a9df4',
    pages: [
      {
        text: "Il pleut ! Tous les amis restent à la maison. Mais Coin-Coin le canard est très content.",
        scene: () => rainScene() + house(150, 420, 1, { lit: true }) + puddle(520, 465, 110) + duck(500, 450, 1.05, 'laugh', { wings: 'up' }),
      },
      {
        text: "Splash ! Il saute dans les flaques. Plic, ploc, plic, ploc !",
        scene: () => rainScene() + puddle(400, 465, 140) + splash(400, 455) + duck(400, 430, 1, 'laugh', { wings: 'up', cls: 'bounce' }),
      },
      {
        text: "Moustache le chat n'aime pas l'eau. « Brrr, je suis tout mouillé ! »",
        scene: () => rainScene() + puddle(610, 470, 80) + cat(400, 455, 1.05, 'sad', { wet: true, cls: 'shiver' }),
      },
      {
        text: "Coin-Coin lui donne une grande feuille. Et voilà un parapluie !",
        scene: () => rainScene() + cat(300, 455, 1, 'happy', { arm: 'up' }) + bigLeaf(335, 215, 1.15, -4) +
          duck(560, 455, 0.95, 'laugh', { flip: true }),
      },
      {
        text: "Tout à coup, la pluie s'arrête. Le soleil revient… Regarde : un arc-en-ciel !",
        scene: () => sky('day') + rainbow(400, 420, 330) + sun(110, 90, 38) + cloud(660, 90, 0.9) +
          hills('#a8dc8f', '#97d17c') + ground('#7cc66b') + puddle(400, 470, 90) +
          cat(230, 455, 0.9, 'surprised', { arm: 'up' }) + duck(570, 455, 0.9, 'surprised', { flip: true, wings: 'up' }),
      },
      {
        text: "Coin-Coin et Moustache dansent sous les couleurs. Quelle belle journée !",
        scene: () => sky('day') + rainbow(400, 440, 360) + sun(700, 80, 36) +
          hills('#a8dc8f', '#97d17c') + ground('#7cc66b') + flower(90, 470, '#ff7aa2') + flower(720, 470, '#9b7bff') +
          cat(300, 455, 0.95, 'laugh', { arm: 'up', cls: 'dance' }) + duck(500, 455, 0.95, 'laugh', { wings: 'up', cls: 'dance' }) +
          heart(400, 250, 1),
      },
    ],
  },

  {
    id: 'calin-piquant',
    title: 'Un câlin pour Piquant',
    color: '#e76f51',
    pages: [
      {
        text: "Piquant le hérisson voudrait un câlin. Mais il a plein, plein de piquants…",
        scene: () => autumnScene() + hedgehog(400, 460, 1.3, 'sad'),
      },
      {
        text: "Il s'approche de Pompon le lapin. « Aïe ! Ça pique ! » dit Pompon.",
        scene: () => autumnScene() + hedgehog(290, 460, 1.1, 'surprised') + rabbit(540, 455, 0.95, 'surprised', { arm: 'up', cls: 'hop' }),
      },
      {
        text: "Piquant est tout triste. Une petite larme coule sur sa joue.",
        scene: () => autumnScene() + hedgehog(400, 460, 1.3, 'cry'),
      },
      {
        text: "Léon l'ourson a une idée ! Il apporte une grande couverture toute douce.",
        scene: () => autumnScene() + hedgehog(170, 460, 1, 'sad') +
          bear(560, 460, 1, 'laugh', { flip: true, arm: 'wide' }) +
          place(450, 350, 1, `<path d="M-50 -40 Q0 -60 50 -40 L56 40 Q0 60 -56 40Z" fill="#f7a8c4"/><circle cx="-20" cy="-10" r="7" fill="#fff"/><circle cx="18" cy="12" r="7" fill="#fff"/><circle cx="-16" cy="30" r="6" fill="#fff"/><circle cx="24" cy="-28" r="6" fill="#fff"/>`, { rot: -8 }) +
          `<g class="pulse" style="transform-origin:650px 190px"><circle cx="650" cy="190" r="26" fill="#ffe680"/><rect x="640" y="214" width="20" height="14" rx="4" fill="#b8b8b8"/></g>`,
      },
      {
        text: "Il enroule Piquant dedans. Comme ça, ça ne pique plus du tout !",
        scene: () => autumnScene() + hedgehog(400, 460, 1.3, 'laugh', { blanket: true }),
      },
      {
        text: "Et maintenant… un GROS câlin pour tout le monde !",
        scene: () => autumnScene() +
          bear(260, 460, 0.95, 'laugh', { arm: 'wide' }) + rabbit(560, 460, 0.85, 'laugh', { arm: 'wide', flip: true }) +
          hedgehog(400, 470, 0.95, 'laugh', { blanket: true }) +
          heart(330, 170, 1, '#ff6b8a', 0) + heart(470, 140, 1.3, '#ff6b8a', 0.3) + heart(400, 90, 0.9, '#ff6b8a', 0.6),
      },
    ],
  },
];
