// Métadonnées par route, partagées entre le client et le build (vite.config.js)
import { projects } from "../data/projects.js";

export const SITE_URL = "https://aitabbouyousssef.tech";

const HOME = {
  title:
    "Youssef Ait Abbou — Développeur Laravel, PHP, React, PostgreSQL, Azure & IA | Béni Mellal",
  description:
    "Youssef Ait Abbou, développeur Full-Stack & Backend à Béni Mellal, Maroc : Laravel, PHP, React, PostgreSQL, Docker, Azure Container Apps et intégration IA.",
  url: `${SITE_URL}/`,
};

const truncate = (text, max = 160) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`;

export function getRouteMeta(pathname) {
  const id = pathname.match(/^\/projets\/([^/]+)/)?.[1];
  const project = projects.find((p) => p.id === id);
  if (!project) return HOME;

  return {
    title: `${project.name} — Youssef Ait Abbou, développeur Full-Stack & Backend`,
    description: truncate(project.context),
    url: `${SITE_URL}/projets/${project.id}`,
  };
}
