import { homeSupportingContent } from "./living-laboratory-home.mjs";
import { action, arrow, assetFor, breadcrumb, destinations, escapeHtml, pageHero, pathFor, picture, ROOT, tile } from "./studio-shell.mjs";

const art = {
  hero: ["lab-hero-v1.webp", 2000, 1010],
  worlds: ["original-worlds-v1.webp", 1024, 526],
  planet: ["research-imagination-v1.webp", 560, 360],
  workshop: ["lab-archive-v1.webp", 740, 510],
  brandle: ["brandle-interactive-v1.webp", 1024, 526],
};

function artwork(key, options = {}) {
  const [name, width, height] = art[key];
  return picture(name, { width, height, ...options });
}

const journey = [
  ["", "Original Works", "Where the studio’s public story begins."],
  ["works", "Works", "Explore the first original work."],
  ["reply", "REPLY", "The first novel of The Transcosmic."],
  ["transcosmic", "The Transcosmic", "Discover the universe beyond the story."],
  ["wiki", "Encyclopedia", "Explore the reference archive and its editorial policy."],
  ["journal", "Studio Journal", "Read about writing, revision and design."],
  ["about", "About Anevum", "Meet the independent studio."],
];

export function readingJourney(slug) {
  const index = journey.findIndex(([key]) => key === slug);
  const [next, title, description] = journey[(index + 1) % journey.length];
  const previous = journey[index - 1];
  const final = index === journey.length - 1;
  return `<nav class="journey" aria-label="Continue exploring"><div class="wrap journey-inner">
    <div><p class="eyebrow">${final ? "Back to the beginning" : "Continue exploring"}</p><h2>${title}</h2><p>${description}</p></div>
    <div class="journey-actions">
      <a class="journey-next" href="${pathFor(next)}">${final ? "Return to Original Works" : "Explore " + title}${arrow}</a>
      ${previous ? `<a class="journey-prev" href="${pathFor(previous[0])}">← Previous: ${previous[1]}</a>` : ""}
    </div>
    <div class="journey-meter" role="img" aria-label="Section ${index + 1} of ${journey.length}">${journey.map((_, i) => `<span class="${i < index ? "past" : i === index ? "now" : "upcoming"}"></span>`).join("")}</div>
  </div></nav>`;
}

export function studioHome() {
  return `<section class="lab-hero" aria-labelledby="lab-home-title">
    ${artwork("hero", { className: "hero-art", mobile: "lab-hero-compact-v1.webp", priority: true })}
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="wrap lab-hero-copy">
      <p class="eyebrow">Independent creative studio</p>
      <h1 id="lab-home-title">Worlds worth <em>discovering.</em></h1>
      <p class="lead">Original fiction, art and interactive experiences from the studio behind The Transcosmic.</p>
      <div class="act-row">${action("transcosmic", "Explore The Transcosmic", "primary")}${action("reply", "Discover REPLY")}</div>
    </div>
    <a class="art-note" href="${pathFor("media")}#studio-landscape">Studio illustration <span aria-hidden="true">→</span></a>
  </section>
  <div class="wrap home-content">
    <section id="studio" class="feature-section" aria-labelledby="studio-heading">
      <div class="section-top"><h2 id="studio-heading">Explore the studio</h2><a class="text-link" href="${pathFor("wiki")}">Encyclopedia ${arrow}</a></div>
      <div class="pillar-grid">
        ${tile("transcosmic", "The Transcosmic", "The original fictional universe", artwork("planet"))}
        ${tile("works", "Original Works", "Fiction and publishing", artwork("worlds"))}
        ${tile("games", "Games", "Interactive projects", artwork("brandle"))}
        ${tile("workshop", "Workshop", "Art, craft and the creative process", artwork("workshop"))}
      </div>
    </section>
    <section class="featured-work" aria-labelledby="featured-work-title">
      <div class="featured-cover" aria-hidden="true"><span>The Transcosmic · Book one</span><strong>REPLY</strong><span>Devon Akins</span></div>
      <div><p class="eyebrow">The first novel</p><h2 id="featured-work-title">REPLY</h2>
      <p>An observation defies easy explanation. The real question is what the people living with its consequences choose to do next.</p>
      <p class="status">Author revision in progress</p>
      ${action("reply", "About the novel")}</div>
    </section>
    ${homeSupportingContent}
  </div>`;
}

export function gamesPage() {
  return pageHero({ title: "Games", intro: destinations.games[1], eyebrow: "Interactive projects", art: artwork("brandle", { className: "hero-art", priority: true }) }) + `
  <section class="wrap studio-section" aria-labelledby="games-projects"><h2 id="games-projects">Project directory</h2>
    <div class="studio-grid two">
      ${tile("games/severance", "TRANSCOSMIC: SEVERANCE", "Mature sci-fi horror concept · Parked preproduction")}
      <article class="studio-panel"><p class="eyebrow">Browser word game</p><h3>Brandle</h3><p>A five-letter word game explored through interaction and interface design.</p>
        <a class="text-link" href="https://github.com/devonalanakins/brandle">View Brandle source ${arrow}</a></article>
    </div>
  </section>`;
}

export function severancePage() {
  return pageHero({
    title: "SEVERANCE", crumbs: [["Games", "games"], ["SEVERANCE"]], eyebrow: "The Transcosmic",
    intro: "A mature science-fiction horror game concept. The preserved prototypes are in parked preproduction.",
  }) + `<div class="wrap studio-section severance-content">
    <section class="studio-panel" aria-labelledby="severance-status"><p class="status">Parked preproduction</p><h2 id="severance-status">Development archive</h2>
      <p>The source preserves a movement and creature-behavior graybox alongside a separate world-state research experiment. There is no finished release or active development commitment.</p>
      <a class="text-link" href="https://github.com/devonalanakins/severance">View project documentation ${arrow}</a></section>
    <aside class="studio-panel"><h2>Content advisory</h2><p>This project explores mature horror themes.</p>${action("games", "Back to Games")}</aside>
  </div>`;
}

export function workshopPage() {
  return pageHero({ title: "The Workshop", intro: "A place for the art, craft and process behind ANEVUM’s original works.", crumbs: [["Workshop"]], art: artwork("workshop", { className: "hero-art", priority: true }) }) + `
    <section class="wrap studio-section" aria-labelledby="workshop-status">
      <div class="studio-panel"><h2 id="workshop-status">Workshop records</h2><p>Workshop notes and photography will appear here after review. In the meantime, explore the studio’s existing editorial and creative work.</p>
      <div class="act-row">${action("journal", "Studio Journal")}${action("experiments", "Browse experiments")}</div></div>
    </section>`;
}

const gallery = [
  ["studio-landscape", "hero", "Studio landscape", "An immense orbital structure above a dark valley with scattered lights.", "Atmospheric illustration for the studio."],
  ["imagined-worlds", "worlds", "Imagined worlds", "A rocky valley under a violet sky crossed by thin, luminous arcs.", "Concept artwork from the Original Works collection."],
  ["archive-study", "workshop", "Archive study", "Fine copper and violet lines crossing in an abstract field.", "Abstract illustration used for the public archive."],
];

export function mediaPage() {
  return pageHero({ title: "Studio artwork", intro: "A small gallery of existing illustrations from the studio.", crumbs: [["Artwork"]] }) + `
    <div class="wrap studio-section studio-grid gallery-grid">${gallery.map(([id, key, title, alt, caption]) => `<figure id="${id}" class="studio-panel gallery-card">
      ${artwork(key, { alt })}<figcaption><h2>${title}</h2><p>${caption}</p>
      <a class="text-link" data-gallery-image href="${assetFor(art[key][0])}">Open ${title.toLowerCase()} image ${arrow}</a></figcaption></figure>`).join("")}</div>
    <dialog class="art-dialog" aria-labelledby="art-dialog-title">
      <div class="art-dialog-toolbar"><h2 id="art-dialog-title">Studio artwork</h2><button autofocus class="btn outline" type="button">Close artwork</button></div>
      <img src="${assetFor(art.hero[0])}" alt="" loading="lazy">
    </dialog>`;
}

export function searchPage(rawQuery) {
  const query = String(rawQuery ?? "").trim().slice(0, 96);
  const terms = query.toLocaleLowerCase("en").split(/\s+/);
  const entries = Object.entries(destinations).filter(([slug]) => slug !== "search");
  const matches = query ? entries.filter(([slug, [title, description]]) => {
    const searchable = `${slug} ${title} ${description}`.toLocaleLowerCase("en");
    return terms.every((term) => searchable.includes(term));
  }) : entries;
  const displayQuery = escapeHtml(query);
  return pageHero({ title: "Search the studio", intro: "Find public destinations in the studio, archive and project directories.", crumbs: [["Search"]] }) + `
    <section class="wrap studio-section" aria-labelledby="search-results-title">
      <form id="studio-search" hidden action="${pathFor("search")}" method="get" role="search">
        <label for="studio-query">Search public pages</label>
        <div class="search-controls"><input id="studio-query" name="q" type="search" maxlength="96" value="${displayQuery}"><button class="btn primary" type="submit">Search</button></div>
      </form>
      <div class="section-top"><h2 id="search-results-title">${query ? `${matches.length} ${matches.length === 1 ? "result" : "results"} for “${displayQuery}”` : "Site directory"}</h2>
      ${query ? `<a class="text-link" href="${pathFor("search")}">Clear search</a>` : ""}</div>
      ${matches.length ? `<ul class="search-results">${matches.map(([slug, [title, description]]) => `<li><a href="${slug ? pathFor(slug) : ROOT}"><span><strong>${title}</strong><span>${description}</span></span>${arrow}</a></li>`).join("")}</ul>` :
        "<p>Try REPLY, Workshop or Archive, or clear the search to browse every public destination.</p>"}
    </section>`;
}

export function errorPage(status) {
  const title = status === 405 ? "Method not supported" : "Page not found";
  const intro = status === 405 ? "Open this page with a standard browser navigation." : "This page is unavailable. You can return to the studio or browse its public directory.";
  return pageHero({ title, intro, crumbs: [], actions: `<div class="act-row">${action("", "Studio home", "primary")}${action("search", "Browse the directory")}</div>` });
}
