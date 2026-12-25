// Modellens fire anslag suppleres med mål fra originalens farger og lysfordeling.
// Ingen navn, filstier, motiver eller faste referanser brukes som modellinput.
const StyleVision=(()=>{
 const version=2;
 const clamp=n=>Math.max(0,Math.min(1,n));
 const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
 const round=n=>Math.round(n*1000)/1000;
 const join=xs=>xs.length>1?xs.slice(0,-1).join(', ')+' og '+xs.at(-1):xs[0];
 const colors=[
  ['rustrødt','rust red'],['brunt','umber'],['oker','ochre'],['gult','yellow'],
  ['oliven','olive'],['grønt','green'],['blågrønt','teal'],['blått','blue'],
  ['fiolett','violet'],['magenta','magenta'],['rosa','rose pink']
 ];
 function family(r,g,b,hi,d){
  const h=((hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360;
  if(h<13||h>=346)return 0;
  if(h<45)return hi<158?1:2;
  return h<66?3:h<92?4:h<162?5:h<195?6:h<255?7:h<289?8:h<327?9:10
 }
 // Bredden til korte mørke strøk mellom lysere flater i to retninger.
 // Når det er få slike strøk, bruker vi modellanslaget alene.
 function strokeWidth(y,w,h,estimate){
  let runs=0,broad=0;
  for(const step of [1,w]){
   for(let row=2;row<h-15;row++)for(let col=2;col<w-15;col++){
    const i=row*w+col;
    if(y[i]>60||y[i-step]<=60)continue;
    let len=1;
    while(len<13&&y[i+len*step]<=60)len++;
    if(len>=13||Math.max(y[i-step],y[i-2*step])<85||
       Math.max(y[i+len*step],y[i+(len+1)*step])<85)continue;
    runs++;broad+=len>=3
   }
  }
  const mix=.68*clamp(runs/350)*clamp(Math.max(w,h)/512);
  return estimate*(1-mix)+mix*clamp(1.3*broad/Math.max(1,runs))
 }
 function extract(data,w,h){
  if(Math.min(w,h)<32)throw Error('Bildet er for lite. Velg minst 32 piksler på den korteste siden.');
  const bins=new Map(),hist=colors.map(()=>0);
  let y=0,y2=0,dark=0,bright=0,sat=0,n=0,local=0,rich=0,rg=0,yb=0,chroma2=0;
  const lum=new Float32Array(w*h);
  for(let j=0,i=0;i<data.length;i+=4,j++){
   const r=data[i],g=data[i+1],b=data[i+2],hi=Math.max(r,g,b),d=hi-Math.min(r,g,b);
   const v=lum[j]=.213*r+.715*g+.072*b;
   y+=v;y2+=v*v;n++;dark+=v<46;bright+=v>198;
   sat+=d;
   const a=r-g,c=(r+g)/2-b;
   rg+=a;yb+=c;chroma2+=a*a+c*c;
   if(d>=17&&v>16&&v<240)hist[family(r,g,b,hi,d)]+=Math.sqrt(d/76);
   const k=(r>>5)*64+(g>>5)*8+(b>>5);
   if(!bins.has(k))bins.set(k,[0,0,0,0]);
   const bin=bins.get(k);bin[0]++;bin[1]+=r;bin[2]+=g;bin[3]+=b
  }
  const contrast=Math.sqrt(Math.max(0,y2/n-(y/n)**2));
  if(contrast<2.5&&bins.size<3)throw Error('Bildet har nesten ingen synlig variasjon. Velg en tegning med tydelige former.');
  // En svak, jevn papirtone gir fargeutslag selv om selve streken er grå.
  // Se etter spredning langs rød–grønn og gul–blå før vi navngir paletten.
  const chromaVariance=chroma2/n-(rg/n)**2-(yb/n)**2;
  if(chromaVariance<36&&sat/n<30)hist.fill(0);
  // Små detaljvariasjoner telles særskilt fra store fargeskiller.
  for(let i=w+1;i<n-w-1;i++){
   if(i%w===0||i%w===w-1)continue;
   const delta=Math.abs(lum[i]-.25*(lum[i-1]+lum[i+1]+lum[i-w]+lum[i+w]));
   local+=delta>4&&delta<24;rich+=delta>24
  }
  const pred=StyleModel.predict(data,w,h);
  const sorted=[...bins.values()].sort((a,b)=>b[0]-a[0]);
  const swatches=[];
  for(const [size,...sum] of sorted){
   const rgb=sum.map(x=>Math.round(x/size));
   if(swatches.some(s=>s.reduce((d,x,i)=>d+(x-rgb[i])**2,0)<40**2))continue;
   swatches.push(rgb);if(swatches.length===5)break
  }
  const metrics={ink:pred.ink,bold:strokeWidth(lum,w,h,pred.bold),hard:pred.hard,texture:pred.texture,
   fine:clamp((local+.38*rich)/n*3.4),value:y/n/255,contrast:clamp(contrast/100),
   dark:dark/n,bright:bright/n,sat:clamp(sat/n/95)};
  if(!Object.values(metrics).every(Number.isFinite))throw Error('Strek og skygger kunne ikke beregnes.');
  return {...Object.fromEntries(Object.entries(metrics).map(([k,v])=>[k,round(clamp(v))])),
   hist:hist.map(x=>round(x/n)),swatches:swatches.map(rgb=>'#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join(''))}
 }
 async function read(url){
  if(!url)throw Error('Bildefilen mangler. Legg den inn på nytt.');
  const img=new Image();
  if(!/^(blob:|data:image\/(?:png|jpeg|webp);base64,)/i.test(url)){
   const u=new URL(url,location.href);
   if(!/^https?:$/.test(u.protocol)||(u.origin!==location.origin&&!url.startsWith(raw+'anchors/')))throw Error('Bruk en lokal bildefil.');
   if(u.origin!==location.origin)img.crossOrigin='anonymous'
  }
  img.src=url;
  try{await img.decode()}catch{throw Error('Kunne ikke åpne bildet. Prøv en JPG-, PNG- eller WebP-fil.')}
  const canvas=document.createElement('canvas'),scale=Math.min(1,512/Math.max(img.naturalWidth,img.naturalHeight));
  const w=canvas.width=Math.max(1,Math.round(img.naturalWidth*scale)),h=canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  try{
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.imageSmoothingQuality='high';
   ctx.drawImage(img,0,0,w,h);
   return extract(ctx.getImageData(0,0,w,h).data,w,h)
  }finally{canvas.width=canvas.height=1}
 }
 const dimensions=[
  ['line','Kontur',['ink','bold'],['contour','ink']],
  ['shade','Skygger',['hard'],['shade','edges']],
  ['surface','Materialpreg',['texture','fine'],['wear','detail','paper','grain']],
  ['light','Lys',['value','contrast','dark','bright'],['light','contrast']],
  ['palette','Farger',['sat','hist'],['palette']]
 ];
 function colorText(a){
  const sorted=a.hist.map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v);
  const hits=sorted.filter(x=>x.v>=Math.max(.012,sorted[0].v*.17)).slice(0,3);
  if(a.sat<.055)return ['Svart, hvitt og gråtoner','monochrome grayscale values'];
  if(!hits.length)return ['Gråtoner med svakt fargeskjær','near-monochrome values with a subtle tint'];
  const names=hits.map(x=>colors[x.i]);
  const [no,en]=a.sat<.26?['Dempet','muted']:a.sat>.6?['Mettet','saturated']:['Avstemt','balanced'];
  const accent=names.length>1&&sorted[0].v>1.9*sorted[1].v;
  const palette=accent?names[0][1]+' palette with '+names.slice(1).map(x=>x[1]).join(' and ')+' accents':'palette of '+names.map(x=>x[1]).join(', ');
  return [no+' palett med '+join(names.map(x=>x[0])),en+' '+palette]
 }
 function describe(a){
  const detail=.82*a.texture+.18*a.fine;
  const thickness=a.bold;
  const line=a.ink<.26?['Svak eller åpen kontur','forms defined by color with minimal outlines']:
   thickness>.49?['Brede, mørke konturer','bold dark outer contours tapering to finer interior lines']:
   thickness<.32?['Fine, smale streker','fine tapered ink outlines']:
   ['Vekslende strektykkelse','varied ink weight with thin interior lines'];
  const shade=a.hard>.73?['Skarpt avgrensede skyggefelt','crisp blocks of shadow with hard edges']:
   a.hard<.42?['Myke skyggeoverganger','softly blended shadow transitions']:
   ['Både skarpe og myke skygger','defined shadow shapes with softened transitions'];
  const surface=detail>.63?['Tett spill av små detaljer','fine irregular texture across material surfaces']:
   detail<.4?['Store, rolige flater','clean broad surfaces with sparse detail']:
   ['Fin struktur i utvalgte felt','selective fine texture on otherwise quiet surfaces'];
  const [tone,t]=a.value<.37?['Mørk grunntone','low-key lighting']:a.value>.65?['Lys grunntone','high-key lighting']:['Mellomtoner','mid-tone lighting'];
  const [strength,c]=a.contrast>.65?['sterk','strong']:a.contrast<.37?['svak','gentle']:['moderat','moderate'];
  return {line,shade,surface,light:[tone+' og '+strength+' kontrast',t+' with '+c+' tonal contrast'],palette:colorText(a)}
 }
 const distance=(a,b,k)=>Math.abs(a[k]-b[k]);
 // Rustrødt, brunt og oker er alle varme. Tell motvekt fra kjølige kulører,
 // uten å gi ekstra uttelling for å øke metningen eller kopiere en bestemt nyanse.
 function rangeGap(a){
  const cool=a.hist.slice(4,10).reduce((s,x)=>s+x,0);
  const warm=a.hist[0]+a.hist[1]+a.hist[2]+a.hist[3]+a.hist[10];
  return 1-clamp(Math.min(warm,cool)/Math.max(.035,(warm+cool)*.22))
 }
 function gap(a,b,id){
  switch(id){
   case 'line':return .5*distance(a,b,'ink')+.5*distance(a,b,'bold');
   case 'shade':return distance(a,b,'hard');
   case 'surface':return .82*distance(a,b,'texture')+.18*distance(a,b,'fine');
   case 'light':return .36*distance(a,b,'value')+.38*distance(a,b,'contrast')+.13*(distance(a,b,'dark')+distance(a,b,'bright'));
   case 'palette':{
    if(b.wide)return rangeGap(a);
    const base=.45*distance(a,b,'sat')+.55*clamp(a.hist.reduce((s,x,i)=>s+Math.abs(x-b.hist[i]),0));
    const colored=x=>x.sat>=.055&&x.hist.some(v=>v>=.012);
    return colored(a)===colored(b)?base:.35+.65*base
   }
  }
 }
 // Hvert bilde veier likt. Gi tydelige konturer og variert overflate litt ekstra rom
 // når referansene spriker. Farger og lys skal ikke trekkes mot én enkelt ytterverdi.
 function compose(rows,choices={}){
  const xs=rows.map(r=>r.features),target={},parts=[];
  for(const [id,label,keys,axes] of dimensions){
   const idx=choices[id],selected=xs[idx];
   for(const key of keys){
    const vals=xs.map(x=>x[key]);
    if(selected)target[key]=selected[key];
    else if(key==='hist')target.hist=colors.map((_,i)=>round(mean(vals.map(v=>v[i]))));
    else{
     const emphasis=id==='line' ? .36 : id==='surface' ? .28 : id==='shade' ? .2 : 0;
     target[key]=round(mean(vals)*(1-emphasis)+Math.max(...vals)*emphasis)
    }
   }
   parts.push({id,label,axes,near:selected?Number(idx):null,selected:!!selected})
  }
  const desc=describe(target);
  for(const part of parts){
   const phrases=xs.map(x=>describe(x)[part.id][0]);
   part.match=phrases.every(s=>s===phrases[0]);part.matches=phrases.flatMap((s,i)=>s===desc[part.id][0]?[i+1]:[]);
   [part.no,part.en]=desc[part.id]
  }
  return {target,parts}
 }
 function suggest(rows,goal='',choices={},wide=false){
  const {target,parts}=compose(rows,choices);
  const form=StyleEngine.fromIdea(goal),art=StyleEngine.compile(form);
  if(wide)target.wide=true;
  for(const part of parts){
   part.custom=form.axes.some(a=>part.axes.includes(a.id)&&a.enabled);
   if(!part.custom)art.required.push(part.en)
   if(wide&&part.id==='palette'){
    part.wide=true;part.custom=false;part.no=StyleEngine.wideNote
   }
  }
  art.required=[...new Set(art.required.map(StyleEngine.promptText).filter(Boolean))];
  const terms=parts.filter(x=>!x.custom).map(x=>x.no.toLowerCase());
  const summary=terms.length>1?'Kombiner '+join(terms.slice(0,3))+(terms.length>3?'. Bruk '+join(terms.slice(3)):'')+'.':terms.length?'Bruk '+terms[0]+'.':'';
  art.description=[art.description,summary].filter(Boolean).join(' ');
  return {target,parts,form,art:wide?StyleEngine.wideArt(art):art}
 }
 function compare(a,target){
  const parts=dimensions.map(([id,label],i)=>({id,label,d:gap(a,target,id),weight:[.28,.24,.21,.15,.12][i]}));
  const score=parts.reduce((s,x)=>s+x.d*x.weight,0);
  const notes=describe(a),goal=describe(target);
  if(target.wide){
   goal.palette=[StyleEngine.wideNote,StyleEngine.wideText];
   notes.palette=[rangeGap(a)<.23?StyleEngine.wideNote:'Liten variasjon mellom varme og kjølige farger']
  }
  const strongest=parts.reduce((a,b)=>a.d<b.d?a:b);
  const mismatches=parts.filter(p=>notes[p.id][0]!==goal[p.id][0]);
  const weakest=(mismatches.length?mismatches:parts).reduce((a,b)=>a.d*a.weight>b.d*b.weight?a:b);
  const stronger={
   line:target.ink<.26?'edges shaped by color alone':target.bold>a.bold?'thick expressive brush contours framing fine interior marks':'delicate narrow lines with restrained line weight',
   shade:target.hard>a.hard?'strongly separated shadow planes with crisp transitions':'gradual transitions between light and shade',
   surface:target.texture>a.texture?'closely spaced fine surface marks and subtle material grain':'restrained texture across broad unbroken surfaces',
   light:Math.abs(target.value-a.value)>.12?(target.value>a.value?'bright luminous midtones':'deep subdued midtones'):(target.contrast>a.contrast?'bright highlights against deep shadows':'a compressed tonal range with soft contrast'),
   palette:goal.palette[1]
  };
  return {score,hit:strongest.label+' · '+notes[strongest.id][0].toLowerCase(),
    difference:weakest.label+' · '+notes[weakest.id][0].toLowerCase(),
    aim:goal[weakest.id][0],adjust:stronger[weakest.id],id:weakest.id,
    verdict:!mismatches.length||(score<.1&&weakest.d<.23)?'Treff':score>.21?'Avvik':'Delvis treff'}
 }
 return {version,dimensions,extract,read,describe,suggest,compare,compose,gap}
})();
