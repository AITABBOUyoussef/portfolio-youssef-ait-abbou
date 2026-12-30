// Données validées dans specs/02-CONTENT-SPEC.md
// Respecte le type Project défini dans specs/03-DATA-SCHEMA.md
//
// Règle FR-011 / AC-015 : tout champ obligatoire manquant est explicitement
// marqué "À compléter" plutôt que d'être inventé ou laissé vide silencieusement.
// Règle : un champ facultatif absent (ex. demoUrl) est simplement omis —
// aucun bouton correspondant ne doit être rendu par les composants.

// Ordre d'affichage des projets, du plus important au moins important
export const projectOrder = [
  "PRJ-001", // BDE Events
  "PRJ-007", // Amane
  "PRJ-005", // Reservy
  "PRJ-002", // LinkUp
  "PRJ-009", // ENAA Leave Management
  "PRJ-008", // Nabta
  "PRJ-010", // Triomphe Conseil
  "PRJ-004", // PeerSync
  "PRJ-003", // GameVault
  "PRJ-006", // NutriFlow
  "PRJ-011", // Entraîneur animé EPS
];

export const projects = [
  {
    id: "PRJ-001",
    name: "BDE Events",
    type: "web",
    featured: true,
    status: "live",
    context:
      "Digitaliser la gestion des événements parascolaires du Bureau Des Étudiants (BDE) de l'ENAA, avec une API Laravel et une application React.",
    problem:
      "Le BDE doit créer des événements à jauge limitée ; les étudiants doivent pouvoir réserver sans risque de surréservation.",
    solution:
      "Application découpée en deux dépôts — un backend API REST (Laravel) et un frontend SPA (React) — communiquant via API, avec gestion des accès concurrents (race conditions).",
    targetUsers: "Bureau Des Étudiants (administrateurs) et étudiants",
    features: [
      "Tableau de bord admin (statistiques, chiffre d'affaires)",
      "CRUD événements avec blocage de suppression si inscriptions existantes",
      "Réservation intelligente (bouton dynamique selon disponibilité)",
      "Génération de pass numérique avec code unique (ex. RES-123456789)",
      "Authentification multi-rôles (Laravel Breeze / Sanctum)",
    ],
    technologies: [
      { name: "Laravel 12", role: "Backend / API REST" },
      { name: "MySQL", role: "Base de données" },
      { name: "Blade", role: "Templates backend" },
      { name: "Laravel Breeze", role: "Authentification" },
      { name: "React.js (Vite)", role: "Frontend SPA" },
      { name: "React Router DOM", role: "Navigation frontend" },
      { name: "Axios", role: "Communication avec l'API" },
      { name: "Tailwind CSS", role: "Style" },
    ],
    personalContribution: [
      "Conception de l'architecture MVC du backend",
      "Modélisation UML (diagramme de classes avec héritage Admin/Étudiant depuis User, cas d'utilisation, modèle ERD)",
      "Implémentation de la sécurité anti-surréservation (gestion des race conditions)",
      "Développement du frontend React (SPA mobile-first, dashboards admin/étudiant, gestion des tickets)",
      "Intégration Axios/Sanctum pour l'authentification par token",
    ],
    results: [
      "Développée pour l'ENAA et utilisée par le Bureau des Étudiants",
      "Application déployée avec démo en ligne fonctionnelle",
    ],
   coverImage: "/images/projects/bde-cover.png",
    // coverImage: null, // placeholder à intégrer — cf. NOTE ci-dessous
    // gallery: [],
    gallery: [
      "/images/projects/bde/login.png",
      "/images/projects/bde/dashboard-admin.png",
      "/images/projects/bde/dashboard_student.png",
      "/images/projects/bde/add_event.png",
      "/images/projects/bde/tickets.png",
      "/images/projects/bde/chargement.png"
      
    ],
    
    repositories: [
      {
        label: "Backend (Laravel)",
        url: "https://github.com/AITABBOUyoussef/bde-events",
      },
      {
        label: "Frontend (React)",
        url: "https://github.com/AITABBOUyoussef/frontend-bde",
      },
    ],
    demoUrl: "https://frontend-bde.vercel.app/",
    externalResources: [
      {
        label: "Jira (Backend)",
        url: "https://youssefaitabo0-1782491183945.atlassian.net/jira/software/projects/KAN/boards/1",
      },
      {
        label: "Jira (Frontend)",
        url: "https://youssefaitabo0-1782491183945.atlassian.net/jira/software/projects/KAN/boards/1?filter=&groupBy=none",
      },
      {
        label: "Docker Hub (Frontend)",
        url: "https://hub.docker.com/r/aitaboyoussef/bde-events-react",
      },
      {
        label: "Docker Hub (API)",
        url: "https://hub.docker.com/r/aitaboyoussef/bde-events-api",
      },
      {
        label: "Moodboard Canva",
        url: "https://www.canva.com/design/DAHQTnu7JXM/_wyJhjQcrmujG4TyqG1Agw/edit?ui=e30",
      },
    ],
  },
  {
    id: "PRJ-002",
    name: "LinkUp",
    type: "web",
    featured: false,
    status: "live",
    context:
      "Plateforme de réseau social professionnel pour se connecter avec d'autres experts, partager des actualités et mettre en valeur son expérience.",
    problem:
      "Les professionnels et chercheurs d'emploi ont souvent du mal à maintenir un réseau actif et à découvrir des opportunités dans un espace unifié dédié au monde du travail.",
    solution:
      "Plateforme regroupant profil professionnel détaillé, gestion d'un réseau de contacts et fil d'actualité dynamique.",
    targetUsers: "Travailleurs indépendants, étudiants, professionnels",
    features: [
      "Création/gestion de profil (titre, entreprise, photo)",
      "Authentification sécurisée",
      "Publication de posts (texte + image)",
      "Interactions (like, commentaire, sauvegarde, repost)",
      "Recherche de professionnels",
      "Gestion du réseau (envoyer/accepter/refuser/ignorer des invitations)",
    ],
    technologies: [
      { name: "Laravel 12", role: "Backend / MVC" },
      { name: "Blade", role: "Frontend" },
      { name: "Tailwind CSS", role: "Style" },
      { name: "MySQL", role: "Base de données" },
      { name: "Eloquent ORM", role: "Accès aux données" },
    ],
    personalContribution: [
      "Développement Full-Stack complet (backend Laravel + frontend Blade/Tailwind)",
      "Modélisation de la base de données relationnelle",
      "Intégration du système d'authentification",
      "Fusion du fil d'actualité (posts + reposts, deux tables distinctes) via les Collections Laravel — résolution du problème N+1 queries",
      "Système de connexion mutuelle (networking) entre utilisateurs",
    ],
    difficulties: [
      "Afficher un fil d'actualité cohérent mélangeant publications originales et reposts issus de deux tables distinctes, triés chronologiquement",
    ],
    solutionsImplemented: [
      "Utilisation des Collections Laravel (with(), concat(), sortByDesc()) plutôt que des requêtes SQL brutes avec JOIN/UNION",
    ],
    // coverImage: null,
    coverImage: "/images/projects/linkup-cover.png",
     gallery: [
      "/images/projects/linkup/Login.png",
      "/images/projects/linkup/feed.png",
      "/images/projects/linkup/Cree_Post.png",
      "/images/projects/linkup/Mon_reseau.png",
      "/images/projects/linkup/My_Profil.png",
      "/images/projects/linkup/Profil_othre_user.png",


     
    ],
    repositories: [
      {
        label: "Dépôt principal",
        url: "https://github.com/AITABBOUyoussef/Linkup",
      },
    ],
    // Pas de demoUrl : absence de démo en ligne confirmée par l'utilisateur.
    // Aucun bouton "Démo" ne doit être rendu pour ce projet (cf. AC-005 / règle de données).
  },
  {
    id: "PRJ-005",
    name: "Reservy",
    type: "web",
    featured: false,
    status: "in-progress",
    context:
      "Digitaliser le processus de réservation et de pré-commande pour les cafés et restaurants.",
    problem:
      "Les clients ont du mal à trouver des places disponibles aux heures de pointe (matchs, soirées, week-ends) et à gérer les temps d'attente sur place ; les gérants manquent d'outils numériques centralisés pour optimiser leurs réservations et leur visibilité en ligne.",
    solution:
      "Plateforme découpée en deux dépôts — un backend API REST (Laravel) et un frontend SPA (React) — mettant en relation clients et gérants d'établissements, avec gestion des rôles, du menu, des réservations, des pré-commandes et des avis.",
    targetUsers: "Clients (particuliers), gérants de cafés/restaurants et Super Admin de la plateforme",
    features: [
      "Authentification multi-rôles (Client, Gérant, Super Admin) avec Laravel Breeze / Sanctum",
      "Gestion des permissions par rôle (Spatie Permission)",
      "Profil d'établissement (nom, adresse, photos, horaires) géré par le gérant",
      "Gestion du menu (catégories et produits avec prix) pour la pré-commande",
      "Recherche et filtrage des établissements par ville ou nom",
      "Réservation avec date, heure, nombre de personnes et panier de pré-commande",
      "Dashboard Gérant en vue Kanban pour accepter/refuser les réservations",
      "Système d'avis (notation par étoiles + commentaire) et moyenne des notes",
      "Validation des nouveaux établissements par le Super Admin",
    ],
    technologies: [
      { name: "Laravel", role: "Backend / API REST" },
      { name: "MySQL", role: "Base de données" },
      { name: "Laravel Sanctum / Breeze", role: "Authentification" },
      { name: "Spatie Permission", role: "Gestion des rôles" },
      { name: "React.js", role: "Frontend SPA" },
      { name: "Tailwind CSS", role: "Style" },
      { name: "Zustand / Redux", role: "Gestion d'état (panier de pré-commande)" },
      { name: "Axios", role: "Communication avec l'API" },
    ],
    personalContribution: [
      "Rédaction du cahier des charges (problématique, objectifs, Epics, User Stories)",
      "Conception de l'architecture MVC du backend et du modèle de données (établissements, catégories, produits, réservations, avis)",
      "Découpage du projet en deux dépôts (backend Laravel / frontend React) communiquant via API REST",
      "Développement en cours du backend (authentification, rôles, CRUD établissements et menu)",
      "Développement en cours du frontend React (recherche, panier de pré-commande, dashboards)",
    ],
    results: [
      "Projet en cours de développement — cahier des charges finalisé, architecture posée",
      "Démo en ligne disponible sur reservy.me",
    ],
   
    coverImage:"/images/projects/Reservy-cover.png" ,
    gallery: [
      "/images/projects/reservy/accueil.png",
      "/images/projects/reservy/restaurant.png",
      "/images/projects/reservy/menu-panier.png",
      "/images/projects/reservy/plats.png",
      "/images/projects/reservy/partenaires.png",
      "/images/projects/reservy/register.png",
    ],
    repositories: [
      {
        label: "Backend (Laravel)",
        url: "https://github.com/AITABBOUyoussef/reservy-backend",
      },
      {
        label: "Frontend (React)",
        url: "https://github.com/AITABBOUyoussef/reservy-frontend",
      },
    ],
    demoUrl: "https://reservy.me/",
    externalResources: [],
  },
  {
    id: "PRJ-003",
    name: "GameVault",
    type: "web",
    featured: false,
    status: "live",
    context: "Boutique en ligne de jeux vidéo, sans backend.",
    problem:
      "Proposer une expérience d'achat de jeux vidéo claire et réactive côté client, tout en conservant le panier de l'utilisateur entre les sessions.",
    solution:
      "Architecture JavaScript modulaire (ES Modules) séparant catalogue, recherche, filtrage et gestion du panier, avec persistance via localStorage.",
    targetUsers: "Joueurs souhaitant explorer et acheter des jeux vidéo",
    features: [
      "Catalogue de jeux (cartes image/titre/prix/catégorie)",
      "Recherche en temps réel",
      "Filtrage par catégorie",
      "Panier avec gestion des quantités, modification/suppression",
      "Calcul automatique du total",
      "Persistance du panier via localStorage",
      "Validation de commande",
    ],
    technologies: [
      { name: "HTML5", role: "Structure" },
      { name: "JavaScript (ES Modules)", role: "Logique métier" },
      { name: "Tailwind CSS", role: "Style" },
      { name: "Web Storage API (localStorage)", role: "Persistance côté client" },
    ],
    personalContribution: [
      "Développement frontend complet en JavaScript vanilla (modules ES6)",
      "Logique de gestion du panier (ajout, quantités, suppression) synchronisée avec localStorage",
      "Centralisation de la lecture/écriture du panier dans un module unique (cart-data.js) comme source de vérité",
      "Système de recherche et de filtrage par catégorie",
      "Intégration Tailwind CSS",
    ],
    difficulties: [
      "Garder le panier synchronisé entre plusieurs fichiers JS indépendants sans backend",
    ],
    solutionsImplemented: [
      "Centralisation de toute la lecture/écriture du panier dans cart-data.js (getPanier() / savePanier())",
    ],
    coverImage: "/images/projects/gamevault-cover.png",
    gallery: [
       "/images/projects/gamevault/Home.png",
       "/images/projects/gamevault/Panier.png",
       "/images/projects/gamevault/Filtre.png",
    ],
    repositories: [
      {
        label: "Dépôt principal",
        url: "https://github.com/AITABBOUyoussef/GameVault",
      },
    ],
    demoUrl: "https://game-vault-topaz-alpha.vercel.app/",
    externalResources: [
      {
        label: "Maquette Figma",
        url: "https://www.figma.com/design/Hox9pJlsJoLJ26Ha1dNxZe/Untitled?node-id=0-1&t=dktXV87lIO6bxV7w-0",
      },
      {
        label: "Tableau Trello",
        url: "https://trello.com/b/wbcyius2/gamevault",
      },
      {
        label: "Moodboard Canva",
        url: "https://www.canva.com/design/DAHF0L2MeJQ/7qChHNbTB7e4eHyvR3qS4g/edit",
      },
    ],
  },{
  id: "PRJ-004",
  name: "PeerSync",
  type: "web",
  featured: false,
  status: "completed",
  context:
    "Plateforme d'entraide entre apprenants permettant de mettre en relation les étudiants bloqués avec des tuteurs volontaires.",
  problem:
    "Les apprenants peuvent rester bloqués sur des problèmes techniques sans disposer d'un moyen simple pour trouver rapidement une personne capable de les aider.",
  solution:
    "Application web permettant aux apprenants de demander de l'aide et de faciliter la mise en relation avec des tuteurs volontaires.",
  targetUsers: "Apprenants et tuteurs",
  features: [
    "Authentification utilisateur",
    "Gestion des profils",
    "Mise en relation apprenant / tuteur",
    "Gestion des demandes d'aide",
    "Interface dédiée à l'entraide",
    "Persistance des données avec MySQL",
  ],
  technologies: [
    { name: "PHP 8+", role: "Backend / Programmation Orientée Objet" },
    { name: "MySQL", role: "Base de données" },
    { name: "PDO", role: "Accès sécurisé aux données" },
    { name: "HTML5", role: "Structure frontend" },
    { name: "Tailwind CSS", role: "Interface responsive" },
    { name: "Composer", role: "Gestion des dépendances / Autoload PSR-4" },
    { name: "MVC", role: "Architecture applicative" },
    { name: "Repository Pattern", role: "Abstraction de l'accès aux données" },
  ],
  personalContribution: [
    "Développement de l'application en PHP Orienté Objet",
    "Mise en place de l'architecture MVC",
    "Implémentation du Repository Pattern",
    "Modélisation de la base de données MySQL",
    "Utilisation de PDO et des requêtes préparées",
    "Mise en place de l'autoloading PSR-4 avec Composer",
  ],
  difficulties: [
    "Structurer une application PHP sans framework tout en conservant une séparation claire entre logique métier, accès aux données et présentation",
  ],
  solutionsImplemented: [
    "Utilisation combinée de MVC, Repository Pattern, typage strict et encapsulation",
  ],
  coverImage: "/images/projects/peersync-cover.png",
  gallery: [
    "/images/projects/peersync/dashboard.png",
    "/images/projects/peersync/login.png",
  ],
  repositories: [
    {
      label: "Dépôt principal",
      url: "https://github.com/AITABBOUyoussef/PeerSync",
    },
  ],
},

{
  id: "PRJ-006",
  name: "NutriFlow",
  type: "web",
  featured: false,
  status: "live",
  context:
    "Application web dédiée à la découverte et à la consultation de recettes avec une architecture JavaScript modulaire.",
  problem:
    "Permettre aux utilisateurs de rechercher et consulter des recettes dans une interface simple, organisée et responsive.",
  solution:
    "Application frontend structurée en modules indépendants pour séparer l'accès aux données, les services métier, l'interface utilisateur et les styles.",
  targetUsers: "Utilisateurs recherchant des recettes et des idées de repas",
  features: [
    "Consultation de recettes",
    "Recherche de recettes",
    "Communication avec une API de recettes",
    "Interface utilisateur modulaire",
    "Organisation du code par responsabilités",
    "Interface responsive",
  ],
  technologies: [
    { name: "JavaScript", role: "Logique applicative" },
    { name: "HTML5", role: "Structure" },
    { name: "CSS", role: "Interface utilisateur" },
    { name: "API REST", role: "Récupération des recettes" },
    { name: "ES Modules", role: "Architecture modulaire" },
  ],
  personalContribution: [
    "Organisation du frontend en modules indépendants",
    "Intégration d'une API de recettes",
    "Séparation des responsabilités entre API, services et UI",
    "Développement de l'interface utilisateur",
    "Structuration du point d'entrée de l'application",
  ],
  difficulties: [
    "Maintenir une architecture frontend claire tout en séparant la récupération des données, les services métier et l'interface utilisateur",
  ],
  solutionsImplemented: [
    "Organisation du projet en modules API, services, UI et styles",
  ],
  coverImage: "/images/projects/nutriflow-cover.png",
  gallery: [
    "/images/projects/nutriflow/home.png",
    "/images/projects/nutriflow/recipes.png",
  ],
  repositories: [
    {
      label: "Dépôt principal",
      url: "https://github.com/AITABBOUyoussef/NutriFlow",
    },
  ],
},

{
  "id": "PRJ-007",
  "name": "Amane",
  "type": "ai",
  "featured": false,
  "status": "live",
  "context": "1er prix r\u00e9gional \u2014 B\u00e9ni Mellal-Kh\u00e9nifra (Hackathon CNDH 2026). Amane (AMAN / Himaya) est une solution web et mobile d\u2019innovation sociale pour aider les femmes et les filles au Maroc \u00e0 comprendre les violences, conna\u00eetre leurs droits et acc\u00e9der \u00e0 des services de soutien.",
  "problem": "Les femmes et les filles confront\u00e9es aux violences ou au harc\u00e8lement ont besoin d\u2019informations accessibles sur leurs droits et d\u2019un accompagnement respectueux de leur vie priv\u00e9e.",
  "solution": "Amane propose un espace de sensibilisation et d\u2019orientation multilingue, avec un guide juridique, une carte de signalements anonymes, un annuaire des services d\u2019accompagnement, un espace de solidarit\u00e9 et un assistant IA conversationnel disponible sur le web et directement sur WhatsApp. L\u2019architecture associe Next.js et une API REST Laravel 12 avec PostgreSQL, conteneuris\u00e9e avec Docker et d\u00e9ploy\u00e9e sur Azure Container Apps.",
  "targetUsers": "Femmes et filles au Maroc, personnes cherchant des informations ou un accompagnement, \u00e9quipes de mod\u00e9ration",
  "features": [
    "Guide p\u00e9dagogique sur les formes de violence et les droits au Maroc",
    "Carte de harc\u00e8lement et signalements anonymes, sans localisation pr\u00e9cise",
    "Annuaire de services de soutien avec recherche par r\u00e9gion et ville",
    "Espace communautaire anonyme de partage et de solidarit\u00e9",
    "Assistant IA conversationnel sur le web, avec sources et transcription vocale",
    "Assistant IA accessible aussi directement sur WhatsApp",
    "Alerte SOS par SMS avec lien de localisation, depuis l\u2019application ou WhatsApp",
    "Documentation de preuves num\u00e9riques et interface d\u2019administration",
    "Interface multilingue : arabe, darija, amazigh, fran\u00e7ais et anglais"
  ],
  "technologies": [
    {
      "name": "IA sur WhatsApp",
      "role": "Assistant conversationnel accessible par messagerie"
    },
    {
      "name": "Laravel 12 / PHP",
      "role": "API REST et logique m\u00e9tier"
    },
    {
      "name": "PostgreSQL",
      "role": "Base de donn\u00e9es"
    },
    {
      "name": "Azure Container Apps",
      "role": "D\u00e9ploiement du backend conteneuris\u00e9"
    },
    {
      "name": "WhatsApp Cloud API",
      "role": "Chatbot juridique et SOS"
    },
    {
      "name": "Groq (LLM & Whisper)",
      "role": "Assistant juridique et transcription vocale"
    },
    {
      "name": "Docker / GitHub Actions",
      "role": "Conteneurisation et CI/CD"
    },
    {
      "name": "SMS SOS (TextBee)",
      "role": "Alerte d\u2019urgence par SMS"
    },
    {
      "name": "Next.js",
      "role": "Frontend et routes serveur"
    },
    {
      "name": "React / TypeScript",
      "role": "Interface web"
    },
    {
      "name": "Laravel Sanctum",
      "role": "Authentification des acc\u00e8s prot\u00e9g\u00e9s"
    },
    {
      "name": "MapLibre GL",
      "role": "Cartographie interactive"
    },
    {
      "name": "Zod / Tailwind CSS",
      "role": "Validation et style"
    }
  ],
  "personalContribution": [
    "D\u00e9veloppement backend et IA de l\u2019API Laravel",
    "Int\u00e9gration de l\u2019assistant juridique IA (prototype avec Gemini, puis Groq et Whisper) et du chatbot WhatsApp Cloud API",
    "Mise en place de l\u2019alerte SOS par SMS, depuis l\u2019application et depuis WhatsApp",
    "Conteneurisation Docker et d\u00e9ploiement continu sur Azure Container Apps avec GitHub Actions",
    "Impl\u00e9mentation des fonctionnalit\u00e9s communautaires (publications, commentaires, r\u00e9actions) et de leur mod\u00e9ration",
    "D\u00e9veloppement du d\u00e9p\u00f4t anonyme de preuves num\u00e9riques c\u00f4t\u00e9 API et interface",
    "Int\u00e9gration de l'administration et des services de statistiques",
    "Mise en place de l'int\u00e9gration de l'annuaire d'accompagnement et am\u00e9lioration des r\u00e9ponses de l'assistant juridique"
  ],
  "difficulties": [
    "Coordonner deux applications et pr\u00e9server les donn\u00e9es des utilisateurs."
  ],
  "solutionsImplemented": [
    "Routes serveur Next.js servant d'interm\u00e9diaire avec l'API Laravel, validation des entr\u00e9es et limitation des requ\u00eates."
  ],
  "results": [
    "1\u00e8re place au niveau de la r\u00e9gion B\u00e9ni Mellal-Kh\u00e9nifra au hackathon \u00ab Les Jeunes s\u2019engagent contre la violence envers les femmes et les filles \u00bb, organis\u00e9 par le Conseil National des Droits de l\u2019Homme (CNDH).",
    "Application web d\u00e9ploy\u00e9e sur Vercel et accessible en ligne. La carte publique pr\u00e9sente notamment des donn\u00e9es de d\u00e9monstration."
  ],
  "coverImage": "/images/projects/amane/home.png",
  "gallery": [
    "/images/projects/amane/home.png",
    "/images/projects/amane/rights.png",
    "/images/projects/amane/violence.png",
    "/images/projects/amane/services.png",
    "/images/projects/amane/community.png",
    "/images/projects/amane/chat.png"
  ],
  "repositories": [
    {
      "label": "Frontend (d\u00e9p\u00f4t d\u2019\u00e9quipe)",
      "url": "https://github.com/ayoub-jabiri/amane-front-end"
    },
    {
      "label": "Backend (d\u00e9p\u00f4t d\u2019\u00e9quipe)",
      "url": "https://github.com/ayoub-jabiri/amane-back-end"
    }
  ],
  "demoUrl": "https://amane-maroc.vercel.app/ar",
  "externalResources": [
    {
      "label": "Essayer l\u2019IA Amane sur WhatsApp",
      "url": "https://wa.me/message/CLAHAU7QMDNMH1"
    },
    {
      "label": "R\u00e9sultats du hackathon CNDH (ENAA)",
      "url": "https://fr.linkedin.com/posts/ahmedabderrafie_enaa-cndh-hackathon-activity-7540134940298899456-U3Em"
    }
  ]
},
{
    "id": "PRJ-008",
    "name": "Nabta",
    "type": "ai",
    "featured": false,
    "status": "in-progress",
    "context": "Guide botanique num\u00e9rique de la r\u00e9gion B\u00e9ni Mellal-Kh\u00e9nifra, combinant exploration de donn\u00e9es locales et assistant IA.",
    "problem": "Rendre les connaissances sur les plantes et graines r\u00e9gionales accessibles dans une interface facile \u00e0 consulter.",
    "solution": "Application React avec fiches, recherche, filtres et carte Leaflet. Un service serverless interroge Gemini \u00e0 partir du guide local.",
    "targetUsers": "\u00c9tudiants, visiteurs et personnes int\u00e9ress\u00e9es par la biodiversit\u00e9 r\u00e9gionale",
    "features": [
      "Catalogue de plantes et graines avec fiches d\u00e9taill\u00e9es",
      "Recherche et filtrage par crit\u00e8res",
      "Carte interactive des cinq provinces",
      "Assistant IA contextuel",
      "Mode clair/sombre et animations"
    ],
    "technologies": [
      {
        "name": "React / Vite",
        "role": "Frontend"
      },
      {
        "name": "Gemini API",
        "role": "Assistant IA"
      },
      {
        "name": "Leaflet / React Leaflet",
        "role": "Carte r\u00e9gionale"
      },
      {
        "name": "JavaScript",
        "role": "Logique et traitement des donn\u00e9es"
      },
      {
        "name": "Framer Motion",
        "role": "Animations"
      },
      {
        "name": "Vercel Functions",
        "role": "Service serverless"
      }
    ],
    "personalContribution": [
      "Int\u00e9gration de l'API Gemini \u00e0 la place de l'ancien fournisseur IA",
      "Am\u00e9lioration de la recherche et de la normalisation des noms de plantes",
      "D\u00e9veloppement de la logique de correspondance avec les donn\u00e9es du guide"
    ],
    "coverImage": "/images/projects/nabta/home.png",
    "gallery": [
      "/images/projects/nabta/home.png",
      "/images/projects/nabta/guide.png",
      "/images/projects/nabta/fiche.png",
      "/images/projects/nabta/carte.png"
    ],
    "repositories": [
      {
        "label": "D\u00e9p\u00f4t principal",
        "url": "https://github.com/AITABBOUyoussef/hackathon"
      }
    ]
  },
  {
    "id": "PRJ-009",
    "name": "ENAA Leave Management",
    "type": "web",
    "featured": false,
    "status": "in-progress",
    "context": "Digitalisation de la gestion des demandes de cong\u00e9s et d'absences pour l'\u00c9cole Num\u00e9rique Ahmed Al Hansali.",
    "problem": "Centraliser les soldes et les demandes, avec un processus de validation adapt\u00e9 aux collaborateurs, managers et RH.",
    "solution": "API Laravel et portail SPA React s\u00e9par\u00e9s, structur\u00e9s autour de r\u00f4les, d'un workflow de validation et d'interfaces de suivi.",
    "targetUsers": "Collaborateurs, formateurs, managers et \u00e9quipe RH",
    "features": [
      "Authentification par jeton et contr\u00f4le d'acc\u00e8s par r\u00f4le",
      "Consultation des soldes de cong\u00e9s",
      "Demandes d'absence et circuit de validation",
      "Tableau de bord et calendrier d'\u00e9quipe",
      "Prise en compte de la continuit\u00e9 p\u00e9dagogique"
    ],
    "technologies": [
      {
        "name": "Laravel 11 / PHP",
        "role": "API REST"
      },
      {
        "name": "React 19 / Vite",
        "role": "Frontend SPA"
      },
      {
        "name": "MySQL",
        "role": "Base de donn\u00e9es"
      },
      {
        "name": "Sanctum / Spatie Permission",
        "role": "Authentification et autorisations"
      },
      {
        "name": "Axios / Tailwind CSS",
        "role": "Int\u00e9gration et interface"
      },
      {
        "name": "FullCalendar",
        "role": "Planning"
      }
    ],
    "personalContribution": [
      "Impl\u00e9mentation de l'authentification et de la consultation des soldes via l'API",
      "Mod\u00e9lisation des types et soldes de cong\u00e9s ainsi que des relations utilisateur",
      "Cr\u00e9ation des migrations et des donn\u00e9es de test initiales",
      "Organisation du portail React et documentation des fonctionnalit\u00e9s et de l'installation"
    ],
    "coverImage": "/images/projects/enaa-leave/dashboard.png",
    "gallery": [
      "/images/projects/enaa-leave/dashboard.png",
      "/images/projects/enaa-leave/login.png"
    ],
    "repositories": [
      {
        "label": "Backend (Laravel)",
        "url": "https://github.com/AITABBOUyoussef/enaa-leave-management-backend"
      },
      {
        "label": "Frontend (React)",
        "url": "https://github.com/AITABBOUyoussef/enaa-leave-react"
      }
    ]
  },
  {
    "id": "PRJ-010",
    "name": "Triomphe Conseil",
    "type": "web",
    "featured": false,
    "status": "in-progress",
    "context": "Th\u00e8me WordPress sur mesure pour un cabinet de conseil sp\u00e9cialis\u00e9 en financement, croissance et formation.",
    "problem": "Pr\u00e9senter les expertises, r\u00e9alisations et ressources du cabinet dans un site professionnel et adaptable.",
    "solution": "Th\u00e8me WordPress personnalis\u00e9, avec mod\u00e8les PHP d\u00e9di\u00e9s, contenu dynamique et composants responsive.",
    "targetUsers": "Visiteurs, prospects et \u00e9quipe du cabinet",
    "features": [
      "Page d'accueil et pages d'expertise",
      "Pr\u00e9sentation des secteurs et r\u00e9alisations",
      "Mod\u00e8les pour les articles et ressources",
      "T\u00e9moignages et chiffres cl\u00e9s dynamiques",
      "Slider responsive"
    ],
    "technologies": [
      {
        "name": "WordPress",
        "role": "CMS"
      },
      {
        "name": "PHP",
        "role": "Templates et shortcodes"
      },
      {
        "name": "Tailwind CSS",
        "role": "Mise en page"
      },
      {
        "name": "JavaScript",
        "role": "Composants interactifs"
      }
    ],
    "personalContribution": [
      "Cr\u00e9ation et adaptation des mod\u00e8les d'accueil, expertises, r\u00e9alisations et articles",
      "Int\u00e9gration des chiffres cl\u00e9s et t\u00e9moignages dynamiques",
      "Refactorisation du slider et des fonctions de lecture des m\u00e9tadonn\u00e9es"
    ],
    "coverImage": "/images/projects/triomphe/expertises.png",
    "gallery": [
      "/images/projects/triomphe/expertises.png",
      "/images/projects/triomphe/secteurs.png",
      "/images/projects/triomphe/cabinet.png",
      "/images/projects/triomphe/contact.png"
    ],
    "repositories": [
      {
        "label": "D\u00e9p\u00f4t du th\u00e8me",
        "url": "https://github.com/AITABBOUyoussef/themes/tree/main/triomphe-theme"
      }
    ]
  },
  {
    "id": "PRJ-011",
    "name": "Entra\u00eeneur anim\u00e9 EPS",
    "type": "web",
    "featured": false,
    "status": "in-progress",
    "context": "Outil web interactif de visualisation de huit encha\u00eenements gymniques.",
    "problem": "Aider les apprenants \u00e0 comprendre l'ordre et le mouvement des figures \u00e0 l'aide d'une repr\u00e9sentation visuelle.",
    "solution": "Interface responsive en HTML, CSS et JavaScript avec animations Canvas et carte du praticable.",
    "targetUsers": "Apprenants en \u00e9ducation physique",
    "features": [
      "S\u00e9lecteur de huit encha\u00eenements",
      "Visualisation anim\u00e9e des figures",
      "Carte du parcours sur le praticable",
      "Tableau r\u00e9capitulatif et explications des \u00e9tapes",
      "Contr\u00f4les de lecture"
    ],
    "technologies": [
      {
        "name": "HTML5 Canvas",
        "role": "Visualisation anim\u00e9e"
      },
      {
        "name": "JavaScript",
        "role": "Contr\u00f4les et donn\u00e9es"
      },
      {
        "name": "Tailwind CSS",
        "role": "Interface responsive"
      }
    ],
    "personalContribution": [
      "D\u00e9veloppement de l'interface de s\u00e9lection et des visualisations Canvas",
      "Structuration des donn\u00e9es des encha\u00eenements et de leurs explications",
      "Refactorisation du code de l'outil interactif"
    ],
    "coverImage": "/images/projects/eps/home.png",
    "gallery": [
      "/images/projects/eps/home.png",
      "/images/projects/eps/animation.png",
      "/images/projects/eps/tableau.png"
    ],
    "repositories": [
      {
        "label": "D\u00e9p\u00f4t principal",
        "url": "https://github.com/AITABBOUyoussef/eps"
      }
    ]
  },
];
