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
   await p.goto(pathToFileURL(path.join(__dirname,'Legacy.html')).href+'#laboratorium');
   const click=s=>p.getByText(s,{exact:true}).first().click();
   const fit=async()=>assert.ok(await p.evaluate(()=>innerWidth>=document.documentElement.scrollWidth),'Overløp ved '+width);
   const gen=(key,value)=>p.locator('[data-gen='+key+']').fill(value);
   const chooser=p.waitForEvent('filechooser');
   await click('Last opp referansebilder');
   await (await chooser).setFiles(path.join(__dirname,'../anchors/style-boards/style-anchor-04.webp'));
   await p.waitForSelector('[data-ref]');
   await p.locator('.gen-analysis b').first().waitFor();
   const review=await p.locator('.gen-analysis').innerText();
   for(const label of ['Strek','Skygger','Detaljer','Farger','usikkert','foreslått'])assert.ok(review.includes(label));
   const upload=p.waitForEvent('filechooser');
   await click('Last opp referansebilder');
   await (await upload).setFiles(path.join(__dirname,'../atlas/proever/gnom-01.png'));
   const role=p.locator('[data-role-ref="1"]');
   await role.waitFor();
   await p.getByText(/spriker fra gnom-01/).first().waitFor();
   await p.locator('[data-ref="1"][value="full"]').check();
   await role.selectOption('layout');
   assert.equal(await p.locator('[data-ref="1"]').count(),0);
   await gen('purpose','En alv i samme oppsett som gnomen, uten at gnomens anatomiske trekk følger med.');
   await click('Lag fire prompter');
   await p.waitForSelector('#gen-output pre');
   const sheet=await p.locator('#gen-output pre').allTextContents();
   assert.equal(sheet.length,4);
   for(const line of sheet){
    for(const word of ['An elf','long legs','narrow beardless jaw','two side by side','identical scale','straight front view','strict right facing','--ar 1:1'])assert.ok(line.includes(word),line);
    assert.doesNotMatch(line,/gnom|samme|oppsett|compact adult|rounded nose/i)
   }
   const result=await p.locator('#gen-output').innerText();
   assert.match(result,/Krever bilde i Styles/);
   assert.match(result,/style-anchor-04.webp/);
   assert.doesNotMatch(result,/gnom/i);
   await fit();
   await click('Tilbake til motiv og bilder');
   await click('Illustrasjon');
   await click('Lag fire prompter');
   await p.waitForSelector('#gen-output pre');
   const scene=await p.locator('#gen-output pre').allTextContents();
   for(const line of scene){
    assert.match(line,/--ar 3:2/);
    assert.doesNotMatch(line,/gnom|oppsett|turnaround|right facing/i);
    assert.equal(line.split('Fantasy illustration')[1].split('--ar')[0],sheet[0].split('Fantasy illustration')[1].split('--ar')[0])
   }
   assert.match(await p.locator('#gen-output').innerText(),/Stil v1/);
   await click('Tilbake til motiv og bilder');
   await p.locator('.gen-ref').nth(1).getByText('Fjern').click();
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
    await click('Lagrede prøver · 10');
    await click('Åpne prøve');
    assert.deepEqual(await p.locator('#gen-output pre').allTextContents(),lines);
    await fit()
   };
   await p.reload();
   await reopen();
   await click('Bruk v9 i A/B');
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
   await click('Lagrede prøver · 10');
   assert.deepEqual(errors,[]);
   await p.context().close();
   console.log('OK',width)
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
