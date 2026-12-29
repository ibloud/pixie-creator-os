const {test,before,after}=require('node:test'), assert=require('node:assert/strict'), {spawn}=require('node:child_process'), path=require('node:path');
const {chromium}=require('playwright');
let browser, server; const base='http://127.0.0.1:4197';
before(async()=>{
 server=spawn('python3',['-m','http.server','4197','--bind','127.0.0.1','--directory',path.resolve(__dirname,'..')],{stdio:'ignore'});
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({executablePath:process.env.PIXIE_CHROMIUM||undefined,headless:true});
});
after(async()=>{await browser?.close();server?.kill();});
test('local score round trip, narrow reading layout, rejection, no draft or server changes',async()=>{
 const p=await browser.newPage({acceptDownloads:true});const errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));await p.context().route('https://**/*',r=>r.abort());
 await p.goto(base+'/index.html');p.on('request',r=>requests.push(r.url()));
 await p.locator('#score-workbench summary').click();
 assert.equal(await p.locator('#score-native-open').isVisible(),false);
 await p.locator('#score-sample').click();
 await p.locator('#score-status').filter({hasText:'12 editable pitches'}).waitFor();
 const original=await p.evaluate(()=>window.PIXIE_SCORE_EXAMPLE);
 const draftBefore=await p.evaluate(()=>JSON.stringify(window.PixieCreatorWorkspace.draft()));
 await p.locator('#score-step').selectOption('C');await p.locator('#score-alter').selectOption('-1');await p.locator('#score-apply').click();
 assert.match(await p.locator('#score-status').textContent(),/C flat 5/);
 const downloadPromise=p.waitForEvent('download');await p.locator('#score-save').click();const download=await downloadPromise;
 assert.equal(download.suggestedFilename(),'revised-melody.musicxml');
 const chunks=[];for await(const c of await download.createReadStream())chunks.push(c);const xml=Buffer.concat(chunks).toString('utf8');
 const delta=await p.evaluate(({original,xml})=>{
  const parse=s=>new DOMParser().parseFromString(s,'application/xml');
  const a=parse(original),b=parse(xml),values=(doc,tag)=>Array.from(doc.querySelectorAll(tag)).map(e=>e.textContent);
  return {a:values(a,'duration'),b:values(b,'duration'),ha:values(a,'harmony'),hb:values(b,'harmony'),pitch:b.querySelector('pitch step').textContent,alter:b.querySelector('pitch alter').textContent,unchanged:values(a,'pitch').slice(1).join()===values(b,'pitch').slice(1).join()};
 },{original,xml});
 assert.deepEqual(delta.a,delta.b);assert.equal(delta.a.length,19);assert.deepEqual(delta.ha,delta.hb);assert.equal(delta.pitch,'C');assert.equal(delta.alter,'-1');assert.equal(delta.unchanged,true);
 p.on('dialog',d=>d.accept());await p.locator('#score-clear').click();
 await p.locator('#score-file').setInputFiles({name:'revised-melody.musicxml',mimeType:'application/xml',buffer:Buffer.from(xml)});
 await p.locator('#score-status').filter({hasText:'Local score loaded'}).waitFor();
 assert.equal(await p.locator('#score-step').inputValue(),'C');
 await p.locator('#score-file').setInputFiles({name:'bad.xml',mimeType:'application/xml',buffer:Buffer.from('<!DOCTYPE score-partwise SYSTEM "https://example.invalid/dtd"><score-partwise/>')});
 await p.locator('#score-status').filter({hasText:'External declarations'}).waitFor();assert.equal(await p.locator('#score-step').inputValue(),'C');
 assert.equal(await p.evaluate(()=>JSON.stringify(window.PixieCreatorWorkspace.draft())),draftBefore);
 for(const size of [20,40]) {
  await p.evaluate(size=>document.documentElement.style.setProperty('--creator-text-size',size+'px'),size);
  for(const width of [320,390,820,1440]){
   await p.setViewportSize({width,height:1180});
   const dimensions=await p.locator('.score-workbench').evaluate(e=>({overflow:e.scrollWidth>e.clientWidth+1,right:e.getBoundingClientRect().right,viewport:innerWidth,styles:document.styleSheets.length}));
   assert.equal(dimensions.overflow,false,size+' '+width);assert.ok(dimensions.right<=dimensions.viewport+1);assert.equal(dimensions.styles,1);
  }
 }
 assert.deepEqual(requests.filter(u=>!u.startsWith('blob:')),[]);assert.deepEqual(errors,[]);await p.close();
});
test('mock native bridge receives only bounded explicit operations and allows cancellation',async()=>{
 const p=await browser.newPage();
 await p.addInitScript(()=>{
  window.nativeCalls=[];
  Object.defineProperty(window,'webkit',{value:{messageHandlers:{pixieScoreFiles:{postMessage:async x=>{
    window.nativeCalls.push(x);return x.action==='open' ? {status:'ok',xml:window.PIXIE_SCORE_EXAMPLE} : {status:'cancelled'};
  }}}},configurable:true});
 });
 await p.goto(base+'/index.html');await p.locator('#score-workbench summary').click();
 assert.deepEqual(await p.evaluate(()=>window.nativeCalls),[]);
 await p.locator('#score-native-open').click();await p.locator('#score-status').filter({hasText:'Local Files score loaded'}).waitFor();
 await p.locator('#score-step').selectOption('E');await p.locator('#score-apply').click();
 await p.locator('#score-native-save').click();await p.locator('#score-status').filter({hasText:'Save cancelled'}).waitFor();
 const calls=await p.evaluate(()=>window.nativeCalls);
 assert.deepEqual(calls[0],{version:1,action:'open'});assert.equal(calls[1].version,1);assert.equal(calls[1].action,'save');assert.deepEqual(Object.keys(calls[1]).sort(),['action','version','xml']);assert.match(calls[1].xml,/<step>E<\/step>/);
 assert.equal(await p.locator('#score-step').inputValue(),'E');await p.close();
});
