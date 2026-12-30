// Données validées dans specs/02-CONTENT-SPEC.md
// Respecte le type SkillCategory défini dans specs/03-DATA-SCHEMA.md

export const skillCategories = [
  {
    id: "SKL-001",
    label: "Front-End",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "SKL-002",
    label: "Back-End",
    skills: [
      "PHP",
      "Laravel",
      "Node.js",
      "Java",
      "Architecture MVC",
      "WordPress",
      "Conception et développement d'API REST",
    ],
  },
  {
    id: "SKL-003",
    label: "Bases de données",
    skills: ["PostgreSQL", "MySQL"],
  },
  {
    id: "SKL-004",
    label: "Tests",
    skills: ["React Testing Library", "PHPUnit"],
  },
  {
    id: "SKL-005",
    label: "IA & IA générative",
    skills: [
      "WhatsApp Cloud API",
      "API Gemini",
      "API Groq (LLM & Whisper)",
      "n8n",
      "Prompt Engineering",
      "OpenAI API",
      "Claude",
      "GitHub Copilot",
      "OpenCode",
    ],
  },
  {
    id: "SKL-006",
    label: "DevOps & Versioning",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Microsoft Azure Container Apps",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    id: "SKL-007",
    label: "Gestion de projet",
    skills: ["Jira (Scrum, Kanban)", "Trello"],
  },
  {
    id: "SKL-008",
    label: "Conception & Modélisation",
    skills: ["Figma", "Adobe Illustrator", "UML"],
  },
  {
    id: "SKL-009",
    label: "Transversales",
    skills: [
      "Travail en équipe",
      "Adaptabilité",
      "Résolution de problèmes",
      "Organisation",
      "Apprentissage continu",
    ],
  },
];
