import { breadcrumb } from "./studio-shell.mjs";

// Established public editorial copy and fragment targets. No review data is imported here.
export const editorialPages = {
  home: String.raw`<section class="page active" data-page="home" aria-label="Anevum home">
<div class="home-hero">
  <div class="hero-rail">Fiction / Futures / Imagination</div>
  <div class="orbit-art" aria-hidden="true"><i class="orb a"></i><i class="orb b"></i><i class="orb c"></i><i class="ray"></i><i class="core"></i></div>
<div class="wrap hero-content">
  <div class="eyebrow hero-eyebrow">An independent studio of original works</div><h1 class="display">Somewhere,<br> <em>someone</em><br> answered.</h1><p class="lead">A story begins with a question that refuses to disappear. Enter the world of <em>REPLY</em>, and discover The Transcosmic—an imagined human future beyond the familiar.</p>
  <div class="act-row"><a class="btn" href="/original-works/reply">Discover REPLY <span class="arrow">→</span></a><a class="btn outline" href="/original-works/transcosmic">Enter the universe <span class="arrow">→</span></a></div></div>
<div class="hero-aside"><span>Original work / 001</span><strong>REPLY</strong><span>The Transcosmic</span></div>
  <div class="hero-bottom">Conceptual studio artwork · non-canon</div>
  <div class="hero-counter">001 / 007</div></div>
<div class="wrap">
  <div class="intro-grid" aria-label="Explore the studio"><a class="feature" href="/original-works/reply"><span class="micro">01 / Flagship work</span><h2>REPLY</h2><p>The first novel of The Transcosmic. An author revision is in progress.</p><span class="explore">Discover the novel <span>→</span></span></a><a class="feature" href="/original-works/transcosmic"><span class="micro">02 / A living universe</span><h2>The Transcosmic</h2><p>Human lives, scientific wonder and the worlds connected by stories.</p><span class="explore">Explore the universe <span>→</span></span></a><a class="feature" href="/original-works/journal"><span class="micro">03 / Behind the work</span><h2>Studio Journal</h2><p>A thoughtful look at the process of writing, research and worldbuilding.</p><span class="explore">Inside the studio <span>→</span></span></a></div>
  <div class="interstitial">
  <div><span class="eyebrow">Why these worlds exist</span><h2>The extraordinary matters most when it changes an ordinary life.</h2></div>
  <div>
  <div class="number" aria-hidden="true">01</div><p>Scale without losing humanity. Wonder without losing consequence. Every world is built to feel inhabited, and every story begins with someone whose life matters.</p></div></div></div>
</section>`,
  works: String.raw`<section class="page active" data-page="works" aria-label="Original works">
  <div class="inner-hero">
  <div class="wrap">${breadcrumb(["Works"])}<p class="eyebrow">01 / Works archive</p><h1 class="display">Stories worth<br> <em>building worlds for.</em></h1><p class="lead">Not a crowded storefront. A considered home for original stories, presented as they actually exist.</p></div></div>
  <div class="wrap">
  <div class="subline"><span class="micro">The collection</span><span class="micro">One featured work</span></div><a class="works-feature" href="/original-works/reply" aria-label="Explore REPLY">
  <div class="book-scene">
  <div class="book-3d" aria-hidden="true"><span class="book-side"></span><small>THE TRANSCOSMIC · BOOK ONE</small><strong>REPLY</strong><small>A NOVEL BY DEVON AKINS</small></div></div>
  <div class="book-description"><p class="eyebrow">001 / Flagship novel</p><h2>REPLY</h2><p>An observation defies easy explanation. The real question is what the people living with its consequences choose to do next.</p>
  <div class="edition"><strong>Author revision underway</strong><p>A revised-edition release date and retailer availability have not been confirmed.</p></div>
  <div class="act-row"><span class="btn">View REPLY <span class="arrow">→</span></span></div></div></a><p class="fineprint">Artwork is a typographic concept, not an approved final cover.</p></div></section>`,
  reply: String.raw`<section class="page active reply-page" data-page="reply" aria-label="REPLY novel">
<div class="inner-hero reply-hero">
  <div class="wrap reply-hero-grid">
    <div class="reply-hero-copy">${breadcrumb(["Works", "works"], ["REPLY"])}
      <p class="eyebrow">01 / Original works / The Transcosmic</p>
      <p class="reply-overline"><span aria-hidden="true">◆</span> Book one · REPLY</p>
      <h1 class="display">A signal.<br> <em>A human answer.</em></h1>
      <p class="lead">REPLY is the first novel of The Transcosmic. It begins with evidence that demands more than an easy dismissal.</p>
      <nav class="reply-quick-nav" aria-label="Explore REPLY on this page">
        <a href="#reply-work">The novel <span aria-hidden="true">↓</span></a>
        <a href="#reply-edition">Edition status <span aria-hidden="true">↓</span></a>
        <a href="#reply-universe">The universe <span aria-hidden="true">↓</span></a>
      </nav>
    </div>
    <div class="reply-signal" aria-hidden="true">
      <span class="reply-signal-grid"></span>
      <span class="reply-signal-ring first"></span>
      <span class="reply-signal-ring second"></span>
      <span class="reply-signal-ring third"></span>
      <span class="reply-signal-line"></span>
      <span class="reply-signal-core"></span>
      <span class="reply-signal-code">A SIGNAL / BOOK 001</span>
    </div>
  </div>
</div>
<div class="wrap reply-work-wrap">
  <div class="reply-dossier" id="reply-work">
    <figure class="reply-art">
      <div class="reply-art-stage">
        <span class="reply-art-orbit" aria-hidden="true"></span>
        <div class="book-3d reply-book" role="img" aria-label="REPLY typographic book cover concept. This is not an approved final publication cover.">
          <span class="book-side" aria-hidden="true"></span>
          <small>THE TRANSCOSMIC · BOOK ONE</small>
          <strong>REPLY</strong>
          <small>DEVON AKINS</small>
        </div>
      </div>
      <figcaption>Art direction study <span aria-hidden="true">/</span> Not a final approved cover</figcaption>
    </figure>
    <div class="reply-editorial">
      <p class="eyebrow">Original work / 001</p>
      <h2>REPLY</h2>
      <p class="reply-byline">A novel by Devon Akins</p>
      <p class="reply-summary">One work. An imagined human future. A question that becomes impossible to ignore.</p>
      <dl class="reply-facts" aria-label="About the novel">
        <div><dt>Author</dt><dd>Devon Akins</dd></div>
        <div><dt>Universe</dt><dd>The Transcosmic</dd></div>
        <div><dt>Placement</dt><dd>Book one</dd></div>
      </dl>
      <section class="reply-edition-panel" id="reply-edition" aria-labelledby="reply-edition-heading">
        <div class="reply-edition-label"><span class="reply-edition-dot" aria-hidden="true"></span><span>Edition status / Author revision</span></div>
        <h3 id="reply-edition-heading">Revision in progress</h3>
        <p>The existing publication and its ongoing author revision are distinct. A revised-edition release date and purchasing details have not been confirmed.</p>
      </section>
      <div class="reply-editorial-actions">
        <a href="/original-works/transcosmic" class="btn">Explore The Transcosmic <span class="arrow" aria-hidden="true">→</span></a>
        <a href="/original-works/works" class="reply-text-link">All original works <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</div>
<section class="reply-universe" id="reply-universe" aria-labelledby="reply-universe-heading">
  <div class="wrap reply-universe-inner">
    <div class="reply-universe-index"><span>001</span><span>THE TRANSCOSMIC / ORIGINAL UNIVERSE</span></div>
    <div>
      <p class="eyebrow">The world around the work</p>
      <h2 id="reply-universe-heading">One novel.<br> <em>A wider universe.</em></h2>
      <p>REPLY opens the door to The Transcosmic, an original fictional universe shaped by human experience and ideas from science. Its public reference material is being prepared separately from the book.</p>
      <a href="/original-works/transcosmic" class="reply-universe-link">Enter The Transcosmic <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
</section>`,
  transcosmic: String.raw`<section class="page active" data-page="transcosmic" aria-label="The Transcosmic">
  <div class="inner-hero">
  <div class="wrap">${breadcrumb(["Worlds"])}<p class="eyebrow">02 / The universe</p><h1 class="display">The<br> <em>Transcosmic.</em></h1><p class="lead">A vast fictional future, grounded in the ordinary lives that make extraordinary worlds worth visiting.</p></div></div>
  <div class="wrap">
  <div class="chapter-list">
  <article class="chapter"><span class="chapter-no">01 / THE PREMISE</span>
  <div><h3>Human stories.</h3><p>Characters, decisions and relationships provide the point of entry, not a wall of invented terminology.</p></div></article>
  <article class="chapter"><span class="chapter-no">02 / THE SCALE</span>
  <div><h3>Extraordinary distance.</h3><p>Ideas from science and history inform a world built for ongoing exploration.</p></div></article>
  <article class="chapter"><span class="chapter-no">03 / THE REFERENCE</span>
  <div><h3>A deeper archive.</h3><p>A structured encyclopedia will connect public-safe concepts as they are approved.</p></div></article>
  </div>
  <div class="glow-panel"><span class="orbital-symbol" aria-hidden="true">◌</span><p>Every world begins with someone who calls it home.</p></div>
  <div class="interstitial"><h2>The encyclopedia is taking shape.</h2>
  <div><p>The reader-facing reference library is under careful editorial review. This public concept shows its visual language without releasing unpublished canon.</p><a class="btn outline" href="/original-works/wiki">View encyclopedia direction <span class="arrow">→</span></a></div></div></div></section>`,
  encyclopedia: String.raw`<section class="page active wiki-public" data-page="encyclopedia" aria-label="Transcosmic encyclopedia">
<div class="wiki-hero">
  <div class="wrap wiki-hero-inner">
  <div class="wiki-signal" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wiki-hero-copy">${breadcrumb(["Worlds", "transcosmic"], ["Encyclopedia"])}<p class="eyebrow">The Transcosmic / Reader reference</p><h1 class="display">An archive<br> <em>of worlds.</em></h1><p class="lead">Explore the architecture of an imagined universe. Canon articles remain under editorial review; individual entries are not yet available on the public site.</p>
  <div class="act-row"><a class="btn" href="#wiki-directory">Browse subjects <span class="arrow" aria-hidden="true">↓</span></a><a class="btn outline" href="/original-works/transcosmic">Enter the universe <span class="arrow" aria-hidden="true">→</span></a></div></div></div></div>
<div class="wrap wiki-public-content">
<nav class="wiki-section-nav" aria-label="Encyclopedia sections"><a href="#wiki-directory">Subject directory</a><a href="#wiki-editorial">Editorial policy</a><a href="#wiki-reading">Start reading</a></nav>
<div class="wiki-shell">
  <section id="wiki-directory" aria-labelledby="wiki-directory-title" class="wiki-directory" tabindex="-1"><p class="eyebrow">01 / Classification</p><h2 id="wiki-directory-title">Explore by subject.</h2><p class="wiki-note">Seven reference categories. These descriptions explain the directory structure, not released canon articles.</p>
  <nav class="wiki-subject-nav" aria-label="Jump to encyclopedia subject"><a href="#wiki-worlds">Worlds</a><a href="#wiki-people">People</a><a href="#wiki-places">Places</a><a href="#wiki-infrastructure">Infrastructure</a><a href="#wiki-institutions">Institutions</a><a href="#wiki-science">Science</a><a href="#wiki-history">History</a></nav>
  <div class="wiki-topic-grid">
  <section id="wiki-worlds" class="wiki-topic" style="--topic:#87bfff" aria-labelledby="wiki-worlds-title" tabindex="-1"><span class="wiki-topic-index">01 / Subject</span><h3 id="wiki-worlds-title">Worlds</h3><p>Planetary settings, environments and their societies.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  <section id="wiki-people" class="wiki-topic" style="--topic:#e7b777" aria-labelledby="wiki-people-title" tabindex="-1"><span class="wiki-topic-index">02 / Subject</span><h3 id="wiki-people-title">People</h3><p>Characters, their lives and their relationships.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  <section id="wiki-places" class="wiki-topic" style="--topic:#80d6c4" aria-labelledby="wiki-places-title" tabindex="-1"><span class="wiki-topic-index">03 / Subject</span><h3 id="wiki-places-title">Places</h3><p>Communities, landscapes and built environments.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  <section id="wiki-infrastructure" class="wiki-topic" style="--topic:#c3adf9" aria-labelledby="wiki-infrastructure-title" tabindex="-1"><span class="wiki-topic-index">04 / Subject</span><h3 id="wiki-infrastructure-title">Infrastructure</h3><p>Transport, engineering and the systems of everyday life.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  <section id="wiki-institutions" class="wiki-topic" style="--topic:#f0a5b1" aria-labelledby="wiki-institutions-title" tabindex="-1"><span class="wiki-topic-index">05 / Subject</span><h3 id="wiki-institutions-title">Institutions</h3><p>Organizations, civic structures and shared responsibilities.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  <section id="wiki-science" class="wiki-topic" style="--topic:#88d9ed" aria-labelledby="wiki-science-title" tabindex="-1"><span class="wiki-topic-index">06 / Subject</span><h3 id="wiki-science-title">Science</h3><p>Scientific concepts and their role within the fiction.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  <section id="wiki-history" class="wiki-topic" style="--topic:#d5c69c" aria-labelledby="wiki-history-title" tabindex="-1"><span class="wiki-topic-index">07 / Subject</span><h3 id="wiki-history-title">History</h3><p>Historical periods and events, within the reader's spoiler boundary.</p><span class="wiki-topic-state">Articles pending editorial clearance</span></section>
  </div><a class="wiki-back" href="#wiki-directory">Back to subject directory ↑</a></section>
<aside id="wiki-editorial" class="wiki-editorial" aria-labelledby="wiki-editorial-title" tabindex="-1"><p class="eyebrow">02 / Editorial policy</p><h2 id="wiki-editorial-title">Accuracy before volume.</h2><span class="status">Articles not yet published</span><p>Reader material will be free to access after editorial clearance. The archive will respect authorial rights, established canon and story spoilers.</p><details class="wiki-disclosure"><summary>How the archive is curated</summary><p>New articles require reconciliation with the story's established source material and approval for reader access. Unreleased plot material and private editorial records stay outside this public site.</p></details><details class="wiki-disclosure"><summary>Access and rights</summary><p>Reading the public reference library will not require buying a book. Free access does not transfer copyright or imply permission to republish original work.</p></details></aside>
  </div>
<section id="wiki-reading" class="wiki-reading" aria-labelledby="wiki-reading-title" tabindex="-1"><p class="eyebrow">03 / Start reading</p><h2 id="wiki-reading-title">Begin with the story.</h2><p class="wiki-note">These existing public pages are available while the reference articles are being reviewed.</p>
  <div class="wiki-reading-grid"><a href="/original-works/reply"><span>01 / The novel</span><strong>REPLY</strong><span>Book one and edition status →</span></a><a href="/original-works/transcosmic"><span>02 / The setting</span><strong>The Transcosmic</strong><span>Introduction to the universe →</span></a><a href="/original-works/journal"><span>03 / The process</span><strong>Studio journal</strong><span>Editorial direction →</span></a></div></section>
  </div></section>`,
  journal: String.raw`<section class="page active" data-page="journal" aria-label="Studio journal">
  <div class="inner-hero">
  <div class="wrap">${breadcrumb(["Journal"])}<p class="eyebrow">04 / Inside the studio</p><h1 class="display">The work<br> <em>behind the worlds.</em></h1><p class="lead">A place for craft notes, research, revision and design decisions—not a feed of invented activity.</p></div></div>
  <div class="wrap">
  <div class="journal-card"><span class="eyebrow">Editorial direction / November 2026</span><h2>Returning to The Transcosmic.</h2><p>This proposed journal treatment shows the voice and layout for future entries. REPLY remains in author revision, and public notes will be published only when the writing and rights are approved.</p>
  <div class="status">Design sample · not a published journal entry</div></div></div></section>`,
  about: String.raw`<section class="page active" data-page="about" aria-label="About Anevum">
  <div class="inner-hero">
  <div class="wrap">${breadcrumb(["Studio"])}<p class="eyebrow">05 / Independent studio</p><h1 class="display">Made for<br> <em>the long horizon.</em></h1><p class="lead">Anevum develops original works and the experiences that grow from them.</p></div></div>
  <div class="wrap">
  <div class="about-content">
  <div><h2 class="editorial-title">A home for stories that <em>reward a closer look.</em></h2>
  <div class="about-meta">
  <div><span>Studio</span><span>Anevum</span></div>
  <div><span>First work</span><span>REPLY</span></div>
  <div><span>Original universe</span><span>The Transcosmic</span></div></div></div>
  <div><p>Built around authorship, imagination and craftsmanship, Anevum brings fictional worlds into focus through literature, thoughtful design and a developing reference archive.</p><p>The site distinguishes what is published, what is being revised, and what remains under editorial review. It does not present unfinished work as released.</p>
  <div class="act-row"><a class="btn" href="/original-works/works">Explore the works <span class="arrow">→</span></a></div></div></div></div></section>`
};
