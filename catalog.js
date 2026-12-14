// Catalogue éditorial explicite : aucun dépôt privé n'est automatiquement publié.
// Les formulations ci-dessous sont bornées par les audits de docs/audits/.
const project = (id, name, category, description, extra = {}) => ({
  id, name, category, description, art: 'orbit', mode: 'Présentation', ...extra,
});

export const categories = {
  jeux: 'Jeux',
  experiences: 'Expériences',
  outils: 'Outils',
  cas: 'Études de cas',
  recherche: 'R&D',
};

const visitorGuides = {
  sensoria: {
    invitation: 'Dessine un geste. Regarde la matière lui répondre.',
    firstTry: 'Pour commencer : Encres flottantes',
    steps: [
      'Ouvre la galerie et choisis Encres flottantes.',
      'Fais glisser ton doigt ou la souris pour explorer le tableau.',
      'Utilise le bouton ? pour retrouver les gestes, puis reviens à la galerie pour changer d’ambiance.',
    ],
    controls: 'Au doigt ou à la souris. Chaque tableau possède sa propre aide ; les réglages sont accessibles avec ⋮.',
    saveNote: 'Les compositions sont éphémères. Certains réglages, comme la palette et les effets réduits, restent sur cet appareil.',
    comfort: 'Les 22 tableaux sont réellement présents. Certains demandent WebGL2 ; les scènes compatibles restent accessibles si WebGL2 manque.',
    takeaway: '22 tableaux interactifs, du lac nocturne aux encres en mouvement, sans score à atteindre.',
  },
  'million-de-pixels': {
    cover: 'assets/pixels-campaign.webp',
    coverLabel: 'ILLUSTRATION DE CAMPAGNE GÉNÉRÉE PAR IA',
    gallery: [
      {src: 'assets/pixels-campaign.webp', alt: 'Illustration de campagne de Million de pixels', label: 'Illustration de campagne générée par IA', zoom: 1},
      {src: 'assets/pixels-campaign.webp', alt: 'Vue rapprochée d’une illustration de Million de pixels', label: 'Vue rapprochée', zoom: 1.55, x: '62%', y: '55%'},
    ],
    invitation: 'Une image entière à grignoter, couleur après couleur.',
    firstTry: 'Ton premier objectif : observer une couleur disparaître',
    steps: [
      'Importe une image pour en faire un plateau logique de 1 048 576 cellules.',
      'Place des canons et observe les couleurs réellement accessibles depuis les bords.',
      'Réinvestis les fragments gagnés dans les améliorations et la progression permanente.',
    ],
    controls: 'Les boutons gèrent les canons et améliorations. La molette ou le pincement permettent de zoomer sur la toile.',
    saveNote: 'La progression est enregistrée dans IndexedDB sur cet appareil. Les anciennes sauvegardes disposent d’une chaîne de migrations.',
    comfort: 'La reprise après un simple passage en arrière-plan n’est pas encore totalement fiabilisée. Un rechargement/restauration déclenche bien le modèle de reprise hors-ligne.',
    takeaway: 'Le million de cellules est une vraie structure de données : TypedArrays, index spécialisés, worker d’image et rendu GPU plutôt qu’un million de sprites.',
  },
  lootchest: {
    cover: 'assets/lootchest-chest.png',
    coverLabel: 'COFFRE ISSU DU JEU',
    gallery: [
      {src: 'assets/lootchest-chest.png', alt: 'Coffre issu de Lootchest', label: 'Coffre issu du jeu', zoom: 1},
      {src: 'assets/lootchest-chest.png', alt: 'Détail rapproché du coffre de Lootchest', label: 'Détail du coffre', zoom: 1.65, x: '50%', y: '51%'},
    ],
    invitation: 'Un coffre, une trouvaille, puis un étage de plus.',
    firstTry: 'Ton premier objectif : préparer ton héros pour le donjon',
    steps: [
      'Ouvre un coffre pour obtenir tes premières pièces d’équipement.',
      'Équipe ton héros puis entre dans le donjon.',
      'Explore ensuite la Plongée, le village, la forge et les systèmes de progression à ton rythme.',
    ],
    controls: 'Sur téléphone, touche un objet pour ouvrir ses actions. Sur ordinateur, sélectionne-le dans l’inventaire pour consulter son détail.',
    saveNote: 'La progression est sauvegardée dans ce navigateur. L’export JSON permet d’en conserver une copie.',
    comfort: 'Le projet est riche mais reste un prototype vanilla JS sans batterie de tests automatisés : un retour concret sur une régression est particulièrement utile.',
    takeaway: 'La force du projet est sa profondeur de game design : loot procédural, combats, plongée roguelite, village idle, forge, talents et prestige.',
  },
  diagnostic: {
    invitation: 'Questions, mini-jeux et manipulations pour préparer des ateliers numériques adaptés.',
    firstTry: 'Essaie une question puis un mini-jeu',
    steps: [
      'Ouvre le site et déplie « Essayer avant de commencer ».',
      'Choisis « Essayer la démonstration » : aucun prénom ni code de séance n’est nécessaire.',
      'Réponds à une question puis essaie un mini-jeu. Quelques activités suffisent pour découvrir le concept.',
    ],
    controls: 'Boutons, choix et listes au doigt ou à la souris. Les manipulations de fichiers sont pensées pour un ordinateur.',
    saveNote: 'En démonstration, les réponses restent dans ce navigateur et sont séparées des vraies séances.',
    comfort: 'La collecte Supabase est implémentée dans le code mais doit encore être revalidée en situation réelle. La démonstration locale n’en dépend pas.',
    takeaway: 'Un outil de médiation qui cherche à produire une lecture pédagogique par domaine plutôt qu’un score global ou un classement.',
  },
  perfoptimize: {
    cover: 'assets/perfoptimize-cockpit.svg',
    coverLabel: 'APERÇU REPRÉSENTATIF · DONNÉES ILLUSTRATIVES',
    gallery: [
      {src: 'assets/perfoptimize-cockpit.svg', alt: 'Vue d’ensemble représentative du cockpit Perfoptimize', label: 'Cockpit complet · données illustratives', zoom: 1},
      {src: 'assets/perfoptimize-cockpit.svg', alt: 'Vue rapprochée des mesures FPS GPU et frametimes de Perfoptimize', label: 'Mesures FPS, GPU et frametimes', zoom: 1.55, x: '56%', y: '48%'},
      {src: 'assets/perfoptimize-cockpit.svg', alt: 'Vue rapprochée du diagnostic et du plan de Perfoptimize', label: 'Diagnostic et plan à prévisualiser', zoom: 1.65, x: '72%', y: '73%'},
    ],
    invitation: 'Mesure d’abord. Modifie seulement ce qui est expliqué et réversible.',
    firstTry: 'Ton premier test : analyser un jeu en cours d’exécution',
    steps: [
      'Télécharge puis décompresse entièrement l’archive Windows x64.',
      'Lance Perfoptimize.exe. Cette alpha n’est pas encore signée et Windows peut afficher SmartScreen.',
      'Démarre un jeu et effectue une analyse dans une scène représentative.',
      'Lis le diagnostic. Les modifications compatibles sont prévisualisées, sauvegardées puis restaurables.',
    ],
    controls: 'L’exécutable lance le moteur local puis ouvre son cockpit dans le navigateur. Le serveur écoute uniquement sur le PC.',
    saveNote: 'Une analyse seule ne modifie pas les fichiers de jeu. Les écritures compatibles passent par un plan figé, une sauvegarde et un mécanisme de restauration.',
    comfort: 'Alpha Windows x64 non signée. PresentMon est téléchargé depuis sa source officielle, mais la vérification cryptographique du binaire reste à renforcer.',
    takeaway: 'Un analyseur local qui distingue mesures, connaissances communautaires et estimations au lieu de promettre un « boost » universel.',
  },
  'afk-farm': {
    invitation: 'Le Champ magnétique de Sensoria devenu un idle web, puis un prototype de progression beaucoup plus vaste.',
    firstTry: 'Essaie une récolte immersive puis équipe ton vaisseau',
    steps: [
      'Lance une récolte : les menus disparaissent pour laisser la place aux Lumens et aux jauges.',
      'Explore les sept branches avec le zoom et le sélecteur, puis lance un module au chantier.',
      'Essaie plusieurs biomes et vois comment leurs règles changent la progression.',
    ],
    controls: 'Au doigt ou à la souris. Dans l’arbre : glisser pour se déplacer, pincer ou utiliser les boutons pour zoomer, choisir une branche pour la rejoindre.',
    saveNote: 'La sauvegarde est locale au navigateur. Le calcul de reprise après simple mise en arrière-plan présente encore un défaut connu.',
    comfort: 'Récolte immersive, navigation tactile et première passe d’équilibrage disponibles. Les bonus des Cores investis sont conservés et les liaisons entre branches corrigées. La progression longue reste à affiner.',
    takeaway: 'Une expérimentation personnelle poussée loin : boucle idle, biomes, prestige, projets temporisés, arbre massif et rendu Canvas optimisé.',
  },
  pipboy: {
    cover: 'https://raw.githubusercontent.com/MathieuBal/Pipboy/main/public/maps/smoky/region.webp',
    coverLabel: 'CARTE SMOKY WATERS · GÉNÉRÉE PAR IA POUR LE PROJET',
    gallery: [
      {src: 'https://raw.githubusercontent.com/MathieuBal/Pipboy/main/public/maps/smoky/region.webp', alt: 'Carte régionale Smoky Waters utilisée dans Pip-Boy JDR', label: 'Carte de scénario Smoky Waters', zoom: 1},
      {src: 'https://raw.githubusercontent.com/MathieuBal/Pipboy/main/public/illustrations/smoky/superviseur.webp', alt: 'Illustration du Superviseur utilisée dans Pip-Boy JDR', label: 'Illustration de fiche · bibliothèque MJ', zoom: 1},
    ],
    invitation: 'Un compagnon JDR qui sépare ce que prépare le MJ de ce que le joueur a réellement le droit de voir.',
    takeaway: 'Carte, fiches, quêtes, terminaux, table de jeu et synchronisation pensée avec une projection joueur contrôlée côté SQL.',
    firstTry: 'Ton premier test : envoyer une fiche du MJ vers le joueur',
    steps: [
      'Ouvre la démo puis passe dans la Console MJ.',
      'Choisis une fiche secrète du catalogue et envoie-la au joueur.',
      'Reviens à la vue joueur : la fiche révélée apparaît dans son module.',
    ],
    controls: 'Navigation mobile-first. La démonstration locale permet de passer entre les vues MJ et joueur dans le même navigateur.',
    saveNote: 'En démo, les données restent dans le stockage local de ce navigateur. Une vraie session multi-appareils utilise séparément Supabase.',
    comfort: 'La démo ne nécessite ni compte ni backend. Elle ne modifie pas la logique d’authentification ou de synchronisation du mode connecté.',
  },
};

export const projects = [
  project('sensoria', 'Sensoria', 'experiences', 'Explore 22 tableaux interactifs où le geste transforme l’image.', {
    art: 'ink', mode: 'Public · expérience jouable', live: 'https://mathieubal.github.io/Sensoria/', repo: 'https://github.com/MathieuBal/Sensoria', action: 'Lancer l’expérience',
    detail: 'Une galerie sensorielle Canvas/WebGL pensée pour souris, stylet et tactile, avec un socle commun de scènes et de réglages.',
    hint: 'Projet public et réellement testable. Les validations navigateur existent mais ne bloquent pas encore chaque déploiement.',
  }),
  project('laref', 'laref', 'jeux', 'Fouille des décors réalistes à la recherche de références aux films, séries et jeux vidéo.', {
    cover: 'assets/laref.webp', coverLabel: 'Détail du diner rétro de laref',
    mode: 'Jeu d’observation', action: 'Jouer', launchLabel: 'Jouer',
    live: 'https://mathieubal.github.io/Lar-f/', repo: 'https://github.com/MathieuBal/Lar-f',
    firstTry: 'Repère ton premier clin d’œil',
    steps: ['Choisis le tableau qui t’intrigue le plus.', 'Zoome et touche un objet qui te rappelle une œuvre.', 'Entre le titre en français ou en anglais. Tu peux demander un indice si tu bloques.'],
    saveNote: 'Les références trouvées restent enregistrées dans ce navigateur.',
    detail: 'Les 23 tableaux s’animent au fil de ta recherche, du garage aux décors les plus inattendus. Tu peux passer d’un décor à l’autre sans perdre ta progression.',
  }),
  project('million-de-pixels', 'Million de pixels', 'jeux', 'Transforme une image en un plateau de 1 048 576 cellules à détruire.', {
    art: 'pixels', mode: 'Public · jeu jouable', live: 'https://mathieubal.github.io/million-de-pixels/', repo: 'https://github.com/MathieuBal/million-de-pixels', action: 'Jouer',
    detail: 'Un idle/roguelite navigateur qui traite réellement un million de cellules avec TypedArrays, index spécialisés, workers et rendu GPU.',
    hint: 'Projet techniquement solide. La reprise après simple retour d’arrière-plan reste un défaut connu à corriger.',
  }),
  project('seconds-to-steal', 'Seconds to Steal', 'jeux', 'Explore un manoir magique, dérobe les artefacts et évacue tes voleurs avant que le sablier ne se vide.', {
    gallery: [
      {src:'assets/seconds-manoir.webp',label:'Le hall du manoir'},
      {src:'assets/seconds-crew.webp',label:'Les quatre voleurs'},
      {src:'assets/seconds-loot.webp',label:'Un artefact sur son autel'}
    ],
    cover: 'assets/seconds-manoir.webp', coverLabel: 'Les quatre voleurs du manoir dans le nouveau tutoriel',
    mode: 'Alpha jouable · solo et coopération', action: 'Jouer à l’alpha', launchLabel: 'Jouer à l’alpha',
    live: 'https://mathieubal.github.io/seconds-to-steal/duo-procedural/', repo: 'https://github.com/MathieuBal/seconds-to-steal',
    firstTry: 'Regarde les règles en 1 min 12',
    steps: ['Choisis Voir les règles dans le menu. Regarde les huit séquences avant de jouer.', 'Sélectionne un voleur et touche une carte pour voir les actions possibles, ou glisse-la sur le plateau.', 'Récupère un artefact et trouve la sortie. Pour jouer à deux, crée ensuite un salon et partage son code.'],
    controls: 'Au doigt ou à la souris, touche une carte pour choisir son action ou glisse-la sur le plateau.',
    saveNote: 'Les parties en ligne utilisent le serveur propre au jeu ; la reconnexion dans le même onglet est prévue. Il ne s’agit pas d’une sauvegarde permanente.',
    comfort: 'Alpha en développement : le multijoueur à deux a été essayé, mais le rendu et la fluidité des dernières versions restent à valider sur appareils réels.',
    detail: 'Un cambriolage coopératif de 1 à 4 voleurs dans des manoirs générés, avec rendu 3D cel-shading, cartes directionnelles et spéciales, passages secrets et sablier partagé. En ligne, chaque joueur possède sa main et tous peuvent contrôler les voleurs.',
    hint: 'Ce n’est pas encore la version 1.0. Le jeu reste indépendant de Labz, qui présente et ouvre son alpha.',
  }),
  project('paradox', 'Paradox', 'jeux', 'Place les sondes et localise une anomalie par déduction spatiale dans Paradox, anciennement Murdoku.', {
    art: 'orbit', mode: 'Jeu de déduction · jouable', action: 'Jouer', launchLabel: 'Jouer',
    live: 'https://mathieubal.github.io/Paradox/', repo: 'https://github.com/MathieuBal/Paradox',
    firstTry: 'Résous ta première anomalie en initiation',
    steps: ['Choisis la mission Initiation.', 'Lis les rapports et place les sondes en respectant les contraintes de ligne, de colonne et de position.', 'Recoupe les signaux pour localiser l’anomalie. Utilise les hypothèses, les exclusions ou un indice si nécessaire.'],
    controls: 'Sélectionne une entité puis touche ou clique sur une case libre. Les notes permettent de conserver tes hypothèses et exclusions.',
    saveNote: 'La dernière partie, la campagne et le carnet de progression sont conservés localement dans le navigateur.',
    comfort: 'Commence par l’initiation avant les missions procédurales. La difficulté estimée par le moteur reste à calibrer avec les joueurs.',
    detail: 'Un jeu de logique sur grilles de 4 à 6 cases de côté, avec rapports géographiques et relationnels, faisceaux de détection, campagne, missions procédurales et défi quotidien.',
    hint: 'Jeu web indépendant de Labz, sans compte ni service externe. Les missions sont générées et vérifiées par le moteur de déduction.',
  }),
  project('ruche', 'Le Rucher', 'jeux', 'Observe une petite colonie s’installer, construire ses rayons et se développer au fil des saisons.', {
    cover: 'assets/ruche.webp', coverLabel: 'La ruche au milieu du jardin',
    mode: 'Simulation de colonie', action: 'Observer', launchLabel: 'Observer',
    live: 'https://mathieubal.github.io/Ruche/', repo: 'https://github.com/MathieuBal/Ruche',
    firstTry: 'Entre dans la ruche',
    steps: ['Observe les premiers allers-retours au-dessus des fleurs.', 'Touche la ruche en bois et suis la construction des rayons et le couvain.', 'Accélère le temps pour comparer les saisons.'],
    controls: 'Touche la ruche pour ouvrir la coupe, puis Jardin pour revenir aux vols.',
    saveNote: 'Chaque lancement démarre au printemps.',
    detail: 'Une petite colonie vient de s’installer et construit progressivement ses rayons. Elle élève ses ouvrières, renouvelle ses butineuses et constitue ses réserves. Le modèle suit les générations et les saisons. Les références biologiques sont accessibles dans la simulation.',
  }),
  project('fourmiz', 'Fourmiz', 'jeux', 'Suis deux colonies de fourmis, ocre et bleue, qui tracent leurs pistes et se disputent les mêmes graines.', {
    cover: 'assets/fourmiz-forest.webp', coverLabel: 'Les ouvrières sur le terrain de Fourmiz',
    mode: 'Simulation de colonies autonomes', action: 'Jouer', launchLabel: 'Jouer',
    live: 'https://mathieubal.github.io/Fourmiz/?duel=1&scene=entrees', repo: 'https://github.com/MathieuBal/Fourmiz',
    firstTry: 'Suis une ouvrière en mode Documentaire',
    steps: ['Appuie sur Documentaire. La caméra suit les récoltes et les détours des ouvrières.', 'Passe en Macro pour observer les antennes et les graines transportées. Déclenche la pluie pour voir les pistes changer.', 'Quand « Observer le tas disputé » apparaît, touche le bouton. Regarde ensuite quelle colonie ramène des graines de ce tas au nid.'],
    controls: 'Au doigt ou à la souris, sélectionne une ouvrière pour la suivre. Pour ajouter de la nourriture, choisis « Déposer des graines » puis touche le sol.',
    saveNote: 'Une nouvelle simulation démarre à chaque lancement.',
    comfort: 'La pause et le zoom permettent de suivre une rencontre de près.',
    detail: 'Une récolteuse ramène une graine et laisse une piste que ses voisines peuvent emprunter. Au nid, les réserves nourrissent la colonie et les nourrices visitent les larves. Sur le terrain, une porteuse peut se replier devant une rivale. Si des alliées sont proches, un petit groupe peut tenir un tas assez longtemps pour que la récolte reprenne. Les porteuses peuvent aussi mémoriser un détour éprouvé et contourner des zones disputées.',
  }),
  project('lootchest', 'Lootchest', 'jeux', 'Ouvre des coffres, construis ton équipement et pousse toujours plus loin ta progression.', {
    art: 'chest', mode: 'Public · prototype riche', live: 'https://mathieubal.github.io/Lootchest/', repo: 'https://github.com/MathieuBal/Lootchest', action: 'Jouer',
    detail: 'RPG-looter vanilla JS avec donjon, affixes, plongée roguelite, village idle, forge, talents, prestige et loot procédural.',
    hint: 'Très riche en systèmes jouables, mais moins industrialisé : pas encore de batterie de tests/CI versionnée.',
  }),
  project('afk-farm', 'AFK Farm', 'jeux', 'Le champ magnétique de Sensoria transformé en idle web, puis poussé jusqu’aux drones, biomes, chantiers, prestige et arbre de progression.', {
    art: 'orbit', mode: 'Prototype avancé · jouable', live: 'https://mathieubal.github.io/afk-farm/', repo: 'https://github.com/MathieuBal/afk-farm', action: 'Essayer le prototype',
    detail: 'Un prototype mobile-first né du feeling du Champ magnétique : récolte active, automatisation, progression AFK, biomes, projets temporisés et arbre à sept branches.',
    hint: 'Récolte immersive, arbre rééquilibré et chantier visible module par module. La progression longue et la reprise après simple mise en arrière-plan restent à améliorer.',
  }),
  project('diagnostic', 'Diagnostic numérique', 'outils', 'Prépare des ateliers de médiation avec questions, mini-jeux et manipulations.', {
    art: 'tools', mode: 'Outil de médiation · démo', live: 'https://mathieubal.github.io/diagnostic-numerique/', repo: 'https://github.com/MathieuBal/diagnostic-numerique', action: 'Ouvrir la démonstration', launchLabel: 'Ouvrir la démonstration',
    detail: 'Parcours participant, mode fichiers autonome, tableau de bord animateur, analyses par domaines et proposition de 12 ateliers.',
    hint: 'La démonstration locale est testable. La collecte Supabase réelle doit encore être revalidée de bout en bout.',
  }),
  project('perfoptimize', 'Perfoptimize', 'outils', 'Analyse les performances d’un PC en jeu et transforme les mesures en recommandations explicables.', {
    art: 'tools', mode: 'Alpha Windows · testable', live: 'https://mathieubal.github.io/Perfoptimize/Perfoptimize-alpha-win-x64.zip', action: 'Télécharger pour Windows', launchLabel: 'Télécharger pour Windows',
    detail: 'Moteur .NET partagé CLI/UI, télémétrie locale, frametimes, diagnostics, recommandations, backups et restauration de configurations.',
    hint: 'Windows x64. Alpha non signée ; la signature du binaire et la chaîne de confiance PresentMon restent des chantiers avant diffusion grand public.',
  }),
  project('constella', 'Constella', 'outils', 'Deux surfaces pour explorer ses goûts ou suivre un sujet dans le temps, sur un Core commun.', {
    art: 'orbit', mode: 'Prototype privé · en pause',
    detail: 'Explore cartographie les préférences, duels et constellations. Watch collecte, classe et synthétise une veille multi-sources. La base ARCH-030 a passé son quality gate complet.',
    hint: 'La bêta cloud n’est pas encore déployée et la synchronisation complète du workspace reste dans une PR non mergée. Le projet est volontairement gelé avant ce dernier kilomètre.',
  }),
  project('pipboy', 'Pip-Boy JDR', 'outils', 'Un compagnon de campagne mobile-first avec séparation réelle entre données MJ et données joueur.', {
    art: 'tools', mode: 'Démo publique · mode connecté séparé', live: 'https://mathieubal.github.io/Pipboy/', repo: 'https://github.com/MathieuBal/Pipboy', action: 'Ouvrir la démo', launchLabel: 'Ouvrir la démo',
    detail: 'React/TypeScript, cartes, fiches, brouillard, table de jeu et terminaux, avec projection joueur filtrée côté PostgreSQL et tests de sécurité PGlite.',
    hint: 'La démo publique fonctionne localement dans le navigateur. La partie authentifiée Supabase, les sessions MJ/joueur et leurs contrôles de sécurité restent une couche distincte.',
  }),
  project('ateliers-memoire', 'Outils d’ateliers mémoire', 'cas', 'Trois petites activités conçues pour rendre des ateliers mémoire plus interactifs.', {
    art: 'tools', mode: 'Étude de cas · usage terrain',
    detail: 'Tricat et Clicreflexe sont des activités web réutilisables ; Ball Passing Simulation a servi ponctuellement en atelier EHPAD. Ensemble, ils racontent une démarche de médiation plus qu’un produit unique.',
    hint: 'Ces outils sollicitent attention, catégorisation, observation et rapidité de réponse. Ils ne sont pas présentés comme dispositifs thérapeutiques ni comme bénéfice cognitif démontré.',
  }),
  project('crimson-s-blade', 'Crimson’s Blade', 'cas', 'Un outil de coordination de guilde réellement utilisé pour organiser équipes, raids et loot.', {
    art: 'tools', mode: 'Étude de cas · usage réel',
    detail: 'Application multi-utilisateur Node/PostgreSQL déployée et utilisée durablement par une guilde Throne and Liberty : disponibilités, compositions, raids et distribution de loot.',
    hint: 'Le dépôt reste privé et ne doit pas être redéployé tel quel : l’audit a identifié plusieurs dettes sécurité et des données historiques à conserver privées.',
  }),
  project('ecosysteme-rp', 'Écosystème RP · Zep', 'cas', 'Quatre outils nés de problèmes RP réels : gérer une entreprise, puis organiser des événements sans étouffer le jeu.', {
    art: 'tools', mode: 'Étude de cas · usage réel', repo: 'https://github.com/MathieuBal/HotzDoggz-bot',
    detail: 'Saloon et HotzDoggz répondent au même besoin métier à plusieurs années d’intervalle. ZepRasso, le détour par Zepevents puis le retour vers ZepRasso racontent ensuite un arbitrage entre web participatif, QR code et poste local.',
    hint: 'HotzDoggz a réellement tourné environ quinze jours et servi une quarantaine de personnes. ZepRasso est devenu la direction événementielle la plus large ; Zepevents reste une alternative locale. Une éventuelle convergence des fonctions est une piste, pas un développement planifié.',
  }),
  project('totalwarai', 'Total War AI', 'recherche', 'Une expérimentation pour mesurer jusqu’où un agent tactique autonome peut aller quand les API du jeu ne lui donnent qu’une vision partielle de la bataille.', {
    art: 'orbit', mode: 'R&D · expérimentation arrêtée', repo: 'https://github.com/MathieuBal/Totalwarai',
    detail: 'Pont Lua/Python, télémétrie, règles, simulateur et essais réels ont permis d’explorer le contrôle autonome avant de révéler une limite structurelle d’information face à l’IA interne du moteur.',
    hint: 'Expérimentation arrêtée. Le projet n’a jamais gagné une vraie bataille ; sa valeur tient surtout à la démarche empirique et aux limites identifiées.',
  }),
].map(p => ({...p, ...visitorGuides[p.id]}));

export const retiredProjectIds = [
  'chess', 'atelierflow', 'constella-explore', 'constella-watch',
  'tricat', 'clicreflex-python', 'ball-passing',
  'zeprasso', 'zepevents', 'hotzdoggz', 'saloon',
  'totalwar', 'blackjack', 'sudoku', 'vlc', 'deezer',
  'ecoride', 'quai-antique', 'books',
];

export function filterProjects(query = '', category = 'all') {
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const q = normalize(query.trim());
  return projects.filter(p =>
    (category === 'all' || p.category === category) &&
    normalize(`${p.name} ${p.description} ${p.mode} ${categories[p.category]}`).includes(q)
  );
}
