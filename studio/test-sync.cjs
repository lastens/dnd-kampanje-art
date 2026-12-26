const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'}),files=new Map(),rows=[],jobs=new Map(),errors=[];
 try{
 for(const width of [1360,390]){
 let missing=true;
 const p=await browser.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:true});
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 await p.route('**/*',async r=>{
 const q=r.request(),url=new URL(q.url()),k=url.pathname.split('/').pop();
 if(url.protocol==='file:')return r.continue();
 if(url.hostname!=='vsjhbwqkdegphryzqyif.supabase.co')return r.abort();
 if(url.pathname.startsWith('/auth'))return r.fulfill({json:{user:{id:'test'},refresh_token:'r',access_token:'test',expires_in:3600}});
 if(url.pathname.endsWith('/legacy-review')){
  const job=jobs.get(q.postDataJSON().id);assert.equal(job.status,'queued');if(missing){missing=false;return r.fulfill({json:{state:'missing_key'}})}job.status='processing';return r.fulfill({json:{state:'processing'}})
 }
 if(url.pathname.endsWith('/legacy_reviews')){
 if(q.method()==='POST'){const j=q.postDataJSON();assert.equal(j.rev,rows[0].rev);assert(!jobs.has(j.id));jobs.set(j.id,{...j,status:'queued'});return r.fulfill({json:{}})}
 const j=jobs.get(url.searchParams.get('id').slice(3));return r.fulfill({json:j?[j]:[]})
 }
 if(url.pathname.startsWith('/rest')){
 if(q.method()==='POST')rows.unshift(q.postDataJSON());
 return r.fulfill({json:rows.slice(0,1)})
 }
 if(q.method()==='POST'){files.set(k,q.postDataBuffer());return r.fulfill({json:{}})}
 return r.fulfill({body:files.get(k)})
 });
 await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href+'#stilvelger');
 await p.fill('[type=email]','test@example.org');await p.fill('[type=password]','testtest');await p.tap('#login .primary');
 if(width>500)await p.setInputFiles('#importer input',process.argv[2]);
 try{await p.waitForSelector('body.ready',{timeout:60000})}catch(e){console.log(await p.innerText('#notice'));throw e}
 if(width===390)await p.getByText('3 · Prøvetegninger',{exact:true}).first().tap();
 assert.match(await p.locator('body').innerText(),/12 runder/);
 console.log(width,files.size,rows.length,await p.evaluate(()=>document.documentElement.scrollWidth));
 await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>window.copied=value}}));
 const buttons=p.getByRole('button',{name:'Kopier med stilreferanser',exact:true});
 assert.equal(await buttons.count(),4);
 for(let i=0;i<4;i++){
  await buttons.nth(i).tap();
  const text=await p.evaluate(()=>window.copied);
  assert.equal(text,await p.locator('#flow-lines article > pre').nth(i).textContent());
  assert.match(text,/--sw 100 --sref https:.*style-anchor-01\.png::1 https:.*felix\.webp::1$/);
 }
 console.log('4 x sref OK');

 const upload=async i=>p.locator('[data-lab-pick="mj:'+i+'"]').setInputFiles(Array(2).fill(require('path').resolve('../atlas/proever/gnom-01.png')));
 const initial=jobs.size;
 for(let i=0;i<4;i++){
 await upload(i);
 await p.waitForFunction(([i,num])=>document.querySelectorAll('#flow-lines article')[i].innerText.includes('Se resultater · '+num),[i,initial?4:2],{timeout:8000})
 }
 await p.waitForFunction(()=>document.body.innerText.includes('Se resultater'));
 await p.getByText('Videre til finjustering',{exact:true}).first().tap();
 await p.waitForSelector('[data-rank]',{state:'attached'});
 await p.locator('[data-rank]').last().selectOption('1');
 await p.waitForFunction(()=>document.querySelector('#notice').innerText.startsWith('Lagret'));
 await p.getByText('Send til KI-vurdering',{exact:true}).tap();
 await p.getByText(/OpenAI-nøkkel mangler/).first().waitFor();
 await p.getByText('Send til KI-vurdering',{exact:true}).tap();
 await p.getByText(/Vurderes ·/).first().waitFor();
 assert.equal(jobs.size,initial+1);
 const job=Array.from(jobs.values()).at(-1);
 console.log('queue',job.count_images,job.rev);
 assert.equal(job.count_images,(initial+1)*8);
 const score={poeng:8.5,grunn:'test'};
 job.status='done';job.result={bilder:Array.from({length:job.count_images},(_,i)=>({nr:i+1,kunst:score,anatomi:score,bestilling:score,stil:score})),forslag:'Testforslag'};
 await p.reload();await p.waitForSelector('#score-summary',{timeout:30000});
 await p.getByText(/Vurdering mottatt/).first().waitFor();
 await p.waitForFunction(()=>document.querySelector('#notice').innerText.startsWith('Lagret'));
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 console.log('auto + review OK',width);
 const n=rows.length;
 rows.unshift({...rows[0],rev:rows[0].rev+1});
 await p.locator('[data-rank]').last().selectOption('out');
 await p.waitForFunction(()=>document.querySelector('#notice').innerText.includes('Nyere versjon'));
 assert.equal(rows.length,n+1);
 console.log('conflict safe',width);
 await p.context().close()
 }
 }finally{await browser.close()}
})()
