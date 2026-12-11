// Isolated public studio. Keep the provider route scope on / and /original-works*.
import { compactHero } from "./studio-art-compact.mjs";
import { LAB_ART } from "./living-laboratory-art.mjs";
import { renderLivingLaboratoryArchive } from "./living-laboratory-archive.mjs";
import { renderLaboratoryResearch } from "./living-laboratory-research.mjs";
import { renderLaboratoryExperiments } from "./living-laboratory-experiments.mjs";
import { editorialPages } from "./studio-editorial.mjs";
import { errorPage, gamesPage, mediaPage, readingJourney, searchPage, severancePage, studioHome, workshopPage } from "./studio-pages.mjs";
import { destinations, enhancementDigest, ROOT, studioDocument } from "./studio-shell.mjs";

const publicArtwork = Object.freeze({ ...LAB_ART, "lab-hero-compact-v1.webp": compactHero });
const HOST = "anevum.com";
const VERSION = "anevum-original-works-public-v4-studio";
const sharedHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Anevum-Surface": VERSION,
};
const securityHeaders = {
  ...sharedHeaders,
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": `default-src 'none'; script-src 'sha256-${enhancementDigest}'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; connect-src 'none'`,
};

const editorialRoutes = Object.freeze({ "": "home", works: "works", reply: "reply", transcosmic: "transcosmic", wiki: "encyclopedia", journal: "journal", about: "about" });
const collections = Object.freeze({
  archive: renderLivingLaboratoryArchive,
  research: renderLaboratoryResearch,
  experiments: (params) => renderLaboratoryExperiments(params.get("theme") || "all"),
  games: gamesPage,
  "games/severance": severancePage,
  workshop: workshopPage,
  media: mediaPage,
  search: (params) => searchPage(params.get("q")),
});
const htmlResponse = (request, status, content) => new Response(
  request.method === "HEAD" ? null : content,
  { status, headers: status === 405 ? { ...securityHeaders, Allow: "GET, HEAD" } : securityHeaders },
);
const unavailable = (request, status = 404) => new Response(request.method === "HEAD" ? null :
  status === 405 ? "Method not allowed" : "Not found", {
  status,
  headers: { ...sharedHeaders, "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", Allow: "GET, HEAD" },
});

function renderRoute(slug, canonicalHome, params) {
  if (canonicalHome) {
    return studioDocument({
      title: "ANEVUM | Independent Creative Studio",
      description: "Original fiction, art and interactive experiences from the studio behind The Transcosmic.",
      content: studioHome(),
    });
  }
  const page = Object.hasOwn(editorialRoutes, slug) ? editorialRoutes[slug] : undefined;
  const collection = Object.hasOwn(collections, slug) ? collections[slug] : undefined;
  if (!page && !collection) return null;
  const [label, description] = destinations[slug];
  const content = page ? editorialPages[page] + readingJourney(slug) : collection(params);
  return studioDocument({
    slug, title: page === "home" ? "Anevum | Original Works & The Transcosmic" : label + " | ANEVUM",
    description, content, theme: slug === "games/severance" ? "severance" : undefined,
  });
}

export default { async fetch(request) {
  let url;
  try { url = new URL(request.url); } catch { return unavailable(request); }
  if (url.hostname !== HOST || url.protocol !== "https:") return unavailable(request);
  const path = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");
  const validNamespace = path === "/" || path === ROOT || path.startsWith(ROOT + "/");
  if (request.method !== "GET" && request.method !== "HEAD") {
    return validNamespace ? htmlResponse(request, 405, studioDocument({
      title: "Method not supported | ANEVUM", description: "Use a standard browser navigation.", content: errorPage(405),
    })) : unavailable(request, 405);
  }
  if (!validNamespace) return unavailable(request);

  const mediaPrefix = ROOT + "/assets/";
  if (path.startsWith(mediaPrefix)) {
    const assetName = path.slice(mediaPrefix.length);
    if (!Object.hasOwn(publicArtwork, assetName)) return unavailable(request);
    const bytes = request.method === "HEAD" ? null : Uint8Array.from(atob(publicArtwork[assetName]), (byte) => byte.charCodeAt(0));
    return new Response(bytes, { headers: {
      ...sharedHeaders,
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
    } });
  }

  const slug = path === "/" || path === ROOT ? "" : path.slice(ROOT.length + 1);
  const html = renderRoute(slug, path === "/", url.searchParams);
  return html ? htmlResponse(request, 200, html) : htmlResponse(request, 404, studioDocument({
    title: "Page not found | ANEVUM", description: "This studio page is unavailable.", content: errorPage(404),
  }));
} };
