const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const {chromium}=require('playwright');
let browser,server;const base='http://127.0.0.1:4197';
before(async()=>{
 server=spawn('python3',['-m','http.server','4197','--bind','127.0.0.1','--directory',path.resolve(__dirname,'..')],{stdio:'ignore'});
 for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({executablePath:process.env.PIXIE_CHROMIUM||undefined,headless:true});
});
after(async()=>{await browser?.close();server?.kill();});
test('production paths retain the draft, keyboard focus and explicit handoff boundary',async()=>{
 const page=await browser.newPage(),errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>{if(r.request().url().startsWith(base))return r.continue();external.push(r.request().url());return r.abort();});
 await page.goto(base);
 assert.equal(await page.locator('.studio-steps [aria-current="step"]').innerText(),'1. Current work');
 await page.getByRole('button',{name:'Open My PIXIE →'}).press('Enter');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'pixie-heading');
 assert.equal(await page.locator('#creator-return').isDisabled(),true);
 assert.equal(await page.locator('#creator-disconnect').isDisabled(),true);
 await page.locator('.studio-steps [data-go="prepare"]').click();
 await page.locator('#work-title').fill('My local production');
 await page.locator('#caption').fill('Keep this private');
 assert.equal(await page.locator('.studio-steps [aria-current="step"]').innerText(),'2. Prepare');
 assert.equal(await page.locator('nav[aria-label="Workspace"] [aria-current="page"]').innerText(),'My Studio');
 await page.locator('[data-view="hardware"]').click();
 assert.equal(await page.locator('.studio-steps [aria-current="step"]').count(),0);
 assert.match(await page.locator('#creator-hardware-status').innerText(),/not connected|unavailable/);
 await page.locator('.studio-steps [data-go="prepare"]').click();
 assert.equal(await page.locator('#work-title').inputValue(),'My local production');
 await page.locator('.studio-steps [data-go="share"]').click();
 assert.match(await page.locator('#clearance-status').textContent(),/clearance/i);
 await page.locator('.studio-steps [data-go="work"]').click();
 assert.equal(await page.locator('#active-heading').innerText(),'My local production');
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 await page.close();
});
test('production desk and affected routes reflow at standard and 200% text sizes',async()=>{
 const page=await browser.newPage();
 await page.goto(base);
 for(const size of [20,40])for(const width of [320,390,820,1440]){
   await page.setViewportSize({width,height:1000});
   await page.evaluate(size=>document.documentElement.style.setProperty('--creator-text-size',size+'px'),size);
   for(const view of ['work','pixie','connections','hardware','prepare','share','rights','audience','events','money']){
     const nav=page.locator('.studio-steps [data-go="'+view+'"],.sidebar [data-view="'+view+'"]').first();
     await nav.click();
     const layout=await page.evaluate(()=>{
       const scroll=document.documentElement.scrollWidth;
       const controls=Array.from(document.querySelectorAll('.studio-action-group button,.studio-action-group .button,.studio-steps button')).filter(x=>x.getClientRects().length);
       return {scroll,width:innerWidth,bad:controls.filter(x=>x.getBoundingClientRect().height<47||x.getBoundingClientRect().right>innerWidth+1).map(x=>x.innerText)};
     });
     assert.ok(layout.scroll<=layout.width+1,view+' '+width+' '+size+'px overflows '+JSON.stringify(layout));
     assert.deepEqual(layout.bad,[],view+' '+width+' '+size+'px');
   }
   await page.locator('.studio-steps [data-go="work"]').click();
   const action=await page.locator('.studio-context .studio-action-group').evaluate(el=>{
     const [a,b]=[...el.children].map(x=>x.getBoundingClientRect());
     return {gap:Math.max(b.left-a.right,b.top-a.bottom),sameRow:Math.abs(a.top-b.top)<1,sameHeight:Math.abs(a.height-b.height)<1,sameWidth:Math.abs(a.width-b.width)<1};
   });
   assert.ok(action.gap>=8,'CTA gap '+width+' '+size);
   assert.ok(!action.sameRow||(action.sameWidth&&action.sameHeight),'matched CTA geometry '+width+' '+size);
 }
 for(const width of [1366,1440]){
   await page.setViewportSize({width,height:1000});
   await page.evaluate(()=>document.documentElement.style.setProperty('--creator-text-size','20px'));
   const rects=await page.locator('.studio-paths .studio-action-group > *').evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();return {height:r.height,width:r.width};}));
   assert.ok(Math.max(...rects.map(r=>r.height))-Math.min(...rects.map(r=>r.height))<2,'all desktop path buttons have matching height '+width);
   assert.ok(Math.max(...rects.map(r=>r.width))-Math.min(...rects.map(r=>r.width))<2,'all desktop path buttons have matching width '+width);
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.evaluate(()=>document.documentElement.style.setProperty('--creator-text-size','20px'));
 await page.locator('.studio-steps [data-go="work"]').click();
 await page.evaluate(()=>scrollTo(0,0));
 if(process.env.PIXIE_DESK_SCREENSHOT){await page.screenshot({path:process.env.PIXIE_DESK_SCREENSHOT,fullPage:true});}
 await page.close();
});

test('production evidence deep link focuses the review heading',async()=>{
 const page=await browser.newPage();
 await page.goto(base+'/#production-evidence-heading');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'production-evidence-heading');
 assert.equal(await page.locator('#production-evidence-file').isVisible(),true);
 assert.match(page.url(),/#production-evidence-heading$/);
 await page.close();
});
