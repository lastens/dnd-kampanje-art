// Node 18+. Valgfritt etter eventuell HTML-fil: et skjermbilde med 8 × 2 ruter,
// deretter enkeltbilder. Bare de valgfrie bildefilene krever @napi-rs/canvas.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {runInThisContext} from 'node:vm';

const args=process.argv.slice(2);
const html=args[0]?.endsWith('.html')?readFileSync(args.shift(),'utf8'):null;
const source=readFileSync(new URL('style-grid.js',import.meta.url),'utf8');
if(html)assert.ok(html.includes(source.trim()),'Oppdater HTML-filen med den siste rutegjenkjenningen');
const {detect}=runInThisContext(source+'\nStyleGrid');

function sample(cols,rows,background=14,gap=5,title=22,size=88,tall=size){
 const width=cols*(size+gap)+gap,height=rows*(tall+gap)+title+gap;
 const data=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const tile=x%(size+gap)>=gap&&y>=title&&(y-title)%(tall+gap)>=gap;
  const text=x>3&&x<Math.min(width*.08,25)&&y>=4&&y<title-6;
  const shade=tile?75+(x+2*y)%118:text?160:background;
  const i=4*(width*y+x);
  data[i]=shade;data[i+1]=shade;data[i+2]=tile?shade-27:shade;data[i+3]=255;
 }
 return {data,width,height}
}
for(const [cols,rows,bg,gap,title] of [[8,2,10,6,36],[2,2,245,3,0],[4,1,0,1,0],[1,4,230,5,16],[3,3,250,7,42]]){
 const {data,width,height}=sample(cols,rows,bg,gap,title);
 const result=detect(data,width,height);
 assert.equal(result?.cols,cols);
 assert.equal(result.rows,rows);
 assert.equal(result.boxes.length,cols*rows);
 result.boxes.forEach(({x,y,w,h},i)=>{
  const left=gap+(i%cols)*(88+gap),top=title+gap+Math.floor(i/cols)*(88+gap);
  assert.ok(x>=left&&x+w<=left+88&&w>=84);
  assert.ok(y>=top&&y+h<=top+88&&h>=84);
 })
}
for(const [w,h] of [[90,120],[120,80],[160,90],[80,120]]){
 const {data,width,height}=sample(2,2,12,5,16,w,h);
 const grid=detect(data,width,height);
 assert.equal(grid?.boxes.length,4);
 for(const b of grid.boxes){assert.equal(b.w,w-2);assert.equal(b.h,h-2)}
}

// Øvre rader har fire liggende bilder, nederst fire portretter og fire kvadrater.
// Kantene flukter, men vertikale skiller går ikke gjennom hele arket.
for(const background of [7,243]){
 const {data,width,height}=sample(4,3,background,4,4,160,90);
 const start=4+2*94+4;
 for(let y=start;y<start+90;y++)for(let x=4;x<width-4;x++){
  const col=x-4;
  const picture=col<4*70?col%70<66:(col-4*70)%94<90;
  data.set(picture?[70,93,130,255]:[background,background,background,255],4*(y*width+x))
 }
 const grid=detect(data,width,height);
 assert.equal(grid?.mixed,true);
 assert.equal(grid.rows,3);
 assert.equal(grid.cols,8);
 assert.equal(grid.boxes.length,16);
 assert.deepEqual(grid.boxes.map(b=>b.w),[...Array(8).fill(158),...Array(4).fill(64),...Array(4).fill(88)]);
 assert.equal(grid.boxes[12].x,4+4*70+1);
 assert.equal(grid.boxes[12].y,start+1)
}

// En jobb kan fortsette på neste skjermbilde. Siste rad er litt lavere,
// med fire liggende 3:2 og to stående 3:4. To portretter ligger på eget ark.
{
 const {data,width,height}=sample(4,3,248,3,25,178,100);
 const top=25+3+2*103;
 for(let y=top;y<height;y++)for(let x=3;x<width-3;x++){
  const col=x-3;
  const picture=y<top+95&&(col<4*144?col%144<141:(col-4*144)%74<71);
  data.set(picture?[90,65,124,255]:[248,248,248,255],4*(y*width+x))
 }
 const grid=detect(data,width,height);
 assert.equal(grid?.mixed,true);
 assert.deepEqual(grid.boxes.map(b=>b.w),[...Array(8).fill(176),...Array(4).fill(139),69,69]);
 assert.deepEqual(grid.boxes.map(b=>b.h),[...Array(8).fill(98),...Array(6).fill(93)]);
 const last=sample(2,1,248,3,0,84,112);
 assert.equal(detect(last.data,last.width,last.height)?.boxes.length,2)
}
for(const input of [sample(1,1),sample(1,1,240),sample(2,1,14,31),sample(3,3,255,0,0),sample(2,2,12,5,16,218,65)]){
 assert.equal(detect(input.data,input.width,input.height),null)
}
assert.equal(detect(new Uint8ClampedArray(100*100*4),100,100),null);
assert.equal(detect([],100,100),null);
console.log('OK · Regulære rutenett, lyse og mørke skiller, topplinje, tomme filer og enkeltbilder');

if(args.length){
 const {loadImage,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas');
 for(const [index,path] of args.entries()){
  const image=await loadImage(resolve(path));
  for(const scale of index?[1]:[1,.75,.5,.33]){
   const factor=Math.min(scale,2400/Math.max(image.width,image.height));
   const w=Math.round(image.width*factor),h=Math.round(image.height*factor);
   const ctx=createCanvas(w,h).getContext('2d');
   ctx.drawImage(image,0,0,w,h);
   const result=detect(ctx.getImageData(0,0,w,h).data,w,h);
   if(index){assert.equal(result,null,'Enkeltbilde oppfattet som rutenett');continue}
   assert.equal(result?.cols,8);assert.equal(result.rows,2);
   assert.equal(result.boxes.length,16);
   assert.ok(result.boxes[0].y>0.065*h,'Overskriften skal utelates');
   assert.ok(result.boxes.at(-1).y+result.boxes.at(-1).h<=h);
  }
 }
 console.log('OK · 16 ruter i fire oppløsninger og '+(args.length-1)+' separate kontrollbilder')
}
