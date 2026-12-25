// Lokalt bildeark. Oppdag ruter før bildefilene lagres og behold originalen urørt.
const StyleSheet=(()=>{
 const V=StyleVision;
 const pad=n=>String(n).padStart(2,'0');
 const pause=()=>new Promise(resolve=>setTimeout(resolve,0));
 function regular(width,height,cols,rows){
  if(![cols,rows].every(n=>Number.isInteger(n)&&n>=1&&n<=16)||cols*rows<2||cols*rows>64||
    width/cols<32||height/rows<32)return null;
  const boxes=[];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const x=Math.round(i*width/cols),y=Math.round(j*height/rows);
   boxes.push({x,y,w:Math.round((i+1)*width/cols)-x,h:Math.round((j+1)*height/rows)-y})
  }
  return {cols,rows,boxes}
 }
 function detect(img){
  const width=img.naturalWidth,height=img.naturalHeight;
  const scale=Math.min(1,2400/Math.max(width,height));
  const c=document.createElement('canvas'),w=c.width=Math.round(width*scale),h=c.height=Math.round(height*scale);
  if(Math.min(w,h)<40)return null;
  try{
   const ctx=c.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(img,0,0,w,h);
   const found=StyleGrid.detect(ctx.getImageData(0,0,w,h).data,w,h);
   if(!found)return null;
   return {...found,boxes:found.boxes.map(b=>{
    const x=Math.round(b.x*width/w),y=Math.round(b.y*height/h);
    return {x,y,w:Math.round((b.x+b.w)*width/w)-x,h:Math.round((b.y+b.h)*height/h)-y}
   })}
  }finally{c.width=c.height=1}
 }
 function crop(image,b,limit,canvas=document.createElement('canvas')){
  const scale=Math.min(1,limit/Math.max(b.w,b.h));
  canvas.width=Math.max(1,Math.round(b.w*scale));canvas.height=Math.max(1,Math.round(b.h*scale));
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if(limit===512){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)}
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(image,b.x,b.y,b.w,b.h,0,0,canvas.width,canvas.height);
  return canvas
 }
 function profile(image,box){
  const c=crop(image,box,512);
  try{return V.extract(c.getContext('2d').getImageData(0,0,c.width,c.height).data,c.width,c.height)}
  finally{c.width=c.height=1}
 }
 // Lag en ny kopi så den automatiske inndelingen kan hentes tilbake.
 function adjust(grid,i,box,width,height){
  if(!grid?.boxes[i]||!Number.isInteger(i))return null;
  const {x,y,w,h}=box;
  if(![x,y,w,h].every(Number.isInteger)||x<0||y<0||w<32||h<32||x+w>width||y+h>height)return null;
  return {...grid,boxes:grid.boxes.map((b,j)=>i===j?{x,y,w,h}:b)}
 }
 // Bruk opprinnelig profil til resultater. Ved fri utforsking måles nærhet
 // til resten av arket, uten karakter-, rase- eller fargefasit.
 function shortlist(profiles,target){
  const candidates=profiles.flatMap((features,i)=>features?[{features,i}]:[]);
  if(!candidates.length)return [];
  const goal=target||V.compose(candidates).target;
  const ranked=candidates.map(x=>({i:x.i,...V.compare(x.features,goal)}))
   .filter(x=>!target||x.verdict==='Treff').sort((a,b)=>a.score-b.score||a.i-b.i);
  if(profiles.length>=8&&profiles.length%4===0){
   const chosen=new Map();
   for(const {i} of ranked)if(!chosen.has(i>>2))chosen.set(i>>2,i);
   return [...chosen.values()].sort((a,b)=>a-b)
  }
  return ranked.slice(0,Math.min(4,Math.max(2,Math.ceil(ranked.length/2)))).map(x=>x.i).sort((a,b)=>a-b)
 }
 async function exportCrops(img,boxes,ids,name){
  const files=[];
  for(const i of ids){
   const c=crop(img,boxes[i],4096);
   try{
    const blob=await new Promise((ok,fail)=>c.toBlob(b=>b?ok(b):fail(Error('Mangler bilde')),'image/png'));
    if(blob.size>24e6)throw Error('For stor fil');
    const f=new File([blob],name.replace(/\.(png|jpe?g|webp)$/i,'')+' · Rute '+pad(i+1)+'.png',{type:'image/png'});
    files.push(f)
   }finally{c.width=c.height=1}
  }
  return files
 }
 function choose(img,file,detected,role,target,extra){
  const lab=['goal','batch','compare'].includes(role);
  const dialog=$('dialog'),result=lab||role==='result';
  const record={grid:detected,selected:new Set(),best:[],revision:0,exporting:false};
  const width=img.naturalWidth,height=img.naturalHeight;
  const count=result?0:Workshop.inspiration().length;
  const intro=lab?(role==='batch'?'Ta med alle fire bilder fra samme kjøring.':role==='goal'?'Velg én tegning som stilmål.':'Velg tegningene du vil sammenligne.'):result?'Legg valgte tegninger i resultatene.':count?'Valgte ruter analyseres sammen med '+count+' '+(count===1?'bilde du allerede har valgt.':'bilder du allerede har valgt.'):'Valgte tegninger blir grunnlag for stilforslaget.';
  const markup='<div class="sheet stack">'+
   '<p>'+intro+' Kontroller rammene før import. Alle ruter er valgt fra start.</p>'+
   '<details class="desk-fold sheet-edit"'+(!detected||detected.mixed?' open':'')+'><summary>Se og juster rammene</summary>'+
   '<div class="sheet-map"><canvas></canvas><div></div></div>'+
   '<div class="row"><label>Rute<select></select></label>'+
   ['Fra venstre','Fra toppen','Bredde','Høyde'].map((s,i)=>'<label>'+s+'<input type="number" min="'+(i<2?0:32)+'" max="'+(i%2?height:width)+'"></label>').join('')+
   '<button type="button" data-pick="box">Bruk utsnitt</button></div><small role="status"></small></details>'+
   '<div class="sheet-picks row"><button type="button" data-pick="best" disabled>KI-utvalg</button><button type="button" data-pick="all">Velg alle</button><button type="button" data-pick="none" class="bare">Fjern alle valg</button><small class="sheet-status" role="status"></small></div>'+
   '<div class="sheet-cells"></div><div class="sheet-reason"></div>'+
   '<details class="desk-fold sheet-evidence" hidden><summary>Se KI-vurderingen av hver rute</summary><div></div></details>'+
   '<details class="desk-fold sheet-even"><summary>Juster rutenettet</summary><div class="row">'+
   '<label>Kolonner<input type="number" min="1" max="16" value="'+(detected?.cols||2)+'"></label>'+
   '<label>Rader<input type="number" min="1" max="16" value="'+(detected?.rows||2)+'"></label>'+
   '<button type="button" data-pick="even">Del i like ruter</button>'+
   (detected?'<button type="button" data-pick="auto">Gjenopprett automatisk utsnitt</button>':'')+
   '</div></details><div class="sheet-actions between"><button type="button" data-pick="whole" class="bare">Bruk som ett bilde</button>'+
   '<div class="row"><span class="sheet-counter" aria-live="polite"></span><button class="primary" type="button" data-pick="use" disabled>Bruk valgte</button></div></div></div>';
  modal(detected?'Fant '+detected.boxes.length+' tegninger':'Del bildeark',markup);
  const root=dialog.querySelector('.sheet'),find=q=>root.querySelector(q),cells=find('.sheet-cells'),info=find('.sheet-status'),why=find('.sheet-reason'),
   apply=find('[data-pick="use"]'),best=find('[data-pick="best"]'),inputs=root.querySelectorAll('.sheet-even input');
  const frames=find('.sheet-map div'),edit=find('.sheet-edit select'),coords=root.querySelectorAll('.sheet-edit input'),
   note=find('.sheet-edit small');
  crop(img,{x:0,y:0,w:width,h:height},1200,find('.sheet-map canvas'));
  function frameStyle({x,y,w,h}){
   return 'left:'+x/width*100+'%;top:'+y/height*100+'%;width:'+w/width*100+'%;height:'+h/height*100+'%'
  }
  function focusBox(){
   const i=+edit.value;
   record.grid.boxes.forEach((b,j)=>{
    const el=frames.children[j];
    el.style.cssText=frameStyle(b);
    el.setAttribute('aria-pressed',String(i===j))
   });
   const {x,y,w,h}=record.grid.boxes[i];
   coords.forEach((el,j)=>el.value=[x,y,w,h][j]);
   note.textContent='Velg en ramme og juster utsnittet i piksler.'
  }
  function edited(){
   const [x,y,w,h]=Array.from(coords,el=>el.valueAsNumber);
   const grid=adjust(record.grid,+edit.value,{x,y,w,h},width,height);
   note.textContent=grid?'Trykk «Bruk utsnitt» for å oppdatere ruten.':'Hele utsnittet må være i bildet og minst 32 piksler på hver side.';
   if(grid)frames.children[+edit.value].style.cssText=frameStyle(grid.boxes[+edit.value]);
   return grid
  }
  edit.addEventListener('change',focusBox);
  coords.forEach(el=>el.addEventListener('input',edited));
  const selected=()=>[...record.selected].sort((a,b)=>a-b);
  function display(){
   const n=record.selected.size;
   for(const el of cells.children)el.setAttribute('aria-pressed',String(record.selected.has(Number(el.dataset.tile))));
   find('.sheet-counter').textContent=n+' av '+record.grid.boxes.length+' valgt';
   apply.textContent=result?'Legg til valgte':extra?'Legg til valgte':'Analyser valgte';
   apply.disabled=!n||record.exporting;
  }
  async function draw(grid,keep=false){
   if(!grid){info.textContent='Velg 2–64 ruter med minst 32 piksler per side.';return}
   const rev=++record.revision;
   record.grid=grid;record.best=[];
   if(!keep)record.selected=new Set(grid.boxes.map((_,i)=>i));
   const previous=keep?edit.value:'0';
   edit.innerHTML=grid.boxes.map((b,i)=>'<option value="'+i+'">'+pad(i+1)+'</option>').join('');
   edit.value=previous;
   frames.innerHTML=grid.boxes.map((b,i)=>'<button type="button" data-frame="'+i+'" aria-label="Juster rute '+(i+1)+'"><span>'+pad(i+1)+'</span></button>').join('');
   focusBox();
   inputs[0].value=grid.cols;inputs[1].value=grid.rows;
   $('#dialogTitle').textContent=grid.mixed?grid.boxes.length+' tegninger i ulike formater':grid.cols+' × '+grid.rows+' tegninger';
   cells.style.setProperty('--cols',Math.min(grid.mixed?4:8,grid.cols));
   cells.innerHTML=grid.boxes.map((b,i)=>'<button type="button" aria-label="Rute '+(i+1)+'" data-tile="'+i+'"><canvas></canvas><span>'+pad(i+1)+'</span></button>').join('');
   grid.boxes.forEach((b,i)=>crop(img,b,300,cells.children[i].querySelector('canvas')));
   const evidence=find('.sheet-evidence');
   display();best.disabled=true;why.textContent='';evidence.hidden=true;
   if(lab){best.style.display='none';info.textContent='';return}
   const profiles=[];
   for(const [i,b] of grid.boxes.entries()){
    info.textContent='KI vurderer rute '+(i+1)+' av '+grid.boxes.length+' …';
    await pause();
    if(rev!==record.revision||!dialog.open||!root.isConnected)return;
    try{profiles.push(profile(img,b))}catch{profiles.push(null)}
   }
   const valid=profiles.filter(Boolean);
   const goal=target||(valid.length?V.compose(valid.map(features=>({features}))).target:null);
   record.best=shortlist(profiles,target);
   const grouped=grid.boxes.length>=8&&grid.boxes.length%4===0;
   best.disabled=!record.best.length;
   info.textContent=record.best.length?'KI foreslår rute '+record.best.map(n=>n+1).join(', ')+'.':
    target&&valid.length?'Ingen treff. Ingen ruter anbefales.':'Ingen sikre forslag. Velg rutene selv.';
   why.textContent=(target?'Bare treff mot rundens stilmål kan anbefales. Du kan fortsatt importere alle resultatene. ':
    'Uten et stilmål foreslår KI ruter som ligner på resten av arket. ')+
    (grouped?'Utvalget tar med høyst én rute per firergruppe, lest radvis.':'')+
    (profiles.includes(null)?' Enkelte ruter kunne ikke vurderes.':'');
   if(goal){
    evidence.querySelector('div').innerHTML=profiles.map((features,i)=>{
     const title='<strong>Rute '+pad(i+1)+(record.best.includes(i)?' · KI-forslag':'')+'</strong>';
     if(!features)return '<div>'+title+'<span>Kunne ikke vurderes</span></div>';
     const rating=V.compare(features,goal),desc=V.describe(features);
     if(target){
      const el=cells.children[i];
      el.setAttribute('aria-label','Rute '+(i+1)+' · '+rating.verdict);
      el.insertAdjacentHTML('beforeend','<small>'+esc(rating.verdict)+'</small>')
     }
     return '<div>'+title+(target?'<b>'+esc(rating.verdict)+'</b>':'')+'<span>'+esc(V.dimensions.map(([id])=>desc[id][0]).join(' · '))+'</span>'+
      '<small>Nærmest '+(target?'referansene':'arkets felles uttrykk')+' på '+esc(rating.hit.toLowerCase())+'</small></div>'
    }).join('');
    evidence.hidden=false
   }
  }
  return new Promise(resolve=>{
   let answer=null;
   dialog.addEventListener('close',()=>{
    record.revision++;root.remove();resolve(answer)
   },{once:true});
   root.addEventListener('click',async e=>{
    const el=e.target.closest('button');if(!el||record.exporting)return;
    const mode=el.dataset.pick;
    if(!record.grid&&!['whole','auto','even'].includes(mode))return;
    if(el.dataset.frame!==undefined){edit.value=el.dataset.frame;focusBox();return}
    if(mode==='box'){
     const grid=edited();if(grid){await draw(grid,true);note.textContent='Rute '+(+edit.value+1)+' er oppdatert.'}return
    }
    if(mode==='whole'){answer={files:[file]};dialog.close();return}
    if(mode==='auto'||mode==='even'){
     await draw(mode==='auto'?detected:regular(width,height,+inputs[0].value,+inputs[1].value));return
    }
    if(mode==='use'){
     if(!record.selected.size)return;
     record.exporting=true;record.revision++;display();info.textContent='Klargjør bildene …';
     try{
      const ids=selected(),files=await exportCrops(img,record.grid.boxes,ids,file.name);
      if(!dialog.open||!root.isConnected)return;
      answer={files,ids,split:true};dialog.close()
     }catch{info.textContent='Kunne ikke hente ut rutene. Prøv et mindre bilde.';record.exporting=false;display()}
     return
    }
    if(mode==='best')record.selected=new Set(record.best);
    else if(mode==='all')record.selected=new Set(record.grid.boxes.map((_,i)=>i));
    else if(mode==='none')record.selected.clear();
    else if(el.dataset.tile!==undefined){
     const i=+el.dataset.tile;
     if(!record.selected.delete(i))record.selected.add(i)
    }
    display()
   });
   draw(detected||regular(width,height,2,2)).catch(()=>{info.textContent='Kunne ikke vise rutenettet. Velg hele bildet eller lukk vinduet.'})
  })
 }
 async function prepare(files,role,target,manual=false){
  const out=[],tiles=[];let split=false;
  for(const file of files){
   if(!file.size||file.size>24e6){out.push(file);tiles.push(null);continue}
   const url=URL.createObjectURL(file);
   try{
    await StyleFiles.format(file);
    const img=await StyleFiles.decode(url),detected=detect(img);
    if(detected||manual){
     const result=await choose(img,file,detected,role,target,files.length>1);
     if(!result)return null;
     out.push(...result.files);
     if(result.split){split=true;tiles.push(...result.ids.map(i=>i+1))}else tiles.push(null);
     continue
    }
   }catch{if(manual)throw Error('Kunne ikke åpne bildearket.')}
   finally{URL.revokeObjectURL(url)}
   out.push(file);tiles.push(null)
  }
  return {files:out,tiles,split}
 }
 return {prepare,detect,regular,profile,shortlist,exportCrops,adjust}
})();
