// Måler synlige farger i lokale bilder. Ingen opplasting eller endring av originalen.
const Palette=(()=>{
 const hex=rgb=>'#'+rgb.map(c=>Math.round(c).toString(16).padStart(2,'0')).join('');
 const tones=[
  [14,'red','rødt'],[42,'orange','oransje'],[68,'yellow','gult'],[91,'yellow-green','gulgrønt'],
  [155,'green','grønt'],[173,'teal','blågrønt'],[197,'cyan','cyan'],[252,'blue','blått'],
  [292,'violet','fiolett'],[329,'magenta','magenta'],[346,'rose','rosa'],[360,'red','rødt']
 ];
 function tone(r,g,b,hi,d){
  if(d<14)return hi<40?['black','svart']:hi>224?['white','hvitt']:['gray','grått'];
  const h=((hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360;
  if(h>=14&&h<46&&hi<175)return ['brown','brunt'];
  if(h>=14&&h<53&&d<78&&hi>=175)return ['beige','beige'];
  if((h<14||h>329)&&hi>186&&d<145)return ['pink','rosa'];
  return tones.find(t=>h<t[0]).slice(1)
 }
 async function pixels(url){
  if(typeof url!=='string'||!url)return;
  if(!/^(blob:|data:image\/(?:png|jpeg|webp);base64,)/i.test(url)){
   const u=new URL(url,location.href);
   if(!/^https?:$/.test(u.protocol)||u.origin!==location.origin||!/[.](png|jpe?g|webp)$/i.test(u.pathname))return
  }
  const img=new Image();
  img.src=url;
  await img.decode();
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h)return;
  const scale=Math.min(1,112/Math.max(w,h)),canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(w*scale));
  canvas.height=Math.max(1,Math.round(h*scale));
  const ctx=canvas.getContext('2d');
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  return ctx.getImageData(0,0,canvas.width,canvas.height).data
 }
 async function read(urls=[]){
  const bins=new Map(),families=new Map();
  let count=0,gray=0,light=0,brightest=0,chroma=0,contrast=0;
  for(const url of urls||[]){
   let data;
   try{data=await pixels(url)}catch{continue}
   if(!data)continue;
   let total=0,mean=0,squares=0;
   for(let i=3;i<data.length;i+=4)total+=data[i];
   if(!total)continue;
   // Alle bilder får samme vekt, også når de har forskjellig størrelse eller gjennomsiktighet.
   for(let i=0;i<data.length;i+=4){
    const weight=data[i+3]/total;
    if(!weight)continue;
    const r=data[i],g=data[i+1],b=data[i+2],hi=Math.max(r,g,b),d=hi-Math.min(r,g,b);
    const y=.213*r+.715*g+.072*b,[en,no]=tone(r,g,b,hi,d);
    mean+=weight*y;squares+=weight*y*y;chroma+=weight*d;brightest+=weight*hi;
    if(d<14)gray+=weight;
    if(!families.has(en))families.set(en,{en,no,mass:0});
    families.get(en).mass+=weight;
    const key=en+Math.floor(y/64);
    if(!bins.has(key))bins.set(key,{mass:0,r:0,g:0,b:0});
    const c=bins.get(key);
    c.mass+=weight;c.r+=r*weight;c.g+=g*weight;c.b+=b*weight;
   }
   // Kontrast innenfor hvert bilde, ikke forskjellen mellom to ensfargede bilder.
   contrast+=Math.sqrt(Math.max(0,squares-mean*mean));
   light+=mean;count++;
  }
  if(!count)return {colors:[],words:[],description:'',count:0};
  const byWeight=(a,b)=>b.mass-a.mass;
  const colors=[...bins.values()].sort(byWeight).filter((c,i)=>i===0||c.mass>.015*count)
   .slice(0,6).map(c=>hex([c.r/c.mass,c.g/c.mass,c.b/c.mass]));
  const names=[...families.values()].sort(byWeight).filter((c,i)=>i===0||c.mass>.048*count).slice(0,3);
  const join=(items,word)=>items.length===1?items[0]:items.slice(0,-1).join(', ')+word+items.at(-1);
  const words=[join(names.map(c=>c.en),' and ')+' palette'];
  const notes=[];
  const add=(en,no)=>{words.push(en);notes.push(no)};
  if(gray>.985*count)add('grayscale tones','svært lav fargemetning');
  else if(chroma<38*count)add('muted colors','dempede farger');
  else if(chroma>120*count)add('saturated colors','mettede farger');
  if(light<78*count&&brightest<145*count)add('predominantly dark values','mørk valør');
  else if(light>185*count)add('predominantly light values','lys valør');
  if(contrast>69*count)add('strong light and dark contrast','høy kontrast');
  else if(contrast<25*count)add('low tonal contrast','lav kontrast');
  const description='Paletten domineres av '+join(names.map(c=>c.no),' og ')+
   (notes.length?' og har '+join(notes,' og '):'')+'.';
  return {colors,words,description,count}
 }
 return {read}
})();
