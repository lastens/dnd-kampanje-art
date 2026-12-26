const LegacyArchive=(()=>{
 const keys=['legacy-s1','legacy-s1-v9','legacy-verksted-stiler-1','legacy-blanding-1'];
 async function hash(blob){
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')
 }
 async function snapshot(cached){
  if(!db)throw Error('Bildelageret er utilgjengelig');
  const prefs=Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]));
  const parts=[],files=[];
  await new Promise((ok,fail)=>{
   const tx=db.transaction('art'),r=tx.objectStore('art').openCursor();
   tx.onabort=()=>fail(Error('Lesefeil'));tx.oncomplete=ok;
   r.onsuccess=()=>{const c=r.result;if(c){const b=c.value;parts.push(b);files.push({key:c.key,type:b.type,size:b.size,name:b.name,modified:b.lastModified});c.continue()}}
  });
  for(const [i,b] of parts.entries())files[i].sha=cached?.get(files[i].key)||await hash(b);
  return {prefs,files:files.map((f,i)=>({...f,blob:parts[i]}))}
 }
 async function pack(){
  const {prefs,files:items}=await snapshot(),parts=items.map(f=>f.blob),files=items.map(({blob,...f})=>f);
  const header=new Blob([JSON.stringify({version:1,prefs,files})]);
  return new Blob([String(header.size).padStart(12,'0'),await hash(header),header,...parts],{type:'application/octet-stream'})
 }
 async function read(blob){
  const n=Number(await blob.slice(0,12).text()),h=blob.slice(76,76+n);
  if(await hash(h)!==await blob.slice(12,76).text())throw Error('Skadet innholdsfortegnelse');
  const data=JSON.parse(await h.text());let start=76+n;
  if(data.version!==1)throw Error('Ukjent versjon');
  for(const f of data.files){
   const b=blob.slice(start,start+f.size,f.type);start+=f.size;
   if(await hash(b)!==f.sha)throw Error('Skadet bildefil');
   f.blob=f.name?new File([b],f.name,{type:f.type,lastModified:f.modified}):b
  }
  if(start!==blob.size)throw Error('Feil størrelse');
  return data
 }
 const btn=document.createElement('button');
 btn.textContent='Last ned full sikkerhetskopi';
 document.querySelector('footer').append(btn);
 btn.onclick=async()=>{
  btn.disabled=true;btn.textContent='Kontrollerer kopien …';
  try{
   const b=await pack(),data=await read(b),a=document.createElement('a');
   a.href=URL.createObjectURL(b);a.download='Legacy-'+Date.now()+'.legacy';a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),60000);
   toast('Kopien inneholder '+data.files.length+' bildefiler')
  }catch(e){toast('Kopiering feilet. '+e.message)}
  finally{btn.disabled=false;btn.textContent='Last ned full sikkerhetskopi'}
 };
 return {pack,read,keys,snapshot,hash}
})();
