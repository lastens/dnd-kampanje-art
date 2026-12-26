// Lokal sammenligning av tegnemåte. Ingen deteksjon av personer eller materialtyper.
// Hele bildet og opptil ni kvadrater kjøres gjennom samme tegnemodell. Utsnittene
// viser målte kjennetegn, de er ikke en påstand om hva som er avbildet.
const StyleRegions=(()=>{
 const V=StyleVision, version=1, axes=['line','shade','surface'];
 const round=n=>Math.round(n*1000)/1000;
 const clamp=n=>Math.max(0,Math.min(1,n));
 const median=values=>{
  const v=[...values].sort((a,b)=>a-b),i=v.length>>1;
  return v.length%2?v[i]:(v[i-1]+v[i])/2
 };
 function sizeOf(image){
  const width=image.naturalWidth??image.width,height=image.naturalHeight??image.height;
  if(!width||!height)throw Error('Vent til bildet er lastet inn.');
  return {width,height}
 }
 function paint(canvas,image,box,size=320){
  const {width,height}=sizeOf(image);
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(image,box.x*width,box.y*height,box.w*width,box.h*height,0,0,size,size);
  return canvas
 }
 // Bare tom, lys marg ytterst kan trimmes. Hvit bakgrunn inne i tegningen beholdes.
 function bounds(p,w,h){
  const xs=new Uint16Array(w),ys=new Uint16Array(h);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
   if(p[i]<238||p[i+1]<238||p[i+2]<238){xs[x]++;ys[y]++}
  }
  const edges=(v,n)=>{
   const enough=Math.max(1,n*.006);
   let a=0,b=v.length;
   while(a<b&&v[a]<enough)a++;
   while(b>a&&v[b-1]<enough)b--;
   return b-a<8?[0,1]:[a/v.length,(b-a)/v.length]
  };
  const [x,width]=edges(xs,h),[y,height]=edges(ys,w);
  return {x,y,w:width,h:height}
 }
 // Tynn mørk innerstrek: sentrum er mørkere enn begge nabofeltene. Unngå
 // hvit bakgrunn og vanlige enveis kanter som bare skiller to flater.
 function strokes(p,w,h){
  const y=new Uint8Array(w*h);
  for(let i=0;i<y.length;i++)y[i]=(p[4*i]*54+p[4*i+1]*183+p[4*i+2]*19)>>8;
  let valid=0,marks=0;
  for(let j=2;j<h-2;j++)for(let i=j*w+2;i<(j+1)*w-2;i++){
   if(y[i]>239)continue;
   valid++;
   const a=y[i]+14;
   if((y[i-2]>a&&y[i+2]>a&&Math.max(y[i-2],y[i+2])<239)||
      (y[i-2*w]>a&&y[i+2*w]>a&&Math.max(y[i-2*w],y[i+2*w])<239))marks++
  }
  return {covered:valid/((w-4)*(h-4)),marks:round(clamp(marks/Math.max(valid,1)*12))}
 }
 function profile(p,w,h,width,height,b){
  const features=V.extract(p,w,h),side=Math.floor(Math.min(w,h)*.46);
  const sidePx=Math.min(side*b.w*width/w,side*b.h*height/h);
  const box=(x,y)=>({x:b.x+b.w*x/w,y:b.y+b.h*y/h,w:sidePx/width,h:sidePx/height});
  const patches=[];
  if(side>=32){
   const data=new Uint8ClampedArray(side*side*4);
   for(const fy of [.06,.5,.94])for(const fx of [.06,.5,.94]){
    const x=Math.round((w-side)*fx),y=Math.round((h-side)*fy);
    for(let j=0;j<side;j++){
     const i=((y+j)*w+x)*4;
     data.set(p.subarray(i,i+side*4),j*side*4)
    }
    const {covered,marks}=strokes(data,side,side);
    if(covered<.56)continue;
    let f;
    try{f=V.extract(data,side,side)}catch{continue}
    if(f.contrast<.095)continue;
    patches.push({box:box(x,y),ink:f.ink,bold:f.bold,hard:f.hard,texture:f.texture,fine:f.fine,marks})
   }
  }
  const metrics={};
  for(const k of ['ink','bold','hard','texture','fine','marks']){
   const all=k==='marks'?strokes(p,w,h).marks:features[k];
   metrics[k]=round(patches.length ? .62*median(patches.map(s=>s[k]))+.38*all : all)
  }
  // Grov lysfordeling brukes bare for å fange opp nesten identiske tegninger.
  const samples=Array(144).fill(0),counts=Array(144).fill(0);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
   const index=Math.floor(y*12/h)*12+Math.floor(x*12/w);
   samples[index]+=(p[i]*54+p[i+1]*183+p[i+2]*19)>>8;counts[index]++
  }
  const signature=samples.map((v,i)=>Math.round(v/counts[i]));
  const box0=box((w-side)/2,(h-side)/2);
  return {version,width,height,features,box:box0,patches,metrics,signature,
   limited:Math.min(width*b.w,height*b.h)<150||patches.length<3}
 }
 function read(image){
  const {width,height}=sizeOf(image);
  const canvas=document.createElement('canvas');
  try{
   function sample(b,max){
    const a=b.w*width,d=b.h*height,scale=Math.min(1,max/Math.max(a,d));
    const w=canvas.width=Math.max(1,Math.round(a*scale)),h=canvas.height=Math.max(1,Math.round(d*scale));
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,b.x*width,b.y*height,a,d,0,0,w,h);
    return [ctx.getImageData(0,0,w,h).data,w,h]
   }
   const b=bounds(...sample({x:0,y:0,w:1,h:1},640));
   return profile(...sample(b,384),width,height,b)
  }finally{canvas.width=canvas.height=1}
 }
 // Velg et utsnitt nær den typiske verdien i de målte feltene, ikke ekstremverdien.
 function example(profile,key){
  const value=profile.metrics[key];
  const cost=patch=>Math.abs(patch[key]-value)+.035*(Math.abs(patch.box.x+patch.box.w/2-.5)+Math.abs(patch.box.y+patch.box.h/2-.45));
  return profile.patches.reduce((best,p)=>!best||cost(p)<cost(best)?p:best,null)?.box||profile.box
 }
 function compare(a,b){
  if(a?.version!==version||b?.version!==version)throw Error('Analyser begge bildene på nytt.');
  const same=a.signature.reduce((s,v,i)=>s+Math.abs(v-b.signature[i]),0)/a.signature.length<4;
  const shortA=Math.min(a.width,a.height),shortB=Math.min(b.width,b.height);
  const low=Math.min(shortA,shortB),high=Math.max(shortA,shortB);
  // Manglende streker i små skjermbilder kan skyldes nedskalering.
  const limited=a.limited||b.limited||(!same&&low<360&&low<high*.52);
  const palette=V.gap(a.features,b.features,'palette')<.18?'Fargene ligger nær målbildet.':'Fargene avviker fra målbildet. De vurderes separat fra streken.';
  const delta=k=>a.metrics[k]-b.metrics[k];
  const tests={
   ink:['line',.25,'mindre markerte mørke konturer','mer markerte mørke konturer','tydeligere mørke konturer','lettere konturer'],
   bold:['line',.20,'tynnere streker','bredere streker','litt bredere ytterstreker','tynnere ytterstreker'],
   hard:['shade',.16,'mykere skyggekanter','skarpere skyggekanter','tydeligere skiller mellom lys og skygge','mykere overganger mellom lys og skygge'],
   texture:['surface',.19,'roligere flater','mer struktur i flatene','mer synlig overflatestruktur','større rolige flater'],
   marks:['surface',.27,'færre korte, mørke strøk','flere korte, mørke strøk','flere korte tusjstreker i detaljene','færre korte streker inne i flatene']
  };
  // Strekbredde er lite pålitelig i mørke felt der én av modellene
  // bare finner svak kontur. Da er styrken det sikreste signalet.
  if(Math.min(a.metrics.ink,b.metrics.ink)<.7)delete tests.bold;
  const ranked=Object.entries(tests).map(([key,[axis,limit,low,high,more,less]])=>({
   key,axis,ratio:Math.abs(delta(key))/limit,description:delta(key)<0?low:high,change:delta(key)<0?more:less
  })).sort((x,y)=>y.ratio-x.ratio);
  const main=ranked[0],details={},flags={},scores=limited||same?null:{};
  for(const axis of axes){
   const t=ranked.find(x=>x.axis===axis);
   // Ett toleransetrinn fra målet gir 7 poeng. Bruk største avvik per akse.
   if(scores)scores[axis]=Math.max(0,10-3*t.ratio);
   flags[axis]=!limited&&(same||t.ratio<=1);
   const close={line:'Lik strekstyrke og bredde',shade:'Lignende skyggekanter',surface:'Lignende mengde små strøk'};
   details[axis]=limited?'Usikkert grunnlag':flags[axis]?close[axis]:t.description[0].toUpperCase()+t.description.slice(1)
  }
  const misses=axes.filter(k=>!flags[k]);
  const verdict=limited?'Uklart':!misses.length?'Treff':misses.length>1||main.ratio>=1.8?'Avvik':'Delvis treff';
  const summary=limited?'Utsnittene er for små eller ensartede til å skille stilen fra bildekvaliteten.':
   same?'Nesten samme bilde. Dette gir ingen uavhengig prøve av stilen.':
   misses.length?'Resultatet har '+main.description+' enn målbildet.':
   'Strekbredde, skyggekanter og mengde små strøk ligger nær målbildet.';
  const advice=!limited&&!same&&main.ratio>=1.25?'Prøv '+main.change+' med samme motiv.':'';
  const key=same||!misses.length?'ink':main.key;
  if(scores)scores.total=axes.reduce((sum,k)=>sum+scores[k],0)/axes.length;
  return {scores,verdict,...flags,same,signature:a.signature,details,axis:key==='ink'?'line':main.axis,summary,advice,palette,
   resultBox:example(a,key),targetBox:example(b,key)}
 }
 return {version,read,paint,compare}
})();
