// Kjør med node studio/test-random.mjs [sti til HTML]. Bare minne, ingen bildekall.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync(process.argv[2]||new URL('./Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const storage=new Map(), key='legacy-verksted-stiler-1';
const copy=x=>JSON.parse(JSON.stringify(x));
// Fast tallrekke gir samme test ved hver kjøring, også når siden lastes på nytt.
let seed=37219;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function mount(){
 const nodes=new Map();
 function get(q){if(!nodes.has(q))nodes.set(q,{value:'',dataset:{}});return nodes.get(q)}
 return runInNewContext(js+'\n({D,W:Workshop})',{
  Math:math,location:{hash:'#stil'},clearTimeout(){},setTimeout(){},
  window:{addEventListener(){},scrollTo(){}},
  document:{addEventListener(){},getElementById:get,querySelector:get},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 })
}
const {D,W}=mount(), p=W.current();
const phb=new Set('aasimar dragonborn dwarf elf gnome goliath halfling human orc tiefling'.split(' '));
assert.equal(Object.keys(D.races).length,48);
for(const k of phb)assert.ok(D.races[k],k);
assert.equal(p.cards.length,0);
W.change('required','Graphite on paper',false,true);
assert.equal(p.preset,'illustration');
W.change('preset','random',false,true);
W.go(2);
const initial=copy(p);
const heroes=['ashendir','magna','thaldric','aeryn'];
const named=new RegExp('\\b('+D.characters.map(c=>c.id).join('|')+')\\b','i');
const choose=(field,value)=>W.change(field,value,false,true);
const classes=on=>W.change('withClasses','',on,true);
const composition=()=>Array.from(p.cards,({race,subject,background})=>({race,subject,background}));
const jobs=()=>Array.from(p.cards,c=>c.job);
const racesSeen=new Set(), jobsSeen=new Set();
function check(workshop){
 const {preset,cards,frame,withClasses}=workshop.current(), lines=workshop.prompts();
 assert.equal(preset,'random');
 assert.equal(cards.length,4);
 assert.equal(new Set(lines).size,4);
 assert.equal(new Set(cards.map(c=>c.race)).size,4);
 assert.equal(new Set(cards.map(c=>c.job)).size,4);
 assert.deepEqual(Array.from(cards,c=>c.pool).sort(),[0,1,2,3]);
 cards.forEach((card,i)=>{
  const {race,job,subject,name}=card, r=D.races[race], line=lines[i];
  assert.ok(phb.has(race),race);
  assert.ok(r && name && !card.id);
  assert.match(job,/^[A-Z][a-z]+$/);
  assert.ok(subject.includes(r.en) && subject.includes(r.head),subject);
  assert.doesNotMatch([name,subject,line].join(' '),named);
  assert.ok(line.includes(r.head) && !line.includes(r.example),line);
  assert.equal(line.toLowerCase().includes(r.body.toLowerCase()),frame==='body',line);
  assert.equal(line.includes(job),withClasses,line);
  racesSeen.add(race); jobsSeen.add(job);
 });
}
assert.equal(p.frame,'portrait');
assert.equal(p.withClasses,true);
check(W);
W.go(2);
assert.match(W.pageHTML(),/data-wf="withClasses"/);
assert.match(W.pageHTML(),/10 grunnrasene i PHB 2024/);
assert.doesNotMatch(W.pageHTML(),named);
const original=copy(W.prompts()), cast=composition(), oldJobs=jobs();
classes(false);
check(W);
assert.deepEqual(jobs(),oldJobs);
classes(true);
assert.deepEqual(copy(W.prompts()),original);
choose('frame','body'); check(W);
choose('frame','portrait');
assert.deepEqual(copy(W.prompts()),original);
W.draw(true);
assert.deepEqual(composition(),cast);
assert.ok(jobs().every(j=>!oldJobs.includes(j)));
check(W);

const cards=copy(p.cards), before=copy(W.prompts());
choose('required','Ink wash on rough paper');
assert.deepEqual(copy(p.cards),cards);
assert.notDeepEqual(copy(W.prompts()),before);
classes(false);
const saved=W.snapshot('test',false), lines=copy(W.prompts());
assert.deepEqual(copy(saved.lines),lines);
assert.equal(saved.data.withClasses,false);
const reloaded=mount().W;
assert.equal(reloaded.current().withClasses,false);
assert.deepEqual(copy(reloaded.current().cards),cards);
assert.deepEqual(copy(reloaded.prompts()),lines);
classes(true);
W.draw();
check(W);
assert.notDeepEqual(composition(),cast);
assert.deepEqual(copy(saved.data.cards),cards);
assert.deepEqual(copy(saved.lines),lines);

// Hold historikken kort mens vi kontrollerer mange uavhengige trekninger.
for(let i=0;i<64;i++){
 p.rounds.length=0;
 const previous=copy(p.cards);
 W.draw();
 check(W);
 for(const c of p.cards)assert.ok(!previous.some(old=>c.race===old.race||c.job===old.job));
}
assert.deepEqual(racesSeen,phb);
assert.equal(jobsSeen.size,12);
choose('preset','mix');
assert.equal(p.cards.filter(c=>c.race).length,2);
assert.ok(p.cards.filter(c=>c.race).every(c=>phb.has(c.race)));
choose('preset','heroes');
assert.deepEqual(Array.from(p.cards,c=>c.id),heroes);
W.prompts().forEach((line,i)=>assert.ok(line.includes(p.cards[i].subject.replace(/\.$/,''))));
assert.equal(mount().W.current().preset,'heroes');
choose('preset','random');
check(W);

// En eldre gruppe kan ha brukt opp begge alternativene i en ny portrettgruppe.
for(const races of [['dhampir','forest_gnome','faerie','goliath'],['human','orc','dragonborn','goliath'],
                    ['orc','goliath','dragonborn','tiefling']]){
 p.cards.forEach((c,i)=>Object.assign(c,{race:races[i],subject:D.races[races[i]].head,name:D.races[races[i]].name}));
 const old=W.snapshot('Før PHB',false);
 const other=mount().W;
 assert.deepEqual(copy(other.prompts()),copy(old.lines));
 other.draw(true);
 assert.deepEqual(Array.from(other.current().cards,c=>c.race),races);
 other.draw();
 check(other);
 assert.ok(other.current().cards.every(c=>!races.includes(c.race)));
 other.restoreRound(old);
 assert.deepEqual(copy(other.prompts()),copy(old.lines));
}

// Gamle kort før trekning ble innført. En lagret runde eller et resultat skal også bevares.
function legacy(edit){
 const old=copy(initial);
 delete old.withClasses;
 old.preset='heroes';
 old.cards=copy(portraits);
 if(edit)edit(old);
 storage.clear();
 storage.set(key,JSON.stringify({styles:[old],id:old.id,live:null}));
 const next=mount().W;
 if(edit){
  assert.equal(next.current().preset,'heroes');
  assert.deepEqual(copy(next.current().cards),old.cards);
  assert.deepEqual(copy(next.current().rounds),old.rounds);
  assert.deepEqual(copy(next.current().pics),old.pics);
 }else{
  assert.equal(next.current().withClasses,true);
  check(next);
  assert.deepEqual(copy(mount().W.current().cards),copy(next.current().cards));
 }
}
const portraits=heroes.map((id,i)=>({
 name:D.characters.find(c=>c.id===id).name,id,subject:D.characters.find(c=>c.id===id).identity,
 background:['Pale linen behind the sitter, soft side light.','Cool window light against a warm grey wall.',
  'A shaded doorway with the suggestion of sunlit stone.','Quiet dark background, narrow rim light.'][i]
}));
legacy();
legacy(({cards})=>{cards[0].subject='A lone messenger';delete cards[0].id});
legacy(({cards})=>{cards[1].background='Blue moonlight'});
legacy(({cards})=>{cards[2].name='Egen tittel'});
legacy(({rounds,cards})=>rounds.push({id:'r1',data:{cards,preset:'heroes'}}));
legacy(({pics})=>pics.push({role:'result',key:'builder:test'}));
console.log('OK · Fire portrettgrupper,',racesSeen.size,'raser og',jobsSeen.size,'klasser. Utsnitt, stilbytte, lagring og eldre kort kontrollert.');
