// Node 18+. Simulert nettleser, ekte ZIP i minnet.
import assert from 'node:assert/strict';
import {resolveObjectURL} from 'node:buffer';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import zlib from 'node:zlib';

const cache={},messages=[],labels=[],saved=new Map();
const original=readFileSync(new URL('../anchors/style-boards/style-anchor-04.webp',import.meta.url));
const file=(name,data=original)=>Object.assign(new Blob([data],{type:'image/webp'}),{name});
const storage={transaction(){
 const tx={objectStore:()=>({put:(v,k)=>saved.set(k,v),delete:k=>saved.delete(k)})};
 queueMicrotask(()=>tx.oncomplete());
 return tx;
}};
let filename,output;
const env={
 cache,db:storage,crypto:webcrypto,URL,Blob,TextEncoder,AbortController,clearTimeout,
 setTimeout:(fn,ms)=>setTimeout(fn,ms).unref(),toast:s=>messages.push(s),
 download(url,name){filename=name;output=resolveObjectURL(url);URL.revokeObjectURL(url)},
 fetch(url,opts){if(!url.startsWith('blob:'))throw Error('CORS');return fetch(url,opts)},
 Image:class{
  async decode(){if(resolveObjectURL(this.src).size<16)throw Error();this.naturalWidth=300;this.naturalHeight=400}
 },
 document:{createElement:()=>({
  getContext:()=>({fillRect(){},drawImage(){},fillText:s=>labels.push(s),measureText:s=>({width:s.length*12})}),
  toBlob:ok=>ok(new Blob(['ark'],{type:'image/jpeg'}))
 })}
};
const api=runInNewContext(readFileSync(new URL('style-files.js',import.meta.url),'utf8')+'\nStyleFiles',env);
const rows=await api.add([file('A.webp'),file('B.webp'),file('falsk.webp','tekst'),
 file('skadet.webp',original.slice(0,12)),{size:24000001}]);
assert.equal(rows.length,2);
assert.match(messages.pop(),/3 utelatt/);
assert.equal(saved.size,2);
const [a,b]=Array.from(rows,r=>({name:r.name,url:cache[r.key]}));
const unavailable={name:'sperret',url:'https://example.invalid/test.png'};
async function checkZip(expected){
 const buf=Buffer.from(await output.arrayBuffer()),end=buf.length-22;
 assert.equal(buf.readUInt32LE(end),0x06054b50);
 assert.equal(buf.readUInt16LE(end+10),expected.length);
 let pos=buf.readUInt32LE(end+16);
 for(const name of expected){
  assert.equal(buf.readUInt32LE(pos),0x02014b50);
  const start=buf.readUInt32LE(pos+42),len=buf.readUInt16LE(pos+28);
  assert.equal(buf.readUInt32LE(start),0x04034b50);
  assert.equal(buf.toString('utf8',pos+46,pos+46+len),name);
  const offset=start+30+len,payload=buf.subarray(offset,offset+buf.readUInt32LE(pos+20));
  if(name==='analyse.json')assert.equal(JSON.parse(payload).images[0].number,1);
  else if(name==='analyse.txt')assert.match(payload.toString(),/01 · Treff/);
  else assert.deepEqual(payload,name.endsWith('.jpg')?Buffer.from('ark'):original);
  if(zlib.crc32)assert.equal(zlib.crc32(payload),buf.readUInt32LE(pos+16));
  pos+=46+len;
 }
 assert.equal(pos,end);
}
assert(await api.zip([{...a,name:'../Ærlig.webp'},unavailable,b],'../Utvalg'));
assert.equal(filename,'Utvalg-ufullstendig.zip');
await checkZip(['01-Ærlig.webp','03-B.webp']);
assert.equal(await api.zip([unavailable],'tom'),false);
assert(await api.review([a,b],'Stil'));
assert.equal(filename,'Stil.jpg');
assert(labels.includes('01')&&labels.includes('A')&&labels.includes('02')&&labels.includes('B'));
assert(await api.review(Array(25).fill(a),'Stil'));
assert(labels.includes('25'));
await checkZip(['01-Stil.jpg','02-Stil.jpg','03-Stil.jpg']);
assert(await api.review([a],'Stil',{counts:{Treff:1,'Delvis treff':0,Avvik:0},series:{},images:[{number:1,name:'A',verdict:'Treff'}]}));
assert.equal(filename,'Stil.zip');
await checkZip(['01-Stil.jpg','analyse.txt','analyse.json']);
assert.equal(await api.remove('scene1'),false);
for(const {key} of rows){assert.match(key,/^builder:/);assert(await api.remove(key));assert(!cache[key])}
assert.equal(saved.size,0);
env.db=null;
const [temp]=await api.add([file('lokal.webp')]);
assert(cache[temp.key]&&messages.pop().includes('denne økten'));
assert(await api.remove(temp.key));
console.log('OK · Lokalt bildelager, validering, ZIP med originaler, manglende bilder og ark med 2 og 25 bilder.');
