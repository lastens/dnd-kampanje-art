const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'}),files=new Map(),rows=[];
 try{
 for(const width of [1360,390]){
 const p=await browser.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:true});
 p.on('pageerror',e=>console.log(e.message));
 await p.route('**/*',async r=>{
 const q=r.request(),url=new URL(q.url()),k=url.pathname.split('/').pop();
 if(url.protocol==='file:')return r.continue();
 if(url.hostname!=='vsjhbwqkdegphryzqyif.supabase.co')return r.abort();
 if(url.pathname.startsWith('/auth'))return r.fulfill({json:{user:{id:'test'},access_token:'test',expires_in:3600}});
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
 await p.tap('#push');await p.waitForFunction(()=>document.getElementById('notice').innerText.startsWith('Lagret'),null,{timeout:30000});await p.context().close()
 }
 }finally{await browser.close()}
})()
