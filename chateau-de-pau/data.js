// Contenu du guide. Modifier un texte ici suffit : app.js se charge de l'affichage.
const NIVEAUX = ["Dehors", "Rez-de-chaussée", "Premier étage", "Deuxième étage", "Jardins"];

// zone = repère sur le plan (voir PARTIES et REPERES dans app.js)
const ETAPES = [
  { id: "portique", n: 0, zone: "portique", icone: "arche", titre: "Le portique",
    voir: "Les arcades blanches qui ouvrent la cour côté ville. Elles ont l'air Renaissance, elles datent en fait de Napoléon III.",
    recit: "Une aile fermait autrefois ce côté du château. Sous le Second Empire, on la démolit pour dégager une entrée spectaculaire. À droite, la tour de quatre étages est de la même campagne ; à gauche, le grand donjon de brique a cinq siècles de plus.",
    enfant: ["De quelle couleur est la plus grosse tour, et pourquoi n'est-elle pas comme les autres ?", "Elle est rouge-orangé parce qu'elle est en brique. C'est le donjon de Gaston Fébus."] },
  { id: "cour", n: 0, zone: "cour", icone: "medaillon", titre: "La cour d'honneur",
    voir: "Les médaillons sculptés et les encadrements de fenêtres, commandés par Henri d'Albret et Marguerite d'Angoulême entre 1527 et 1535.",
    recit: "C'est ici que la forteresse devient palais. Marguerite, sœur de François Ier et femme de lettres, apporte en Béarn le goût des châteaux de la Loire. L'entrée du musée se trouve dans la tour Montauser. La cour est en accès libre : prenez votre temps avant le départ de la visite.",
    enfant: ["Combien de visages sculptés trouves-tu sur les murs ?", "Il n'y a pas de piège : compte-les, puis compare avec quelqu'un d'autre."] },
  { id: "cuisines", n: 1, zone: null, icone: "feu", titre: "Les cuisines de Marguerite",
    voir: "Deux cheminées énormes sous de lourdes voûtes d'ogives du XVIe siècle, et la grande maquette du château au centre.",
    recit: "La salle fait 80 m². On l'attribue à Marguerite d'Angoulême, grand-mère d'Henri IV. La maquette est le meilleur endroit pour comprendre la suite : repérez le donjon, puis les deux tours jumelles à l'opposé.",
    enfant: ["À ton avis, quel animal entier pouvait rôtir dans la cheminée ?", "Un bœuf, dit-on !"] },
  { id: "officiers", n: 1, zone: "sud", icone: "epee", titre: "La salle des officiers",
    voir: "Les statues d'Henri IV et de son ministre Sully. On dirait de la pierre : c'est du carton-pierre.",
    recit: "Cet ancien cellier est devenu salle à manger des officiers de service sous Louis-Philippe. Les voûtes sont du XVIe siècle, presque tout le reste imite la Renaissance avec trois cents ans de retard. Cherchez aussi le vase de Sèvres offert par le président Sadi Carnot en 1891.",
    enfant: ["Les statues sont-elles lourdes ou légères ?", "Bien plus légères que la pierre : c'est une pâte à base de papier, moulée puis peinte."] },
  { id: "couverts", n: 1, zone: "sud", icone: "table", titre: "La salle aux cent couverts", phare: true,
    voir: "La table de chêne et de sapin, longue de 18 mètres, entourée de tapisseries des Gobelins : les Chasses de Maximilien et les Mois de Lucas.",
    recit: "La table se démonte entièrement. Les chaises ont été livrées par l'ébéniste Jeanselme en 1841. Au fond, l'Henri IV de marbre fut commandé en 1605 à Pierre de Franqueville par Marie de Médicis : le roi vivait encore. C'est aussi la « salle des États », où l'on situe l'union du Béarn et de la Navarre à la France, imposée par Louis XIII en 1620.",
    enfant: ["Sur les tapisseries, trouve un chien, un cheval et un chasseur.", "Regarde du côté des Chasses de Maximilien. Chaque scène de chasse correspond à un mois de l'année."] },
  { id: "escalier", n: 2, zone: "sud", icone: "escalier", titre: "L'escalier d'honneur",
    voir: "La frise de H et de M entrelacés, pour Henri et Marguerite.",
    recit: "Construit vers 1529-1535, il monte en volées droites, coupées de paliers. À l'époque, un château français se grimpe encore souvent par un escalier en colimaçon : celui-ci affiche une mode venue d'Italie.",
    enfant: ["Trouve un H et un M attachés ensemble.", "Lève les yeux vers la frise et les voûtes. Ce sont les initiales des grands-parents d'Henri IV."] },
  { id: "attente", n: 2, zone: "sud", icone: "lustre", titre: "Le salon d'attente",
    voir: "Le lustre néogothique et les tapisseries des Gobelins sur la chasse et les chevaux.",
    recit: "Cette pièce et la suivante n'en faisaient qu'une : la salle du trône des rois de Navarre. Le XIXe siècle l'a coupée en deux pour y faire patienter les visiteurs.",
    enfant: ["À quoi sert un salon où l'on ne fait qu'attendre ?", "À montrer qu'on est important : plus on attend le roi, plus le roi compte."] },
  { id: "salon", n: 2, zone: "sud", icone: "couronne", titre: "Le grand salon de réception", phare: true,
    voir: "Le plafond à caissons aux chiffres dorés, les lustres monumentaux et le petit Henri IV en bronze de Bosio.",
    recit: "Dans l'ancienne salle du trône, le futur Henri IV fut baptisé en mars 1554. La cheminée est du XVIe siècle, refaite au XIXe. Les lustres, vers 1840, étaient prévus pour la galerie des Croisades de Versailles.",
    enfant: ["Quel âge a le petit Henri de bronze, à ton avis ?", "C'est encore un enfant, mais il porte déjà l'épée. Le sculpteur annonce le futur roi."] },
  { id: "famille", n: 2, zone: "sud", icone: "berceau", titre: "Le salon de famille",
    voir: "Un salon confortable du XIXe siècle, que rien ne signale. C'est pourtant probablement ici que tout commence.",
    recit: "Henri IV serait né à cet endroit le 13 décembre 1553, et non dans la chambre qu'on montre à l'étage au-dessus. Son grand-père Henri d'Albret avait insisté pour que Jeanne vienne accoucher en Béarn.",
    enfant: ["Qu'a-t-on fait goûter au bébé Henri, selon la légende ?", "De l'ail et du vin de Jurançon. À ne pas refaire à la maison !"] },
  { id: "empereur", n: 2, zone: "ouest", icone: "aigle", titre: "La chambre de l'Empereur",
    voir: "Le bargueño, un cabinet espagnol à tiroirs du XVIIe siècle.",
    recit: "Le décor fut créé pour Louis-Philippe, mais c'est surtout Napoléon III qui s'en servit. Bien avant, le logis avait accueilli des hôtes comme Louis XI et Charles Quint.",
    enfant: ["À quoi servent tous ces petits tiroirs ?", "À ranger lettres, bijoux et secrets. Ce type de meuble avait souvent des cachettes."] },
  { id: "imperatrice", n: 2, zone: "ouest", icone: "miroir", titre: "L'appartement de l'Impératrice", phare: true,
    voir: "La baignoire en marbre des Pyrénées, cachée sous une banquette.",
    recit: "On l'aménagea pour la reine Marie-Amélie, qui ne vint jamais à Pau. L'impératrice Eugénie s'y arrêta deux fois. Boudoir, chambre au lit à colonnes torses, salle de bains : c'est la partie la plus intime du château.",
    enfant: ["Où est cachée la baignoire ?", "Sous la banquette : il faut la tirer pour la découvrir."] },
  { id: "peintures", n: 2, zone: "ouest", icone: "cadre", titre: "Le cabinet de peintures",
    voir: "Les petits tableaux du XIXe siècle qui racontent un Henri IV familier et bon enfant.",
    recit: "Dans cette ancienne chambre de domestique, on voit la légende se fabriquer. Après la Révolution, les Bourbons revenus au pouvoir font du « bon roi Henri » l'ancêtre idéal, et les peintres suivent. Un colimaçon mène ensuite au deuxième étage.",
    enfant: ["Trouve un tableau où le roi ne se comporte pas du tout comme un roi.", "Les peintres adoraient le montrer simple et proche des gens."] },
  { id: "bourbon", n: 3, zone: "ouest", icone: "portrait", titre: "Le cabinet Bourbon",
    voir: "Les portraits d'Antoine de Bourbon et de Jeanne d'Albret, ses parents, et celui de Catherine de Médicis, sa future belle-mère.",
    recit: "Trois visages, et déjà les guerres de Religion. Jeanne fait du Béarn un État protestant en 1571. Catherine, reine mère catholique, marie sa fille Marguerite à Henri en août 1572 ; le massacre de la Saint-Barthélemy suit de quelques jours.",
    enfant: ["Lequel de ces personnages a l'air le plus sévère ?", "À toi de juger. Observe les regards, les vêtements et les bijoux."] },
  { id: "vasselot", n: 3, zone: "ouest", icone: "panache", titre: "La salle Marquet de Vasselot",
    voir: "La vie d'Henri IV en peintures : l'enfance, la guerre, les épouses, les maîtresses.",
    recit: "Roi de Navarre en 1572, roi de France en 1589, converti au catholicisme en 1593, il signe l'édit de Nantes en 1598 et meurt poignardé par Ravaillac le 14 mai 1610. Détail piquant : l'édit de Nantes ne s'appliquait pas en Béarn, qui eut son propre édit en 1599.",
    enfant: ["De quelle couleur est le célèbre panache d'Henri IV ?", "Blanc !"] },
  { id: "jeanne", n: 3, zone: "sud", icone: "lit", titre: "La chambre de Jeanne d'Albret",
    voir: "Le grand lit sculpté daté de 1562, avec la vache du Béarn sur sa façade.",
    recit: "Presque tout est trompeur ici. Jeanne n'a jamais dormi dans cette pièce, recréée sous Louis-Philippe, et le lit est un remontage du XIXe siècle à partir de morceaux plus anciens. On y voit même la Vierge, étonnante chez une reine protestante. Les six tapisseries, elles, méritent qu'on s'approche.",
    enfant: ["Trouve la vache cachée sur le lit.", "Elle est sculptée dans un cartouche, à l'avant. C'est le symbole du Béarn."] },
  { id: "roi", n: 3, zone: "sud", icone: "tortue", titre: "La chambre du roi et la carapace", phare: true,
    voir: "La carapace de tortue de mer, sous un faisceau de lances et un casque à panache blanc. Et le lit aux soixante-quatre portraits de rois.",
    recit: "La pièce est conçue comme un reliquaire. En 1793, les révolutionnaires décident de détruire le berceau. La veille, un capitaine et ses complices l'échangent discrètement contre une autre carapace, et c'est elle qui brûle en public. L'original reparaît en 1814. Rien ne prouve pourtant qu'un bébé y ait jamais dormi.",
    enfant: ["Et toi, dormirais-tu dans une carapace de tortue ?", "Avec beaucoup de coussins, peut-être. On dit que c'est ce qu'a fait Henri IV."] },
  { id: "jardins", n: 4, zone: "terrasse", icone: "fleur", titre: "La terrasse et les jardins Renaissance",
    voir: "Les parterres au pied de la façade sud et, par temps clair, la chaîne des Pyrénées.",
    recit: "Un voyageur signale déjà un « beau jardin » ici en 1418, avec des herbes pour la cuisine et les remèdes. Le dessin actuel est une évocation moderne de la Renaissance. Levez la tête : c'est d'ici que la façade est la plus impressionnante.",
    enfant: ["Quelles plantes pourraient finir dans une soupe ?", "Les herbes aromatiques. Au Moyen Âge, un jardin de château servait d'abord à cuisiner et à soigner."] },
  { id: "parc", n: 4, zone: "parc", icone: "arbre", titre: "La Basse-Plante et le parc",
    voir: "La statue de Gaston Fébus par Henry de Triqueti (1864) et les très vieux arbres.",
    recit: "Le domaine couvre 22 hectares. En 1796, on voulut le vendre ; des habitants de Pau se cotisèrent pour l'acheter et le garder ouvert à tous. Il est classé Natura 2000 depuis 2001 grâce au pique-prune, un scarabée rare qui vit dans les vieux chênes creux.",
    enfant: ["Pourquoi laisse-t-on de vieux arbres creux dans le parc ?", "Parce qu'un scarabée protégé, le pique-prune, habite dedans."] }
];

const EPOQUES = [
  { an: "Vers 1180", parties: ["mazeres", "billere"], neuf: ["mazeres", "billere"], texte: "Un château de guet des vicomtes de Béarn, au-dessus d'un gué du gave. Il est cité dès 1131. Les tours Mazères et Billère datent du XIIe siècle." },
  { an: "XIIIe siècle", neuf: ["montauser"], texte: "La tour Montauser renforce le côté nord. C'est par elle qu'on entre aujourd'hui au musée." },
  { an: "1380", neuf: ["donjon", "monnaie"], texte: "Gaston Fébus, prince indépendant en pleine guerre de Cent Ans, fait bâtir par Sicard de Lordat un donjon de brique de 33 mètres. Il y laisse sa signature : « Febus me fe », Fébus m'a fait." },
  { an: "1472", neuf: ["sud", "ouest", "nord"], texte: "Gaston IV fait du château sa résidence principale en 1464. Des logis habitables relient les tours." },
  { an: "1535", neuf: ["est", "cour"], texte: "Henri d'Albret et Marguerite d'Angoulême ouvrent des fenêtres, sculptent la cour et créent l'escalier d'honneur. Henri IV naît ici en 1553." },
  { an: "1848", neuf: ["louisphilippe", "chapelle"], texte: "Le château est délabré. Louis-Philippe le restaure à partir de 1838 et ajoute une fausse jumelle à la tour Mazères. En 1848, l'émir Abd el-Kader y est retenu d'avril à novembre." },
  { an: "Aujourd'hui", neuf: ["portique", "napoleon", "ailenap"], sans: ["est"], texte: "Napoléon III remplace l'aile est par le portique et ajoute la dernière tour. Le château devient musée national en 1927." }
];

const FICHES = {
  mazeres: ["Tour Mazères", "XIIe siècle, 22 mètres de haut, des murs épais jusqu'à 1,65 mètre."],
  billere: ["Tour Billère", "XIIe siècle, 30 mètres. Elle regarde vers Billère, le village où Henri IV passa ses premières années."],
  montauser: ["Tour Montauser", "XIIIe siècle, 25 mètres. Entrée du musée."],
  donjon: ["Donjon de Gaston Fébus", "XIVe siècle, 33 mètres, des murs de 2,80 mètres. Son premier étage abrite le salon Bernadotte, rouvert en 2019 : demandez s'il se visite."],
  monnaie: ["Tour de la Monnaie", "Ancienne défense basse, puis atelier où l'on frappait monnaie. Elle loge aujourd'hui l'ascenseur vers la ville basse."],
  louisphilippe: ["Tour Louis-Philippe", "Milieu du XIXe siècle. Une copie de la tour Mazères, pour la symétrie."],
  napoleon: ["Tour Napoléon III", "Second Empire, quatre étages."],
  portique: ["Portique", "Second Empire, dans le goût de la Renaissance. Entrée côté ville."],
  chapelle: ["Chapelle", "Aménagée sous Louis-Philippe. En juin 1953, l'urne des cœurs d'Henri IV et de Marie de Médicis y passa une nuit."],
  sud: ["Aile sud", "Salle aux cent couverts, grand salon, chambre du roi : l'essentiel de la visite."],
  ouest: ["Aile ouest", "Appartement de l'Impératrice au premier étage, cabinet Bourbon au deuxième."],
  nord: ["Aile nord", "Des logis entre la tour Billère et la tour Montauser."],
  ailenap: ["Aile Napoléon III", "Elle relie la tour Montauser à l'entrée."],
  est: ["Ancienne aile est", "Reconstruite après l'incendie de 1659, démolie sous Napoléon III."],
  cour: ["Cour d'honneur", "Décor Renaissance. Accès libre et gratuit."]
};

// L'enquête : une accroche, un pari, une révélation, un défi pour l'œil, une pièce au dossier.
// pari = [question, choix, indice du bon choix]. camp = "vrai", "trouble" ou "fabrique".
// L'audioguide lit ces textes : voir texteAudio, en bas du fichier.
const ENQUETE = {
  portique: {
    accroche: "Vous n'êtes pas encore entré que le château vous a déjà menti.",
    pari: ["Une seule de ces trois choses date du Moyen Âge. Laquelle ?", ["Les arcades blanches", "La tour de droite", "La grosse tour de brique"], 2],
    scene: "Les arcades et la tour de droite sortent d'un chantier du Second Empire. Le donjon, lui, est bien du XIVe siècle, et son bâtisseur vaut un roman. Gaston Fébus se choisit un surnom de dieu solaire et écrit un célèbre traité de chasse. En 1380, il aurait tué son fils unique, mêlé à un complot pour l'empoisonner. Il signe pourtant ses murs avec le sourire : « Febus me fe », Fébus m'a fait.",
    oeil: "Placez-vous face aux arcades. À gauche, 1380. À droite, le temps de Napoléon III. Votre regard vient de franchir cinq siècles.",
    piece: ["Le donjon signé Fébus", "vrai"], suite: "Dans la cour, une princesse aux lectures peu sages vous attend." },
  cour: {
    accroche: "L'une des femmes les plus savantes d'Europe s'installe dans une forteresse. Les murs vont s'en souvenir.",
    pari: ["Marguerite d'Angoulême a écrit un livre célèbre. De quoi y parle-t-on surtout ?", ["De la guerre et de ses ruses", "D'amants, de maris trompés et de moines douteux", "Des plantes qui guérissent"], 1],
    scene: "Dans L'Heptaméron, des voyageurs bloqués dans les Pyrénées tuent le temps en se racontant des histoires, souvent très lestes. L'autrice est la sœur de François Ier et la grand-mère d'Henri IV. Avec son mari Henri d'Albret, elle fait percer et sculpter cette cour. La forteresse apprend les bonnes manières.",
    oeil: "Choisissez un visage sculpté. Donnez-lui un nom, un métier et un secret. Marguerite aurait fait pareil.",
    piece: ["La cour de Marguerite, restaurée depuis", "vrai"], suite: "Avant les salons, passons par l'endroit où tout le monde avait chaud." },
  cuisines: {
    accroche: "Profitez de cette salle : ici, les murs disent la vérité. Cela ne va pas durer.",
    pari: ["D'après la tradition, quel animal entier tenait dans ces cheminées ?", ["Un mouton", "Un sanglier", "Un bœuf"], 2],
    scene: "Un bœuf entier, dit-on. Les voûtes et les cheminées sont celles du XVIe siècle : peu de salles du château peuvent en dire autant. Imaginez la fumée, les cris, la graisse, et deux étages plus haut, une princesse qui écrit.",
    oeil: "Sur la maquette, trouvez deux tours qui se ressemblent un peu trop. L'une copie l'autre.",
    piece: ["Les voûtes des cuisines", "vrai"], suite: "À côté, deux grands hommes montent la garde. Ils sont étonnamment légers." },
  officiers: {
    accroche: "Henri IV et son ministre Sully vous toisent. Approchez : quelque chose cloche.",
    pari: ["De quoi ces statues sont-elles faites ?", ["De marbre", "De papier moulé", "De bois peint"], 1],
    scene: "C'est du carton-pierre, une pâte à papier moulée qui joue la comédie de la pierre. Nous sommes sous Louis-Philippe, trois siècles après la naissance du roi. On veut du Henri IV dans son château natal, alors on en fabrique. Voici le premier indice sérieux de votre enquête : le bon roi est aussi un décor.",
    oeil: "Regardez la voûte, puis les statues. L'une a connu le XVIe siècle, les autres l'imitent.",
    piece: ["Le roi en carton-pierre", "fabrique"], suite: "La porte suivante ouvre sur une table immense et sur la fin d'un pays." },
  couverts: {
    accroche: "On admire la table. On oublie qu'un pays a disparu ici.",
    pari: ["En octobre 1620, pourquoi Louis XIII arrive-t-il à Pau avec une armée ?", ["Pour fêter la mémoire de son père", "Pour mettre fin à l'indépendance du Béarn", "Pour attaquer l'Espagne"], 1],
    scene: "Le fils d'Henri IV entre en armes dans la ville natale de son père. Le 19 octobre, il jure de respecter les coutumes du Béarn. Le 20, il fait enregistrer son union à la France. Puis il repart avec des tableaux et des objets du château. La tradition situe la signature dans cette salle, bien avant qu'on y dresse cent couverts.",
    oeil: "Au fond, saluez l'Henri IV de marbre. Il fut commandé en 1605, du vivant du roi. Tous les autres, ou presque, l'ont inventé après coup.",
    piece: ["Le marbre commandé en 1605", "vrai"], suite: "Levez les yeux dans l'escalier : un couple y a laissé ses initiales." },
  escalier: {
    accroche: "Des H et des M partout, noués ensemble. Une histoire d'amour ou de pouvoir ?",
    pari: ["Qui se cache derrière ces deux lettres ?", ["Henri IV et Marie de Médicis", "Honneur et Majesté", "Henri d'Albret et Marguerite d'Angoulême"], 2],
    scene: "Le piège était tentant, mais Henri IV n'est pas encore né. Ce sont ses grands-parents qui signent. Leur escalier fait sensation : au lieu de tourner dans une tour étroite, il monte tout droit, à la mode italienne. On ne grimpe plus, on fait son entrée.",
    oeil: "Suivez la frise et trouvez les liens qui attachent le H au M.",
    piece: ["Les initiales H et M", "vrai"], suite: "En haut, on va vous faire attendre. C'est voulu." },
  attente: {
    accroche: "Cette pièce est une moitié. Où est passée l'autre ?",
    pari: ["Avant d'être coupée en deux, qu'était cette salle ?", ["Une chapelle", "Une salle du trône", "Un arsenal"], 1],
    scene: "Vous êtes dans la salle du trône des rois de Navarre, tranchée par une cloison au XIXe siècle. Étranges souverains : l'Espagne leur a pris Pampelune en 1512, il leur reste le titre, quelques terres et ce château. Quand on a perdu son royaume, on soigne son trône.",
    oeil: "Gardez les dimensions de la pièce en tête. Ajoutez-lui la suivante : vous aurez la vraie salle.",
    piece: ["Le salon né d'une cloison", "fabrique"], suite: "Derrière la cloison : un bébé de trois mois et beaucoup d'or." },
  salon: {
    accroche: "Mars 1554. On baptise ici un bébé de trois mois. Personne ne parierait sur lui comme roi de France.",
    pari: ["Combien de rois devront mourir avant que la couronne de France lui revienne ?", ["Un seul", "Deux", "Quatre"], 2],
    scene: "Henri II, puis ses trois fils, François II, Charles IX et Henri III, morts sans héritier légitime. Il faudra trente-cinq ans. De la salle du baptême, il reste surtout la cheminée, elle-même refaite. L'or du plafond et les lustres prévus pour Versailles appartiennent au XIXe siècle.",
    oeil: "Cherchez l'enfant roi en bronze. Ce qu'il tient n'est pas un jouet.",
    piece: ["La cheminée du baptême, refaite", "trouble"], suite: "La pièce suivante est la plus importante du château. Rien ne le signale." },
  famille: {
    accroche: "Nuit du 12 au 13 décembre 1553. Un vieux roi attend, un coffret d'or à la main.",
    pari: ["Que demande-t-il à sa fille Jeanne en échange du coffret ?", ["De renoncer à son mari", "De chanter pendant l'accouchement", "D'appeler l'enfant Henri"], 1],
    scene: "Il veut qu'elle chante, pour ne pas lui faire « une pleureuse ni un enfant rechigné ». L'enfant naît. Le grand-père tend le coffret, garde la clé et emporte le bébé dans sa robe : « Voilà qui est à vous, ma fille, mais ceci est à moi. » Suivent l'ail et le jurançon sur les lèvres. Trop beau ? Le récit paraît en 1605, écrit par l'historiographe d'Henri IV. La légende commence du vivant du roi.",
    oeil: "Oubliez les fauteuils. Replacez dans ce salon le froid, les chants et le vieil homme qui s'enfuit avec le nouveau-né.",
    piece: ["Le récit de la naissance", "trouble"], suite: "Le même château a servi de prison. On vous raconte à côté." },
  empereur: {
    accroche: "Un château de roi, une chambre d'empereur et, la même année qu'une révolution, un prisonnier.",
    pari: ["Qui fut retenu au château en 1848, avec une centaine de proches ?", ["Le roi Louis-Philippe", "L'émir Abd el-Kader", "Un prétendant au trône d'Espagne"], 1],
    scene: "Le chef de la résistance algérienne s'était rendu contre la promesse de partir en Orient. La France ne tient pas parole et l'enferme à Pau d'avril à novembre 1848, puis à Amboise. Entre-temps, Louis-Philippe, qui venait de restaurer ce château, a perdu son trône. Celui qui libère l'émir en 1852 devient Napoléon III quelques semaines plus tard. Vous êtes dans sa chambre.",
    oeil: "Choisissez un tiroir du cabinet espagnol. Lequel prendriez-vous pour cacher une lettre ?",
    piece: ["Le décor de la chambre impériale", "fabrique"], suite: "Une baignoire se cache dans l'appartement voisin." },
  imperatrice: {
    accroche: "Il y a une baignoire dans cet appartement. Vous êtes peut-être passé devant.",
    pari: ["Où l'a-t-on dissimulée ?", ["Derrière un miroir", "Derrière une tapisserie", "Sous une banquette"], 2],
    scene: "On tire la banquette et le marbre des Pyrénées apparaît. Le confort moderne existe, mais il ne faut surtout pas qu'il se voie. L'appartement avait été préparé pour la reine Marie-Amélie, qui n'est jamais venue. Eugénie, l'impératrice, s'y est arrêtée deux fois. Beaucoup de luxe pour très peu de nuits.",
    oeil: "Cherchez d'autres objets de toilette. Que révèlent-ils que les grands salons taisent ?",
    piece: ["La baignoire escamotée", "fabrique"], suite: "Dans une ancienne chambre de domestique, on fabrique un héros." },
  peintures: {
    accroche: "Comment rend-on un roi sympathique deux siècles après sa mort ?",
    pari: ["En 1814, les Bourbons retrouvent le trône. Pourquoi ressortent-ils Henri IV ?", ["C'est le plus aimé de leurs ancêtres", "On vient de retrouver ses mémoires", "Le pape vient de le déclarer saint"], 0],
    scene: "Après la guillotine, il leur faut un ancêtre que presque tout le monde aime. Même la Révolution l'avait fêté : le 14 juillet 1790, sa carapace trônait à Pau sur l'autel de la Patrie. Les peintres font le reste. Finies les batailles, voici le roi en père tendre, le roi en bon voisin. Le procédé vous rappelle peut-être quelque chose.",
    oeil: "Trouvez le tableau le plus attendrissant. Demandez-vous ensuite à qui il rend service.",
    piece: ["Le bon roi des peintres", "fabrique"], suite: "Deuxième étage : la famille au complet, belle-mère comprise." },
  bourbon: {
    accroche: "Le père, la mère et la belle-mère. Le repas de famille le plus dangereux du XVIe siècle.",
    pari: ["Jeanne d'Albret meurt deux mois avant le mariage de son fils. Que murmure-t-on ?", ["Qu'elle s'est enfuie en Angleterre", "Que Catherine de Médicis l'a empoisonnée", "Que son fils l'a enfermée"], 1],
    scene: "La rumeur parle de gants empoisonnés. Rien ne l'a jamais prouvé, et la maladie suffit à expliquer sa mort. La suite, elle, est bien réelle : Henri le protestant épouse Marguerite, la fille de Catherine, le 18 août 1572. Moins d'une semaine plus tard, c'est la Saint-Barthélemy. Le jeune marié sauve sa vie en se faisant catholique.",
    oeil: "Lequel de ces visages vous inspirerait confiance ? Décidez avant de lire les noms.",
    piece: ["Les gants empoisonnés", "trouble"], suite: "Il s'en sort. Le reste de sa vie est accroché dans la salle d'à côté." },
  vasselot: {
    accroche: "Il change de religion, assiège sa future capitale et collectionne les maîtresses. On l'appelle « le bon roi ».",
    pari: ["« Paris vaut bien une messe » : Henri IV l'a-t-il dit ?", ["Oui, le jour de sa conversion", "Oui, à Sully, en privé", "Rien ne le prouve"], 2],
    scene: "Aucun témoin sûr ne l'a entendu. La poule au pot du dimanche ? Le récit s'impose bien après sa mort. Restent les actes : la conversion de 1593, l'édit de Nantes de 1598, le couteau de Ravaillac le 14 mai 1610. Il avait échappé à d'autres attentats. Mourir assassiné achève d'en faire une légende.",
    oeil: "Suivez-le de tableau en tableau. À quel moment l'homme devient-il un personnage ?",
    piece: ["« Paris vaut bien une messe »", "trouble"], suite: "La chambre suivante porte un nom. C'est son premier mensonge." },
  jeanne: {
    accroche: "La chambre de Jeanne d'Albret, où Jeanne d'Albret n'a jamais dormi.",
    pari: ["Quel détail rend le lit « de Jeanne » très suspect ?", ["Une Vierge sculptée, chez une reine protestante", "Il est trop court pour un adulte", "Il porte les armes de l'Espagne"], 0],
    scene: "Jeanne a fait du Béarn un pays protestant : une Vierge sur son lit, voilà qui détonne. L'explication est simple. Le lit porte la date de 1562, mais on l'a remonté au XIXe siècle avec des morceaux plus anciens, et la pièce a été recréée autour. Pas tout à fait un faux, donc : un collage, fait par des gens qui rêvaient très fort au passé.",
    oeil: "Trouvez la vache du Béarn sur la façade du lit.",
    piece: ["Le lit daté de 1562", "fabrique"], suite: "Dernière salle du musée. La pièce à conviction vous attend." },
  roi: {
    accroche: "1er mai 1793, en pleine Terreur. Sur une place de Pau, on brûle le berceau d'Henri IV.",
    pari: ["Qu'est-ce qui part vraiment en fumée ?", ["Le berceau du roi", "Une autre carapace, échangée la veille", "Un simple panier couvert d'un drap"], 1],
    scene: "La nuit précédente, le commandant du château et ses complices ont fait l'échange. Un collectionneur, Beauregard, a sacrifié la tortue de son cabinet de curiosités. L'originale dort cachée dans la charpente de sa maison et ne ressort qu'en 1814. Beau geste. Mais voici le dernier rebondissement : en 1561, elle figure dans le trésor du château. Et c'est seulement en 1776 qu'un livre la présente comme une évidence : le berceau du roi. Des hommes ont risqué gros pour un objet qui n'a peut-être jamais bercé personne.",
    oeil: "Retirez en pensée les lances, les drapeaux et le panache. Que reste-t-il ? Une carapace, et l'envie d'y croire.",
    piece: ["La carapace de tortue", "trouble"], suite: "Sortez prendre l'air. Il reste deux indices, puis le verdict." },
  jardins: {
    accroche: "Retournez-vous vers la façade. Un dernier mensonge se tient debout devant vous.",
    pari: ["Des deux tours jumelles, combien datent du Moyen Âge ?", ["Aucune", "Une seule", "Les deux"], 1],
    scene: "La tour Mazères est du XIIe siècle. Sa jumelle fut bâtie sous Louis-Philippe, par goût de la symétrie : sept siècles les séparent. Le jardin joue au même jeu, avec ses parterres modernes à la mode Renaissance. Le vrai jardin de 1418, décrit par un voyageur, servait à nourrir et à soigner.",
    oeil: "Comparez les deux tours. Laquelle vous paraît la copie ? Le plan, plus bas, vous départagera.",
    piece: ["La fausse tour jumelle", "fabrique"], suite: "Le parc doit la vie à des habitants têtus et à un scarabée." },
  parc: {
    accroche: "Ce parc a failli être vendu à la découpe. Devinez qui l'a sauvé.",
    pari: ["En 1796, le domaine est mis en vente. Que font des habitants de Pau ?", ["Ils se cotisent pour l'acheter", "Ils occupent les lieux", "Ils écrivent à Bonaparte"], 0],
    scene: "Une centaine de citoyens créent une société, achètent le parc et le gardent ouvert à tous. En 1815, ils l'offrent au roi à une condition : qu'il reste public. Vous marchez sur leur promesse. Depuis 2001, un autre habitant veille sur les vieux chênes creux : le pique-prune, un scarabée protégé.",
    oeil: "Trouvez Gaston Fébus en marbre. A-t-il l'air d'un poète, d'un chasseur ou d'un père terrible ?",
    piece: ["Le parc sauvé par les Palois", "vrai"], suite: "Votre dossier est complet. Il est temps de rendre un verdict." }
};

const CAMPS = { vrai: "Solide", trouble: "Rien n'est sûr", fabrique: "Refait ou inventé plus tard" };

const VERDICTS = [
  ["Henri IV lui-même", "Vous avez un bon dossier. Le récit officiel de sa naissance paraît en 1605, sous la plume de son historiographe. Il savait très bien raconter son histoire."],
  ["Les rois du XIXe siècle", "Les décors plaident pour vous. Louis XVIII fait habiller la carapace, Louis-Philippe refait le château autour d'elle. Chacun s'offre un ancêtre populaire."],
  ["Les Palois", "L'hypothèse la plus touchante. Ce sont eux qui sortent la carapace en 1790, l'échangent en 1793 et rachètent le parc en 1796. Sans leur attachement, il n'y aurait rien à visiter."],
  ["Nous, les visiteurs", "Difficile de vous contredire. On sait que rien ne prouve l'histoire du berceau, et on monte quand même deux étages pour le voir."]
];

// Ce que dit l'audioguide, passage par passage. Il se lance après la révélation : il peut donc tout raconter.
function texteAudio(e, mode) {
  const q = ENQUETE[e.id];
  return mode === "enfant"
    ? [e.titre + ".", e.enfant[0], e.enfant[1], e.voir]
    : [e.titre + ".", q.accroche, q.pari[0], q.pari[1][q.pari[2]] + ".", q.scene, q.oeil, q.suite];
}

// Ce qui permet de reconnaître la salle d'un coup d'œil, sans éventer le pari.
const REPERER = {
  portique: "Les arcades et les deux tours qui les encadrent",
  cour: "Les visages sculptés sur les murs",
  cuisines: "Les deux cheminées et la maquette",
  officiers: "Les statues d'Henri IV et de Sully",
  couverts: "La table géante et le roi de marbre",
  escalier: "Les lettres sculptées dans la frise",
  attente: "Le lustre et les tapisseries de chasse",
  salon: "Le plafond doré et l'enfant de bronze",
  famille: "Un salon tranquille, après le grand salon",
  empereur: "Le cabinet espagnol à petits tiroirs",
  imperatrice: "Le lit à colonnes torses, les porcelaines",
  peintures: "De petits tableaux sur Henri IV",
  bourbon: "Des portraits de famille",
  vasselot: "Une vie de roi en tableaux",
  jeanne: "Le grand lit sculpté, daté de 1562",
  roi: "La carapace sous les lances et le panache",
  jardins: "La façade et ses deux tours jumelles",
  parc: "Les vieux arbres et la statue de Fébus"
};
