import fs from "node:fs";
import path from "node:path";
import { profile } from "./src/data/profile.js";
import { projects } from "./src/data/projects.js";
import { getRouteMeta } from "./src/utils/seo.js";

const escape = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

// Contenu lu par les robots qui n'exécutent pas JavaScript (la plupart des robots IA)
function fallback(project) {
  const body = project
    ? [
        `<h1>${escape(project.name)} — projet de Youssef Ait Abbou</h1>`,
        `<p>${escape(project.context)}</p>`,
        `<h2>Besoin</h2><p>${escape(project.problem)}</p>`,
        `<h2>Solution</h2><p>${escape(project.solution)}</p>`,
        `<h2>Technologies</h2>${list(project.technologies.map((t) => escape(t.name)))}`,
        project.results ? `<h2>Résultats</h2>${list(project.results.map(escape))}` : "",
        `<p><a href="/">Portfolio de Youssef Ait Abbou</a></p>`,
      ]
    : [
        `<h1>Youssef Ait Abbou — ${escape(profile.jobTitle)}</h1>`,
        `<p>${escape(profile.headline)} — ${escape(profile.location)}</p>`,
        `<p>${escape(profile.valueProposition)}</p>`,
        `<p>${escape(profile.bio)}</p>`,
        `<h2>Projets</h2>${list(
          projects.map(
            (p) => `<a href="/projets/${p.id}">${escape(p.name)}</a> : ${escape(p.context)}`
          )
        )}`,
        `<p><a href="${profile.cvUrl}">CV (PDF)</a> · <a href="${profile.linkedinUrl}">LinkedIn</a> · <a href="${profile.githubUrl}">GitHub</a></p>`,
      ];
  return `<noscript>${body.join("")}</noscript>`;
}

function setMeta(html, { title, description, url }) {
  const set = (source, pattern, value) => source.replace(pattern, (_, start, end) => start + escape(value) + end);
  let out = set(html, /(<title>)[^<]*(<\/title>)/, title);
  for (const name of ["description", "og:title", "og:description", "og:url", "twitter:title", "twitter:description"]) {
    const value = name.endsWith("title") ? title : name.endsWith("url") ? url : description;
    out = set(out, new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`), value);
  }
  return set(out, /(<link rel="canonical" href=")[^"]*(")/, url);
}

// Génère dist/projets/<id>/index.html avec le titre, la description et l'URL canonique
// propres à chaque projet : sinon toutes les pages se déclarent doublons de l'accueil.
export default function prerenderMeta() {
  let outDir;
  return {
    name: "prerender-meta",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const withBody = (html, project) =>
        html.replace('<div id="root"></div>', () => `<div id="root"></div>\n    ${fallback(project)}`);

      for (const project of projects) {
        const meta = getRouteMeta(`/projets/${project.id}`);
        const dir = path.join(outDir, "projets", project.id);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), withBody(setMeta(template, meta), project));
      }
      fs.writeFileSync(path.join(outDir, "index.html"), withBody(template, null));
    },
  };
}
