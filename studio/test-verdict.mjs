// node studio/test-verdict.mjs [Legacy.html] [mål.webp] [prøver ...]
// Lokale bilder er valgfrie og brukes aldri av de syntetiske testene.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInThisContext} from 'node:vm';
import {createRequire} from 'node:module';
const args=process.argv.slice(2);
const html=args[0]?.endsWith('.html')?readFileSync(args.shift(),'utf8'):null;
const source=['style-model','style-vision','style-regions','style-verdict'].map(name=>{
 const text=readFileSync(new URL(name+'.js',import.meta.url),'utf8');
 if(html)assert.ok(html.includes(text.trim()),'Oppdater HTML-filen med '+name);
 return text
}).join('\n');
const document={};
const {R,assess,series}=runInThisContext('(document=>{'+source+'\nreturn {R:StyleRegions,...StyleVerdict}})')(document);
function four(n){
 return Array.from({length:4},(_,i)=>({same:false,verdict:i<n?'Treff':'Delvis treff',line:true,shade:true,surface:i<n}))
}
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){
 const test=assess(four(a),four(b),true);
 assert.equal(test.a,a);assert.equal(test.b,b);
 assert.equal(test.decision,b>=3&&b>a?'B':a>=3?'A':'none');
 assert.ok(test.title&&test.reason)
}
for(const input of [false,undefined,'true',1])assert.equal(assess(four(1),four(4),input).decision,'pending');
for(const change of [{same:true},{verdict:'Uklart'},{verdict:null},{line:undefined}]){
 const B=four(4);Object.assign(B[3],change);
 assert.equal(assess(four(0),B,true).decision,'pending')
}
for(const missing of ['line','shade','surface']){
 const B=four(3);B[1][missing]=false;
 const test=assess(four(2),B,true);
 assert.equal(test.b,2);assert.equal(test.decision,'none')
}
assert.equal(assess(four(3),four(4).slice(0,3),true).decision,'pending');
assert.equal(assess(four(3),Array(4),true).decision,'pending');
const sample=n=>({
 version:R.version,features:{hist:[1,0,0],sat:.5},limited:false,
 metrics:{ink:.9,bold:.16,hard:.8,texture:.55,marks:.4},
 signature:Array(144).fill(n*10),patches:[],box:{x:.1,y:.1,w:.5,h:.5}
});
const goal=sample(1);
const profiles=Array.from({length:8},(_,i)=>sample(i+2));
const results=profiles.map(x=>R.compare(x,goal));
assert.equal(assess(results.slice(0,4),results.slice(4),true).decision,'A');
results[7]=results[0];
assert.equal(assess(results.slice(0,4),results.slice(4),true).decision,'pending');
assert.equal(series(profiles.slice(0,4)).title,'Jevn serie');
assert.match(series([goal,goal]).title,/Uavklart/);
assert.match(series([goal]).title,/Uavklart/);
assert.match(series([goal,{...profiles[0],limited:true}]).title,/Uavklart/);
assert.match(series([goal,undefined]).title,/Uavklart/);
profiles[0].metrics.hard=.1;
assert.match(series(profiles.slice(0,4)).detail,/3 av 6.*skyggekanter/);
const wrong=profiles.slice(1,5).map(p=>R.compare(p,profiles[0]));
assert.equal(wrong.filter(x=>x.verdict==='Treff').length,0);
assert.equal(series(profiles.slice(1,5)).title,'Jevn serie','En serie kan være jevn og likevel bomme på målet');
console.log('OK · 25 A/B-kombinasjoner, manglende data, duplikater, tre akser og uavhengig jevnhet');
if(args.length){
 const {loadImage,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas');
 document.createElement=()=>createCanvas(1,1);
 const [target,...items]=await Promise.all(args.map(async file=>R.read(await loadImage(file))));
 const tests=items.map(p=>R.compare(p,target));
 console.log('Resultater mot første bilde',tests.map(p=>p.verdict).join(', '));
 console.log('Tre første bilder',series([target,...items.slice(0,2)]));
 if(items.length>=18){
  const groups=Array.from({length:4},(_,i)=>items.slice(2+4*i,6+4*i));
  for(const group of groups){
   console.log(series(group));
   const row=group.map(p=>R.compare(p,target));
   assert.equal(assess(row,row,true).decision,'pending','Samme fire resultater på begge sider');
   assert.equal(assess(row,row,false).decision,'pending')
  }
  console.log('På tvers av motiver',series(groups.map(g=>g[0])))
 }
}
