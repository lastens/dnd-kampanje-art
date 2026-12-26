// Stilgalleriet bruker samme bildelager som resten av verkstedet. Ingen opplasting.
const StyleFiles=(()=>{
 const number=(n,total)=>String(n).padStart(Math.max(2,String(total).length),'0');
 function safeName(value){
  const name=String(value||'').normalize('NFC').split(/[\\/]/).pop()
   .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,'')
   .replace(/[:*?"<>|]+/g,'-').trim().replace(/\.(png|jpe?g|webp|zip)$/i,'')
   .replace(/^[. ]+|[. ]+$/g,'').replace(/\s+/g,' ');
  const short=Array.from(name).slice(0,55).join('').trim()||'Legacy';
  return /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(short)?'_'+short:short;
 }
 async function format(blob){
  const a=new Uint8Array(await blob.slice(0,12).arrayBuffer());
  if(a[0]===255&&a[1]===216&&a[2]===255)return 'jpg';
  if([137,80,78,71,13,10,26,10].every((v,i)=>a[i]===v))return 'png';
  if(String.fromCharCode(...a.slice(0,4),...a.slice(8,12))==='RIFFWEBP')return 'webp';
  throw Error('Ukjent bildeformat');
 }
 async function decode(url){
  const image=new Image();
  if(/^https?:/i.test(url)&&new URL(url).origin!==location.origin)image.crossOrigin='anonymous';
  image.src=url;
  await image.decode();
  if(!image.naturalWidth||!image.naturalHeight)throw Error('Uleselig bilde');
  return image;
 }
 function store(key,file){
  if(!db)return;
  return new Promise((ok,fail)=>{
   const tx=db.transaction('art','readwrite'),art=tx.objectStore('art');
   tx.oncomplete=ok;
   tx.onabort=tx.onerror=fail;
   if(file)art.put(file,key);else art.delete(key);
  });
 }
 async function add(files){
  const added=[];
  let invalid=0,failed=0;
  for(const file of Array.from(files||[])){
   let url;
   try{
    if(file.size>24e6||!file.size||(file.type&&!/^image\/(png|jpe?g|webp)$/i.test(file.type)))throw Error();
    await format(file);
    url=URL.createObjectURL(file);
    await decode(url);
   }catch{
    if(url)URL.revokeObjectURL(url);
    invalid++;continue;
   }
   try{
    const key='builder:'+(crypto.randomUUID?.()||crypto.getRandomValues(new Uint32Array(4)).join('-'));
    await store(key,file);
    cache[key]=url;
    added.push({key,name:file.name});
   }catch{URL.revokeObjectURL(url);failed++}
  }
  const notices=[];
  if(invalid)notices.push(invalid+' utelatt. Velg lesbare PNG-, JPG- eller WebP-bilder på maks 24 MB.');
  if(failed)notices.push(failed+' kunne ikke lagres. Sjekk ledig plass.');
  if(!db&&added.length)notices.push('Bildene er bare tilgjengelige i denne økten.');
  if(notices.length)toast(notices.join(' '));
  return added;
 }
 async function remove(key){
  if(typeof key!=='string'||!key.startsWith('builder:'))return false;
  try{await store(key,null)}
  catch{toast('Kunne ikke fjerne bildet fra nettleseren.');return false}
  if(cache[key])URL.revokeObjectURL(cache[key]);
  delete cache[key];
  return true;
 }

 // ZIP med lagringsmetode 0. Originalene ligger som Blob-deler uten ny bildekoding.
 const crcTable=Uint32Array.from({length:256},(_,n)=>{
  for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0);
  return n;
 });
 function archive(){
  const parts=[],directory=[],now=new Date();
  let offset=0,dirSize=0;
  async function append(name,blob){
   const bytes=new TextEncoder().encode(name);
   if(directory.length>=65534||offset+blob.size+dirSize+2*bytes.length+98>=0xffffffff)throw RangeError();
   let crc=0xffffffff;
   for(const b of new Uint8Array(await blob.arrayBuffer()))crc=(crc>>>8)^crcTable[(crc^b)&255];
   const header=new Uint8Array(30+bytes.length),h=new DataView(header.buffer);
   h.setUint32(0,0x04034b50,true);
   h.setUint16(4,20,true);
   h.setUint16(6,0x800,true); // UTF-8
   h.setUint16(10,(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1),true);
   h.setUint16(12,((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate(),true);
   h.setUint32(14,~crc,true);
   h.setUint32(18,blob.size,true);
   h.setUint32(22,blob.size,true);
   h.setUint16(26,bytes.length,true);
   header.set(bytes,30);
   const entry=new Uint8Array(46+bytes.length),d=new DataView(entry.buffer);
   d.setUint32(0,0x02014b50,true);
   d.setUint16(4,20,true);
   entry.set(header.subarray(4,30),6);
   d.setUint32(42,offset,true);
   entry.set(bytes,46);
   parts.push(header,blob);
   directory.push(entry);
   offset+=header.length+blob.size;
   dirSize+=entry.length;
  }
  function finish(){
   const end=new DataView(new ArrayBuffer(22));
   end.setUint32(0,0x06054b50,true);
   end.setUint16(8,directory.length,true);
   end.setUint16(10,directory.length,true);
   end.setUint32(12,dirSize,true);
   end.setUint32(16,offset,true);
   return new Blob([...parts,...directory,end],{type:'application/zip'});
  }
  return {append,finish};
 }

 async function read(url){
  if(!url)throw Error();
  // Enkelte nettlesere sperrer fetch fra fil til fil. Bruk kun kjente offentlige ankere som reserve.
  const fallback=typeof D!=='undefined'&&url.startsWith('anchors/style-boards/')&&Object.values(D.anchors).includes(url);
  for(const source of fallback?[url,raw+url]:[url]){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
   try{
    const r=await fetch(source,{credentials:'same-origin',referrerPolicy:'no-referrer',signal:controller.signal});
    if(!r.ok)continue;
    const blob=await r.blob();
    return {blob,ext:await format(blob)};
   }catch{}finally{clearTimeout(timer)}
  }
  throw Error('Kan ikke lese bildekilden');
 }
 function sheet(first,end,total,page,pages){
  const count=end-first,cols=[1,2,4].includes(count)?2:[3,5,6,9].includes(count)?3:4;
  const size=cols===2?960:cols===3?750:620,gap=22,pad=32,band=66,top=105;
  const canvas=document.createElement('canvas');
  canvas.width=pad*2+cols*size+(cols-1)*gap;
  canvas.height=top+Math.ceil(count/cols)*(size+band+gap)-gap+pad;
  const ctx=canvas.getContext('2d',{alpha:false});
  ctx.fillStyle='#15181b';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#edbd79';ctx.font='bold 37px Georgia,serif';
  ctx.fillText('Legacy  ·  Stilvurdering',pad,65);
  ctx.textAlign='right';ctx.fillStyle='#f4eee2';ctx.font='30px system-ui,sans-serif';
  const range=count===1?number(end,total):number(first+1,total)+'–'+number(end,total);
  ctx.fillText('Bilde '+range+' av '+total+'     /     Ark '+page+' av '+pages,canvas.width-pad,65);
  ctx.textAlign='left';ctx.imageSmoothingQuality='high';
  function draw(i,name,image){
   const k=i-first,row=Math.floor(k/cols),inRow=Math.min(cols,count-row*cols);
   const x=pad+(k%cols+(cols-inRow)/2)*(size+gap),y=top+row*(size+band+gap);
   ctx.fillStyle='#292d30';ctx.fillRect(x,y,size,size+band);
   if(image){
    const ratio=size/Math.max(image.naturalWidth,image.naturalHeight);
    const w=Math.round(image.naturalWidth*ratio),h=Math.round(image.naturalHeight*ratio);
    ctx.drawImage(image,x+Math.floor((size-w)/2),y+Math.floor((size-h)/2),w,h);
   }else{
    ctx.font='30px system-ui,sans-serif';ctx.fillStyle='#edbd79';
    ctx.fillText('Bildet er utilgjengelig',x+28,y+size/2);
   }
   ctx.fillStyle='#222529';ctx.fillRect(x,y+size,size,band);
   ctx.font='bold 30px system-ui,sans-serif';ctx.fillStyle='#edbd79';
   const id=number(i+1,total),left=ctx.measureText(id).width+40;
   ctx.fillText(id,x+18,y+size+44);
   ctx.font='28px system-ui,sans-serif';ctx.fillStyle='#f4eee2';
   const chars=Array.from(name);
   while(chars.length&&ctx.measureText(name).width>size-left-18){
    chars.pop();name=chars.join('')+'…';
   }
   ctx.fillText(name,x+left,y+size+44);
  }
  async function finish(){
   try{return await new Promise((ok,fail)=>canvas.toBlob(b=>b?ok(b):fail(),'image/jpeg',.94))}
   finally{canvas.width=canvas.height=0}
  }
  return {draw,finish};
 }
 async function exportFiles(entries,filename,review,analysis){
  const total=entries.length;
  if(!total){toast('Velg minst ett bilde.');return false}
  const pages=review?Math.ceil(total/12):1,packed=!!analysis||!review||pages>1;
  const output=archive(),missing=[],base=safeName(filename);
  let image;
  try{
   for(let page=1;page<=pages;page++){
    const first=Math.floor((page-1)*total/pages),end=Math.floor(page*total/pages);
    const grid=review&&sheet(first,end,total,page,pages);
    for(let i=first;i<end;i++){
     const entry=entries[i],name=safeName(entry.name),id=number(i+1,total);
     let file,picture,url;
     try{
      file=await read(entry.url);
      if(grid){url=URL.createObjectURL(file.blob);picture=await decode(url)}
     }catch{missing.push(id)}
     finally{if(url)URL.revokeObjectURL(url)}
     if(grid)grid.draw(i,name,picture);
     else if(file)await output.append(id+'-'+name+'.'+file.ext,file.blob);
    }
    if(grid){
     image=await grid.finish();
     if(packed)await output.append(number(page,pages)+'-'+base+'.jpg',image);
    }
   }
   if(missing.length===total){toast('Ingen bilder kunne leses. Sjekk nett, bildetilgang og lokale filer.');return false}
   if(analysis){
    const {counts,closest,series,images}=analysis;
    const lines=['Legacy · Stilanalyse',analysis.method,
     counts.Treff+' treff · '+counts['Delvis treff']+' delvise treff · '+counts.Avvik+' avvik',
     analysis.mixed?'Flere referansegrunnlag.':closest?'Nærmest i utvalget er bilde '+closest+'.':'Ingen samlet rangering.',
     analysis.pending?'Noen bilder mangler målinger.':'',series.text||'',series.detail||''];
    for(const x of images){
     lines.push('',number(x.number,total)+' · '+x.verdict+' · '+x.name);
     if(x.source)lines.push(x.source);
     if(x.hit)lines.push(x.hit);
     if(x.difference&&x.verdict!=='Treff')lines.push(x.difference+'. Målet er '+x.aim+'.');
    }
    if(missing.length)lines.push('Manglende bildefiler · '+missing.join(', '));
    await output.append('analyse.txt',new Blob([lines.join('\n')]));
    await output.append('analyse.json',new Blob([JSON.stringify({...analysis,missing},null,2)]));
   }
   const url=URL.createObjectURL(packed?output.finish():image);
   try{download(url,base+(missing.length?'-ufullstendig':'')+(packed?'.zip':'.jpg'))}
   finally{setTimeout(()=>URL.revokeObjectURL(url),60000)}
   if(missing.length)toast('Mangler bilde '+missing.slice(0,8).join(', ')+(missing.length>8?' …':'')+'. Sjekk nett og bildetilgang.');
   return true;
  }catch{toast('Nedlastingen mislyktes. Prøv med færre bilder.');return false}
 }
 const zip=(entries,filename)=>exportFiles(entries,filename,false);
 const review=(entries,filename,analysis)=>exportFiles(entries,filename,true,analysis);
 async function aiArchive(entries,task,ranking){
  const output=archive();
  for(const entry of entries){
   const {blob,ext}=await read(entry.url);
   await output.append(entry.name+'.'+ext,blob)
  }
  if(ranking)await output.append('rangering.json',new Blob([JSON.stringify(ranking,null,2)],{type:'application/json'}));
  await output.append('oppdrag.txt',new Blob([task],{type:'text/plain;charset=utf-8'}));
  return output.finish()
 }
 return {add,remove,zip,review,format,decode,aiArchive};
})();
