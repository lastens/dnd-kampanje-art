// Kjør med Node, Playwright og Chrome. Bare en isolert testprofil brukes.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const width of [360,390]){
   const p=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true});
   p.setDefaultTimeout(6000);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('https://**',r=>r.abort());
   await p.goto(pathToFileURL(path.join(__dirname,'Legacy.html')).href+'#stilvelger');
   const click=s=>p.getByText(s,{exact:true}).first().click();
   const fit=async()=>assert.ok(await p.evaluate(()=>innerWidth>=document.documentElement.scrollWidth),'Overløp ved '+width);
   const gen=(key,value)=>p.locator('[data-gen='+key+']').fill(value);
   const chooser=p.waitForEvent('filechooser');
   await click('Last opp referansebilder');
   await (await chooser).setFiles(path.join(__dirname,'../anchors/style-boards/style-anchor-04.webp'));
   await p.waitForSelector('[data-ref]');
   await gen('purpose','En alv');
   let lines;
   for(let i=0;i<8;i++){
    await gen('code',i&1?'123':'');
    await gen('board',i&2?'m123':'');
    await p.locator('[data-ref][value=full]').setChecked(!!(i&4));
    await click('Lag fire prompter');
    await p.waitForSelector('#gen-output pre');
    lines=await p.locator('#gen-output pre').allTextContents();
    assert.equal(lines.length,4);
    for(const line of lines){
     assert.equal(line.includes('--sref 123'),!!(i&1));
     assert.equal(line.includes('--p m123'),!!(i&2))
    }
    assert.equal((await p.locator('#gen-output').innerText()).includes('style-anchor-04.webp'),!!(i&4));
    await fit();
    await click('Tilbake til motiv og bilder')
   }
   const reopen=async()=>{
    await click('Lagrede prøver · 8');
    await click('Åpne prøve');
    assert.deepEqual(await p.locator('#gen-output pre').allTextContents(),lines);
    await fit()
   };
   await p.reload();
   await reopen();
   await click('Bruk v8 i A/B');
   await click('Klargjør A og B');
   await fit();
   const [a,b]=await p.locator('pre').allTextContents();
   assert.ok(a.includes('--p m123')&&b.includes('--sref 123'));
   assert.equal(b.replace(' --sref 123',''),a);
   await p.evaluate(()=>new Promise((ok,fail)=>{
    const q=indexedDB.open('legacy-workshop',1);
    q.onerror=fail;
    q.onsuccess=()=>{
     const tx=q.result.transaction('art','readwrite');
     tx.objectStore('art').clear();
     tx.oncomplete=()=>ok();
     tx.onerror=fail
    }
   }));
   await p.reload();
   await p.getByText('Mangler stilbilder · style-anchor-04.webp').waitFor();
   await click('Lag prompter');
   await reopen();
   await p.getByText('Mangler vedlegg · style-anchor-04.webp').waitFor();
   await click('Tilbake til motiv og bilder');
   await click('Fjern');
   await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')}});
   await click('Lag fire prompter');
   await p.waitForSelector('#gen-output pre');
   assert.match(await p.locator('#gen-output').innerText(),/ikke lagret/);
   await p.reload();
   await click('Lagrede prøver · 8');
   assert.deepEqual(errors,[]);
   await p.context().close();
   console.log('OK',width)
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
