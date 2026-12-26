const {test,before,after}=require('node:test'),assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path');
const {chromium}=require('playwright');let browser,server;const base='http://127.0.0.1:4191';
before(async()=>{
 server=spawn('python3',['-m','http.server','4191','--bind','127.0.0.1','--directory',path.resolve(__dirname,'..')],{stdio:'ignore'});
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({executablePath:process.env.PIXIE_CHROMIUM||undefined,headless:true});
});
after(async()=>{await browser?.close();server?.kill();});
test('My Studio sample selection, private record, empty state and reading controls',async()=>{
 const p=await browser.newPage({acceptDownloads:true}),errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));await p.context().route('https://**/*',route=>route.abort());
 await p.goto(base+'/index.html');
 p.on('request',r=>requests.push(r.url()));
 await p.locator('#sample-picker summary').focus();await p.locator('#sample-picker summary').press('Enter');
 await p.locator('#sample-status').filter({hasText:'132 recordings match.'}).waitFor();
 await p.locator('#sample-query').fill('hip-hop beats');
 assert.match(await p.locator('#sample-status').textContent(),/1 recordings match/);
 await p.locator('#sample-query').fill('A Good Start');
 await p.locator('#sample-select').selectOption('fma-182157');
 assert.equal(await p.locator('#sample-title').textContent(),'A Good Start');
 assert.equal(await p.locator('#sample-source').getAttribute('href'),'https://citizen-dj.labs.loc.gov/items/loc-fma/fma-182157/');
 assert.equal(await p.locator('#sample-save').isDisabled(),true);
 await p.locator('#sample-reviewed').check();
 const expected=JSON.parse(await p.locator('#sample-record').inputValue());
 assert.equal(expected.itemReviewedByUser,true);
 assert.match(expected.suggestedCredit,/Monplaisir/);
 assert.equal(expected.clearance,'not determined by PIXIE');
 const pending=p.waitForEvent('download');await p.locator('#sample-save').click();const downloaded=await pending;
 assert.equal(downloaded.suggestedFilename(),'fma-182157-source.json');
 const stream=await downloaded.createReadStream(),chunks=[];
 for await(const chunk of stream)chunks.push(chunk);
 assert.deepEqual(JSON.parse(Buffer.concat(chunks).toString('utf8')),expected);
 // No third-party audio/network traffic; the only picker data fetch is its local metadata.
 assert.deepEqual(requests.filter(u=>!u.startsWith(base)&&!u.startsWith('blob:')),[]);
 assert.equal(requests.filter(u=>u.endsWith('/data/citizen-dj-fma.json')).length,1);
 for(const size of [20,40]){
  await p.evaluate(size=>document.documentElement.style.setProperty('--creator-text-size',size+'px'),size);
  for(const width of [320,390,820,1440]){
   await p.setViewportSize({width,height:1180});
   const detail=await p.locator('.sample-picker').evaluate(el=>({overflow:el.scrollWidth>el.clientWidth+1,within:el.getBoundingClientRect().right<=innerWidth+1,styles:document.styleSheets.length,size:getComputedStyle(el).fontSize}));
   assert.equal(detail.overflow,false,`${size}px ${width} picker content`);assert.equal(detail.within,true);assert.equal(detail.styles,1);assert.equal(detail.size,size+'px');
  }
 }
 await p.locator('#sample-query').fill('no matching source xyz');assert.match(await p.locator('#sample-status').textContent(),/No matching/);
 assert.equal(await p.locator('#sample-detail').isVisible(),false);
 await p.locator('#sample-query').fill('A Good Start');await p.locator('#sample-select').selectOption('fma-182157');
 assert.equal(await p.locator('#sample-save').isDisabled(),true,'review is cleared on changed search/selection');
 await p.locator('#sample-clear').click();assert.equal(await p.evaluate(()=>document.activeElement.id),'sample-select');
 await p.locator('[data-go="prepare"]').first().click();assert.equal(await p.locator('#credits').inputValue(),'','no automatic mutation of sharing draft');
 assert.deepEqual(errors,[]);await p.close();
});
test('failed local catalogue can retry without sending requests to third-party services',async()=>{
 const p=await browser.newPage();await p.context().route('https://**/*',route=>route.abort());
 const local=base+'/data/citizen-dj-fma.json';await p.route(local,route=>route.fulfill({status:503,body:''}));
 await p.goto(base+'/index.html');await p.locator('#sample-picker summary').click();
 await p.locator('#sample-retry').waitFor();assert.match(await p.locator('#sample-status').textContent(),/unavailable/);
 await p.unroute(local);await p.locator('#sample-retry').click();
 await p.locator('#sample-status').filter({hasText:'132 recordings match.'}).waitFor();
 await p.close();
});
