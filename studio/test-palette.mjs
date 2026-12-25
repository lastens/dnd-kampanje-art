// Node 18+. Bare syntetiske piksler i minnet.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const samples=new Map(),opened=[];
const red=[248,20,20,255],blue=[15,44,255,255],none=[8,206,38,0];
function sample(key,values,w=values.length,h=1){
 samples.set(key,{data:Uint8ClampedArray.from(values.flat()),w,h});
 return key
}
const env={
 URL,location:new URL('https://example.invalid/'),
 Image:class {
  async decode(){
   opened.push(this.src);
   const {data,w,h}=samples.get(this.src);
   this.data=data;this.naturalWidth=w;this.naturalHeight=h
  }
 },
 document:{createElement(tag){
  assert.equal(tag,'canvas');
  return {getContext:()=>({
   drawImage(img,x,y,w,h){this.img=img;this.width=w;this.height=h},
   getImageData(){return {data:this.img.data}}
  })}
 }}
};
const {read}=runInNewContext(readFileSync(new URL('style-palette.js',import.meta.url),'utf8')+'\nPalette',env);
assert.equal(opened.length,0);
const blank=sample('blob:blank',[none]);
const empty=await read([null,'','blob:broken',blank,'https://other.invalid/a.jpg','javascript:alert(1)']);
assert.equal(empty.count,0);
assert.equal(empty.description,'');
assert.equal(empty.words.length+empty.colors.length,0);
assert.deepEqual(opened,['blob:broken',blank]);
const a=sample('blob:a',Array(900).fill(red),30,30);
const b=sample('lokalt/b.webp',[none,none,none,blue]);
const pair=await read([a,blank,'blob:broken',b]);
assert.equal(pair.count,2);
assert.deepEqual(Array.from(pair.colors).sort(),['#0f2cff','#f81414']);
assert.match(pair.words.join(' '),/saturated/);
assert.match(pair.words[0],/red/);
assert.match(pair.words[0],/blue/);
assert.doesNotMatch(pair.words.join(' '),/green|grayscale|#[a-f0-9]/);
assert.match(pair.description,/blått/);
assert.match(pair.description,/rødt/);
const one=sample('blob:one',[[9,12,10,255]]),two=sample('blob:two',[[245,245,245,255]]);
const dark=await read([one]),light=await read([two]);
assert.match(dark.words.join(' '),/dark values/);
assert.match(light.words.join(' '),/light values/);
const separate=await read([one,two]);
assert.match(separate.words.join(' '),/low tonal contrast/);
const mono=await read([sample('blob:mono',[[0,0,0,255],[255,255,255,255]])]);
assert.match(mono.words.join(' '),/grayscale/);
assert.match(mono.words.join(' '),/strong light and dark contrast/);
const muted=await read([sample('blob:muted',[[120,102,91,255],[178,169,146,255]])]);
assert.match(muted.words.join(' '),/muted/);
assert.doesNotMatch(muted.words.join(' '),/saturated|grayscale/);
const rainbow=await read([sample('blob:rainbow',Array.from({length:256},(_,i)=>[i,(i*17)%256,(i*71)%256,255]))]);
assert.ok(rainbow.colors.length>1&&rainbow.colors.length<=6);
rainbow.colors.forEach(s=>assert.match(s,/^#[0-9a-f]{6}$/));
console.log('OK · Lokal palett, like bildevekter, gjennomsiktighet, farger, lys og kontrast.');
