const GAMES = [
  {
    id: "echecs",
    name: "Échecs",
    category: "Stratégie classique",
    players: "2 joueurs",
    duration: "10 à 90 min",
    difficulty: "Intermédiaire à expert",
    intro: "Un duel stratégique où chaque pièce possède son propre mouvement et où le roi adverse doit être mis échec et mat.",
    goal: "Mettre le roi adverse échec et mat : il est attaqué et aucune défense légale n'est possible.",
    rules: [
      "Installez l'échiquier avec une case claire en bas à droite. Les dames commencent sur leur couleur.",
      "Les Blancs jouent en premier, puis les joueurs alternent un coup chacun.",
      "Chaque type de pièce a son mouvement : roi, dame, tour, fou, cavalier et pion.",
      "Une pièce adverse est capturée lorsqu'une pièce arrive sur sa case, sauf cas particuliers du pion.",
      "Un joueur ne peut jamais laisser son propre roi en échec.",
      "La partie se termine par échec et mat, abandon ou partie nulle selon plusieurs situations."
    ],
    tips: "Commencez par développer les cavaliers et les fous, contrôlez le centre et mettez votre roi à l'abri par le roque.",
    demo: true,
    art: "chess"
  },
  {
    id: "dames",
    name: "Dames",
    category: "Stratégie classique",
    players: "2 joueurs",
    duration: "15 à 45 min",
    difficulty: "Accessible",
    intro: "Deux grandes variantes à découvrir : les dames françaises/internationales sur 10 × 10 et les dames anglaises sur 8 × 8, avec des règles de prise et de déplacement différentes.",
    goal: "Capturer toutes les pièces adverses ou les empêcher de jouer, en respectant les règles propres à la variante choisie.",
    rules: [
      "Placez les pions sur les cases foncées des premières rangées selon la variante utilisée.",
      "Un pion se déplace en diagonale vers l'avant sur une case libre.",
      "Pour capturer, sautez par-dessus une pièce adverse vers une case libre située juste derrière.",
      "Lorsqu'une autre capture est possible après un saut, la rafle se poursuit selon les règles de la variante.",
      "Un pion qui atteint la dernière rangée devient une dame et gagne une mobilité supérieure.",
      "La partie est gagnée lorsque l'adversaire n'a plus de pièce ou plus de coup légal."
    ],
    tips: "Évitez de laisser des pièces isolées et essayez de conserver une ligne défensive arrière en début de partie.",
    demo: true,
    art: "checkers"
  },
  {
    id: "go",
    name: "Go",
    category: "Stratégie classique",
    players: "2 joueurs",
    duration: "20 à 120 min",
    difficulty: "Simple à apprendre, très profond",
    intro: "Deux joueurs posent alternativement des pierres noires et blanches pour contrôler le plus de territoire possible.",
    goal: "Terminer avec davantage de territoire et de points que l'adversaire.",
    rules: [
      "Les pierres se posent sur les intersections du goban et ne se déplacent plus ensuite.",
      "Noir joue le premier, puis les joueurs posent une pierre à tour de rôle.",
      "Une pierre ou un groupe sans liberté est capturé et retiré du plateau.",
      "La règle du ko empêche de répéter immédiatement une position identique.",
      "Un joueur peut passer. Deux passes consécutives mettent généralement fin à la partie.",
      "Le score dépend du système utilisé : territoire, pierres vivantes et éventuel komi pour Blanc."
    ],
    tips: "Au début, privilégiez les coins puis les bords : il faut moins de pierres pour y construire un territoire viable.",
    demo: true,
    art: "go"
  },
  {
    id: "awale",
    name: "Awélé",
    category: "Mancala / stratégie",
    players: "2 joueurs",
    duration: "10 à 30 min",
    difficulty: "Accessible",
    intro: "Un jeu africain de semailles et de captures où l'on distribue des graines de case en case.",
    goal: "Capturer plus de graines que l'adversaire. Avec 25 graines ou plus, la victoire est acquise.",
    rules: [
      "Le plateau comporte 12 cases, 6 par joueur, contenant 4 graines chacune au départ.",
      "À son tour, un joueur choisit une de ses cases et sème toutes les graines une à une dans le sens antihoraire.",
      "Si un tour complet est effectué, la case de départ est sautée lors du passage suivant.",
      "Si la dernière graine tombe chez l'adversaire et porte une case à 2 ou 3 graines, ces graines sont capturées.",
      "La capture peut remonter sur plusieurs cases adverses consécutives contenant 2 ou 3 graines.",
      "Un joueur doit nourrir l'adversaire si celui-ci n'a plus de graines, lorsqu'un coup nourrissant est possible."
    ],
    tips: "Comptez les graines avant de jouer : une seule semaille peut préparer plusieurs captures successives.",
    demo: true,
    art: "awale"
  },
  {
    id: "abalone",
    name: "Abalone",
    category: "Stratégie abstraite",
    players: "2 joueurs",
    duration: "20 à 45 min",
    difficulty: "Intermédiaire",
    intro: "Deux groupes de billes s'affrontent sur un plateau hexagonal. Le but est de pousser les billes adverses hors du plateau.",
    goal: "Éjecter six billes adverses du plateau.",
    rules: [
      "Chaque joueur dispose d'un ensemble de billes placé selon la position de départ choisie.",
      "À son tour, un joueur déplace une, deux ou trois billes adjacentes d'une case.",
      "Un déplacement en ligne peut pousser un groupe adverse moins nombreux : 2 contre 1 ou 3 contre 1 ou 2.",
      "On ne peut jamais pousser une ligne adverse de force égale ou supérieure.",
      "Les déplacements latéraux sont autorisés lorsqu'aucune case d'arrivée n'est occupée.",
      "Dès qu'un joueur a éjecté six billes adverses, il gagne la partie."
    ],
    tips: "Gardez vos billes groupées et évitez les bords : les billes isolées sont beaucoup plus faciles à éjecter.",
    demo: true,
    art: "abalone"
  },
  {
    id: "canasta", name: "Canasta", category: "Jeu de cartes", art: "canasta", demo: true,
    players: "4 joueurs en 2 équipes", duration: "30 à 60 min", difficulty: "Intermédiaire",
    intro: "Avec votre partenaire Nord, réunissez sept cartes de même rang pour former une canasta.",
    goal: "Avoir le meilleur total lorsqu’une équipe atteint 5 000 points. En cas d’égalité, jouez une manche supplémentaire.",
    rules: [
      "Deux jeux de 52 cartes et quatre jokers. Chaque joueur reçoit onze cartes. Le voisin de gauche du donneur commence. Le donneur change à chaque manche.",
      "Tout 3 rouge reçu à la distribution ou tiré de la pioche est exposé et remplacé immédiatement, autant de fois que nécessaire. Au démarrage de la défausse, recouvrez chaque 3 rouge, 2 ou joker jusqu’à retourner une autre carte.",
      "Piochez une carte ou ramassez toute la défausse. Vous pouvez ensuite poser pour votre équipe, puis défausser une carte.",
      "Une combinaison réunit au moins trois cartes du même rang, dont deux naturelles. Les 2 et jokers sont libres, dans la limite de trois par combinaison. Après chaque pose ou ajout, les naturelles doivent être strictement plus nombreuses que les cartes libres. Chaque équipe a une seule combinaison par rang et peut toujours la compléter.",
      "La première pose de l’équipe doit valoir 50 points, 90 dès 1 500 points cumulés, 120 dès 3 000, ou 15 si le score est négatif. Plusieurs combinaisons peuvent compter ensemble. Un joker vaut 50, un 2 ou un as 20, du 8 au roi 10, du 4 au 7 et les 3 noirs 5.",
      "Pour ramasser, posez immédiatement la carte visible. Si la pile est gelée par un 2, un joker ou un 3 rouge initial, ou si votre équipe n’a pas encore ouvert, vous devez fournir deux naturelles de même rang depuis votre main. Le gel persiste même si la carte libre est recouverte. Seul le sommet peut contribuer au minimum d’ouverture.",
      "Sur une pile libre, vous pouvez aussi compléter une pose de votre équipe ou fournir une naturelle et une carte libre. Un 3 noir, un 2 ou un joker au sommet interdit la prise. Avec une seule carte en main, on ne peut prendre une pile d’une seule carte. Un 3 rouge enfoui est exposé lors de la prise, sans remplacement.",
      "À sept cartes ou plus, une combinaison devient une canasta. Votre équipe doit en avoir une pour sortir, en posant toute votre main ou en défaussant votre dernière carte. Trois ou quatre 3 noirs peuvent se poser ensemble uniquement pour sortir, sans carte libre. Vous pouvez demander l’avis de votre partenaire avant vos poses et devez alors suivre sa réponse.",
      "Sortir rapporte 100 points, ou 200 pour une sortie cachée : posez pour la première fois, formez votre propre canasta dans ce tour et ne complétez aucune pose antérieure du partenaire. En sortant ainsi après avoir pioché, le seuil d’ouverture est levé.",
      "Une canasta naturelle rapporte 500 points, une mixte 300. Ajoutez la valeur des cartes posées et retranchez les cartes encore en main des deux partenaires. Chaque 3 rouge vaut 100 points, les quatre ensemble 800 ; ces points sont retranchés si votre équipe n’a fait aucune combinaison.",
      "Pioche vide, vous devez prendre une pile libre si son sommet complète une pose de votre équipe et que la prise est autorisée. Sinon, vous pouvez choisir de finir la manche en renonçant à prendre. Si la dernière carte piochée est un 3 rouge, exposez-la et comptez immédiatement les points."
    ],
    tips: "Gardez une paire naturelle en main si vous espérez ramasser une défausse gelée."
  },
  {
    id: "gin-rummy", name: "Gin Rummy", category: "Jeu de cartes", art: "gin", demo: true,
    players: "2 joueurs", duration: "20 à 40 min", difficulty: "Accessible",
    intro: "Formez des brelans et des suites, puis choisissez le bon moment pour frapper.",
    goal: "Atteindre 100 points en plusieurs manches.",
    rules: [
      "Distribuez dix cartes à chacun avec un jeu de 52 cartes. Retournez une carte pour commencer la défausse. Le donneur change à chaque manche.",
      "Le joueur face au donneur peut prendre la première carte ou passer. Si les deux passent, le premier joueur doit prendre une carte dans la pioche.",
      "À votre tour, prenez la carte visible ou piochez face cachée. Défaussez ensuite une carte pour revenir à dix. Une carte prise dans la défausse doit rester en main pendant ce tour.",
      "Un brelan ou un carré réunit trois ou quatre cartes de même rang. Une suite comprend au moins trois cartes consécutives de la même famille. L’as est toujours bas. Une carte compte dans une seule combinaison.",
      "Les cartes isolées valent leur rang, les figures 10 et l’as 1. Le jeu organise automatiquement votre main pour minimiser ces points.",
      "Après avoir choisi votre défausse, vous pouvez frapper (knock) avec 10 points isolés ou moins. L’adversaire peut compléter vos combinaisons avec ses cartes isolées. Les compléments sont calculés automatiquement.",
      "Si votre total est inférieur, vous marquez la différence. En cas d’égalité ou si votre adversaire a moins de points, il marque la différence plus 25 points.",
      "Avec zéro point isolé, annoncez gin : vous marquez 25 points plus les points isolés adverses, sans compléments. Si la pioche tombe à deux cartes et que le joueur termine son tour sans frapper, la manche est nulle."
    ],
    tips: "Surveillez les cartes prises dans la défausse : elles donnent des indices sur les combinaisons adverses."
  },
  {
    id: "cartes",
    name: "Jeux de cartes",
    category: "Hasard & tactique",
    players: "1 à plusieurs",
    duration: "Variable",
    difficulty: "Variable",
    intro: "Un univers très vaste : belote, tarot, rami, poker, patience, canasta et de nombreuses variantes régionales.",
    goal: "L'objectif dépend du jeu : faire des plis, constituer des combinaisons, se défausser ou optimiser une main.",
    rules: [
      "Choisissez un jeu et définissez le nombre de cartes, les valeurs et les couleurs utilisées.",
      "Distribuez les cartes selon la règle du jeu choisi.",
      "Les joueurs jouent ensuite selon une mécanique principale : plis, défausse, combinaison ou mise.",
      "Les jokers, atouts et cartes spéciales éventuelles suivent les règles propres à chaque variante.",
      "Le calcul des points peut se faire après chaque manche ou à la fin d'une partie complète.",
      "Avant de jouer, précisez toujours la variante locale pour éviter les ambiguïtés."
    ],
    tips: "Pour les jeux de plis, mémoriser les cartes déjà sorties est souvent plus important que d'avoir de bonnes cartes en main.",
    demo: false,
    art: "cards"
  },
  {
    id: "yams",
    name: "Yams",
    category: "Hasard & probabilités",
    players: "1 à 2 joueurs",
    duration: "20 à 45 min",
    difficulty: "Accessible",
    intro: "Lancez cinq dés, conservez ceux qui vous intéressent et remplissez intelligemment votre feuille de score en treize tours.",
    goal: "Obtenir le meilleur total après avoir rempli les treize catégories de la feuille de score.",
    rules: [
      "Chaque joueur dispose de cinq dés et peut effectuer jusqu’à trois lancers pendant son tour.",
      "Après le premier et le deuxième lancer, il peut conserver certains dés et relancer les autres.",
      "À la fin du tour, il doit inscrire le résultat dans une catégorie encore libre, même si celle-ci rapporte zéro point.",
      "La partie supérieure additionne les As, Deux, Trois, Quatre, Cinq et Six. Un bonus de 35 points est accordé à partir de 63 points.",
      "La partie inférieure comprend Brelan, Carré, Full, Petite suite, Grande suite, Yams et Chance.",
      "Lorsque les treize catégories ont été remplies par tous les joueurs, le total le plus élevé gagne."
    ],
    tips: "Ne cherchez pas toujours le Yams : protéger le bonus supérieur et savoir sacrifier une mauvaise case est souvent plus rentable.",
    demo: true,
    art: "dice"
  },
  {
    id: "421",
    name: "421",
    category: "Hasard & stratégie",
    players: "2 joueurs",
    duration: "10 à 25 min",
    difficulty: "Accessible",
    intro: "Trois dés, des relances tactiques et 21 jetons : faites les meilleures combinaisons pour charger puis décharger votre adversaire.",
    goal: "Être le premier joueur à ne plus avoir de jetons pendant la phase de décharge.",
    rules: [
      "La partie utilise trois dés et 21 jetons.",
      "Chaque joueur peut lancer jusqu’à trois fois et conserver les dés de son choix.",
      "La partie commence par la charge : le perdant de chaque manche reçoit des jetons du pot.",
      "Quand le pot est vide, la décharge commence : le gagnant d’une manche donne des jetons à son adversaire.",
      "La combinaison 4-2-1 est la plus forte ; 2-2-1, appelée nénette, est la plus faible.",
      "Le premier joueur qui revient à zéro jeton pendant la décharge gagne la partie."
    ],
    tips: "Gardez les As lorsqu’ils peuvent mener à une fiche, mais surveillez aussi les suites et les brelans : au 421, la valeur de la combinaison compte autant que sa force.",
    demo: true,
    art: "dice"
  },
  {
    id: "backgammon", name: "Backgammon", category: "Hasard & stratégie",
    players: "2 joueurs", duration: "10 à 30 min", difficulty: "Accessible", art: "backgammon", demo: true,
    intro: "Faites courir vos quinze pions sur vingt-quatre flèches en utilisant deux dés.",
    goal: "Ramener tous ses pions dans son jan intérieur, puis les sortir avant son adversaire.",
    rules: [
      "À l’ouverture, chacun lance un dé. Une égalité fait relancer. Le plus grand commence avec les deux dés obtenus.",
      "Les Noirs vont de 24 vers 1, les Blancs de 1 vers 24. Chaque dé correspond à un déplacement. Un double donne quatre déplacements.",
      "Une flèche occupée par au moins deux pions adverses est fermée. Un pion adverse isolé est frappé et envoyé sur la barre.",
      "Les pions sur la barre doivent rentrer en priorité dans le jan adverse. Un 1 fait entrer un Noir en 24 ou un Blanc en 1.",
      "Il faut jouer le maximum de dés possible. Si un seul des deux dés peut être joué et que chacun est utilisable séparément, le plus grand est obligatoire.",
      "Lorsque tous vos pions restants sont dans vos six dernières flèches, un dé exact permet de sortir un pion. Un dé plus grand permet de sortir le pion le plus éloigné.",
      "Avant votre lancer, vous pouvez proposer de doubler si le videau est au centre ou vous appartient. Si l’adversaire passe, vous gagnez la valeur actuelle. S’il accepte, la valeur double et lui seul pourra proposer le prochain double.",
      "Multipliez le résultat par la valeur du videau. Une victoire simple vaut 1 point, 2 si le perdant n’a sorti aucun pion (gammon), ou 3 si, de plus, il lui reste un pion sur la barre ou dans le jan du gagnant (backgammon)."
    ],
    tips: "Formez des flèches de deux pions pour protéger vos passages et compliquer la rentrée adverse."
  },
  {
    id: "des",
    name: "Jeux de dés",
    category: "Hasard & probabilités",
    players: "1 à plusieurs",
    duration: "5 à 60 min",
    difficulty: "Très accessible",
    intro: "Des jeux rapides où le hasard domine, souvent enrichis par des choix de relance, de prise de risque et de score.",
    goal: "Selon le jeu, réaliser des combinaisons, atteindre un score ou gérer au mieux le risque.",
    rules: [
      "Définissez le nombre et le type de dés nécessaires.",
      "Chaque joueur lance les dés selon la séquence prévue.",
      "Selon le jeu, certains dés peuvent être gardés et les autres relancés.",
      "Les combinaisons ou résultats sont convertis en points selon une table de score.",
      "Des règles de prise de risque peuvent permettre de continuer à lancer au prix d'une perte potentielle.",
      "La partie s'arrête après un nombre de manches, un objectif de score ou une condition précise."
    ],
    tips: "Les probabilités deviennent très utiles dès qu'un jeu permet de choisir quels dés relancer.",
    demo: false,
    art: "dice"
  },
  {
    id: "dominos",
    name: "Dominos",
    category: "Hasard & placement",
    players: "2 joueurs",
    duration: "15 à 40 min",
    difficulty: "Accessible",
    intro: "La variante double-six à pioche : 28 dominos, 7 par joueur, plusieurs manches et une course jusqu’à 100 points.",
    goal: "Atteindre 100 points en vidant sa main ou en terminant une manche bloquée avec moins de points que l’adversaire.",
    rules: [
      "La partie utilise un jeu double-six de 28 dominos. Chaque joueur reçoit 7 dominos ; les 14 autres forment la pioche.",
      "Le plus grand double commence la manche. Si personne n’a de double, le domino de plus forte valeur est posé en premier.",
      "À son tour, un joueur pose un domino dont une extrémité correspond à l’une des deux extrémités libres de la chaîne.",
      "S’il ne peut pas jouer, il pioche jusqu’à obtenir un domino jouable ou jusqu’à épuisement de la pioche. Sans pioche ni coup possible, il passe.",
      "La manche se termine lorsqu’un joueur n’a plus de domino ou lorsque les deux joueurs sont bloqués.",
      "En vidant sa main, le gagnant marque les points restant dans la main adverse. En cas de blocage, le joueur ayant le moins de points marque la différence. Le premier à 100 points gagne la partie."
    ],
    tips: "Gardez plusieurs valeurs ouvertes en main et surveillez les valeurs qui disparaissent de la chaîne : elles donnent de précieux indices pour bloquer l’adversaire.",
    demo: true,
    art: "domino"
  }
];
