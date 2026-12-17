const PATH="/original-works/experiments";
const FILTERS=[["all","All work"],["software","Software"],["interactive","Interactive"],["archive","Archive"]];
const PROJECTS=[
 {name:"Rhen language",group:"software",type:"Experimental software",description:"An exploratory programming language examining how software can be expressed and developed.",image:"rhen-generative-v1.webp",url:"https://github.com/devonalanakins/rhen",action:"View source repository"},
 {name:"Brandle",group:"interactive",type:"Interactive system",description:"A five-letter browser word game: an exercise in accessible interaction and interface design.",image:"brandle-interactive-v1.webp",url:"https://github.com/devonalanakins/brandle",action:"View source repository"},
 {name:"Original Works",group:"archive",type:"Preserved creative work",description:"An earlier fictional universe and editorial material preserved in ANEVUM's public archive.",image:"original-worlds-v1.webp",url:"/original-works/archive",action:"Visit the archive"}
];
function card(p){
 return '<a class="lab-exp-card" href="'+p.url+'" style="--art:url('+"'"+'/original-works/assets/'+p.image+"'"+')" aria-label="'+p.name+': '+p.action+'"><span class="lab-exp-kind">'+p.type+'</span><h2>'+p.name+'</h2><p>'+p.description+'</p><span class="lab-exp-go">'+p.action+' <span aria-hidden="true">→</span></span></a>';
}
export function renderLaboratoryExperiments(filter="all"){
 const active=FILTERS.some(f=>f[0]===filter)?filter:"all";
 const items=active==="all"?PROJECTS:PROJECTS.filter(x=>x.group===active);
 const label=FILTERS.find(x=>x[0]===active)[1];
 const nav=FILTERS.map(f=>'<a class="lab-exp-filter" href="'+PATH+(f[0]==="all"?"":"?theme="+f[0])+'"'+(f[0]===active?' aria-current="page"':"")+'>'+f[1]+'</a>').join("");
 const hero='<section class="lab-exp-hero" aria-labelledby="experiments-title"><div class="lab-wrap lab-exp-hero-inner"><nav class="lab-exp-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Experiments</span></nav><h1 id="experiments-title">Experiments</h1><p>Selected exploratory work across software, interactive systems and imagined worlds.</p></div></section>';
 return hero+'<section class="lab-wrap lab-exp-main" aria-label="Experiments collection"><div class="lab-exp-summary"><p>Real projects and preserved creative work. Entries appear only when there is a public project or archive to visit.</p><span class="lab-exp-count" role="status">'+items.length+' '+(items.length===1?"entry":"entries")+' · '+label+'</span></div><nav class="lab-exp-filters" aria-label="Filter experiments">'+nav+'</nav><div class="lab-exp-grid">'+items.map(card).join("")+'</div><p class="lab-exp-disclaimer">Artwork is illustrative and is not a product screenshot. <a href="https://github.com/devonalanakins">Browse public source</a> or <a href="/">return to ANEVUM</a>.</p></section>';
}
