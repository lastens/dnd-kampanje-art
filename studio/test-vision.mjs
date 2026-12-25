// Integrasjon uten nett, faktiske modellvekter og syntetiske piksler. Node 18+.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]||new URL('Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const store=new Map(),nodes=new Map();
function get(k){if(!nodes.has(k))nodes.set(k,{dataset:{},value:''});return nodes.get(k)}
function boot(){
 return runInNewContext(js+'\n({W:Workshop,F:StyleDesk,A:StyleAnalysis,V:StyleVision,cache})',{
   Math,URL,setTimeout:fn=>queueMicrotask(fn),clearTimeout(){},location:{hash:'#stil'},
   document:{addEventListener(){},querySelector:get,getElementById:get},
   window:{addEventListener(){},scrollTo(){}},confirm:()=>true,
   localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
 })
}
let {W,F,A,V,cache}=boot();
function pattern(k){
 const rgba=new Uint8ClampedArray(144*144*4);
 for(let y=0;y<144;y++)for(let x=0;x<144;x++){
  const i=4*(144*y+x);
  const d=Math.abs(Math.hypot(x%48-24,y%48-24)-19);
  const v=d<k?7:(k===1?(x%48*4+53):x%48<24?87:222);
  rgba.set([v,k===2?v/2:v,k===3?v/2:v,255],i)
 }
 return V.extract(rgba,144,144)
}
const samples=[pattern(1),pattern(2),pattern(3)];
// En lys papirfarge alene skal ikke gjøre grå skravering til en okerpalett.
const drawing=new Uint8ClampedArray(96*96*4);
for(let i=0;i<96*96;i++){
 const v=i%6<2?28:218;
 drawing.set([v+8,v+4,v-12,255],i*4)
}
const tinted=V.extract(drawing,96,96);
assert.match(V.describe(tinted).palette[0],/Gråtoner med svakt fargeskjær/);
assert.match(V.describe(samples[0]).palette[0],/Svart, hvitt/);
assert.ok(V.gap(tinted,samples[0],'palette')<V.gap(tinted,samples[1],'palette'));
assert.throws(()=>V.extract(new Uint8ClampedArray(128*128*4),128,128),/variasjon/);
assert.throws(()=>V.extract([],20,17),/lite/);
assert.notDeepEqual(samples[0],samples[2]);
assert.equal(V.compare(samples[1],samples[1]).verdict,'Treff');
const picks=samples.map((_,i)=>({key:'builder:'+i,name:'<script>XSS --bad '+i}));
function inputs(){
 picks.forEach(({key},i)=>cache[key]='blob:'+i);
 V.read=async u=>{if(!u)throw Error('Mangler');return samples[+u.slice(-1)]}
}
inputs();F.pageHTML();
W.change('goal','Comic book illustration, fantasy-stil, Noe som gjør karakterenes særtrekk tydelige',false,false);
await F.propose();W.change('preset','random',false,true);F.go(2);
const old=W.prompts(),cards=JSON.stringify(W.current().cards);
F.go(0);F.addInspirations(picks);
assert.match(F.pageHTML(),/Analyser stil/);
await A.analyze();
assert.deepEqual(W.prompts(),old);
assert.match(F.pageHTML(),/Anbefalt hybridstil/);
assert.doesNotMatch(F.pageHTML(),/<script>XSS/);
A.cancel();assert.deepEqual(W.prompts(),old);
await A.analyze();A.choose('line','0');A.choose('shade','2');A.choose('palette','1');
const chosen=V.suggest(W.current().proposal.rows,'',W.current().proposal.choices);
assert.equal(chosen.parts[0].no,V.describe(samples[0]).line[0]);
assert.equal(chosen.parts[1].no,V.describe(samples[2]).shade[0]);
assert.equal(chosen.parts[4].no,V.describe(samples[1]).palette[0]);
A.apply();
assert.equal(W.current().stage,1);
assert.equal(W.current().rounds.length,1);
assert.equal(JSON.stringify(W.current().cards),cards);
const axis=W.current().form.axes.findIndex(x=>x.id==='shade');
F.toggleAxis(axis,true,0);
assert.ok(!W.current().art.required.includes(chosen.parts[1].en));
F.toggleAxis(axis,false);
assert.ok(W.current().art.required.includes(chosen.parts[1].en));
F.go(2);
for(const prompt of W.prompts()){
 for(const part of chosen.parts)assert.ok(prompt.includes(part.en));
 assert.match(prompt,/distinctive facial features/);
 assert.match(prompt,/ --ar 1:1 --v 9 --sd --stylize 100$/);
 assert.doesNotMatch(prompt,/XSS|--bad|-stil|særtrekk/);
}
const a=W.snapshot('A',false);
F.go(0);F.removeInspo(W.inspiration()[1]);F.removeInspo(W.inspiration()[1]);
await A.analyze();assert.match(F.pageHTML(),/Anbefalt stil/);
A.apply();const b=W.snapshot('B',false);
assert.notDeepEqual(a.data.vision.target,b.data.vision.target);
const results=[a,b].map((round,i)=>({key:'builder:r'+i,role:'result',star:!i,name:'Prøve'+i,round:round.id}));
W.current().pics.push(...results);
results.forEach((x,i)=>cache[x.key]='blob:'+i);
F.go(3);await A.compareSet(results);
assert.match(W.board(),/Ulike referanser/);
assert.equal(A.baseline(W.current(),results[0]).a.rows.length,3);
assert.equal(A.baseline(W.current(),results[1]).a.rows.length,1);
assert.ok(results[0].star&&!results[1].star);
W.change('filter','favs',false,true);
assert.match(W.board(),/[Nn]ærmest (i utvalget )?er bilde 1/);
assert.equal(W.live(),null);
W.restoreRound(a);
assert.deepEqual(Array.from(W.inspiration(),x=>x.key),picks.map(x=>x.key));
assert.equal(JSON.stringify(W.current().cards),cards);
assert.equal(W.current().pics.filter(x=>x.role==='result').length,2);
const expected=W.prompts();
;({W,F,V,A,cache}=boot());inputs();F.pageHTML();
assert.deepEqual(Array.from(W.prompts()),Array.from(expected));
assert.ok(A.current(W.current().vision));
F.go(0);
cache['builder:2']='';
await A.analyze();assert.match(get('[data-analysis-status]').textContent,/Bilde 3/);
assert.equal(W.current().stage,0);
assert.deepEqual(Array.from(W.prompts()),Array.from(expected));
inputs();
const pending=A.analyze();F.newStyle();await pending;
assert.equal(W.current().proposal,undefined);
assert.equal(W.current().art.required.length,0);
console.log('OK · Lokal KI, hybrid, uavhengige bildevalg, skyveknapper, fire prompter, to runder, filter, historikk, manglende fil og avbrudd');
