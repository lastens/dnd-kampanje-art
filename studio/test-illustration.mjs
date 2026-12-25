// Kjør på begge HTML-utgaver. Ingen kontakt med Midjourney.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const file=process.argv[2]||new URL('./Legacy.html',import.meta.url);
const js=readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const storage=new Map(),copy=x=>JSON.parse(JSON.stringify(x));
let seed=513;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function boot(){
 const nodes=new Map();
 function get(k){if(!nodes.has(k))nodes.set(k,{dataset:{},value:''});return nodes.get(k)}
 return runInNewContext(js+'\n({W:Workshop,F:StyleDesk,V:StyleVision,A:StyleAnalysis,D})',{
  Math:math,URL,location:{hash:'#stil'},confirm:()=>true,setTimeout:fn=>queueMicrotask(fn),clearTimeout(){},
  document:{addEventListener(){},getElementById:get,querySelector:get},
  window:{addEventListener(){},scrollTo(){}},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 })
}
let {W,F,V,A,D}=boot();
const p=W.current(),lines=()=>copy(W.prompts()),switchTo=v=>W.change('preset',v,false,true);
assert.equal(p.preset,'illustration');
assert.equal(W.inspiration().length,0);
W.change('required','Tapered outlines',false,true); F.go(2);
const phb='human aasimar elf gnome halfling dwarf dragonborn tiefling orc goliath'.split(' ');
const view=F.pageHTML();
for(const label of ['Illustrasjon','Karakterer','Scener','Egendefinert'])assert.ok(view.includes('>'+label+'</button>'));
for(const preset of ['illustration','settings']){
 switchTo(preset);
 for(let j=0;j<40;j++){
  const shots=lines(),aspects=preset==='illustration'?['3:4','3:2','16:9','16:9']:Array(4).fill('16:9');
  assert.equal(new Set(p.cards.map(x=>x.name)).size,4);
  assert.deepEqual(copy(p.cards).map(x=>x.kind),preset==='illustration'?['Karakter','Handling','Scene','Miljø']:Array(4).fill('Scene'));
  for(const [i,line] of shots.entries()){
   const card=p.cards[i];
   assert.ok(line.endsWith('Tapered outlines --ar '+aspects[i]+' --v 9 --sd --stylize 100'),line);
   assert.doesNotMatch(line,/Chest-up|portrait|undefined|Clothing in|saffron|turquoise| --ar auto| --sw /i);
   if(card.race)assert.ok(phb.includes(card.race));
   if(card.kind==='Scene')assert.match(line,/Two figures/);
   if(card.kind==='Miljø')assert.ok(!card.race&&!card.job&&!line.includes('wearing'));
  }
  const last=copy(p.cards);
  W.draw();
  assert.ok(p.cards.every(c=>!last.some(b=>b.name===c.name)));
 }
}
switchTo('illustration');
const fixed=lines();
W.change('wide','',true,true);
assert.ok(lines().every(x=>x.includes('broad color palette')&&!x.includes('Clothing in')));
W.change('wide','',false,true);
assert.deepEqual(lines(),fixed);
W.draw(true);
assert.deepEqual(lines().slice(2),fixed.slice(2));
assert.notDeepEqual(lines().slice(0,2),fixed.slice(0,2));
const base=lines();
switchTo('custom');
assert.ok(lines().every(x=>!x));
W.change('cs.0','A heron beside a mill',false,true);
const custom=lines();
switchTo('random');
assert.ok(lines().every(x=>x.includes('Chest-up portrait')));
switchTo('illustration');assert.deepEqual(lines(),base);
switchTo('custom');assert.deepEqual(lines(),custom);
switchTo('illustration');W.activate();
const active=copy(W.live());
({W,F,V,A,D}=boot());F.pageHTML();
assert.deepEqual(lines(),base);
if(!D.local.examples){
 await F.startTrial();
 assert.deepEqual(lines(),base);
 D.local.examples=[{file:'local-a.webp',name:'A'},{file:'local-b.webp',name:'B'}];
 D.local.paths=[D.anchors.dvergsmed];
}
const seen=[];
V.read=async url=>{
 seen.push(url);const v=seen.length/4;
 return {ink:.8,bold:v,hard:v,texture:v,fine:v,value:v,contrast:v,dark:.25,bright:.25,
 sat:.3,hist:[.09,0,.09,0,0,.09,0,.09,0,0,0],swatches:[]}
};
await F.startTrial();
const q=W.current();
assert.deepEqual(seen,[D.local.examples[0].file,D.local.examples[1].file,D.anchors.dvergsmed]);
assert.ok(A.current(q.vision));assert.equal(q.vision.target.hard,.5);
assert.equal(q.vision.target.texture,.25);assert.equal(q.vision.target.value,.75);
assert.equal(q.stage,2);assert.equal(q.mode,'refs');
assert.deepEqual(copy(q.locked),['example:0','example:1','anchor:dvergsmed']);
assert.equal(q.rounds.length,1);
assert.ok(q.wide);
assert.equal(q.preset,'illustration');
const trial=lines();
for(const [i,pattern] of [/gnome.*map/i,/dwarf.*wagon wheel/i,/argument.*hearth/i,/inn.*riverbank.*rain/i].entries()){
 assert.match(trial[i],pattern);
 assert.ok(trial[i].includes(W.tags(W.tpl())));
 assert.match(trial[i],/ --v 9 --sd --stylize 100 --sw 100$/);
 assert.doesNotMatch(trial[i],/https?:|\.webp|example:|anchor:|builder:|--sref|--ar auto/);
}
assert.deepEqual(copy(W.live()),active);
const size=W.styles().length;
await F.startTrial(true);assert.equal(W.styles().length,size);
W.draw();assert.notDeepEqual(lines(),trial);
W.restoreRound(q.rounds[0]);assert.deepEqual(lines(),trial);
F.newStyle();assert.equal(W.inspiration().length,0);assert.equal(W.current().cards.length,0);
assert.equal(W.current().preset,'illustration');
console.log('OK · Fire prøvemoduser, 80 trekninger, frie farger, formater, egne kort, separat prøve med tre referanser, lagring og historikk');
