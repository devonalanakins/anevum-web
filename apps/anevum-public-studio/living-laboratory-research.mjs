/**
 * ANEVUM.WEB.RESEARCH.2026-11-12.001 — review-only research directions.
 * Every entry states an open question; public links are context, not evidence
 * of validated findings. No private content, client JS, or fabricated status.
 */

const BASE="/original-works";
const AREAS=Object.freeze([
 {id:"generation",index:"01",name:"Generative systems",art:"research-generation-v1.webp",eyebrow:"Emergence & rules",summary:"What kinds of structure can emerge from simple computational rules?",question:"When does a system produce useful complexity rather than decorative randomness?",evidence:"Exploratory direction. No public study or validated finding is claimed.",links:[]},
 {id:"representation",index:"02",name:"Representation & computation",art:"research-computation-v1.webp",eyebrow:"Language & information",summary:"How might a representation change what it costs to describe, store or compute something?",question:"What can be measured independently, and what information would a reversible representation need to preserve?",evidence:"Related source repositories are early work, not evidence of a proven compression or programming result.",links:[{name:"INVARIANT source",href:"https://github.com/devonalanakins/invariant"},{name:"Rhen source",href:"https://github.com/devonalanakins/rhen"}]},
 {id:"interaction",index:"03",name:"Interactive worlds",art:"research-worlds-v1.webp",eyebrow:"Interface & behavior",summary:"How should an environment reveal its rules through interaction rather than explanation?",question:"Can a new visitor understand the first meaningful action without guidance?",evidence:"Brandle is a related public source project. No measured usability or user-study result is claimed.",links:[{name:"Brandle source",href:"https://github.com/devonalanakins/brandle"}]},
 {id:"imagination",index:"04",name:"Speculative imagination",art:"research-imagination-v1.webp",eyebrow:"Worldbuilding & fiction",summary:"How do invented worlds help us explore unfamiliar assumptions?",question:"What makes an imagined system internally coherent and worth revisiting?",evidence:"Original Works is preserved editorial material, not scientific evidence or a scheduled new release.",links:[{name:"Explore Original Works",href:"/original-works/archive"}]}
]);
function card(p){
 const links=p.links.length?'<ul class="lab-res-detail-links">'+p.links.map(x=>'<li><a href="'+x.href+'">'+x.name+' <span aria-hidden="true">↗</span></a></li>').join("")+'</ul>':"";
 return '<article class="lab-res-card" id="research-'+p.id+'" aria-labelledby="research-title-'+p.id+'">'+
 '<div class="lab-res-media"><img src="'+BASE+'/assets/'+p.art+'" alt="" loading="lazy" width="560" height="360"><span class="lab-res-card-number">'+p.index+' / RESEARCH DIRECTION</span></div>'+
 '<div class="lab-res-card-copy"><span class="lab-res-card-label">'+p.eyebrow+'</span><h3 id="research-title-'+p.id+'">'+p.name+'</h3><p>'+p.summary+'</p>'+
 '<details class="lab-res-details"><summary>Open questions &amp; sources</summary><div class="lab-res-detail-copy"><strong>Question</strong><p>'+p.question+'</p><strong>Evidence status</strong><p>'+p.evidence+'</p>'+links+'</div></details></div></article>';
}
export function renderLaboratoryResearch(){
 const navExperiments=BASE+"/experiments";
 const hero='<section class="lab-res-hero" aria-labelledby="research-heading"><div class="lab-wrap lab-res-hero-inner"><nav class="lab-res-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Research</span></nav><h1 id="research-heading" class="lab-res-heading">Research</h1><p class="lab-res-hero-lead">Questions before claims. Experiments before conclusions.</p></div></section>';
 const index='<nav class="lab-res-index" aria-label="Explore research directions">'+AREAS.map(p=>'<a href="#research-'+p.id+'">'+p.name+'</a>').join("")+'</nav>';
 return hero+'<div class="lab-wrap lab-res-main"><section aria-labelledby="directions-heading"><div class="lab-res-preface"><h2 id="directions-heading">Directions worth exploring</h2><p>This is a living index of questions, not a bibliography of completed studies. An available source repository is not a published or validated scientific result.</p></div>'+index+'<div class="lab-res-grid">'+AREAS.map(card).join("")+'</div></section>'+
 '<section class="lab-res-policy" id="evidence" aria-labelledby="evidence-heading"><h2 id="evidence-heading">The evidence standard</h2><div><p>Questions, prototypes, measurements and conclusions are different stages. ANEVUM will not label an idea a discovery, or repository activity a reproducible study.</p><p>Source pointers appear in individual directions when a public artifact exists. For tangible software, visit the <a href="'+navExperiments+'">Experiments directory</a>. Earlier creative material remains in <a href="/original-works/archive">Original Works</a>.</p></div></section></div>';
}
