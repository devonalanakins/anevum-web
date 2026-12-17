import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {LAB_ART} from "../apps/anevum-public-studio/living-laboratory-art.mjs";
import {compactHero} from "../apps/anevum-public-studio/studio-art-compact.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../apps/anevum-public-studio/worker.mjs";

const root="https://anevum.com/original-works";
const pages=["","/works","/reply","/transcosmic","/wiki","/journal","/about"];
const added=["/archive","/research","/experiments","/games","/games/severance","/workshop","/media","/search"];
const allPages=[...pages,...added];
const req=(path="",init={})=>worker.fetch(new Request(root+path,init));
const internalLinks=html=>[...html.matchAll(/href="(\/original-works(?:\/[a-z-]+)?)"/g)].map(m=>m[1]);

test("public Worker deployment config stays route-free, binding-free and pinned",()=>{
 const config=JSON.parse(readFileSync(new URL("../wrangler.anevum-public-studio.jsonc",import.meta.url),"utf8"));
 assert.deepEqual(config,{
  name:"anevum-original-works-public",
  main:"./apps/anevum-public-studio/worker.mjs",
  compatibility_date:"2026-10-28",
  workers_dev:false,
  preview_urls:false
 });
 // Any new Cloudflare routes, secrets, bindings, cron or assets require review.
});

test("approved image assets are byte-identical to reviewed source WebP and served by same-origin Worker",async()=>{
 const names=["lab-hero","lab-hero-compact","rhen-generative","brandle-interactive","original-worlds","research-generation","research-computation","research-worlds","research-imagination","lab-archive"].map(x=>x+"-v1.webp");
 const art={...LAB_ART,"lab-hero-compact-v1.webp":compactHero};
 assert.deepEqual(Object.keys(art).sort(),names.slice().sort());
 for(const name of names){
  const actual=Buffer.from(art[name],"base64");
  const file=readFileSync(new URL("../apps/anevum-public-studio/art/"+name,import.meta.url));
  assert.deepEqual(actual,file,"Generated Worker image differs from source "+name);
  assert.equal(actual.toString("ascii",0,4),"RIFF");
  assert.equal(actual.toString("ascii",8,12),"WEBP");
  const url="https://anevum.com/original-works/assets/"+name;
  const response=await worker.fetch(new Request(url));
  assert.equal(response.status,200,name);
  assert.equal(response.headers.get("Content-Type"),"image/webp");
  assert.match(response.headers.get("Cache-Control"),/immutable/);
  assert.equal(response.headers.get("X-Content-Type-Options"),"nosniff");
  assert.deepEqual(Buffer.from(await response.arrayBuffer()),actual);
  const head=await worker.fetch(new Request(url,{method:"HEAD"}));
  assert.equal(head.status,200);
  assert.equal((await head.arrayBuffer()).byteLength,0);
  assert.deepEqual(Object.fromEntries(head.headers),Object.fromEntries(response.headers));
 }
 for(const url of ["https://anevum.com/original-works/assets/missing.webp","https://anevum.com/original-works/assets/../staff","https://example.com/original-works/assets/lab-hero-v1.webp","http://anevum.com/original-works/assets/lab-hero-v1.webp"]){
  assert.equal((await worker.fetch(new Request(url))).status,404,url);
 }
 assert.equal((await worker.fetch(new Request("https://anevum.com/original-works/assets/lab-hero-v1.webp",{method:"POST",body:"x"}))).status,405);
});

test("all public routes contain one accessible editorial page, correct links and security headers",async()=>{
 for(const path of allPages){
  const response=await req(path);
  assert.equal(response.status,200,path);
  assert.equal(response.headers.get("Content-Type"),"text/html; charset=utf-8");
  assert.equal(response.headers.get("X-Anevum-Surface"),"anevum-original-works-public-v4-studio");
  assert.match(response.headers.get("X-Robots-Tag"),/noindex.*noarchive/);
  assert.match(response.headers.get("Content-Security-Policy"),/default-src 'none'/);
  const body=await response.text();
  assert.match(body,/<html lang="en" data-theme="(?:dark|severance)"/);
  assert.match(body,/<main id="main" tabindex="-1">/);
  assert.equal((body.match(/<h1\b/g)||[]).length,1,path);
  assert.match(body,/<nav class="lab-nav" aria-label="Primary navigation">/);
  assert.match(body,/<details class="lab-mobile"><summary>Menu<\/summary>/);
  assert.match(body,/href="\/original-works\/reply"/);
  assert.doesNotMatch(body,/<iframe\b|\bonclick=|\bonload=/i);
  if(path!=="/search")assert.doesNotMatch(body,/<form\b|<input\b/i);
  assert.doesNotMatch(body,/Ovara|Nali Solan|Merva|Skygate|staff\/command|api\/v1\/member/i);
  for(const href of internalLinks(body)){
   const route=href.slice("/original-works".length);
   assert.ok(allPages.includes(route),path+" contains broken link "+href);
  }
 }
});

test("visual publication stays separated from reader canon and manuscript",async()=>{
 const wiki=await (await req("/wiki")).text();
 assert.match(wiki,/Canon articles remain under editorial review/);
 assert.match(wiki,/Articles not yet published/i);
 assert.doesNotMatch(wiki,/22 articles|408 entries|chronology|in-world written records/i);
 assert.match(wiki,/aria-label="Encyclopedia sections"/);
 assert.match(wiki,/aria-label="Jump to encyclopedia subject"/);
 const categories=["worlds","people","places","infrastructure","institutions","science","history"];
 const topicIds=[...wiki.matchAll(/<section id="wiki-([a-z]+)" class="wiki-topic"/g)].map(m=>m[1]);
 assert.deepEqual(topicIds,categories);
 assert.equal((wiki.match(/class="wiki-topic-state"/g)||[]).length,7);
 for(const anchor of [...wiki.matchAll(/href="#(wiki-[a-z-]+)"/g)].map(m=>m[1])){
  assert.equal((wiki.match(new RegExp('id="'+anchor+'"','g'))||[]).length,1,"Missing or duplicate anchor "+anchor);
 }
 assert.equal((wiki.match(/class="wiki-disclosure"/g)||[]).length,2);
 assert.match(wiki,/Free access does not transfer copyright/);
 assert.match(wiki,/Reader material will be free to access after editorial clearance/);
 const reading=wiki.match(/<div class="wiki-reading-grid">([\s\S]*?)<\/div>/)?.[1];
 assert.ok(reading);
 for(const slug of ["reply","transcosmic","journal"])assert.match(reading,new RegExp('href="/original-works/'+slug+'"'));
 assert.doesNotMatch(wiki,/href="\/original-works\/wiki\/|<input\b|<form\b/i);
 for(const category of categories)assert.equal((await req("/wiki/category/"+category)).status,404);
 const reply=await (await req("/reply")).text();
 assert.match(reply,/Revision in progress|author revision/i);
 assert.doesNotMatch(reply,/purchase now|preorder now|buy now/i);
});

test("strict host, route, method isolation preserves current apex and APIs",async()=>{
 for(const p of ["/foo","-private","/api","/wiki/ovara","/../../staff"]){
  assert.equal((await req(p)).status,404,p);
 }
 for(const url of ["https://anevum.com/staff","https://backstage.anevum.com/original-works","https://example.com/original-works","http://anevum.com/original-works"]){
  assert.equal((await worker.fetch(new Request(url))).status,404,url);
 }
 const post=await req("",{method:"POST",body:"test"});
 assert.equal(post.status,405);
 assert.equal(post.headers.get("Allow"),"GET, HEAD");
});

test("HEAD responses are bodyless and have the same headers as GET",async()=>{
 for(const path of allPages){
  const head=await req(path,{method:"HEAD"});
  const get=await req(path);
  assert.equal(head.status,200);
  assert.equal(await head.text(),"");
  assert.deepEqual(Object.fromEntries(head.headers),Object.fromEntries(get.headers));
 }
});

test("public CSP permits one fixed enhancement and no remote or unsafe scripts",async()=>{
 for(const url of ["https://anevum.com/",...allPages.map(path=>root+path),root+"/missing"]){
  const response=await worker.fetch(new Request(url));
  const html=await response.text();
  const csp=response.headers.get("Content-Security-Policy");
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1);
  assert.equal((html.match(/<script\b/g)||[]).length,1);
  const digest=createHash("sha256").update(scripts[0][1]).digest("base64");
  assert.ok(csp.split("; ").includes("script-src 'sha256-"+digest+"'"));
  for(const directive of ["default-src 'none'","connect-src 'none'","frame-ancestors 'none'","form-action 'none'","base-uri 'none'"]){
   assert.ok(csp.split("; ").includes(directive),directive);
  }
  assert.equal(response.headers.get("Cache-Control"),"no-store");
  assert.equal(response.headers.get("X-Frame-Options"),"DENY");
  assert.equal(response.headers.get("Referrer-Policy"),"no-referrer");
  assert.equal(response.headers.get("Cross-Origin-Resource-Policy"),"same-origin");
  assert.match(response.headers.get("X-Robots-Tag"),/noindex.*noarchive/);
  assert.doesNotMatch(html,/<link[^>]+rel="canonical"|<(?:script|img)[^>]+src="https?:|\b(?:onload|onclick|onerror)=|purchase now|preorder now/i);
  assert.match(html,/<meta name="robots" content="noindex,nofollow,noarchive"/);
 }
});

test("the entire public experience has a real, accessible editorial reading path",async()=>{
 const slugs=["","/works","/reply","/transcosmic","/wiki","/journal","/about"];
 for(let index=0;index<slugs.length;index++){
  const html=await (await req(slugs[index])).text();
  const journey=html.match(/<nav class="journey" aria-label="Continue exploring">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(journey,"Missing reading-path landmark for "+slugs[index]);
  const next=journey.match(/<a class="journey-next" href="([^"]+)"/)?.[1];
  const expected=index===slugs.length-1?"/":root.replace("https://anevum.com","")+slugs[index+1];
  assert.equal(next,expected,"The next destination must always be a real public page");
  const previous=journey.match(/<a class="journey-prev" href="([^"]+)"/)?.[1];
  if(index===0)assert.equal(previous,undefined,"First page should not invent a previous chapter");
  else assert.equal(previous,index===1?"/":"/original-works"+slugs[index-1]);
  assert.match(journey,new RegExp('role="img" aria-label="Section '+(index+1)+' of 7"'));
  assert.equal((journey.match(/class="now"/g)||[]).length,1,"Exactly one current section marker");
  assert.equal((journey.match(/class="past"/g)||[]).length,index,"Earlier markers only");
  assert.equal((journey.match(/class="upcoming"/g)||[]).length,6-index,"Future markers only");
  for(const href of internalLinks(journey)){
   const route=href.slice("/original-works".length);
   assert.ok(slugs.includes(route),"The reading path links to an unavailable route: "+href);
  }
  assert.doesNotMatch(journey,/Ovara|Nali Solan|Skygate|manuscript|retailer available/i);
 }
});

test("the reading path preserves server-only rendering and noindex publishing boundaries",async()=>{
 const response=await req("/about");
 const html=await response.text();
 assert.match(html,/<nav class="journey" aria-label="Continue exploring">/);
 assert.match(html,/Back to the beginning/);
 assert.match(html,/href="\/"/);
 assert.doesNotMatch(html,/onkeydown=|onclick=|aria-live=/i);
 assert.equal(response.headers.get("X-Anevum-Surface"),"anevum-original-works-public-v4-studio");
 assert.match(response.headers.get("X-Robots-Tag"),/noindex/);
});


test("REPLY editorial page presents approved work context, genuine on-page navigation and labelled concept art",async()=>{
 const response=await req("/reply");
 const html=await response.text();
 assert.equal(response.status,200);
 assert.match(html,/<section class="page active reply-page" data-page="reply" aria-label="REPLY novel">/);
 assert.match(html,/<h1 class="display">A signal\.<br> <em>A human answer\.<\/em><\/h1>/);
 const nav=html.match(/<nav class="reply-quick-nav" aria-label="Explore REPLY on this page">([\s\S]*?)<\/nav>/)?.[1];
 assert.ok(nav,"REPLY must offer a useful page-local reading index");
 const destinations=[...nav.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(destinations,["reply-work","reply-edition","reply-universe"]);
 for(const id of destinations){
  assert.match(html,new RegExp('id="'+id+'"'),"Missing on-page anchor "+id);
 }
 assert.match(html,/<figure class="reply-art">/);
 assert.match(html,/class="book-3d reply-book" role="img" aria-label="REPLY typographic book cover concept\. This is not an approved final publication cover\."/);
 assert.match(html,/<figcaption>Art direction study[\s\S]*?Not a final approved cover<\/figcaption>/);
 assert.match(html,/<dl class="reply-facts" aria-label="About the novel">/);
 assert.match(html,/<dt>Author<\/dt><dd>Devon Akins<\/dd>/);
 assert.match(html,/<dt>Universe<\/dt><dd>The Transcosmic<\/dd>/);
 assert.match(html,/<dt>Placement<\/dt><dd>Book one<\/dd>/);
 assert.match(html,/<section class="reply-edition-panel" id="reply-edition" aria-labelledby="reply-edition-heading">/);
 assert.match(html,/A revised-edition release date and purchasing details have not been confirmed/);
 assert.match(html,/<section class="reply-universe" id="reply-universe" aria-labelledby="reply-universe-heading">/);
 assert.doesNotMatch(html,/preorder|buy now|available to purchase|ISBN|retailer/i);
 assert.doesNotMatch(html,/Ovara|Nali Solan|Skygate|Merva|staff\/command|api\/v1\/member/i);
 assert.doesNotMatch(html,/<iframe\b|<form\b|<input\b|onload=|onclick=/i);
});

test("REPLY edition/illustration update leaves all other pages and publication security boundaries intact",async()=>{
 const home=await (await req("")).text();
 assert.doesNotMatch(home,/<nav class="reply-quick-nav"|class="reply-edition-panel"|class="reply-art-stage"/);
 for(const slug of ["","/works","/reply","/transcosmic","/wiki","/journal","/about"]){
  const response=await req(slug);
  const html=await response.text();
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.match(html,/aria-label="Continue exploring"/);
  assert.match(response.headers.get("X-Robots-Tag"),/noindex/);
  assert.match(response.headers.get("Content-Security-Policy"),/default-src 'none'/);
  for(const href of internalLinks(html)){
   const relative=href.slice("/original-works".length);
   assert.ok(allPages.includes(relative),"Broken public page route: "+href);
  }
 }
});


test("apex leads with the creative studio and the historic entry remains distinct",async()=>{
 const rootRes=await worker.fetch(new Request("https://anevum.com/"));
 const legacyRes=await req("");
 assert.equal(rootRes.status,200);
 assert.equal(legacyRes.status,200);
 assert.equal(rootRes.headers.get("X-Anevum-Surface"),"anevum-original-works-public-v4-studio");
 assert.match(rootRes.headers.get("X-Robots-Tag"),/noindex/);
 assert.match(rootRes.headers.get("Content-Security-Policy"),/default-src 'none'/);
 const rootHtml=await rootRes.text(), legacyHtml=await legacyRes.text();
 assert.notEqual(rootHtml,legacyHtml,"The new apex must not overwrite archived Original Works");
 assert.match(legacyHtml,/<title>Anevum \| Original Works &amp; The Transcosmic<\/title>/);
 assert.match(legacyHtml,/Somewhere,/);
 assert.match(rootHtml,/<title>ANEVUM \| Independent Creative Studio<\/title>/);
 assert.match(rootHtml,/<h1 id="lab-home-title">Worlds worth <em>discovering\.<\/em><\/h1>/);
 assert.match(rootHtml,/Independent creative studio/);
 assert.match(rootHtml,/Created by <a href="https:\/\/devonakins\.com">Devon Akins<\/a>/);
 assert.match(rootHtml,/<a class="btn primary" href="\/original-works\/transcosmic">Explore The Transcosmic/);
 assert.match(rootHtml,/<a class="btn outline" href="\/original-works\/reply">Discover REPLY/);
 assert.match(rootHtml,/id="studio"/);
 assert.match(rootHtml,/id="access"/);
 assert.match(rootHtml,/Books, structured courses and merchandise/);
 assert.match(rootHtml,/Free access does not transfer copyright/);
 assert.match(rootHtml,/after editorial clearance/);
 assert.doesNotMatch(rootHtml,/22 articles|buy now|preorder now|checkout now/i);
 for (const path of ["/original-works/works","/original-works/wiki","/original-works/journal","/original-works/reply"]) assert.equal((await worker.fetch(new Request("https://anevum.com"+path))).status,200,path);
 assert.match(rootHtml,/<nav class="lab-nav" aria-label="Primary navigation">/);
 assert.match(rootHtml,/<details class="lab-mobile"><summary>Menu<\/summary>/);
 assert.match(rootHtml,/href="\/original-works\/archive"/);
 assert.match(rootHtml,/href="\/original-works\/experiments"/);
 assert.match(rootHtml,/href="\/original-works\/research"/);
 assert.match(rootHtml,/href="https:\/\/github.com\/devonalanakins\/rhen"/);
 assert.match(rootHtml,/prefers-reduced-motion:reduce/);
 assert.match(rootHtml,/original-works\/assets\/lab-hero-v1\.webp/);
 assert.match(rootHtml,/original-works\/assets\/rhen-generative-v1\.webp/);
 assert.match(rootHtml,/original-works\/assets\/brandle-interactive-v1\.webp/);
 assert.match(rootHtml,/original-works\/assets\/original-worlds-v1\.webp/);
 assert.match(rootHtml,/research-imagination-v1\.webp/);
 assert.equal((rootHtml.match(/<h1\b/g)||[]).length,1);
 const links=[...rootHtml.matchAll(/href="#([a-z-]+)"/g)].map(m=>m[1]);
 for(const anchor of links)assert.match(rootHtml,new RegExp('id="'+anchor+'"'),"Missing local anchor "+anchor);
 assert.doesNotMatch(rootHtml,/<iframe\b|<form\b|<input\b|onload=|onclick=/i);
 assert.doesNotMatch(rootHtml,/Skygate|Nali Solan|Ovara|manuscript|medical records|fake metrics/i);
});


test("real Experiments route filters a small verified public catalog with no client scripts",async()=>{
 const experiments="/original-works/experiments";
 const response=await worker.fetch(new Request("https://anevum.com"+experiments));
 assert.equal(response.status,200);
 assert.match(response.headers.get("X-Robots-Tag"),/noindex/);
 assert.match(response.headers.get("Content-Security-Policy"),/default-src 'none'/);
 const body=await response.text();
 assert.match(body,/<h1 id="experiments-title">Experiments<\/h1>/);
 assert.match(body,/3 entries · All work/);
 assert.equal((body.match(/class="lab-exp-card"/g)||[]).length,3);
 for(const name of ["Rhen language","Brandle","Original Works"])assert.match(body,new RegExp(name));
 assert.match(body,/aria-label="Filter experiments"/);
 assert.match(body,/aria-current="page">All work<\/a>/);
 assert.match(body,/Artwork is illustrative and is not a product screenshot/);
 assert.doesNotMatch(body,/<iframe\b|<form\b|onload=|onclick=/i);
 const groups={software:"Rhen language",interactive:"Brandle",archive:"Original Works"};
 for(const [key,title] of Object.entries(groups)){
  const res=await worker.fetch(new Request("https://anevum.com"+experiments+"?theme="+key));
  assert.equal(res.status,200);
  const html=await res.text();
  assert.match(html,new RegExp(title));
  assert.equal((html.match(/class="lab-exp-card"/g)||[]).length,1);
  assert.match(html,/1 entry ·/);
  assert.match(html,new RegExp('href="'+experiments+'\\?theme='+key+'" aria-current="page"'));
  for(const other of Object.values(groups).filter(n=>n!==title))assert.doesNotMatch(html,new RegExp('<h2>'+other+'</h2>'));
  assert.equal((await worker.fetch(new Request("https://anevum.com"+experiments+"?theme="+key,{method:"HEAD"}))).status,200);
 }
 const malicious=await (await worker.fetch(new Request("https://anevum.com"+experiments+"?theme=%3Cscript%3E"))).text();
 assert.match(malicious,/3 entries · All work/);
 assert.doesNotMatch(malicious,/%3Cscript%3E/);
 const extra=await worker.fetch(new Request("https://anevum.com"+experiments+"/private"));
 assert.equal(extra.status,404);
 assert.equal((await worker.fetch(new Request("https://anevum.com"+experiments,{method:"POST",body:"x"}))).status,405);
 const header=await worker.fetch(new Request("https://anevum.com"+experiments,{method:"HEAD"}));
 assert.equal((await header.text()).length,0);
 assert.deepEqual(Object.fromEntries(header.headers),Object.fromEntries(response.headers));
});

test("public Research directory is evidence-honest, accessible and isolated from legacy routes",async()=>{
 const path="/original-works/research";
 const res=await worker.fetch(new Request("https://anevum.com"+path));
 assert.equal(res.status,200);
 assert.match(res.headers.get("X-Robots-Tag"),/noindex/);
 assert.match(res.headers.get("Content-Security-Policy"),/default-src 'none'/);
 assert.equal(res.headers.get("X-Anevum-Surface"),"anevum-original-works-public-v4-studio");
 const html=await res.text();
 assert.match(html,/<title>Research \| ANEVUM<\/title>/);
 assert.match(html,/<h1 id="research-heading" class="lab-res-heading">Research<\/h1>/);
 assert.match(html,/Questions before claims/);
 assert.match(html,/No public study or validated finding is claimed/);
 assert.match(html,/Evidence status/);
 assert.match(html,/aria-label="Explore research directions"/);
 assert.match(html,/aria-label="Primary navigation"/);
 assert.match(html,/aria-label="Mobile navigation"/);
 assert.match(html,/aria-current="page">Research<\/a>/);
 const ids=["generation","representation","interaction","imagination"];
 assert.equal((html.match(/class="lab-res-card"/g)||[]).length,ids.length);
 assert.equal((html.match(/class="lab-res-details"/g)||[]).length,ids.length);
 for(const id of ids){
  assert.match(html,new RegExp('id="research-'+id+'"'));
  assert.match(html,new RegExp('href="#research-'+id+'"'));
 }
 for(const asset of ["research-generation","research-computation","research-worlds","research-imagination"]){
  assert.match(html,new RegExp('/original-works/assets/'+asset+'-v1\\.webp'));
 }
 for(const source of ["https://github.com/devonalanakins/invariant","https://github.com/devonalanakins/rhen","https://github.com/devonalanakins/brandle"]){
  assert.ok(html.includes('href="'+source+'"'),"Missing verified public pointer "+source);
 }
 assert.match(html,/href="\/original-works\/archive"/);
 assert.match(html,/href="\/original-works\/experiments"/);
 assert.match(html,/An available source repository is not a published or validated scientific result/);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.doesNotMatch(html,/<iframe\b|<form\b|onload=|onclick=|onerror=/i);
 assert.doesNotMatch(html,/clinical patient|medical record|research participant data|peer.reviewed publication|proven compression result/i);
 const getWithQuery=await (await worker.fetch(new Request("https://anevum.com"+path+"?topic=%3Cscript%3E"))).text();
 assert.equal(getWithQuery,html,"Untrusted query strings must not affect research content");
 const head=await worker.fetch(new Request("https://anevum.com"+path,{method:"HEAD"}));
 assert.equal(head.status,200);
 assert.equal((await head.arrayBuffer()).byteLength,0);
 assert.deepEqual(Object.fromEntries(head.headers),Object.fromEntries(res.headers));
 assert.equal((await worker.fetch(new Request("https://anevum.com"+path,{method:"POST",body:"x"}))).status,405);
 for(const unknown of [path+"/draft",path+"/private","/research"]){
  assert.equal((await worker.fetch(new Request("https://anevum.com"+unknown))).status,404,unknown);
 }
});

test("Archive index links to all seven preserved Original Works routes without rewriting them",async()=>{
 const route="/original-works/archive";
 const res=await worker.fetch(new Request("https://anevum.com"+route));
 assert.equal(res.status,200);
 assert.match(res.headers.get("X-Robots-Tag"),/noindex/);
 assert.match(res.headers.get("Content-Security-Policy"),/default-src 'none'/);
 assert.equal(res.headers.get("X-Anevum-Surface"),"anevum-original-works-public-v4-studio");
 const html=await res.text();
 assert.match(html,/<title>Archive \| ANEVUM<\/title>/);
 assert.match(html,/<h1 class="lab-arc-heading" id="archive-heading">Archive<\/h1>/);
 assert.match(html,/Preserved, not republished/);
 assert.match(html,/7 public sections/);
 assert.match(html,/Original Works \/ preserved public edition/);
 assert.match(html,/Imagery on this page is illustrative design artwork/);
 assert.match(html,/aria-current="page">Archive<\/a>/);
 assert.equal((html.match(/class="lab-arc-entry"/g)||[]).length,7);
 assert.equal((html.match(/class="lab-arc-feature"/g)||[]).length,2);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const expected=["/original-works","/original-works/works","/original-works/reply","/original-works/transcosmic","/original-works/wiki","/original-works/journal","/original-works/about"];
 const links=[...html.matchAll(/class="lab-arc-entry" href="([^"]+)"/g)].map(x=>x[1]);
 assert.deepEqual(links,expected);
 assert.match(html,/original-worlds-v1\.webp/);
 assert.match(html,/lab-archive-v1\.webp/);
 assert.doesNotMatch(html,/<iframe\b|<form\b|onload=|onclick=|onerror=/i);
 for(const path of expected){
  const legacy=await worker.fetch(new Request("https://anevum.com"+path));
  assert.equal(legacy.status,200,"Preserved legacy page missing "+path);
  assert.equal(legacy.headers.get("X-Anevum-Surface"),res.headers.get("X-Anevum-Surface"));
  const body=await legacy.text();
  assert.match(body,/data-page="/,"Legacy editorial rendering changed: "+path);
  assert.doesNotMatch(body,/class="lab-arc-hero"/,"Archive markup leaked into original page "+path);
 }
 const oldHome=await (await worker.fetch(new Request("https://anevum.com/original-works"))).text();
 assert.match(oldHome,/Somewhere,/);
 assert.notEqual(html,oldHome);
 const q=await worker.fetch(new Request("https://anevum.com"+route+"?redirect=%3Cscript%3E"));
 assert.equal(q.status,200);
 assert.equal(await q.text(),html);
 const head=await worker.fetch(new Request("https://anevum.com"+route,{method:"HEAD"}));
 assert.equal(head.status,200);
 assert.equal((await head.arrayBuffer()).byteLength,0);
 assert.deepEqual(Object.fromEntries(head.headers),Object.fromEntries(res.headers));
 assert.equal((await worker.fetch(new Request("https://anevum.com"+route,{method:"POST",body:"x"}))).status,405);
 for(const bad of [route+"/draft",route+"/private","/archive","/staff/archive","/original-works/archive/../../member"]){
  assert.equal((await worker.fetch(new Request("https://anevum.com"+bad))).status,404,"Unreviewed route served: "+bad);
 }
});

test("Living Laboratory links resolve to public routes and real fragment targets",async()=>{
 const routes=["/",...allPages.map(path=>"/original-works"+path)];
 const cached=new Map();
 async function read(url,referrer){
  const key=url.origin+url.pathname+url.search;
  if(url.pathname.startsWith("/original-works/assets/")){
   const response=await worker.fetch(new Request(key,{method:"HEAD"}));
   assert.equal(response.status,200,key);
   assert.equal(response.headers.get("Content-Type"),"image/webp");
   return "";
  }
  if(!cached.has(key)){
   const response=await worker.fetch(new Request(key));
   assert.equal(response.status,200,"Broken public navigation from "+referrer+" to "+key);
   assert.equal(response.headers.get("Content-Type"),"text/html; charset=utf-8","Wrong link target content type: "+key);
   assert.equal(response.headers.get("X-Anevum-Surface"),"anevum-original-works-public-v4-studio");
   cached.set(key,await response.text());
  }
  return cached.get(key);
 }
 for(const route of routes){
  const base=new URL("https://anevum.com"+route),html=await read(base,route);
  assert.equal((html.match(/<main\b/g)||[]).length,1,"One main landmark expected: "+route);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,"One main heading expected: "+route);
  assert.match(html,/<a\b[^>]*class="lab-skip"[^>]*href="#main"|<a\b[^>]*href="#main"[^>]*class="lab-skip"/,"Missing skip link: "+route);
  assert.match(html,/<main id="main" tabindex="-1">/,"Missing focusable main: "+route);
  assert.match(html,/aria-label="Primary navigation"/,"Missing desktop nav label: "+route);
  assert.match(html,/aria-label="Mobile navigation"/,"Missing mobile nav label: "+route);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,"Duplicate HTML IDs: "+route);
  const links=[...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(links.length>=12,"Unexpectedly incomplete navigation: "+route);
  for(const dest of ["/","/original-works/works","/original-works/wiki","/original-works/archive","/original-works/search"])
   assert.ok(links.includes(dest),"Missing main navigation route "+dest+" from "+route);
  for(const href of links){
   const target=new URL(href,base);
   if(target.origin!==base.origin)continue;
   assert.ok(target.pathname==="/"||target.pathname==="/original-works"||target.pathname.startsWith("/original-works/"),
    "Internal link crosses unapproved route boundary: "+route+" -> "+href);
   const targetHTML=await read(target,route);
   if(target.hash){
    const id=decodeURIComponent(target.hash.slice(1));
    assert.ok(id&&targetHTML.includes('id="'+id+'"'),"Broken fragment "+route+" -> "+href);
   }
  }
 }
});

test("root launch is method-safe and cannot intercept staff, member or API routes",async()=>{
 const head=await worker.fetch(new Request("https://anevum.com/",{method:"HEAD"}));
 assert.equal(head.status,200);
 assert.equal(await head.text(),"");
 const get=await worker.fetch(new Request("https://anevum.com/"));
 assert.deepEqual(Object.fromEntries(head.headers),Object.fromEntries(get.headers));
 for(const pathname of ["/member","/member/","/staff","/staff/","/api/v1/member/status","/play","/join","/creator","/original-works/private","/unknown"]){
  const response=await worker.fetch(new Request("https://anevum.com"+pathname));
  assert.equal(response.status,404,"Public studio must not serve "+pathname);
 }
 const denied=await worker.fetch(new Request("https://anevum.com/",{method:"POST",body:"x"}));
 assert.equal(denied.status,405);
 assert.equal(denied.headers.get("Allow"),"GET, HEAD");
});

test("studio search is bounded, URL-shareable and leaves the reader index withheld",async()=>{
 const path="/search";
 const match=await (await req(path+"?q=%20REPLY%20")).text();
 assert.match(match,/\d+ results? for “REPLY”/);
 assert.match(match,/<li><a href="\/original-works\/reply">/);
 assert.match(match,/<form id="studio-search" hidden action="\/original-works\/search" method="get"/);
 const unknown=await (await req(path+"?q=Ovara")).text();
 assert.match(unknown,/0 results for “Ovara”/);
 assert.doesNotMatch(unknown,/Nali Solan|Skygate|\/wiki\/ovara/);
 const arbitrary=await (await req(path+"?q="+encodeURIComponent('<script>"'+ 'x'.repeat(200)))).text();
 assert.equal((arbitrary.match(/<script\b/g)||[]).length,1);
 assert.doesNotMatch(arbitrary,/<script>"x|x{97}/);
 assert.match(arbitrary,/&lt;script&gt;&quot;/);
});

test("studio additions describe verified status and keep mature context off the homepage",async()=>{
 const home=await (await worker.fetch(new Request("https://anevum.com/"))).text();
 assert.doesNotMatch(home.match(/<main[\s\S]*?<\/main>/)[0],/SEVERANCE|mature horror/);
 const project=await (await req("/games/severance")).text();
 assert.match(project,/data-theme="severance" data-fixed-theme="severance"/);
 assert.match(project,/Parked preproduction/);
 assert.match(project,/Content advisory/);
 assert.match(project,/https:\/\/github.com\/devonalanakins\/severance/);
 assert.doesNotMatch(project,/<video|Download game|Play now/);
 const workshop=await (await req("/workshop")).text();
 assert.match(workshop,/Workshop notes and photography will appear here after review/);
 const media=await (await req("/media")).text();
 assert.equal((media.match(/<figcaption>/g)||[]).length,3);
 assert.doesNotMatch(media,/<video|<iframe|\bautoplay\b/);
});

test("namespaced missing pages retain status while protected and encoded paths stay closed",async()=>{
 for(const path of ["/wiki/special/connections","/%77iki","/wiki%2fovara","/%","/archive/private","/assets/studio-rebirth-candidate.webp"]){
  const get=await req(path);
  const head=await req(path,{method:"HEAD"});
  assert.equal(get.status,404,path);
  assert.equal(head.status,404,path);
  assert.equal(await head.text(),"");
  assert.deepEqual(Object.fromEntries(head.headers),Object.fromEntries(get.headers));
 }
 for(const path of ["/command","/member","/auth","/design/original-works","/api/command/trader/status"]){
  const response=await worker.fetch(new Request("https://anevum.com"+path));
  assert.equal(response.status,404,path);
  assert.equal(await response.text(),"Not found");
 }
 assert.equal((await req("/games/severance/")).status,200);
 assert.equal((await req("/wiki/")).status,200);
});
