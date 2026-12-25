// Finn bildefelt med lyse eller mørke mellomrom. Ulike formater kan dele rad.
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
  function bands(vertical,bg,from=0,to=vertical?height:width,relative=.72){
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
   return spans.filter(s=>s.size>=Math.max(40,relative*largest));
  }
  function spaced(spans,side){
   if(!spans.length||spans.length>16)return false;
   return spans.every((s,i)=>{
    if(!i)return true;
    const gap=s.start-spans[i-1].end;
    return gap>=1&&gap<=Math.max(6,.15*side)
   })
  }
  const mean=spans=>spans.reduce((sum,s)=>sum+s.size,0)/spans.length;
  const regular=(spans,side)=>spaced(spans,side)&&spans.every(s=>Math.abs(s.size-side)<=Math.max(4,.085*side));
  const knownRatio=(w,h)=>[1,2/3,3/4,3/2,16/9].some(ar=>Math.abs(w/h/ar-1)<.09);
  function assemble(bg,lines,mixed=false){
   const boxes=[];
   let cols=0,area=0;
   for(const {xs,y} of lines){
    cols=Math.max(cols,xs.length);
    for(const x of xs){
     // Fjern én overgangspiksel ved komprimerte kanter. En tom rute er tvetydig.
     let visible=0;
     for(let j=y.start;j<y.end;j+=3)for(let i=x.start;i<x.end;i+=3)
      if(!(mask[j*width+i]&bg))visible++;
     if(visible*9<x.size*y.size*.075)return null;
     area+=x.size*y.size;
     boxes.push({x:x.start+1,y:y.start+1,w:x.size-2,h:y.size-2})
    }
   }
   if(boxes.length<2||boxes.length>64||area<.45*width*height)return null;
   return {cols,rows:lines.length,boxes,...(mixed?{mixed:true}:{})}
  }
  // Midjourney legger ofte ulike bredder i én og samme rad. Krev at radene
  // fyller samme felt, så en tekstkolonne eller en halv rad ikke blir innhold.
  function scanRows(bg){
   const ys=bands(false,bg);
   if(!ys.length||!regular(ys,mean(ys)))return null;
   const lines=[];
   for(const y of ys){
    const xs=bands(true,bg,y.start,y.end,.30);
    if(xs.length<2||!spaced(xs,y.size)||xs.some(x=>!knownRatio(x.size,y.size)))return null;
    const edge=lines[0]?.xs;
    if(edge&&(Math.abs(xs[0].start-edge[0].start)>.08*y.size||
        Math.abs(xs.at(-1).end-edge.at(-1).end)>.08*y.size))return null;
    lines.push({xs,y});
   }
   const first=lines[0].xs;
   if(lines.every(({xs})=>xs.length===first.length&&regular(xs,mean(first))))return null;
   return assemble(bg,lines,true)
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
   // Regulært rutenett med ett format.
   const w=mean(xs),h=mean(ys);
   if(!knownRatio(w,h)||!regular(xs,w)||!regular(ys,h))return null;
   return assemble(bg,ys.map(y=>({xs,y})))
  }
  return scanRows(1)||scanRows(2)||scan(1,false)||scan(2,false)||scan(1,true)||scan(2,true)
 }
 return {detect}
})();
