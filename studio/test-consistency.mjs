// Test begge vurderingene i det synlige utvalget uten bildefiler eller nettilgang.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]||new URL('Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const nodes=new Map();
function get(k){if(!nodes.has(k))nodes.set(k,{dataset:{},value:''});return nodes.get(k)}
const {A,V,W,cache}=runInNewContext(js+'\n({A:StyleAnalysis,V:StyleVision,W:Workshop,cache})',{
 Math,URL,setTimeout:fn=>queueMicrotask(fn),clearTimeout(){},location:{hash:'#stil'},
 document:{addEventListener(){},getElementById:get,querySelector:get},
 window:{addEventListener(){},scrollTo(){}},localStorage:{getItem(){},setItem(){}}
});
const {version}=V;
const ink={ink:.9,bold:.85,hard:.92,texture:.8,fine:.75,
 value:.54,contrast:.42,dark:.1,bright:.2,sat:.2,hist:[.1,.1,.1,0,0,0,0,0,0,0,0]};
const soft={...ink,ink:.1,bold:.1,hard:.05,texture:.1,fine:.1};
const shot=(i,features,round)=>({name:'Motiv '+i,key:'builder:m'+i,role:'result',round,
 ...(features?{measured:{version,features}}:{})});
const profile=(id,target)=>({id,template:W.tpl(),lines:[],data:{vision:{version,rows:[{key:'ref-'+id}],target}}});
const p=W.current();
p.stage=3;
const intro=xs=>A.board(xs).intro;
const results=[shot(1),shot(2)];
results.forEach(x=>cache[x.key]='blob:test');
V.read=async url=>{if(!url)throw Error('Mangler bilde');return soft};
assert.match(intro(results),/Sammenlign bildene/);
assert.match(intro(results.slice(0,1)),/Velg minst to/);
await A.compareSet(results);
assert.match(intro(results),/Jevnt uttrykk/);
assert.doesNotMatch(intro(results),/Nærmest i utvalget/);
assert.match(intro(results),/Analyser inspirasjonsbildene/);
// Identiske resultater kan begge bomme på den ønskede stilen.
p.rounds.push(profile('a',ink),profile('b',soft));
results.forEach(x=>x.round='a');
p.pics.push(...results);
results[0].star=true;
const mismatch=W.board();
assert.match(mismatch,/Treff mot inspirasjonsbildene/);
assert.match(mismatch,/Likhet i serien/);
assert.match(mismatch,/0 treff .*2 avvik/);
assert.match(mismatch,/Jevnt uttrykk/);
assert.match(mismatch,/Ingen sikre treff/);
assert.doesNotMatch(mismatch,/Forslag for bilde/);
assert.doesNotMatch(mismatch,/Behold stiloppskriften/);
W.change('filter','favs',false,true);
assert.match(W.board(),/Velg minst to/);
assert.doesNotMatch(W.board(),/Jevnt uttrykk/);
W.change('filter','all',false,true);
assert.match(W.board(),/Jevnt uttrykk/);
const same=shot(3,ink,'a'),other=shot(4,soft,'b');
assert.match(intro([same,other]),/Ulike referanser/);
assert.match(intro([same,other]),/Tydelig variasjon/);
assert.match(intro([same,other]),/fra flere runder/);
assert.doesNotMatch(intro([same,other]),/Nærmest i utvalget/);
const partial=intro([same,results[1]]);
assert.match(partial,/1 treff .*1 avvik/);
assert.match(partial,/Tydelig variasjon/);
assert.doesNotMatch(partial,/Behold stiloppskriften/);
// Lys og farge kan endres uten å gi utslag på linjer, struktur og skyggekanter.
const cool=shot(5,{...ink,value:.08,sat:.9,dark:.93,hist:ink.hist.slice().reverse()},'a');
assert.match(intro([same,cool]),/Jevnt uttrykk/);
const grid=Array.from({length:64},(_,i)=>shot(10+i,ink,'a'));
assert.match(intro(grid),/64 treff/);
grid.at(-1).measured.features={...ink,hard:0};
assert.match(intro(grid),/skyggekantene mellom bilde 1 og 64/);
const source={...same,key:'ref-a'},missing=shot(100,null,'a');
await A.compareSet([source,missing,same]);
const board=A.board([source,missing,same]);
assert.match(board.intro,/Kunne ikke lese 1 av 2/);
assert.match(board.intro,/Nærmest i utvalget er bilde 3/);
assert.doesNotMatch(board.intro,/Jevnt uttrykk/);
assert.match(board.score(source,0),/Inngår i referansene/);
const report=board.report();
assert.equal(report.closest,3);
assert.equal(report.images[1].verdict,'Kunne ikke lese bildet');
assert.equal(report.images[2].distances.line,0);
assert.equal(report.images[2].number,3);
assert.deepEqual(results.map(x=>!!x.star),[true,false]);
assert.equal(W.live(),null);
console.log('OK · Uavhengige vurderinger av referansetreff og serielikhet, filtre, flere runder, 1–64 bilder og lesefeil.');
