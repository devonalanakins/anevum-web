export const studioStyles = String.raw`
:root {
  color-scheme:dark;
  --canvas:#080b10;--surface:#121b24;--raised:#18222b;--text:#f2eee5;
  --muted:#aebbc6;--accent:#d5bc8c;--on-accent:#080b10;--border:#46535e;
  --focus:#b9e4ff;--danger:#f1a19a;--success:#96d4b5;
  --gutter:48px;--gap:20px;--small:8px;--control:12px;--card:16px;--sheet:24px;
  --display:Georgia,"Times New Roman",serif;
  --ui:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --mono:ui-monospace,"SFMono-Regular",Consolas,monospace;
  --motion:220ms cubic-bezier(.2,.8,.2,1);
  --line:color-mix(in srgb,var(--border) 74%,transparent);
  --art-text:#f2eee5;--art-muted:#d9e0e5;--art-gold:#e6cba0;--art-focus:#b9e4ff;
}
:root[data-theme="light"] {
  color-scheme:light;--canvas:#f6f3ed;--surface:#fff;--raised:#e8e2d3;--text:#17232b;
  --muted:#4d5960;--accent:#70552a;--on-accent:#fff;--border:#737e82;
  --focus:#154f82;--danger:#8a2e29;--success:#205d45;
}
:root[data-theme="parchment"] {
  color-scheme:light;--canvas:#f1e9d9;--surface:#f8f0e2;--raised:#e8dcc7;--text:#30291f;
  --muted:#5c5244;--accent:#76522d;--on-accent:#fff;--border:#8a7b64;
  --focus:#174f77;--danger:#8a2e29;--success:#205d45;
}
:root[data-theme="severance"] {
  --canvas:#0d0d10;--surface:#18191f;--raised:#242126;--text:#f0e9e3;
  --muted:#beb4b0;--accent:#e39183;--on-accent:#140e0e;--border:#655251;
  --focus:#b9e4ff;--danger:#f1a19a;--success:#96d4b5;
}
*,*::before,*::after{box-sizing:border-box}
html{background:var(--canvas);scroll-padding-top:6rem}
body{margin:0;background:var(--canvas);color:var(--text);font:1rem/1.6 var(--ui);overflow-wrap:anywhere}
[hidden]{display:none!important}
a{color:inherit;text-decoration:none}
a,button,summary,input,select{-webkit-tap-highlight-color:transparent}
button,select,input{font:inherit;color:inherit}
:where(a,button,summary,input,select,[tabindex]):focus-visible{outline:2px solid var(--focus);outline-offset:3px}
::selection{background:var(--accent);color:var(--on-accent)}
img{display:block;max-width:100%;height:auto}
figure,p,dl,dd{margin:0}
h1,h2,h3{font:normal 1em/1.12 var(--display);letter-spacing:-.034em;margin:0;text-wrap:balance}
h1{font-size:clamp(2.5rem,6vw,5.75rem)}
h2{font-size:clamp(1.55rem,3vw,2.65rem)}
h3{font-size:clamp(1.3rem,2.2vw,1.85rem)}
em{font-weight:inherit;color:var(--accent)}
main{min-height:55vh}
main :where(section,article,figure)[id]{scroll-margin-block:20px}
.wrap,.lab-wrap{width:min(1440px,calc(100% - var(--gutter)*2));margin-inline:auto}
.lead{max-width:56ch;margin-top:18px;font-size:clamp(1.03rem,1.1vw,1.19rem);color:var(--muted);line-height:1.65}
.eyebrow,.micro,.lab-micro,.lab-exp-kind,.lab-arc-label,.lab-res-card-label,.lab-card-number {
  color:var(--accent);font:600 .75rem/1.55 var(--mono);letter-spacing:.11em;text-transform:uppercase
}
.eyebrow{margin-bottom:14px}
.act-row,.lab-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:24px}
.btn,.journey-next,.journey-prev,.reply-text-link,.reply-universe-link,.text-link,.lab-view-link,.wiki-back {
  display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px
}
.btn,.journey-next {
  border:1px solid var(--border);border-radius:var(--control);padding:10px 17px;
  background:var(--surface);font-weight:650;font-size:.9rem;line-height:1.35;
  transition:border-color var(--motion),background-color var(--motion),transform var(--motion)
}
.btn.primary,.journey-next{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.btn:hover,.journey-next:hover{border-color:var(--accent);transform:translateY(-2px)}
.btn:active,.journey-next:active,.studio-tile:active{transform:scale(.985)}
.text-link,.lab-view-link,.reply-text-link,.reply-universe-link,.wiki-back,.journey-prev {
  width:fit-content;color:var(--accent);text-decoration:underline;text-underline-offset:4px
}
.text-link:hover,.lab-view-link:hover,.reply-text-link:hover,.reply-universe-link:hover,.wiki-back:hover,.journey-prev:hover{text-decoration:underline}
.arrow{flex:none;font:1.15em/1 var(--ui);transition:transform var(--motion)}
a:hover .arrow{transform:translateX(3px)}
.status,.edition,.wiki-topic-state {
  display:inline-flex;width:fit-content;padding:5px 9px;border-radius:var(--small);
  border:1px solid var(--border);background:var(--surface);color:var(--accent);font-size:.82rem;line-height:1.45
}

/* Shared shell */
.lab-skip{position:fixed;top:-120px;left:16px;z-index:50;padding:12px 18px;background:var(--accent);color:var(--on-accent);border-radius:var(--small)}
.lab-skip:focus{top:12px}
.lab-header{position:relative;z-index:10;border-bottom:1px solid var(--line);background:var(--canvas)}
.studio-toolbar{min-height:68px;display:flex;justify-content:space-between;align-items:center;gap:18px}
.studio-brand{display:inline-flex;flex:none;align-items:center;gap:10px;min-height:46px;color:var(--text)}
.studio-brand svg{width:34px;height:34px}
.studio-brand span,.footer-wordmark{font:1.14rem/1 var(--display);letter-spacing:.28em}
.lab-nav,.studio-tools{display:flex;align-items:center;gap:3px}
.lab-nav{padding:3px;border:1px solid var(--line);border-radius:var(--control);background:var(--surface)}
:is(.lab-nav,.lab-mobile nav,.footer-grid nav) a,.studio-search-link,.lab-mobile summary {
  display:flex;align-items:center;min-height:44px;padding:7px 11px;border-radius:var(--small);
  font-size:.87rem;color:var(--muted);transition:background-color var(--motion),color var(--motion)
}
:is(.lab-nav,.lab-mobile nav,.footer-grid nav) a:hover,.studio-search-link:hover,.lab-mobile summary:hover{background:var(--raised);color:var(--text)}
:is(.lab-nav,.lab-mobile nav,.footer-grid nav,.studio-tools) a[aria-current] {
  background:var(--raised);color:var(--text);box-shadow:inset 0 -2px var(--accent)
}
.studio-search-link{gap:9px}
.studio-search-link span{position:relative;width:12px;height:12px;border:1.5px solid currentColor;border-radius:50%;margin-right:3px}
.studio-search-link span::after{content:"";position:absolute;inset:auto -4px -2px auto;width:5px;border-top:1.5px solid;transform:rotate(45deg)}
.lab-mobile{display:none}
.lab-mobile summary{cursor:pointer;list-style:none}
.lab-mobile summary::-webkit-details-marker{display:none}
.lab-mobile summary::after{content:"";width:14px;height:8px;margin-left:8px;border-block:1px solid}
.lab-mobile[open] summary{background:var(--raised);color:var(--text)}
.lab-mobile nav {
  position:absolute;inset:calc(100% + 7px) var(--gutter) auto auto;
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;
  width:min(365px,calc(100vw - 2 * var(--gutter)));max-height:calc(100dvh - 86px);
  overflow:auto;padding:10px;background:var(--surface);border:1px solid var(--border);
  border-radius:var(--sheet);box-shadow:0 18px 60px #0005
}
.lab-footer{margin-top:clamp(36px,6vw,88px);border-top:1px solid var(--line);background:var(--surface)}
.footer-grid{display:grid;grid-template-columns:minmax(160px,1fr) minmax(0,2fr) minmax(115px,1fr);gap:22px;padding-block:32px}
.footer-grid>div p,.footer-status{color:var(--muted);font-size:.88rem;margin-top:12px}
.footer-grid>div p a,.footer-tools>a{text-decoration:underline;text-underline-offset:4px}
.footer-grid nav{display:flex;flex-wrap:wrap;align-content:start}
.footer-tools{display:grid;align-content:start;justify-items:start;gap:10px}
.footer-tools a{min-height:44px;display:inline-flex;align-items:center}
.footer-status{grid-column:1/-1;border-top:1px solid var(--line);padding-top:16px}
.appearance{display:grid;gap:4px;color:var(--muted);font-size:.85rem}
select,input[type="search"]{background:var(--canvas);border:1px solid var(--border);border-radius:var(--control);min-height:44px;padding:8px 12px}

/* Cinematic entry and editorial cards */
.lab-hero,.home-hero,.inner-hero,.wiki-hero,.lab-arc-hero,.lab-exp-hero,.lab-res-hero {
  position:relative;isolation:isolate;background:var(--surface);border-bottom:1px solid var(--line)
}
.lab-hero,.image-hero,.home-hero,.wiki-hero,.lab-arc-hero,.lab-exp-hero,.lab-res-hero,[data-page="transcosmic"]>.inner-hero {
  color-scheme:dark;color:var(--art-text);--muted:var(--art-muted);--accent:var(--art-gold);
  --on-accent:#080b10;--surface:#121b24;--raised:#18222b;--border:#79818b;--focus:var(--art-focus)
}
.lab-hero{display:grid;align-items:center;min-height:clamp(472px,37vw,700px);background:#0b1018}
.hero-art,.hero-art img{position:absolute;inset:0;width:100%;height:100%}
.hero-art{z-index:-3}
.hero-art img{object-fit:cover;object-position:center 54%}
.lab-hero::after,.image-hero::after,.home-hero::after,.wiki-hero::after,
.lab-arc-hero::after,.lab-exp-hero::after,.lab-res-hero::after,[data-page="transcosmic"]>.inner-hero::after {
  content:"";pointer-events:none;position:absolute;inset:0;z-index:-1;
  background:linear-gradient(90deg,#080b10f7 0%,#080b10e8 29%,#080b107d 55%,transparent 83%),
             linear-gradient(0deg,#080b10e8 0%,transparent 52%)
}
.hero-grid {
  position:absolute;inset:0;z-index:-2;pointer-events:none;
  background:repeating-radial-gradient(circle at 74% 43%,transparent 0 77px,#e3c89626 78px,#e3c89626 79px,transparent 80px 115px);
  mask-image:linear-gradient(90deg,transparent 34%,black)
}
.lab-hero-copy{position:relative;padding-block:58px 72px}
.lab-hero h1{max-width:12ch;line-height:.98;letter-spacing:-.066em;text-shadow:0 2px 20px #0007}
.lab-hero h1 em{display:block;color:#efddbb}
.lab-hero .lead{max-width:41ch}
.art-note{position:absolute;right:var(--gutter);bottom:9px;min-height:44px;display:inline-flex;align-items:center;gap:5px;color:var(--art-muted);font-size:.78rem}
.art-note:hover{text-decoration:underline}
.feature-section,.studio-section,.lab-section{padding-top:clamp(26px,4.6vw,60px)}
.feature-section{padding-top:clamp(23px,3vw,42px)}
.section-top,.lab-row-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.pillar-grid,.studio-grid,.lab-grid,.lab-access-grid,.intro-grid,.chapter-list,.wiki-topic-grid,.wiki-reading-grid,.lab-arc-highlights,.lab-res-grid,.lab-exp-grid {
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)
}
.pillar-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.studio-grid.two,.lab-access-grid,.lab-arc-highlights,.lab-res-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.studio-tile,.studio-panel,.featured-work,.lab-card,.lab-access-grid>div,.lab-theme,.lab-archive,.feature,.chapter,.glow-panel,.journal-card,.wiki-topic,.wiki-editorial,.wiki-reading-grid a,
.lab-arc-feature,.lab-res-card,.lab-exp-card {
  min-width:0;border:1px solid var(--line);border-radius:var(--card);background:var(--surface)
}
.studio-tile {
  display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:clamp(100px,10vw,155px) auto;
  align-items:center;position:relative;transition:transform var(--motion),border-color var(--motion),background-color var(--motion)
}
.studio-tile:hover,.feature:hover,.lab-card:hover,.lab-arc-feature:hover,.lab-exp-card:hover{transform:translateY(-3px);border-color:var(--accent)}
.studio-tile picture,.tile-geometry{grid-column:1/-1;height:100%;min-width:0;border-radius:calc(var(--card) - 1px) calc(var(--card) - 1px) 0 0;overflow:hidden}
.studio-tile img,.gallery-card img{width:100%;height:100%;object-fit:cover}
.studio-tile .arrow{margin-right:16px;color:var(--accent)}
.tile-copy{display:grid;gap:4px;padding:12px 13px 14px 16px;min-width:0}
.tile-copy strong{font:normal clamp(1.15rem,1.75vw,1.65rem)/1.12 var(--display)}
.tile-copy>span{color:var(--muted);font-size:.85rem}
.tile-geometry{background:radial-gradient(ellipse at 62% 43%,#9d6758 0%,#2b1c23 25%,#14171e 65%);opacity:.85}
.featured-work{display:grid;grid-template-columns:minmax(160px,.48fr) minmax(0,1fr);align-items:center;gap:clamp(22px,6vw,94px);padding:clamp(22px,5vw,60px);margin-top:clamp(32px,6vw,80px)}
.featured-work>div:last-child{max-width:60ch}
.featured-work h2{font-size:clamp(3rem,7vw,6.75rem);line-height:.95}
.featured-work p:not(.eyebrow){margin-top:12px;color:var(--muted)}
.featured-work .btn{margin-top:20px}
.featured-cover,.book-3d {
  display:grid;align-content:space-between;justify-items:center;gap:14px;
  width:min(100%,280px);aspect-ratio:3/4;margin-inline:auto;padding:20px 12px;
  color:#f2e3c9;background:radial-gradient(ellipse at 55% 56%,#385468,transparent 54%),linear-gradient(135deg,#1d313d,#0f1721 70%);
  border:1px solid #816f51;border-left:5px solid #5d5140;border-radius:4px var(--small) var(--small) 4px;
  box-shadow:0 15px 40px #0005;text-align:center
}
.featured-cover span,.book-3d span{font:600 .68rem/1.35 var(--mono);letter-spacing:.11em;text-transform:uppercase}
.featured-cover strong,.book-3d strong{font:normal clamp(1.9rem,6vw,3.8rem)/1 var(--display);letter-spacing:.12em}
.book-side,.reply-art-orbit,.reply-signal-code,.hero-counter,.hero-rail,.hero-aside,.orbital-symbol,.reply-universe-index,.number{display:none}
.studio-panel,.lab-access-grid>div,.feature,.chapter,.glow-panel,.journal-card,.wiki-topic,.wiki-editorial{padding:clamp(18px,3.5vw,32px)}
.studio-panel :is(p,h3)+:is(p,a),.lab-access-grid h3+p,.feature h2+p,.chapter h2+p,.journal-card h2+p{margin-top:12px}
.studio-panel p,.lab-access-grid h3+p,.feature p,.chapter p,.journal-card p,.fineprint{color:var(--muted)}
.lab-access-grid{margin-top:14px}
.lab-access-note,.lab-research-note{font-size:.86rem;color:var(--muted);margin-top:14px}
.lab-card,.lab-arc-feature,.lab-exp-card{
  position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:end;
  gap:8px;min-height:240px;padding:22px;overflow:hidden;transition:transform var(--motion),border-color var(--motion);
  --accent:var(--art-gold);--muted:var(--art-muted);--focus:var(--art-focus);color:var(--art-text);background:#121b24
}
.lab-card::before,.lab-arc-feature::before,.lab-exp-card::before {
  content:"";position:absolute;inset:0;z-index:-1;
  background:linear-gradient(0deg,#080b10fa 0%,#080b10df 36%,#080b106c 79%),var(--art) center/cover no-repeat
}
.lab-card:nth-child(1){--art:url('/original-works/assets/rhen-generative-v1.webp')}
.lab-card:nth-child(2){--art:url('/original-works/assets/brandle-interactive-v1.webp')}
.lab-card:nth-child(3){--art:url('/original-works/assets/original-worlds-v1.webp')}
.lab-card p,.lab-arc-feature p,.lab-exp-card p{color:var(--art-muted);font-size:.93rem}
.lab-card-bottom,.lab-exp-go{display:flex;justify-content:space-between;gap:10px;color:var(--art-gold);font-size:.85rem}
.lab-lower{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:var(--gap);align-items:start}
.lab-theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.lab-theme{overflow:hidden}
.lab-theme img{width:100%;object-fit:cover}
.lab-theme h3{font:650 .92rem/1.2 var(--ui);margin:10px 12px 6px}
.lab-theme p{font-size:.84rem;margin:0 12px 12px;color:var(--muted)}
.lab-archive{margin-top:clamp(26px,4.6vw,60px);padding:20px}
.lab-archive p{margin-block:10px}
.lab-archive-visual{height:105px;border-radius:var(--small);background:url('/original-works/assets/lab-archive-v1.webp') center/cover}
#about .lab-intro{line-height:1.75;color:var(--muted)}

/* Public editorial destinations and preserved deep links */
:is(.inner-hero,.home-hero,.wiki-hero,.lab-arc-hero,.lab-exp-hero,.lab-res-hero)>.wrap,
:is(.lab-arc-hero,.lab-exp-hero,.lab-res-hero)>.lab-wrap,
.wiki-hero-inner {padding-block:clamp(30px,6vw,80px)}
.inner-hero .display,.wiki-hero .display,.lab-arc-heading,.lab-res-heading,.lab-exp-hero h1{font-size:clamp(2.5rem,6vw,4.75rem)}
.inner-hero .display br,.wiki-hero .display br{display:none}

.image-hero,.home-hero,.wiki-hero,.lab-arc-hero,.lab-exp-hero,.lab-res-hero,[data-page="transcosmic"]>.inner-hero{background:#101923}
.crumbs,.lab-arc-breadcrumb,.lab-exp-crumb,.lab-res-breadcrumb {
  display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;color:var(--muted);font-size:.85rem
}
:is(.crumbs,.lab-arc-breadcrumb,.lab-exp-crumb,.lab-res-breadcrumb) a{min-height:44px;display:inline-flex;align-items:center;text-decoration:underline;text-underline-offset:4px}
.home-hero{background:url('/original-works/assets/lab-hero-v1.webp') center 47%/cover}
.home-hero .hero-content{padding-block:clamp(50px,8vw,112px)}
.home-hero .display{max-width:14ch}
.hero-bottom,.orbit-art,.wiki-signal,.reply-signal,.wiki-topic-index,.reply-edition-dot{display:none}
.intro-grid,.chapter-list,.journal-card,.works-feature,.about-content,.reply-dossier,.wiki-public-content{margin-block:clamp(26px,4.5vw,62px)}
.feature{display:grid;gap:8px;transition:transform var(--motion),border-color var(--motion)}
.explore{color:var(--accent);font-size:.88rem}
.interstitial{padding:24px 0}
.interstitial h2{margin-bottom:12px}
.interstitial p{max-width:68ch;color:var(--muted)}
.works-feature,.about-content,.reply-dossier,.reply-hero-grid,.wiki-shell,.lab-arc-intro,.lab-res-preface,.lab-res-policy,.lab-arc-note,.severance-content {
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);align-items:start;gap:clamp(20px,4vw,56px)
}
.works-feature,.reply-dossier{border:1px solid var(--line);border-radius:var(--sheet);padding:clamp(20px,4vw,45px);background:var(--surface)}
.works-feature:hover{border-color:var(--accent)}
.book-scene,.reply-art-stage{border-radius:var(--card);background:radial-gradient(ellipse,#314352,#111a23 60%);padding:30px}
.book-3d{aspect-ratio:3/4;max-width:190px}
.book-description,.reply-editorial{display:grid;gap:12px;align-content:start}
.book-description>p,.reply-summary,.about-content p,.reply-universe p{max-width:68ch;color:var(--muted);line-height:1.75}
.reply-hero-grid{grid-template-columns:minmax(0,1fr)}
.reply-quick-nav,.wiki-section-nav,.wiki-subject-nav,.lab-exp-filters,.lab-res-index {
  display:flex;flex-wrap:wrap;gap:8px;margin-block:18px
}
:is(.reply-quick-nav,.wiki-section-nav,.wiki-subject-nav,.lab-exp-filters,.lab-res-index) a {
  display:inline-flex;gap:8px;align-items:center;min-height:44px;padding:7px 12px;
  border:1px solid var(--border);border-radius:var(--control);background:var(--surface);font-size:.87rem
}
:is(.reply-quick-nav,.wiki-section-nav,.wiki-subject-nav,.lab-exp-filters,.lab-res-index) a:hover{background:var(--raised)}
.lab-exp-filter[aria-current]{box-shadow:inset 0 -2px var(--accent);color:var(--accent);font-weight:700}
.reply-facts,.about-meta{display:grid;gap:8px;margin-block:8px}
.reply-facts div,.about-meta div{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;border-top:1px solid var(--line);padding-top:8px}
.reply-facts dt,.about-meta div>span:first-child{color:var(--muted)}
.reply-edition-panel,.reply-universe{background:var(--raised);border-radius:var(--card);padding:clamp(16px,3vw,30px)}
.reply-edition-panel p,.reply-universe p{margin-top:10px}
.reply-edition-label,.reply-byline{font-size:.88rem;color:var(--accent)}
.reply-art figcaption,.fineprint{margin-top:10px;color:var(--muted);font-size:.85rem}
.reply-editorial-actions{display:flex;flex-wrap:wrap;gap:12px}
.reply-universe{padding-block:28px}
.reply-universe-link{margin-top:8px}
.subline{display:flex;justify-content:space-between;gap:10px;margin-top:24px}
.subline+.works-feature{margin-top:12px}
.chapter-list{grid-template-columns:repeat(3,minmax(0,1fr))}
.chapter-no{color:var(--accent);font-size:.78rem}
.chapter h2{margin-top:6px}
[data-page="transcosmic"]>.inner-hero,.wiki-hero {background:url('/original-works/assets/original-worlds-v1.webp') center 43%/cover}
.glow-panel{margin-block:20px}
.journal-card{max-width:74ch;margin-inline:auto}
.journal-card .status{margin-top:18px}
.about-content p+p{margin-top:12px}
.wiki-shell{grid-template-columns:minmax(0,2fr) minmax(235px,1fr);gap:20px}
.wiki-topic-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.wiki-topic p,.wiki-editorial p,.wiki-note{margin-block:10px;color:var(--muted)}
.wiki-topic:target,.wiki-editorial:target{outline:2px solid var(--focus);outline-offset:3px}
.wiki-disclosure,.lab-res-details{border-top:1px solid var(--line);margin-top:10px}
.wiki-disclosure summary,.lab-res-details summary{cursor:pointer;min-height:44px;padding:9px 0;color:var(--accent)}
.wiki-reading{padding-top:24px}
.wiki-reading-grid a{display:grid;gap:5px;padding:16px}
.wiki-reading-grid a strong{font:1.5rem/1.2 var(--display)}
.wiki-reading-grid a span{font-size:.87rem;color:var(--muted)}
.journey{margin-top:clamp(35px,6vw,78px);padding-block:24px;border-block:1px solid var(--line);background:var(--surface)}
.journey-inner{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:center;gap:20px}
.journey p:not(.eyebrow){margin-top:8px;color:var(--muted)}
.journey-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:end}
.journey-meter{grid-column:1/-1;display:flex;gap:5px}
.journey-meter span{width:25px;height:3px;background:var(--border);border-radius:2px}
.journey-meter .past{background:var(--muted)}
.journey-meter .now{height:5px;background:var(--accent)}

/* Archive, research, experiments and new studio directories */
.lab-arc-hero,.lab-res-hero,.lab-exp-hero{background:center 52%/cover url('/original-works/assets/lab-hero-v1.webp')}
.lab-arc-hero{background-image:url('/original-works/assets/lab-archive-v1.webp')}
:is(.lab-arc-hero,.lab-res-hero,.lab-exp-hero) p{max-width:66ch;margin-top:12px;color:var(--art-muted)}
.lab-arc-main,.lab-res-main,.lab-exp-main{padding-block:clamp(22px,4vw,58px) 0}
.lab-arc-intro,.lab-res-preface,.lab-res-policy,.lab-arc-note{margin-bottom:24px}
.lab-arc-highlights,.lab-res-grid{margin-block:22px 35px}
.lab-arc-section-head,.lab-exp-summary{display:flex;justify-content:space-between;flex-wrap:wrap;align-items:baseline;gap:12px}
.lab-arc-section-head p,.lab-exp-summary p,.lab-arc-entry-copy,.lab-exp-disclaimer,.lab-res-preface p{color:var(--muted)}
.lab-arc-list,.search-results{list-style:none;margin:14px 0 26px;padding:0;border-block:1px solid var(--line)}
.lab-arc-list li+li,.search-results li+li{border-top:1px solid var(--line)}
.lab-arc-entry,.search-results a{display:grid;grid-template-columns:auto minmax(0,.7fr) minmax(0,1.4fr) auto;gap:14px;align-items:center;padding:12px 8px;min-height:52px}
.lab-arc-entry:hover,.search-results a:hover,.wiki-reading-grid a:hover{background:var(--raised)}
.lab-arc-entry-copy strong,.search-results a strong{display:block;color:var(--text)}
.lab-arc-number,.lab-arc-entry-arrow,.lab-exp-count,.lab-arc-link{color:var(--accent)}
.lab-arc-feature .lab-arc-link{color:var(--art-gold)}
.lab-res-card{overflow:hidden}
.lab-res-media{position:relative}
.lab-res-media img{width:100%;height:clamp(110px,17vw,200px);object-fit:cover}
.lab-res-card-number{position:absolute;top:12px;left:12px;background:#080b10;color:#f2eee5;padding:4px 8px;border-radius:var(--small)}
.lab-res-card-copy{padding:clamp(16px,3vw,28px)}
.lab-res-card-copy p{margin-block:8px;color:var(--muted)}
.lab-res-detail-links a,.lab-res-policy a,.lab-exp-disclaimer a,.lab-arc-note a{text-decoration:underline;text-underline-offset:4px;color:var(--accent)}
.lab-exp-disclaimer{margin-top:20px}
.severance-content{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}
:root[data-theme="severance"] .inner-hero {background:radial-gradient(ellipse at 72% 60%,#532b2b,transparent 45%),linear-gradient(135deg,#111218,#21181b)}
.gallery-card{padding:0;overflow:hidden}
.gallery-card picture{display:block;aspect-ratio:16/10;overflow:hidden}
.gallery-card figcaption{padding:16px}
.gallery-card figcaption h2{font-size:1.65rem}
.art-dialog {
  position:fixed;width:min(92vw,1050px);max-height:90dvh;padding:12px;border:1px solid var(--border);
  border-radius:var(--sheet);background:var(--surface);color:var(--text);box-shadow:0 25px 80px #0009
}
.art-dialog::backdrop{background:#080b10d9}
.art-dialog-toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:4px 5px 12px}
.art-dialog img{width:100%;max-height:72dvh;object-fit:contain}
.art-dialog .btn{cursor:pointer}
body:has(.art-dialog[open]){overflow:hidden}
#studio-search{max-width:620px;display:grid;gap:6px;margin-bottom:24px}
.search-controls{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
.search-results a{grid-template-columns:minmax(0,1fr) auto}
.search-results a span>span{color:var(--muted)}

@media (max-width:1199px) {
  :root{--gutter:32px;--gap:16px}
  .lab-theme-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:899px) {
  :root{--gutter:24px}
  .lab-nav{display:none}.lab-mobile{display:block}
  .pillar-grid,.lab-grid,.intro-grid,.chapter-list,.lab-exp-grid,.gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .lab-lower{grid-template-columns:minmax(0,1fr)}
  .lab-archive{margin-top:0}
  .footer-grid{grid-template-columns:1fr 2fr}
  .wiki-shell{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:599px) {
  :root{--gutter:16px;--gap:12px}
  html{scroll-padding-top:1rem}
  .studio-toolbar{min-height:59px;gap:6px}
  .studio-brand{gap:6px}.studio-brand svg{width:26px;height:26px}.studio-brand span{font-size:.95rem;letter-spacing:.22em}
  .studio-tools{gap:2px}.studio-search-link,.lab-mobile summary{padding-inline:6px}
  .studio-search-link span{display:none}
  .lab-hero{min-height:0;align-items:end}
  .lab-hero .hero-art{height:min(95vw,350px)}
  .lab-hero .hero-art img{object-position:center 43%}
  .lab-hero::after{background:linear-gradient(0deg,#080b10 16%,#080b10f0 50%,#080b1055 78%,transparent)}
  .lab-hero-copy{padding-block:clamp(140px,41vw,245px) 46px}
  .lab-hero h1{font-size:clamp(2.5rem,11.4vw,4.1rem)}
  .lab-hero .lead{margin-top:12px}
  .lab-hero .act-row{margin-top:15px}
  .lab-hero .act-row .btn{font-size:.84rem;padding-inline:12px}
  .art-note{bottom:0}
  .pillar-grid,.studio-grid,.studio-grid.two,.lab-grid,.lab-access-grid,.intro-grid,.chapter-list,.wiki-reading-grid,.lab-arc-highlights,.lab-res-grid,.lab-exp-grid,
  .works-feature,.reply-dossier,.about-content,.lab-arc-intro,.lab-res-preface,.lab-res-policy,.lab-arc-note,.severance-content,.journey-inner,.featured-work,.footer-grid{
    grid-template-columns:minmax(0,1fr)
  }
  .pillar-grid .studio-tile{grid-template-columns:86px minmax(0,1fr) auto;grid-template-rows:auto;min-height:73px}
  .pillar-grid .studio-tile picture{grid-column:auto;border-radius:calc(var(--card) - 1px) 0 0 calc(var(--card) - 1px)}
  .pillar-grid .tile-copy{padding:8px 6px 8px 10px}
  .pillar-grid .studio-tile .arrow{margin-right:10px}
  .featured-cover{max-width:180px}
  .wiki-topic-grid{grid-template-columns:minmax(0,1fr)}
  .journey-actions{justify-content:start}
  .lab-arc-entry{grid-template-columns:auto minmax(0,1fr) auto;column-gap:9px;row-gap:5px}
  .lab-arc-entry-copy{grid-column:2;grid-row:2}
  .lab-arc-entry-arrow{grid-column:3;grid-row:1}
  .footer-grid{gap:16px}
}
@media (prefers-reduced-motion:reduce) {
  *,*::before,*::after{scroll-behavior:auto!important;animation:none!important;transition:none!important}
  :is(.btn,.studio-tile,.feature,.lab-card,.lab-exp-card,.lab-arc-feature,.journey-next):hover,.arrow{transform:none!important}
}
@media (forced-colors:active) {
  .hero-art,.hero-grid,.tile-geometry{visibility:hidden}
  .btn,.studio-tile,.lab-nav,.lab-mobile nav,.lab-mobile summary,.status,.wiki-topic,.lab-exp-filter{border:1px solid ButtonText}
  /* A persistent selection cue, separate from the keyboard focus outline. */
  :is(.lab-nav,.lab-mobile nav,.footer-grid nav,.studio-tools,.lab-exp-filters) a[aria-current]{text-decoration-line:underline;text-decoration-thickness:2px;text-underline-offset:.2em;font-weight:700}
}
`;
