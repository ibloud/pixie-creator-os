const {test,before,after}=require('node:test'),assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path');
const {chromium}=require('playwright');let browser,server;const base='http://127.0.0.1:4189';
before(async()=>{server=spawn('python3',['-m','http.server','4189','--bind','127.0.0.1','--directory',path.resolve(__dirname,'..')],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}browser=await chromium.launch({executablePath:process.env.PIXIE_CHROMIUM||undefined,headless:true});});
after(async()=>{await browser?.close();server?.kill();});
async function page(){const p=await browser.newPage();await p.context().route('https://**/*',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>Synthetic destination</title><p>External app fixture, no authorization.</p>'}));await p.goto(base);await p.getByRole('button',{name:'My Apps',exact:true}).click();return p;}
test('add, configure, order, launch, return, persist and remove without losing current work',async()=>{
 const p=await page(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.locator('[data-go="prepare"]').first().click();await p.locator('#work-title').fill('Retain my original work');await p.locator('[data-view="connections"]').click();
 await p.getByRole('button',{name:'Add Duet to My Apps',exact:true}).click();await p.getByRole('button',{name:'Add Streamplace to My Apps',exact:true}).click();
 await p.locator('#my-app-stream-handle').fill('synthetic.test');await p.getByRole('button',{name:'Save Streamplace configuration'}).click();
 await p.getByRole('button',{name:'Move Streamplace earlier'}).click();
 assert.deepEqual(await p.locator('#added-apps article h3').allTextContents(),['Streamplace','Duet']);
 const popupPromise=p.waitForEvent('popup');await p.getByRole('link',{name:'Launch Duet ↗',exact:true}).click();const popup=await popupPromise;await popup.waitForLoadState();assert.equal(popup.url(),'https://duet.loptrlab.com/');assert.equal(await popup.evaluate(()=>window.opener),null);await popup.close();
 await p.locator('[data-go="prepare"]').first().click();assert.equal(await p.locator('#work-title').inputValue(),'Retain my original work');
 const saved=await p.evaluate(()=>PixieCreatorWorkspace.draft());assert.equal(saved.environment.apps[0].viewerHandle,'synthetic.test');
 await p.reload();await p.locator('[data-view="connections"]').click();assert.deepEqual(await p.locator('#added-apps article h3').allTextContents(),['Streamplace','Duet']);
 // Existing draft import/restore is also the Companion return format, not a new app database.
 await p.evaluate(value=>PixieCreatorWorkspace.restore(value),saved);await p.locator('[data-view="connections"]').click();
 await p.getByRole('button',{name:'Remove Duet',exact:true}).click();assert.equal(await p.evaluate(()=>document.activeElement.textContent.trim()),'Add Duet to My Apps','focus returns to the newly available app after removal');await p.reload();await p.locator('[data-view="connections"]').click();assert.equal(await p.getByRole('link',{name:'Launch Duet ↗',exact:true}).count(),0);assert.equal(await p.getByRole('button',{name:'Add Duet to My Apps',exact:true}).count(),1);assert.deepEqual(errors,[]);await p.close();
});
test('filter, keyboard and large-text reflow preserve accurate states',async()=>{
 const p=await page();await p.locator('#app-search').fill('Duet');assert.equal(await p.locator('#available-apps article').count(),1);assert.match(await p.locator('#my-apps-results').textContent(),/0 added and 1 available apps/);await p.locator('#app-search').fill('no matching app');assert.match(await p.locator('#my-apps-results').textContent(),/0 added and 0 available apps/);assert.match(await p.locator('#available-apps').textContent(),/No other apps match this filter/);await p.locator('#app-search').fill('');await p.locator('#app-category').selectOption('Audio');assert.equal(await p.locator('#available-apps article h3').textContent(),'plyr.fm');await p.locator('#app-category').selectOption('');
 const add=p.getByRole('button',{name:'Add PIXIE Companion to My Apps',exact:true});await add.focus();await add.press('Enter');await p.locator('#added-apps').getByText('PIXIE integration: Authorization required',{exact:true}).waitFor();await p.getByRole('button',{name:'Connect private project',exact:true}).click();assert.equal(await p.evaluate(()=>document.activeElement.id),'pixie-heading');
 await p.locator('[data-view="connections"]').click();await p.locator('.creator-reading summary').click();await p.locator('#creator-text-size').selectOption('28');
 for(const width of [320,390,820,1440]){await p.setViewportSize({width,height:1180});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'reflow '+width);}
 assert.equal(await p.getByRole('button',{name:'Add atcash to My Apps',exact:true}).isDisabled(),true);
 await p.setViewportSize({width:820,height:1180});if(process.env.PIXIE_APPS_SCREENSHOT)await p.screenshot({path:process.env.PIXIE_APPS_SCREENSHOT,fullPage:true});await p.close();
});
test('storage denial is explicit and existing page layouts load from a single scoped stylesheet',async()=>{
 const context=await browser.newContext();await context.addInitScript(()=>{Storage.prototype.setItem=function(){throw Error('Synthetic storage denial');};});const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.locator('[data-view="connections"]').click();await p.getByRole('button',{name:'Add Duet to My Apps',exact:true}).click();await p.locator('#my-apps-status').getByText('Browser saving is unavailable.',{exact:false}).waitFor();
 for(const [file,heading] of [['session.html','Keep your place'],['rave.html','Tarantula'],['morgue/','The Morgue'],['tools.html','']]){await p.goto(base+'/'+file);assert.equal(await p.evaluate(()=>document.styleSheets.length),1,file);assert.equal(await p.locator('link[rel="stylesheet"]').getAttribute('href'),file==='morgue/'?'../styles.css':'styles.css');if(heading)assert.match(await p.locator('h1').first().textContent(),new RegExp(heading,'i'));assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,file);}
 assert.deepEqual(errors,[]);await context.close();
});


test('tools prose fills its assigned panel without page overflow',async()=>{
 const p=await browser.newPage();
 await p.context().route('https://**/*',r=>r.fulfill({contentType:'text/plain',body:''}));
 await p.goto(base+'/tools.html');
 for(const width of [320,390,820,1440]){
  await p.setViewportSize({width,height:1000});
  const actual=await p.locator('.tools-page .hero-copy > p').last().evaluate(el=>{
   const parent=el.parentElement,style=getComputedStyle(parent);
   return {width:el.getBoundingClientRect().width,available:parent.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight),max:getComputedStyle(el).maxWidth,overflow:document.documentElement.scrollWidth>innerWidth+1};
  });
  assert.equal(actual.max,'none','no redundant paragraph measure '+width);
  assert.ok(Math.abs(actual.width-actual.available)<2,'hero text fills available width '+width);
  assert.equal(actual.overflow,false,'tools reflow '+width);
 }
 await p.close();
});

test('local DAW mix cancellation, invalid file and private confirmation are distinct',async()=>{
 const p=await browser.newPage(), errors=[], outside=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('blob:'))return r.continue();outside.push(u);return r.abort();});
 await p.goto(base+'/session.html');
 const old='Keep my first note', revised='I faded B over the final bar.';
 const note=p.locator('#note'), dialog=p.locator('#mix-dialog');
 await note.fill(old);await p.locator('#review').click();await p.locator('#confirm').click();
 assert.equal(await p.locator('#download').isEnabled(),true);
 const pcm=Buffer.alloc(44+1600);pcm.write('RIFF',0);pcm.writeUInt32LE(pcm.length-8,4);pcm.write('WAVEfmt ',8);pcm.writeUInt32LE(16,16);pcm.writeUInt16LE(1,20);pcm.writeUInt16LE(1,22);pcm.writeUInt32LE(8000,24);pcm.writeUInt32LE(16000,28);pcm.writeUInt16LE(2,32);pcm.writeUInt16LE(16,34);pcm.write('data',36);pcm.writeUInt32LE(1600,40);
 const valid={name:'private-synthetic.wav',mimeType:'audio/wav',buffer:pcm};
 await p.locator('#mix-open').press('Enter');await dialog.waitFor({state:'visible'});
 await p.locator('#mix-file').setInputFiles(valid);await p.locator('#mix-note').fill('Discard this note');
 await p.locator('#mix-cancel').click();await dialog.waitFor({state:'hidden'});
 assert.equal(await note.inputValue(),old);assert.equal(await p.locator('#download').isEnabled(),true);
 await p.locator('#mix-open').click();await p.locator('#mix-file').setInputFiles({name:'broken.wav',mimeType:'audio/wav',buffer:Buffer.from('not audio')});await p.locator('#mix-note').fill('Invalid file');
 await p.locator('#mix-approve').click();await p.getByText('Could not verify this mix or the session changed.',{exact:false}).waitFor({timeout:15000});
 assert.equal(await note.inputValue(),old);await p.locator('#mix-cancel').click();
 await p.locator('#mix-open').click();await p.locator('#mix-file').setInputFiles(valid);await p.locator('#mix-note').fill(revised);await p.locator('#mix-approve').click();await dialog.waitFor({state:'hidden',timeout:15000});
 assert.equal(await note.inputValue(),revised);assert.equal(await p.locator('#download').isEnabled(),false,'mix invalidates the earlier confirmation');
 assert.match(await p.locator('#audio').getAttribute('src'),/^blob:/);
 await p.locator('#review').click();await p.locator('#confirm').click();
 const value=await p.locator('#preview').inputValue(),record=JSON.parse(value);assert.equal(record.note,revised);assert.equal(record.audioIncluded,false);
 assert.ok(!value.includes('private-synthetic.wav')&&!value.includes('blob:'));assert.equal(await p.locator('#download').isEnabled(),true);
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);await p.close();
});
