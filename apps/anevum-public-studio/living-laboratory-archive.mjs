/**
 * ANEVUM.WEB.ARCHIVE.2026-11-12.001 — standalone public Archive index.
 * Navigation points only to seven reviewed Original Works routes. All legacy
 * pages keep their original content and are not duplicated into this index.
 * Decorative artwork is from approved, repository-hosted image references.
 */

const ROOT="/original-works";
const INDEX=ROOT+"/archive";
const LEGACY=Object.freeze([
 {slug:"",name:"Original Works",index:"01",category:"Start here",description:"The original editorial entrance to REPLY and The Transcosmic."},
 {slug:"works",name:"Works",index:"02",category:"Collection",description:"An intentionally small collection, led by one featured novel."},
 {slug:"reply",name:"REPLY",index:"03",category:"Featured novel",description:"The first novel of The Transcosmic. An author revision is in progress."},
 {slug:"transcosmic",name:"The Transcosmic",index:"04",category:"Imagined universe",description:"The public introduction to a fictional setting connecting stories."},
 {slug:"wiki",name:"Encyclopedia",index:"05",category:"Reference preview",description:"A reader-first reference area under editorial review."},
 {slug:"journal",name:"Studio Journal",index:"06",category:"Process",description:"A look at writing, research and worldbuilding in progress."},
 {slug:"about",name:"About the studio",index:"07",category:"Origins",description:"The independent studio behind the earlier creative work."}
]);
const href=slug=>slug?ROOT+"/"+slug:ROOT;
function spotlight(slug,name,caption,text,art,cta){
 return '<a class="lab-arc-feature" href="'+href(slug)+'" style="--art:url('+"'"+ROOT+'/assets/'+art+"'"+')" aria-label="'+cta+' — '+name+'">'+
 '<span class="lab-arc-label">'+caption+'</span><h3>'+name+'</h3><p>'+text+'</p>'+
 '<span class="lab-arc-link">'+cta+' <span aria-hidden="true">→</span></span></a>';
}
function entry(item){
 return '<li><a class="lab-arc-entry" href="'+href(item.slug)+'"><span class="lab-arc-number">'+item.index+'</span>'+
 '<span class="lab-arc-entry-title">'+item.name+'</span><p class="lab-arc-entry-copy"><strong>'+item.category+'</strong>'+item.description+'</p><span class="lab-arc-entry-arrow" aria-hidden="true">→</span></a></li>';
}
export function renderLivingLaboratoryArchive(){
 const hero='<section class="lab-arc-hero" aria-labelledby="archive-heading"><div class="lab-wrap lab-arc-hero-inner"><nav aria-label="Breadcrumb" class="lab-arc-breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Archive</span></nav><h1 class="lab-arc-heading" id="archive-heading">Archive</h1><p>Earlier worlds. Preserved paths. An open door to the work that came before.</p></div></section>';
 const featured='<div class="lab-arc-highlights" aria-label="Featured original works">'+
 spotlight("reply","REPLY","Featured work / novel","The first novel of The Transcosmic. Its existing public introduction is preserved; an author revision is in progress.","original-worlds-v1.webp","Explore the novel")+
 spotlight("transcosmic","The Transcosmic","Imagined universe","A public introduction to the fictional universe behind the original stories.","lab-archive-v1.webp","Enter the universe")+'</div>';
 return hero+'<div class="lab-wrap lab-arc-main"><section class="lab-arc-intro" aria-labelledby="archive-intro-title"><div><span class="lab-arc-label">Original Works / preserved public edition</span><h2 id="archive-intro-title">The record remains.</h2></div><p>ANEVUM now explores software, computation and creative systems. Its earlier literary world is still accessible here: the original public pages, preserved as a separate editorial edition—not rewritten as new releases.</p></section>'+featured+
 '<section aria-labelledby="archive-index-title"><div class="lab-arc-section-head"><h2 id="archive-index-title">Explore the original edition</h2><p>'+LEGACY.length+' public sections</p></div><ol class="lab-arc-list">'+LEGACY.map(entry).join("")+'</ol></section>'+
 '<section class="lab-arc-note" aria-labelledby="archive-note-title"><h2 id="archive-note-title">Preserved, not republished.</h2><div><p>These links open the previous Original Works experience. The novel, encyclopedia and universe remain subject to the editorial notes shown on their own pages; this index does not certify a finished manuscript, complete canon or publication date.</p><p>Imagery on this page is illustrative design artwork, not canonical story art. <a href="/">Return to the Living Laboratory</a> or explore the <a href="'+ROOT+'/experiments">Experiments directory</a>.</p></div></section></div>';
}
