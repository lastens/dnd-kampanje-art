// node studio/test-regions.mjs [Legacy.html] [mål.webp] [prøver ...]
// Syntetiske tester uten avhengigheter. Egne bildefiler trenger @napi-rs/canvas.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {runInThisContext} from 'node:vm';
const args=process.argv.slice(2);
const html=args[0]?.endsWith('.html')?readFileSync(args.shift(),'utf8'):null;
const source=['style-model','style-vision','style-regions'].map(name=>{
 const text=readFileSync(new URL(name+'.js',import.meta.url),'utf8');
 if(html)assert.ok(html.includes(text.trim()),'Bygg HTML-filen med oppdatert '+name);
 return text
}).join('\n');
function boot(makeCanvas){
 return runInThisContext('(document=>{'+source+'\nreturn StyleRegions})')({createElement:makeCanvas})
}
// Enkel, pikselbasert canvas for å teste hele kjeden uten en nettleser.
function raster(){
 const c={width:1,height:1};
 const ctx={
  fillRect(){},
  drawImage(im,x,y,w,h,dx,dy,width,height){
   c.data=new Uint8ClampedArray(width*height*4);
   for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const k=4*(Math.floor(y+(j+.5)*h/height)*im.width+Math.floor(x+(i+.5)*w/width));
    c.data.set(im.data.subarray(k,k+4),4*(j*width+i))
   }
  },
  getImageData(){return c}
 };
 c.getContext=()=>ctx;
 return c
}
function illustration(side,frame=0,painted=false){
 const w=side+2*frame,h=side+2*frame;
 const data=new Uint8ClampedArray(w*h*4).fill(255);
 for(let j=0;j<side;j++)for(let i=0;i<side;i++){
  const x=i/side*3,y=j/side*3;
  const d=Math.hypot(x%1-.5,y%1-.5);
  const v=painted?Math.round(120+58*Math.sin(x*6)+52*Math.sin(y*6)):d>.42?211:d>.38?12:d<.15?56:(x+y)%1>.56?99:172;
  data.set([v,v,v,255],4*((j+frame)*w+i+frame))
 }
 return {width:w,height:h,data}
}
const R=boot(raster);
const sample=illustration(360),base=R.read(sample),copy=JSON.parse(JSON.stringify(base));
assert.deepEqual(copy,base);
assert.equal(base.patches.length,9);
const initial=R.compare(base,copy);
assert.equal(initial.verdict,'Treff');
assert.ok(initial.same&&initial.line&&initial.shade&&initial.surface&&!initial.advice);
for(const [size,border] of [[360,23],[240,0],[180,40],[90,12]]){
 const picture=illustration(size,border),result=R.read(picture),x=R.compare(result,base);
 assert.equal(x.advice,'','Unødvendig stilråd for samme motiv i en annen størrelse');
 if(size===360)assert.ok(x.same);
 if(size===90)assert.equal(x.verdict,'Uklart');
 for(const b of [x.resultBox,x.targetBox]){
  assert.ok(b.x>=0&&b.y>=0&&b.w>0&&b.h>0&&b.x+b.w<=1&&b.y+b.h<=1)
 }
 assert.equal(R.paint(raster(),picture,x.resultBox,64).data.length,64*64*4)
}
const changed=R.compare(R.read(illustration(360,0,true)),base);
assert.equal(initial.scores,null);
assert.ok(changed.scores.total>=0&&changed.scores.total<10);
assert.equal(changed.scores.total,(changed.scores.line+changed.scores.shade+changed.scores.surface)/3);
assert.equal(changed.verdict,'Avvik');
assert.ok(!changed.same&&changed.advice);
assert.equal(changed.advice.split('.').length,2,'Ett forslag om gangen');
const tinted=structuredClone(base);
Object.assign(tinted.features,{sat:.8,hist:[.9,.1,0,0,0,0,0,0,0,0,0]});
assert.match(R.compare(tinted,base).palette,/avviker/);
assert.equal(R.compare(tinted,base).verdict,initial.verdict);
assert.throws(()=>R.read({width:0,height:10}),/lastet/);
assert.throws(()=>R.read(illustration(12)),/lite/);
assert.throws(()=>R.compare({},base),/Analyser/);
const small={...base,width:260,height:260,signature:base.signature.map(n=>n+50)};
const large={...base,width:1024,height:1024};
assert.equal(R.compare(small,large).verdict,'Uklart');
assert.equal(R.compare(small,large).scores,null);
assert.equal(R.compare(small,large).advice,'');
console.log('OK · Utsnitt, like størrelser, lys ramme, liten prøve, egen palett, myke flater og ett råd');
if(args.length){
 const {loadImage,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas');
 const regions=boot(()=>createCanvas(1,1));
 let goal;
 for(const [index,path] of args.entries()){
  const im=await loadImage(path),r=regions.read(im);
  goal??=r;
  const judgement=regions.compare(r,goal);
  for(const factor of [1,.75,.5,.3,.2]){
   const width=Math.round(im.width*factor),height=Math.round(im.height*factor);
   const cv=createCanvas(width+86,height+86),ctx=cv.getContext('2d');
   ctx.fillStyle='white';ctx.fillRect(0,0,cv.width,cv.height);
   ctx.drawImage(im,43,43,width,height);
   const check=regions.compare(regions.read(cv),r);
   assert.equal(check.advice,'','Størrelse eller marg førte til råd for bilde '+(index+1)+' med faktor '+factor)
  }
  console.log(index+1,judgement.verdict,judgement.summary,judgement.advice)
 }
}
