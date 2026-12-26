const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await page.goto(require('url').pathToFileURL(require('path').resolve('Legacy.html')).href);
 await page.waitForFunction(()=>!!db);
 assert.deepEqual(await page.evaluate(async()=>{
 const key='legacy-verksted-stiler-1',v=JSON.stringify({trials:Array.from({length:12},(_,i)=>({id:i+1,rank:'gull'}))});
 localStorage.setItem(key,v);
 await new Promise(ok=>{const tx=db.transaction('art','readwrite');tx.objectStore('art').put(new Blob(['test']), 'test');tx.oncomplete=ok});
 const b=await LegacyArchive.pack(),x=await LegacyArchive.read(b);
 let rejected=false;try{await LegacyArchive.read(b.slice(0,-1))}catch{rejected=true}
 return [x.prefs[key]===v,await x.files[0].blob.text(),rejected]
 }),[true,'test',true]);
 const [d]=await Promise.all([page.waitForEvent('download'),page.getByText('Last ned full sikkerhetskopi').tap()]);
 assert.equal(await d.failure(),null);console.log('OK backup');
 }finally{await browser.close()}
})()
