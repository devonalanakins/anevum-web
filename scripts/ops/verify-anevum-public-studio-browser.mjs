// Browser acceptance against the exact standalone Worker module on loopback.
// No public route, auth bypass, Cloudflare token, or automatic deployment.
import {spawn, spawnSync} from "node:child_process";
import {mkdtempSync,readFileSync,writeFileSync,existsSync,mkdirSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const profile=mkdtempSync(path.join(tmpdir(),"anevum-public-cdp-"));
const output=process.env.RUNNER_TEMP || tmpdir();
mkdirSync(output,{recursive:true});
const base="http://127.0.0.1:4178";
const server=spawn(process.execPath,["scripts/ops/anevum-public-studio-test-server.mjs"],{stdio:"ignore"});
let chrome,ws,next=0,port;
const pending=new Map();
function send(method,params={}){
 return new Promise((resolve,reject)=>{
  const id=++next;
  const timer=setTimeout(()=>{pending.delete(id);reject(Error("CDP timeout: "+method));},17000);
  pending.set(id,{resolve,reject,timer});
  ws.send(JSON.stringify({id,method,params}));
 });
}
async function evalJS(expression){
 const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});
 if(r.exceptionDetails)throw Error(r.exceptionDetails.text||"runtime exception");
 return r.result?.value;
}
async function waitFor(fn,label,{failFast=false}={}){
 let lastError;
 for(let i=0;i<110;i++){
  try{const v=await fn();if(v)return v;}
  catch(error){lastError=error;if(failFast)throw error;}
  await sleep(110);
 }
 throw Error("Timed out waiting for "+label+(lastError?": "+lastError.message:""));
}

// A heading can exist while the browser is still parsing the remaining HTML.
// Bind each explicit navigation to its committed loader (including same-URL
// reloads), then wait for the entire document, not an expected card count.
async function navigateReady(pathname){
 const expected=new URL(pathname,base).href;
 const navigation=await send("Page.navigate",{url:expected});
 if(navigation.errorText)throw Error("Navigation failed: "+navigation.errorText);
 let observed;
 await waitFor(async()=>{
  const tree=await send("Page.getFrameTree");
  const frame=tree.frameTree?.frame;
  if(!frame||frame.id!==navigation.frameId||
     (navigation.loaderId&&frame.loaderId!==navigation.loaderId))return null;
  observed=await evalJS("({href:location.href,ready:document.readyState})");
  return observed?.href===expected&&observed.ready==="complete"?observed:null;
 },"complete document "+pathname).catch(error=>{
  throw Error(error.message+"; observed: "+JSON.stringify(observed));
 });
}

const routes = [
 ["/","canonical-root","Worlds worth discovering."],
 ["/original-works","home","Somewhere, someone answered."],
 ...[
  ["works","works","Stories worth building worlds for."],
  ["reply","reply","A signal. A human answer."],
  ["transcosmic","universe","The Transcosmic."],
  ["wiki","encyclopedia","An archive of worlds."],
  ["journal","journal","The work behind the worlds."],
  ["about","about","Made for the long horizon."],
  ["archive","archive","Archive"],
  ["research","research","Research"],
  ["experiments","experiments","Experiments"],
  ["games","games","Games"],
  ["games/severance","severance","SEVERANCE"],
  ["workshop","workshop","The Workshop"],
  ["media","media","Studio artwork"],
  ["search","search","Search the studio"],
 ].map(([slug,name,heading])=>["/original-works/"+slug,name,heading])
];
const viewports=[[320,568],[390,844],[430,932],[768,1024],[1024,768],[1440,900],[1920,1080]];
const assert=(condition,message,evidence)=>{if(!condition)throw Error(message+": "+JSON.stringify(evidence));};

async function viewport(width,height){
 await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:width<600});
}

async function snapshot(name,{full=false,settle=true}={}){
 // DevTools can capture a loaded document with page scripts disabled, but
 // animation-frame callbacks cannot be awaited in that mode.
 if(settle)await evalJS("(async()=>{await document.fonts.ready; const images=[...document.images].filter(i=>i.loading!=='lazy'||i.getBoundingClientRect().top<innerHeight);await Promise.all(images.map(i=>i.decode().catch(()=>null)));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return true})()");
 const options={format:"png",captureBeyondViewport:full};
 if(full){
  const {cssContentSize:{width,height}}=await send("Page.getLayoutMetrics");
  options.clip={x:0,y:0,width,height,scale:1};
 }
 const shot=await send("Page.captureScreenshot",options);
 const file=path.join(output,"anevum-public-"+name+".png");
 writeFileSync(file,Buffer.from(shot.data,"base64"));
 assert(readFileSync(file).length>7000,"Screenshot is unexpectedly small",file);
}

async function inspect([url,name,heading],width,height){
 await navigateReady(url);
 const current=await evalJS(`(()=>{
  const one=s=>document.querySelector(s);
  const links=[...document.querySelectorAll('main a[href]')];
  return {heading:one('h1')?.textContent.trim().replace(/\\s+/g,' '),main:one('main#main')?.tabIndex===-1,
   headingCount:document.querySelectorAll('h1').length, viewport:innerWidth, width:document.documentElement.clientWidth,
   scrollWidth:document.documentElement.scrollWidth,menu:getComputedStyle(one('.lab-mobile')).display!=='none',
   scripts:document.scripts.length,noindex:one('meta[name=robots]')?.content,
   fragments:links.filter(a=>a.getAttribute('href').startsWith('#')).every(a=>!!document.getElementById(a.hash.slice(1))),
   named:links.every(a=>a.textContent.trim()||a.getAttribute('aria-label')),
   motion:getComputedStyle(one('main a')).transitionDuration};
 })()`);
 assert(current.heading===heading&&current.main&&current.headingCount===1&&current.fragments&&current.named, "Invalid public semantics at "+url,current);
 assert(current.viewport===width&&current.scrollWidth<=current.width+1&&current.menu===(width<900),"Public reflow or navigation breakpoint at "+url,current);
 assert(current.motion==="0s"&&current.scripts===1&&current.noindex==="noindex,nofollow,noarchive","Unexpected motion, script or index state",current);
 if(name==="reply"){
  const reply=await evalJS(`(()=>{
   const figure=document.querySelector('.reply-art'),book=document.querySelector('.reply-book');
   const links=[...document.querySelectorAll('.reply-quick-nav a')];
   return {hrefs:links.map(a=>a.hash),touch:links.every(a=>a.getBoundingClientRect().height>=44),
    book:book?.getAttribute('aria-label'),figure:figure?.tagName,edition:!!document.querySelector('#reply-edition'),
    fits:book?.getBoundingClientRect().left>=0&&book?.getBoundingClientRect().right<=innerWidth};
  })()`);
  assert(reply.hrefs.join(",")==="#reply-work,#reply-edition,#reply-universe"&&reply.touch&&reply.figure==="FIGURE"&&
   reply.book.includes("not an approved final publication cover")&&reply.edition&&reply.fits,"REPLY reading navigation",reply);
 }
 if(name==="encyclopedia"){
  const wiki=await evalJS(`(()=>{
   const links=[...document.querySelectorAll('.wiki-subject-nav a')], disclosures=[...document.querySelectorAll('.wiki-disclosure')];
   return {links:links.map(a=>a.hash),touch:links.every(a=>a.getBoundingClientRect().height>=44),
    topics:document.querySelectorAll('.wiki-topic-state').length,disclosures:disclosures.length,
    reading:document.querySelectorAll('.wiki-reading-grid>a').length};
  })()`);
  assert(wiki.links.join(",")==="#wiki-worlds,#wiki-people,#wiki-places,#wiki-infrastructure,#wiki-institutions,#wiki-science,#wiki-history"&&
   wiki.touch&&wiki.topics===7&&wiki.disclosures===2&&wiki.reading===3,"Encyclopedia directory parity",wiki);
 }
 if(["home","works","reply","universe","encyclopedia","journal","about"].includes(name)){
  const journey=await evalJS(`(()=>{
   const nav=document.querySelector('nav.journey'),next=nav?.querySelector('.journey-next');
   return {href:next?.getAttribute('href'),height:next?.getBoundingClientRect().height,
    segments:nav?.querySelectorAll('.journey-meter>span').length,
    current:nav?.querySelectorAll('.journey-meter>.now').length};
  })()`);
  assert(journey.href&&journey.height>=44&&journey.segments===7&&journey.current===1,"Reading journey is unusable",journey);
 }
 if(name==="canonical-root"){
  const art=await evalJS("(async()=>{const x=document.querySelector('.hero-art img');await x.decode();return {width:x.naturalWidth,asset:x.currentSrc,tiles:document.querySelectorAll('.pillar-grid>a').length}})()");
  assert(art.width===(width<600?720:2000)&&art.tiles===4,"Wrong responsive hero or feature count",art);
 }
 await snapshot(name+"-"+width);
 console.log(JSON.stringify({case:name,path:url,width,height}));
}

async function activate(selector,url){
 const clicked=await evalJS(`(()=>{const item=document.querySelector(${JSON.stringify(selector)});
  if(!item||!item.getClientRects().length)return false;item.click();return true})()`);
 assert(clicked,"Missing navigation control",selector);
 const expected=new URL(url,base).href;
 await waitFor(async()=>await evalJS("location.href==="+JSON.stringify(expected)+"&&document.readyState==='complete'"),url);
}

async function interactions(){
 await viewport(390,844);
 await navigateReady("/");
 await send("Page.bringToFront");
 await send("Emulation.setFocusEmulationEnabled",{enabled:true});
 const skip=await evalJS(`(()=>{
  const link=document.querySelector('.lab-skip');
  link.focus();return document.activeElement===link&&link.getBoundingClientRect().top>=0
 })()`);
 assert(skip,"Skip link cannot receive visible focus",skip);
 await evalJS("document.querySelector('.lab-mobile summary').click();document.querySelector('.lab-mobile nav a').focus()");
 await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});
 await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});
 const menu=await evalJS("!document.querySelector('.lab-mobile').open&&document.activeElement===document.querySelector('.lab-mobile summary')");
 assert(menu,"Escape should close the menu and restore focus",menu);

 await activate('.studio-search-link',"/original-works/search");
 await evalJS(`(()=>{const form=document.querySelector('#studio-search');form.elements.q.value='REPLY';form.requestSubmit()})()`);
 await waitFor(async()=>await evalJS("location.search==='?q=REPLY'&&document.readyState==='complete'"),"submitted search");
 assert(await evalJS(`!!document.querySelector('.search-results a[href="/original-works/reply"]')`),"Search result was missing","REPLY");
 await activate('.section-top .text-link',"/original-works/search");
 await navigateReady("/original-works/search?q=unavailable-test-result");
 assert(await evalJS("document.querySelector('#search-results-title').textContent.includes('0 results')"),"Missing empty search state","query");
 await snapshot("search-empty-390");

 await navigateReady("/original-works/media");
 await evalJS("document.querySelector('[data-gallery-image]').click()");
 await waitFor(async()=>await evalJS("document.querySelector('.art-dialog').open"),"art dialogue");
 assert(await evalJS("document.activeElement===document.querySelector('.art-dialog button')"),"Artwork did not focus its close control","media");
 await snapshot("media-dialog-390");
 await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});
 await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});
 await waitFor(async()=>await evalJS("!document.querySelector('.art-dialog').open&&document.activeElement===document.querySelector('[data-gallery-image]')"),"art dialogue focus return");

 await viewport(1440,900);
 await navigateReady("/original-works/experiments");
 const active=async(count,text)=>assert(await evalJS(`document.querySelectorAll('.lab-exp-card').length===${count}&&document.querySelector('.lab-exp-filter[aria-current=page]').textContent===${JSON.stringify(text)}`),"Experiments filter lost selection",text);
 await active(3,"All work");
 await activate('.lab-exp-filter[href$="interactive"]',"/original-works/experiments?theme=interactive");
 await active(1,"Interactive");
 await activate('.lab-exp-filter[href="/original-works/experiments"]',"/original-works/experiments");
 await active(3,"All work");
 await activate('footer a[href="/original-works/research"]',"/original-works/research");
 assert(await evalJS("document.querySelectorAll('.lab-res-card .lab-res-details').length===4"),"Missing research disclosures","research");
 await activate('nav.lab-nav a[href="/original-works/archive"]',"/original-works/archive");
 assert(await evalJS("document.querySelectorAll('.lab-arc-entry').length===7"),"Archive parity regressed","archive");
 await activate('.lab-arc-feature[href="/original-works/reply"]',"/original-works/reply");
 await activate('.studio-brand',"/");
 await activate('.lab-archive a[href="/original-works/archive"]',"/original-works/archive");
 await navigateReady("/#experiences");
 assert(await evalJS("!!document.getElementById(location.hash.slice(1))"),"Broken established home anchor","#experiences");

 for(const theme of ["light","parchment","system","dark"]){
  await evalJS(`(()=>{const select=document.querySelector('#studio-appearance');select.value=${JSON.stringify(theme)};select.dispatchEvent(new Event('change'))})()`);
  await navigateReady("/original-works/works");
  assert(await evalJS("document.querySelector('#studio-appearance').value==="+JSON.stringify(theme)),
   "Appearance did not persist across visits",theme);
  if(theme==="light"||theme==="parchment")await snapshot("works-"+theme+"-1440");
 }
 await navigateReady("/original-works/games/severance");
 assert(await evalJS("document.documentElement.dataset.theme==='severance'"),"Dedicated horror theme missing","severance");
 console.log("ANEVUM_CLICK_JOURNEY_PASS");
}

async function resilienceChecks(){
 // Back/forward must restore the URL-owned filter and its actual result set.
 await viewport(1440,900);
 await navigateReady("/original-works/experiments");
 await activate('.lab-exp-filter[href$="interactive"]',"/original-works/experiments?theme=interactive");
 const history=await send("Page.getNavigationHistory");
 const filtered=history.entries[history.currentIndex],unfiltered=history.entries[history.currentIndex-1];
 assert(unfiltered?.url===base+"/original-works/experiments"&&filtered?.url===base+"/original-works/experiments?theme=interactive","Unexpected filter navigation history",{unfiltered,filtered});
 const revisit=async(entry,count,label)=>{
  await send("Page.navigateToHistoryEntry",{entryId:entry.id});
  await waitFor(async()=>await evalJS("location.href==="+JSON.stringify(entry.url)+"&&document.readyState==='complete'"),"history "+label);
  const result=await evalJS("({count:document.querySelectorAll('.lab-exp-card').length,label:document.querySelector('.lab-exp-filter[aria-current=page]')?.textContent})");
  assert(result.count===count&&result.label===label,"History did not restore the filter",result);
 };
 await revisit(unfiltered,3,"All work");
 await revisit(filtered,1,"Interactive");
 console.log("ANEVUM_PUBLIC_HISTORY_PASS");

 // Forced colors suppress shadows/background cues. Keep a non-color selected
 // indicator in each navigation region, independent of its keyboard outline.
 const marked=async(selector)=>{
  const current=await evalJS("(()=>{const link=document.querySelector("+JSON.stringify(selector)+");return {forced:matchMedia('(forced-colors:active)').matches,underline:!!link&&getComputedStyle(link).textDecorationLine.includes('underline'),visible:!!link&&link.getClientRects().length>0}})()");
  assert(current.forced&&current.underline&&current.visible,"Missing forced-colors selection indicator",{selector,...current});
 };
 await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"},{name:"forced-colors",value:"active"}]});
 await navigateReady("/original-works/search");
 await marked('.studio-search-link[aria-current="page"]');
 await snapshot("search-forced-colors-1440");
 await navigateReady("/original-works/works");
 await marked('.lab-nav a[aria-current="page"]');
 await marked('footer nav a[aria-current="page"]');
 await snapshot("works-forced-colors-1440");
 await viewport(390,844);
 await navigateReady("/original-works/works");
 await evalJS("document.querySelector('.lab-mobile summary').click()");
 await marked('.lab-mobile nav a[aria-current="page"]');
 await snapshot("menu-forced-colors-390");
 console.log("ANEVUM_PUBLIC_FORCED_COLORS_PASS");
 await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});

 // The enhancement script is optional. Verify native directory links and
 // menu behavior with page script execution disabled; don't relax the CSP.
 await send("Emulation.setScriptExecutionDisabled",{value:true});
 try {
  await navigateReady("/original-works/search");
  const fallback=await evalJS("(()=>{const form=document.querySelector('#studio-search'),link=document.querySelector('.search-results a[href=\"/original-works/reply\"]');return {hidden:form?.hidden,link:!!link&&link.getClientRects().length>0,title:document.querySelector('#search-results-title')?.textContent}})()");
  assert(fallback.hidden&&fallback.link&&fallback.title==="Site directory","Search directory must remain usable without scripts",fallback);
  await snapshot("search-no-script-390",{settle:false});
  await activate('.search-results a[href="/original-works/reply"]',"/original-works/reply");
  await evalJS("document.querySelector('.lab-mobile summary').click()");
  const menu=await evalJS("(()=>{const details=document.querySelector('.lab-mobile');const link=details.querySelector('a[href=\"/original-works/works\"]');return details.open&&!!link&&link.getClientRects().length>0})()");
  assert(menu,"Native mobile navigation is unavailable without scripts",menu);
  await activate('.lab-mobile nav a[href="/original-works/works"]',"/original-works/works");
 } finally {
  await send("Emulation.setScriptExecutionDisabled",{value:false});
 }
 console.log("ANEVUM_PUBLIC_STUDIO_RESILIENCE_PASS");
}

try {
 await waitFor(async()=>{if(server.exitCode!==null)throw Error("local server exited");return (await fetch(base+"/original-works")).status===200; },"loopback server");
 const candidate=process.env.CHROME_BIN||(["google-chrome","google-chrome-stable","chromium","chromium-browser"].map(binary=>{
  const lookup=spawnSync("which",[binary],{encoding:"utf8"});
  return lookup.status===0?lookup.stdout.trim():null;
 }).find(Boolean));
 if(!candidate)throw Error("No Chrome/Chromium executable found for public-studio browser QA");
 const version=spawnSync(candidate,["--version"],{encoding:"utf8"});
 if(version.error||version.status!==0)throw Error("Chromium is not executable: "+candidate);
 console.log("PUBLIC_STUDIO_BROWSER_BIN "+candidate+" | "+version.stdout.trim());
 let chromeStartupError=null,chromeStderr="";
 chrome=spawn(candidate,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--no-first-run","--disable-background-networking","--remote-debugging-address=127.0.0.1","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:["ignore","ignore","pipe"]});
 chrome.on("error",error=>{chromeStartupError=error;});
 chrome.stderr?.on("data",chunk=>{chromeStderr=(chromeStderr+String(chunk)).slice(-3000);});
 const devtools=await waitFor(async()=>{
  if(chromeStartupError)throw Error("Chrome startup error: "+chromeStartupError.message);
  if(chrome.exitCode!==null)throw Error("Chrome exited ("+chrome.exitCode+"): "+chromeStderr);
  const f=path.join(profile,"DevToolsActivePort");
  if(!existsSync(f))return null;
  const n=Number(readFileSync(f,"utf8").split(/\r?\n/)[0]);
  return Number.isInteger(n)&&n>0?n:null;
 },"Chrome DevTools",{failFast:true}).catch(error=>{throw Error(error.message+"; stderr: "+chromeStderr);});
 const target=await (await fetch("http://127.0.0.1:"+devtools+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);
 ws.addEventListener("message",ev=>{
  const data=JSON.parse(String(ev.data));
  if(!data.id||!pending.has(data.id))return;
  const waiter=pending.get(data.id);pending.delete(data.id);clearTimeout(waiter.timer);
  if(data.error)waiter.reject(Error(data.error.message));else waiter.resolve(data.result);
 });
 await new Promise((resolve,reject)=>{ws.addEventListener("open",resolve,{once:true});ws.addEventListener("error",reject,{once:true});});
 await send("Page.enable");await send("Runtime.enable");
 await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 for(const [width,height] of viewports){
  await viewport(width,height);
  for(const route of routes)await inspect(route,width,height);
 }
 await interactions();
 await resilienceChecks();
 console.log("ANEVUM_PUBLIC_STUDIO_BROWSER_QA_PASS");
} finally {
 for(const wait of pending.values()){clearTimeout(wait.timer);wait.reject(Error("Browser ending"));}pending.clear();
 if(ws)ws.close();
 // Chrome writes profile files while shutting down. Wait for process close
 // before removing the temporary profile; retry ENOTEMPTY on slow runners.
 let chromeClosed=null;
 if(chrome && chrome.exitCode===null && chrome.signalCode===null){
  chromeClosed=new Promise(resolve=>chrome.once("close",resolve));
  chrome.kill("SIGTERM");
 }
 if(server.exitCode===null && server.signalCode===null)server.kill("SIGTERM");
 if(chromeClosed)await Promise.race([chromeClosed,sleep(2500)]);
 if(chrome && chrome.exitCode===null && chrome.signalCode===null){
  chrome.kill("SIGKILL");
  await sleep(250);
 }
 rmSync(profile,{recursive:true,force:true,maxRetries:20,retryDelay:150});
}
