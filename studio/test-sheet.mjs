// Node 18+. Bare den valgfrie prøven med et 8 × 2-ark bruker @napi-rs/canvas.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {runInNewContext} from 'node:vm';
import {File} from 'node:buffer';

const args=process.argv.slice(2);
const html=args[0]?.endsWith('.html')?readFileSync(args.shift(),'utf8'):null;
const source=['engine','model','vision','grid','sheet'].map(name=>{
 const js=readFileSync(new URL('style-'+name+'.js',import.meta.url),'utf8');
 if(html)assert.ok(html.includes(js.trim()),'Bygg HTML på nytt med style-'+name+'.js');
 return js
}).join('\n');
const document={};
const {S,V}=runInNewContext(source+'\n;({S:StyleSheet,V:StyleVision})',{document,File});

// Avrunding skal verken miste piksler eller overlappe nabofelt.
for(const [cols,rows] of [[3,2],[1,5],[16,4],[8,8]]){
 const w=811,h=531,{boxes}=S.regular(w,h,cols,rows);
 assert.equal(boxes.length,cols*rows);
 const pixels=new Uint8Array(w*h);
 boxes.forEach((b,i)=>{
  assert.equal(b.x,Math.round(i%cols*w/cols));
  assert.equal(b.y,Math.round(Math.floor(i/cols)*h/rows));
  for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)pixels[y*w+x]++;
 });
 assert.ok(pixels.every(n=>n===1))
}
for(const dims of [[63,128,2,2],[128,63,2,2],[512,512,1,1],[512,512,0,2],
 [512,512,2.5,3],[800,800,17,1],[800,800,9,8]])assert.equal(S.regular(...dims),null);
const original=S.regular(400,300,2,2),box={x:211,y:10,w:165,h:138};
const changed=S.adjust(original,1,box,400,300);
assert.equal(changed.boxes[1].x,211);
assert.equal(changed.boxes[0],original.boxes[0]);
assert.equal(original.boxes[1].x,200);
for(const invalid of [{x:-1},{x:399},{y:1.5},{y:299},{w:31},{h:0}]){
 assert.equal(S.adjust(original,1,{...box,...invalid},400,300),null)
}
assert.equal(S.adjust(original,4,box,400,300),null);

function sample(k){
 const rgba=new Uint8ClampedArray(128*128*4);
 for(let i=0;i<128*128;i++){
  const level=(i%128+Math.floor(i/128))%32<k?9:200;
  rgba.set([level,level,level,255],i*4)
 }
 return V.extract(rgba,128,128)
}
const [a,b,c]=[2,12,26].map(sample);
const profiles=[c,b,a,b,b,a,b,c];
const pick=(xs,target)=>Array.from(S.shortlist(xs,target));
assert.deepEqual(pick(profiles,a),[2,5]);
assert.deepEqual(pick(profiles,c),[0,7]);
assert.deepEqual(pick([null,c,b,b,null,null,null,null],c),[1]);
assert.deepEqual(pick([null,null]),[]);
assert.deepEqual(pick([a,a,c,c],a),[0,1]);
assert.deepEqual(pick([a,a,c,c],c),[2,3]);
assert.deepEqual(pick([b,b,b,b,b,b,b,b]),[0,4]);
// Fri utforsking søker likheter. Med eksplisitt mål er kun faktiske treff valgbare av KI.
const loose=pick(profiles),target=V.compose(profiles.map(features=>({features}))).target;
assert.deepEqual(loose,[1,4]);
assert.ok(profiles.every(f=>V.compare(f,target).verdict!=='Treff'));
assert.deepEqual(pick(profiles,target),[]);
assert.deepEqual(pick([a,b,c,b,c,c,c,c],a),[0]);
console.log('OK · Manuell inndeling, KI-utvalg med og uten målprofil, lik poengsum og manglende ruter');

if(args.length){
 const {loadImage,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas');
 document.createElement=tag=>{assert.equal(tag,'canvas');return createCanvas(1,1)};
 const image=await loadImage(resolve(args[0]));
 const grid=S.detect(image);
 assert.equal(grid?.cols,8);
 assert.equal(grid.rows,2);
 const rows=grid.boxes.map(box=>S.profile(image,box));
 const ids=pick(rows);
 assert.deepEqual(ids.map(i=>Math.floor(i/4)),[0,1,2,3]);
 const {art,parts}=V.suggest(ids.map(i=>({key:i,features:rows[i]})));
 assert.equal(parts.length,5);
 for(const part of parts)assert.ok(part.en&&art.required.includes(part.en));
 const files=await S.exportCrops(image,grid.boxes,ids,'Prøve.webp');
 assert.equal(files.length,ids.length);
 for(const [k,file] of files.entries()){
  const i=ids[k],box=grid.boxes[i];
  assert.equal(file.type,'image/png');
  assert.equal(file.name,'Prøve · Rute '+String(i+1).padStart(2,'0')+'.png');
  const tile=await loadImage(Buffer.from(await file.arrayBuffer()));
  assert.equal(tile.width,box.w);
  assert.equal(tile.height,box.h)
 }
 console.log('OK · 16 portretter, én rute per firergruppe, stilord og eksport med opprinnelige rutenumre')
}
