// Node + Playwright + Chrome. Separate local profile, no Midjourney requests.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:!process.argv.includes('--show')});
 try{
  for(const width of [390,1360]){
   const p=await browser.newPage({viewport:{width,height:850}});
   const errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   p.setDefaultTimeout(7000);
   await p.route('https://**',r=>r.abort());
   await p.goto(pathToFileURL(path.join(__dirname,'Legacy.html')).href+'#stilvelger');
   const click=s=>p.getByText(s,{exact:true}).first().click();
   const upload=(role,file)=>p.locator('[data-lab-pick="'+role+'"]').setInputFiles(file);
   const field=k=>p.locator('[data-mj-field="'+k+'"]');
   const lines=()=>p.locator('#gen-output pre').allTextContents();
   const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const goal=path.join(__dirname,'../anchors/style-boards/style-anchor-04.webp');
   const sample=path.join(__dirname,'../atlas/proever/gnom-01.png');
   await upload('reference',goal);
   await p.waitForSelector('.gen-analysis b');
   await p.locator('[data-gen=purpose]').fill('En alv i samme oppsett som gnomen');
   await p.locator('[data-gen=board]').fill('m123');
   await p.locator('[data-gen=code]').fill('123');
   await click('Lag fire prompter');
   await p.waitForSelector('#gen-output pre');
   const first=await lines();
   assert.equal(first.length,4);
   await p.getByText('Kopier tekst',{exact:true}).nth(1).click();
   await upload('mj:1',sample);
   await p.locator('#mj-analysis').getByText(/Delvis treff|Avvik|Treff/).first().waitFor();
   assert.equal(await field('actual').inputValue(),first[1]);
   assert.match(await field('files').inputValue(),/style-anchor-04/);
   await field('subject').selectOption('miss');
   await field('anatomy').selectOption('miss');
   await field('note').fill('Testdata · roligere flater');
   await field('extra').fill('Test · 37219, personlig tilpasning av');
   await field('confirmed').check();
   await field('files').fill('Test · style-anchor-04.webp');
   assert.equal(await field('confirmed').isChecked(),false);
   await field('confirmed').check();
   await click('♡ Favoritt');
   await p.locator('#mj-edit').selectOption('hard');
   await fit();
   await click('Lag ny prøverunde');
   await p.getByText('Tilbake til runde 1',{exact:true}).waitFor();
   const second=await lines();
   assert.equal(second.length,4);
   for(const [i,line] of second.entries()){
    assert.equal(line,first[i].replace('defined shadow shapes with softened transitions','crisp shadow planes with distinct hard edges'));
    assert.notEqual(line,first[i])
   }
   assert.equal(await p.locator('#mj-review').count(),0);
   await upload('grid:2',sample);
   await p.locator('[data-pick=all]').click();
   await p.locator('[data-pick=use]').click();
   await p.waitForSelector('#mj-review');
   assert.equal(await p.locator('.mj-strip button').count(),4);
   assert.equal(await field('actual').inputValue(),second[2]);
   await click('P3 · rute 3');
   await field('note').fill('Testdata · rute 3');
   await field('confirmed').check();
   await fit();
   await click('Tilbake til runde 1');
   assert.deepEqual(await lines(),first);
   await p.reload();
   await p.waitForSelector('#mj-review');
   assert.deepEqual(await lines(),first);
   assert.equal(await field('note').inputValue(),'Testdata · roligere flater');
   assert.equal(await field('subject').inputValue(),'miss');
   assert.equal(await field('anatomy').inputValue(),'miss');
   assert.equal(await field('confirmed').isChecked(),true);
   assert.match(await field('extra').inputValue(),/37219/);
   assert.equal(await p.locator('#mj-review img').count(),2);
   await p.getByText('Fjern fra favoritter').waitFor();
   await click('Åpne runde 2');
   assert.deepEqual(await lines(),second);
   assert.equal(await field('note').inputValue(),'Testdata · rute 3');
   await click('P3 · rute 1');
   assert.equal(await field('note').inputValue(),'');
   await click('Ny runde med resultatet i Styles');
   await p.getByText('Tilbake til runde 2',{exact:true}).waitFor();
   assert.deepEqual(await lines(),second);
   assert.match(await p.locator('#gen-output').innerText(),/gnom-01/);
   await click('Tilbake til runde 2');
   assert.equal(await p.locator('.mj-strip button').count(),4);
   assert.deepEqual(errors,[]);
   console.log('OK ·',width);
   await p.context().close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
