// Isolated profiles, fixture images only. No network calls or generations.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const width of [390,1360]){
   const p=await browser.newPage({viewport:{width,height:900}});
   const errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   p.setDefaultTimeout(4500);
   await p.route('https://**',r=>r.abort());
   const click=s=>p.getByText(s,{exact:true}).first().click();
   const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+width);
   const upload=(role,file)=>p.locator('[data-lab-pick="'+role+'"]').setInputFiles(file);
   const file=path.join(__dirname,'../anchors/style-boards/style-anchor-04.webp');
   const sample=path.join(__dirname,'../atlas/proever/gnom-01.png');
   const fill=(id,v)=>p.locator('[data-flow="'+id+'"]').fill(v);
   const url=pathToFileURL(path.join(__dirname,'Legacy.html')).href;
   await p.goto(url+'#stilvelger');
   const fixture=(name,path,mimeType)=>({name,mimeType,buffer:require('node:fs').readFileSync(path)});
   await upload('reference',[fixture('style-anchor-01.png',sample,'image/png'),fixture('felix_blackwood.Avatar_1777206042873_1f4a368f.webp',file,'image/webp')]);
   await p.waitForSelector('.gen-analysis b',{state:'attached'});
   await fit();
   await fill('draft.notes','Håndtegnet fantasytegneserie i tusj');
   await click('Foreslå stilord');
   await click('Bruk forslaget');
   const base=await p.inputValue('[data-flow="draft.required"]');
   assert.ok(base.split('\n').length>=4);
   await fill('draft.name','Teststil');
   await fill('draft.required',base+'\nwatercolor wash');
   await fill('draft.optional','mossy stones');
   await click('Oppdater valg for motivene');
   await p.locator('[data-flow="draft.motifs.2.tag0"]').check();
   await p.locator('[data-flow="draft.motifs.1.use"]').uncheck();
   await fit();
   await click('Videre til prøvetegninger');
   await click('Lag fire prøveprompter');
   await p.waitForSelector('#flow-lines');
   const lines=()=>p.locator('#flow-lines pre').allTextContents();

   // Isolated fixture with the same plan and two-style mix as rounds 11 and 12.
   await click('Videre til finjustering');
   const plan=JSON.parse(require('node:fs').readFileSync(path.join(__dirname,'../runde-11/plan.json'),'utf8'));
   plan.fra=1;
   await p.locator('#round-plan').setInputFiles({name:'plan.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))});
   await click('Opprett ny prøverunde');
   await p.locator('[data-mix-key] input[type=checkbox]').nth(1).check();
   await click('Opprett prøve med valgte stilbilder');
   const actual=()=>p.locator('#flow-lines article > pre').allTextContents();
   const original=await actual();
   assert.match(original[0],/rounded ears/);
   assert.doesNotMatch(original[0],/cm tall|halfling/);
   assert.match(original[1],/91 cm tall/);
   assert.match(original[1],/169 cm tall/);
   assert.doesNotMatch(original[1],/weight on both feet/);
   assert.doesNotMatch(original[3],/upright stance/);
   assert.doesNotMatch(original[1],/forge|smith|gnome/);
   assert.match(original[2],/mossy stones/);
   assert.doesNotMatch(original[2],/cm tall|halfling|ear rims/);
   assert.match(original[3],/124 cm tall/);
   assert.match(original[3],/185 cm tall/);
   assert.match(original[3],/lower tusks/);
   // Remove rule metadata only in this disposable browser to emulate older saved rounds.
   await p.evaluate(()=>{
    const trials=Workshop.current().lab.trials;
    const t=trials.at(-1),s=Workshop.current().lab.recipes.find(v=>v.id===t.recipeId).recipe.style;
    t.ruleModels.forEach((m,i)=>{m.rows.forEach(r=>{if(r.kind==='race')r.on=false});t.draft.output.lines[i][1]=PromptRules.renderLine(s,i,m)});
    delete t.ruleModels; delete trials.at(-2).ruleModels;Workshop.persist()
   });
   await p.reload();await p.waitForSelector('#flow-lines');
   const before=await actual();
   const edit=i=>p.getByRole('button',{name:/Se og endre regler/}).nth(i).click();
   await edit(1);
   const preview=()=>p.innerText('#rule-line');
   assert.equal(await preview(),before[1]);
   await click('Bruk foreslåtte atlasregler');
   assert.match(await preview(),/91 cm tall/);
   assert.doesNotMatch(await preview(),/craftsman|forge/);
   const row=word=>p.locator('dialog label').filter({hasText:word}).locator('input');
   await row('watercolor wash').uncheck();
   assert.doesNotMatch(await preview(),/watercolor wash/);
   await row('Utsnitt og handling').uncheck();
   assert.doesNotMatch(await preview(),/Side view showing/);
   await row('91 cm').uncheck();
   assert.doesNotMatch(await preview(),/91 cm/);
   await p.locator('[data-rule-tab="3"]').click();
   await click('Bruk foreslåtte atlasregler');
   assert.match(await preview(),/lower tusks/);
   await fit();
   await click('Lagre som ny prøverunde');
   await p.reload();await p.waitForSelector('#flow-lines');
   const after=await actual();
   assert.equal(after[0],before[0]);assert.equal(after[2],before[2]);
   assert.match(after[1],/slim wrists/);assert.doesNotMatch(after[1],/watercolor wash|91 cm tall/);
   assert.match(after[3],/lower tusks/);assert.match(after[3],/watercolor wash/);
   assert.equal(await p.locator('#flow-lines article details pre').count(),4);
   await edit(1);
   assert.equal(await preview(),after[1]);
   await p.locator('#race-add').selectOption('elf');
   assert.match(await preview(),/ear rims/);
   await p.keyboard.press('Escape');
   assert.deepEqual(await actual(),after);
   await click('Stiler og historikk · 4 runder');
   await click('Runde 3 · Teststil · Fire motiver');
   await click('Vis prompter og last opp');
   assert.deepEqual(await actual(),before);
   assert.deepEqual(await p.evaluate(()=>['A half-elf','En skoggnom','Felix Blackwood','An elven man','A dwarf and an orc'].map(t=>PromptRules.detect(t).ids)),[['half_elf'],['forest_gnome'],['halfling'],['elf'],['dwarf','orc']]);
   assert.deepEqual(errors,[]);
   console.log('Regler OK',width);
   await p.context().close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
