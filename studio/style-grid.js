// Finn regelmessige bildefelt med gjennomgående lyse eller mørke mellomrom.
// Alle koordinater gjelder den undersøkte pikselmatrisen. Originalen forblir urørt.
const StyleGrid=(()=>{
 function detect(rgba,width,height){
  if(!Number.isInteger(width)||!Number.isInteger(height)||Math.min(width,height)<40||
     !rgba||rgba.length!==4*width*height)return null;
  // 1 = mørk bakgrunn, 2 = lys bakgrunn, 3 = gjennomsiktig.
  const mask=new Uint8Array(width*height);
  for(let i=0,j=0;i<mask.length;i++,j+=4){
   const r=rgba[j],g=rgba[j+1],b=rgba[j+2];
   const hi=Math.max(r,g,b),lo=Math.min(r,g,b);
   if(rgba[j+3]<24)mask[i]=3;
   else if(hi-lo<=19)mask[i]=hi<48?1:lo>221?2:0;
  }
  function bands(vertical,bg,from=0,to=vertical?height:width){
   const n=vertical?width:height, step=vertical?width:1;
   const min=Math.ceil((to-from)*.925), spans=[];
   let start=-1;
   for(let i=0;i<=n;i++){
    let covered=0;
    if(i<n){
     let k=vertical?from*width+i:i*width+from;
     for(let j=from;j<to;j++,k+=step)covered+=!!(mask[k]&bg);
    }
    if(covered>=min||i===n){
     if(start>=0)spans.push({start,end:i,size:i-start});
     start=-1;
    }else if(start<0)start=i;
   }
   // Se bort fra korte felt med for eksempel tekst over og under bildeflaten.
   const largest=spans.reduce((m,s)=>Math.max(m,s.size),0);
   return spans.filter(s=>s.size>=Math.max(40,.72*largest));
  }
  function regular(spans,side){
   if(!spans.length||spans.length>16)return false;
   return spans.every((s,i)=>{
    if(Math.abs(s.size-side)>Math.max(4,.085*side))return false;
    if(!i)return true;
    const gap=s.start-spans[i-1].end;
    return gap>=1&&gap<=Math.max(6,.15*side)
   })
  }
  function scan(bg,vertical){
   const first=bands(vertical,bg);
   if(!first.length)return null;
   const second=bands(!vertical,bg,first[0].start,first.at(-1).end);
   if(!second.length)return null;
   const refined=bands(vertical,bg,second[0].start,second.at(-1).end);
   const xs=vertical?refined:second, ys=vertical?second:refined;
   const cols=xs.length,rows=ys.length;
   if(cols*rows<2||cols*rows>64)return null;
   // Hvert rutenett har ett format. Mål aksene for seg, også i liggende scener.
   const mean=rows=>rows.reduce((sum,s)=>sum+s.size,0)/rows.length;
   const w=mean(xs),h=mean(ys);
   if(![1,2/3,3/4,3/2,16/9].some(ar=>Math.abs(w/h/ar-1)<.09))return null;
   if(!regular(xs,w)||!regular(ys,h)||cols*rows*w*h<.45*width*height)return null;
   const boxes=[];
   for(const y of ys)for(const x of xs){
    // Fjern én overgangspiksel ved komprimerte kanter. En tom rute er tvetydig.
    const pad=1;
    let visible=0;
    for(let j=y.start;j<y.end;j+=3)for(let i=x.start;i<x.end;i+=3)
     if(!(mask[j*width+i]&bg))visible++;
    if(visible*9<x.size*y.size*.075)return null;
    boxes.push({x:x.start+pad,y:y.start+pad,w:x.size-2*pad,h:y.size-2*pad});
   }
   return {cols,rows,boxes}
  }
  return scan(1,false)||scan(2,false)||scan(1,true)||scan(2,true)
 }
 return {detect}
})();
