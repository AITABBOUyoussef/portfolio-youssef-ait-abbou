// Données validées dans specs/02-CONTENT-SPEC.md
// Respecte le type Profile défini dans specs/03-DATA-SCHEMA.md

export const profile = {
  firstName: "Youssef",
  lastName: "Ait Abbou",
  jobTitle: "Développeur Full-Stack & Backend",
  opportunity: "Poste de Développeur Full-Stack & Backend",
  headline:
    "Laravel · PHP · React · PostgreSQL · Docker · Azure Container Apps · Intégration IA",
  valueProposition:
    "Je conçois des backends Laravel / PHP et des interfaces React, je les conteneurise avec Docker et Azure Container Apps, et j'intègre l'IA (WhatsApp Cloud API, Gemini, Groq) dans des produits concrets, comme Amane, 1er prix régional au hackathon CNDH.",
  bio: "Développeur Full-Stack & Backend basé à Béni Mellal, formé au Développement Digital (Web & Mobile) à l'ENAA – École Numérique Ahmed Al Hansali. Double compétence atypique : Licence en Économie et Gestion et diplôme TSESA (Technicien Spécialisé en Électromécanique des Systèmes Automatisés).",
  email: "aitabbouyoussef111@gmail.com",
  phone: "+212 6 24 83 41 13",
  location: "Béni Mellal, Maroc",
  mobility: "Tout le Maroc, ouvert au mode hybride et remote",
  availability: "Immédiate",
  avatar:"/images/youssef.jpeg",
  linkedinUrl: "https://www.linkedin.com/in/youssef-ait-abbou",
  githubUrl: "https://github.com/AITABBOUyoussef",
  cvUrl: "/cv/CV_Youssef_Ait_Abbou_Dev_FullStack.pdf",
  cvFileName: "CV_Youssef_Ait_Abbou_Dev_FullStack.pdf",
  cvUpdatedAt: "2026-09",
  languages: [
    { name: "Français", level: "Intermédiaire / Opérationnel" },
    { name: "Anglais", level: "Courant / Opérationnel" },
  ],
};

export const education = [
  {
    id: "EDU-001",
    degree: "Développement Digital (Web & Mobile)",
    institution: "ENAA – École Numérique Ahmed Al Hansali, Béni Mellal",
    period: "Déc. 2025 – en cours",
    details: "JavaScript (React), PHP (Laravel), SQL, Tailwind CSS",
    inProgress: true,
  },
  {
    id: "EDU-002",
    degree: "Licence Fondamentale en Économie et Gestion",
    institution: "USMS, Béni Mellal",
    period: "2021 – 2025",
    details: "Systèmes d'information, management stratégique et analyse",
    inProgress: false,
  },
  {
    id: "EDU-003",
    degree: "TSESA — Technicien Spécialisé en Électromécanique des Systèmes Automatisés",
    institution: "EMSTI",
    period: "2022 – 2024",
    details: "Esprit analytique et résolution de problèmes complexes",
    inProgress: false,
  },
  {
    id: "EDU-004",
    degree: "Baccalauréat en Sciences Physiques",
    institution: "Lycée El Amriya",
    period: "2020 – 2021",
    details: "À compléter",
    inProgress: false,
  },
];

export const experiences = [
  {
    id: "EXP-003",
    role: "Stagiaire Développeur Backend PHP / Laravel",
    company: "GMSOFT, Béni Mellal",
    period: "Depuis sept. 2026",
    missions: [
      "Développement backend Laravel : architecture MVC, conception de la base de données et API REST",
      "Spécifications technico-fonctionnelles, documentation d'API (Postman) et tests unitaires PHPUnit",
    ],
  },
  {
    id: "EXP-001",
    role: "Stagiaire en Électromécanique & Automatisation",
    company: "ONEE",
    period: "Juillet 2024",
    missions: [
      "Tests haute tension (22 kV)",
      "Configuration réseau (modems, points d'accès) et résolution de problèmes de connectivité",
    ],
  },
  {
    id: "EXP-002",
    role: "Stagiaire en Maintenance Industrielle",
    company: "Groupe OCP",
    period: "Juillet 2025",
    missions: [
      "Maintenance moteurs/alternateurs",
      "Contrôle qualité post-intervention et respect des normes de sécurité",
    ],
  },
];
