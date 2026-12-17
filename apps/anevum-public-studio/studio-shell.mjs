import { STUDIO_BRAND } from "./studio-brand.mjs";
import { studioStyles } from "./studio-styles.mjs";

export const ROOT = "/original-works";
export const pathFor = (slug) => slug ? ROOT + "/" + slug : "/";
export const assetFor = (name) => ROOT + "/assets/" + name;

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character]));

export const destinations = Object.freeze({
  "": ["Original Works", "The studio’s earlier introduction to REPLY and The Transcosmic."],
  transcosmic: ["The Transcosmic", "The original fictional universe behind REPLY."],
  works: ["Works", "Original fiction from the studio."],
  reply: ["REPLY", "The first Transcosmic novel by Devon Akins. Author revision in progress."],
  wiki: ["Encyclopedia", "The subject directory and editorial policy for the reader archive."],
  games: ["Games", "Interactive projects and their documented development status."],
  "games/severance": ["SEVERANCE", "A parked science-fiction horror game concept."],
  workshop: ["Workshop", "A place for creative process and craft."],
  journal: ["Journal", "Editorial direction and the process behind the work."],
  archive: ["Archive", "Earlier public material and the Original Works index."],
  experiments: ["Experiments", "Experimental software, interactive systems and imagined worlds."],
  research: ["Research", "Questions in creative computation, interaction and worldbuilding."],
  media: ["Artwork", "A gallery of existing illustrative studio artwork."],
  about: ["Studio", "About ANEVUM and its founder, Devon Akins."],
  search: ["Search", "Find a public studio page."],
});

const primary = ["transcosmic", "works", "games", "workshop", "archive", "about"];
const secondary = ["wiki", "reply", "journal", "media", "experiments", "research"];
const labelFor = (slug) => slug === "transcosmic" ? "Worlds" : destinations[slug][0];

function navigation(items, current) {
  return items.map((slug) => {
    const active = slug === current ? ' aria-current="page"' :
      current?.startsWith(slug + "/") ? ' aria-current="location"' : "";
    return `<a href="${pathFor(slug)}"${active}>${labelFor(slug)}</a>`;
  }).join("");
}

export function breadcrumb(...items) {
  if (!items.length) return "";
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([title, slug]) => (
    `<span aria-hidden="true">/</span>${slug === undefined ? `<span aria-current="page">${title}</span>` : `<a href="${pathFor(slug)}">${title}</a>`}`
  )).join("")}</nav>`;
}

export const arrow = '<span class="arrow" aria-hidden="true">→</span>';
export const action = (slug, label, kind = "outline") => `<a class="btn ${kind}" href="${pathFor(slug)}">${label}${arrow}</a>`;

export function picture(name, { alt = "", width, height, mobile, priority = false, className = "" }) {
  return `<picture class="${className}">${mobile ? `<source media="(max-width: 599px)" srcset="${assetFor(mobile)}">` : ""}<img src="${assetFor(name)}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

export function tile(slug, label, description, image) {
  return `<a class="studio-tile" href="${pathFor(slug)}">
    ${image || '<span class="tile-geometry" aria-hidden="true"></span>'}
    <span class="tile-copy"><strong>${label}</strong><span>${description}</span></span>${arrow}
  </a>`;
}

export function pageHero({ title, intro, eyebrow, art, crumbs = [[title]], actions = "" }) {
  return `<section class="inner-hero${art ? " image-hero" : ""}">
    ${art || ""}<div class="wrap">${breadcrumb(...crumbs)}
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    <h1 class="display">${title}</h1><p class="lead">${intro}</p>${actions}</div>
  </section>`;
}

// A fixed program, authorized by its exact CSP digest. The Worker never puts
// request data into this script. All essential pages and menus render without it.
export const enhancement = String.raw`(() => {
  const root = document.documentElement;
  const allowed = ["dark", "light", "parchment", "system"];
  const key = "anevum-studio-appearance";
  const settings = window.matchMedia("(prefers-color-scheme: light)");
  let preference = "dark";
  try {
    const saved = localStorage.getItem(key);
    if (allowed.includes(saved)) preference = saved;
  } catch {}
  const apply = () => {
    if (root.dataset.fixedTheme) return;
    root.dataset.theme = preference === "system" ? (settings.matches ? "light" : "dark") : preference;
  };
  apply();
  settings.addEventListener("change", apply);
  addEventListener("DOMContentLoaded", () => {
    const picker = document.querySelector("#studio-appearance");
    if (picker) {
      picker.closest("[hidden]").hidden = false;
      picker.value = preference;
      picker.addEventListener("change", () => {
        if (!allowed.includes(picker.value)) return;
        preference = picker.value;
        try { localStorage.setItem(key, preference); } catch {}
        apply();
      });
    }

    const search = document.querySelector("#studio-search");
    if (search) {
      search.hidden = false;
      search.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = search.elements.namedItem("q").value.trim().slice(0, 96);
        const destination = new URL("/original-works/search", location.origin);
        if (query) destination.searchParams.set("q", query);
        location.assign(destination);
      });
    }

    const dialog = document.querySelector(".art-dialog");
    if (dialog?.showModal) {
      let opener;
      document.querySelectorAll("[data-gallery-image]").forEach((link) => {
        link.addEventListener("click", (event) => {
          if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const figure = link.closest("figure");
          const source = figure?.querySelector("img");
          if (!source) return;
          event.preventDefault();
          opener = link;
          const image = dialog.querySelector("img");
          image.src = link.href;
          image.alt = source.alt;
          dialog.querySelector("h2").textContent = figure.querySelector("h2").textContent;
          dialog.showModal();
        });
      });
      dialog.querySelector("button").addEventListener("click", () => dialog.close());
      dialog.addEventListener("close", () => opener?.focus());
    }

    const menu = document.querySelector(".lab-mobile");
    if (menu) {
      menu.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.open) {
          event.preventDefault();
          menu.open = false;
          menu.querySelector("summary").focus();
        }
      });
      menu.addEventListener("focusout", (event) => {
        if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
      });
    }
  });
})();`;
export const enhancementDigest = "2VfOkm6tC30YvPs0Eai0M/GdLttVoUiyG+jwM/y4VYA=";

export function studioDocument({ slug, title, description, content, theme }) {
  const fixed = theme ? ` data-fixed-theme="${theme}"` : "";
  const links = navigation(primary, slug);
  const search = `<a class="studio-search-link" href="${pathFor("search")}"${slug === "search" ? ' aria-current="page"' : ""}><span aria-hidden="true"></span>Search</a>`;
  return `<!doctype html>
<html lang="en" data-theme="${theme || "dark"}"${fixed}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="color-scheme" content="dark light">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ANEVUM">
  <title>${escapeHtml(title)}</title>
  <script>${enhancement}</script>
  <style>${studioStyles}</style>
</head>
<body>
  <a class="lab-skip" href="#main">Skip to content</a>
  <header class="lab-header"><div class="wrap studio-toolbar">
    <a class="studio-brand" href="/" aria-label="ANEVUM home">${STUDIO_BRAND}<span>ANEVUM</span></a>
    <nav class="lab-nav" aria-label="Primary navigation">${links}</nav>
    <div class="studio-tools">
      ${search}
      <details class="lab-mobile"><summary>Menu</summary><nav aria-label="Mobile navigation">${links}${navigation(secondary, slug)}</nav></details>
    </div>
  </div></header>
  <main id="main" tabindex="-1">${content}</main>
  <footer id="contact" class="lab-footer"><div class="wrap footer-grid">
    <div><a href="/" class="footer-wordmark">ANEVUM</a><p>Independent creative studio<br>Created by <a href="https://devonakins.com">Devon Akins</a></p></div>
    <nav aria-label="Explore ANEVUM">${navigation(primary, slug)}${navigation(secondary, slug)}</nav>
    <div class="footer-tools">
      ${theme ? "" : `<label class="appearance" hidden for="studio-appearance">Appearance
        <select id="studio-appearance"><option value="dark">Dark</option><option value="light">Light</option><option value="parchment">Parchment</option><option value="system">System</option></select></label>`}
      <a href="https://github.com/devonalanakins/anevum">Studio source index</a>
    </div>
    <p class="footer-status">Public design edition · Reader articles and revised-edition details remain under review.</p>
  </div></footer>
</body>
</html>`;
}
