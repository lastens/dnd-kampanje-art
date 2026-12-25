// Kjør med node studio/test-guide.mjs [sti til HTML]. Ingen nett- eller bildekall.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync(process.argv[2]||new URL('./Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const storage=new Map(), copy=x=>JSON.parse(JSON.stringify(x));
let seed=37219;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function mount(){
 const nodes=new Map();
 function get(q){if(!nodes.has(q))nodes.set(q,{value:'',dataset:{}});return nodes.get(q)}
 return runInNewContext(js+'\n({D,G:StyleGuide,W:Workshop,mj,cache,trial:()=>testPrompt("A")})',{
  Math:math,URL,location:{hash:'#stil'},clearTimeout(){},setTimeout(){},
  window:{addEventListener(){},scrollTo(){}},
  document:{addEventListener(){},getElementById:get,querySelector:get},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 });
}
const {D,G,W,mj,trial,cache}=mount(), draft=copy(W.current()), fixed=trial();
const publicHTML=readFileSync(new URL('./Legacy.html',import.meta.url),'utf8');
assert.doesNotMatch(publicHTML,/midjourney\.com\/jobs\/[\da-f-]{36}|inspirasjon\/|data:image\/(?:png|webp|jpeg);base64,/i);
for(const s of [...(D.local.explore||[]),...(D.local.examples||[]).map(x=>x.file)])assert.ok(!publicHTML.includes(s));
const refs=()=>Array.from(G.current().refs,x=>x.url||'');
const lines=()=>copy(G.prompts()), cards=()=>copy(G.current().cards);
const url='https://www.midjourney.com/jobs/00000000-0000-4000-8000-000000000001';
const first=url+'?index=0', second=url.slice(0,-1)+'2?index=3';
const ref=(i,url)=>G.setRef(i,{url,key:'',name:i?'B':'A'});
assert.equal(refs().length,2);
assert.equal(refs().filter(Boolean).length,0);
const defaultRefs=(D.local.examples||[]).slice(0,2).map((x,i)=>({key:'example:'+i,url:D.local.explore[i],name:x.name}));
assert.equal(G.parseJob(url),first);
assert.equal(G.parseJob(second),second);
for(const bad of ['javascript:alert(1)',url+'?index=4',url.replace('.com/','.com.invalid/'),url.slice(0,-1)]){
 assert.equal(G.parseJob(bad),'');
 assert.equal(ref(0,bad),false);
}
assert.equal(ref(0,first),true);
assert.equal(ref(1,url),false);
assert.equal(ref(1,second),true);
assert.deepEqual(refs(),[first,second]);
assert.equal(G.current().balance,50);
assert.equal(G.current().sw,100);
const titles=['Inspirasjon','Stilblanding','Prøvetegning','Vurdering','Finsliping','Lagre stil'];
for(const title of titles)assert.ok(G.pageHTML().includes(title),title);
G.go(1);G.go(2);
const initial=lines(), cast=cards();
assert.equal(new Set(initial).size,4);
assert.equal(new Set(cast.map(c=>c.race)).size,4);
assert.equal(new Set(cast.map(c=>c.job)).size,4);
for(const line of initial){
 assert.match(line,/--v 9\b/);
 assert.match(line,/--sw 100\b/);
 assert.match(line,/--seed 37219\b/);
 assert.doesNotMatch(line,/https?:|--sref|--p\b/);
 assert.ok(!line.includes(D.style.suffix));
}
const round=G.addRound();
assert.equal(G.addRound().id,round.id);
assert.deepEqual(copy(round.lines),initial);
G.setBalance(70);
assert.deepEqual(lines(),initial);
assert.equal(G.current().balance,70);
const next=G.addRound();
assert.notEqual(next.id,round.id);
assert.equal(round.balance,50);
G.go(3);
const reply={balance:60,feedback:'Prøv mer av A.',favorites:[]};
for(const invalid of [{balance:69},{balance:110},{balance:-10},{favorites:[0]},{favorites:[1]},{feedback:42}]){
 assert.throws(()=>G.apply({...reply,...invalid}));
 assert.equal(G.current().balance,70);
}
G.apply(reply);
assert.equal(G.current().balance,60);
next.pics=[0,1].map(card=>({key:'builder:test'+card,card,star:card===0}));
next.pics.forEach(({key,card})=>cache[key]='blob:test'+card);
assert.deepEqual(Array.from(G.review(),x=>x.url),['blob:test0','blob:test1']);
assert.deepEqual(Array.from(G.review({...next,refs:defaultRefs.length?defaultRefs:next.refs}),x=>x.url),['blob:test0','blob:test1',...(D.local.examples||[]).slice(0,2).map(x=>x.file)]);
G.apply({...reply,favorites:[2]});
assert.deepEqual(Array.from(next.pics,x=>x.star),[false,true]);
G.go(3);
assert.equal(G.current().focus,next.id);
assert.equal(G.current().rounds.length,2);
assert.ok(G.pageHTML().includes('Prøve 2'));
G.go(4);
G.draw(true);
assert.deepEqual(cards().map(c=>c.subject),cast.map(c=>c.subject));
assert.notDeepEqual(cards().map(c=>c.job),cast.map(c=>c.job));
G.draw();
assert.notDeepEqual(cards().map(c=>c.race),cast.map(c=>c.race));
G.restore(round.id);
assert.deepEqual(cards(),cast);
assert.deepEqual(lines(),initial);
assert.equal(G.current().balance,50);
assert.equal(W.live(),null);
G.go(5);
G.approve();
assert.equal(W.live().mode,'blend');
assert.equal(W.live().balance,50);
assert.ok(W.brief(W.live()).includes('50 %'));
assert.deepEqual(copy(W.live().refs),copy(round.refs));
const production=mj('An old bridge','16:9');
assert.match(production,/--ar 16:9\b/);
assert.match(production,/--sw 100\b/);
assert.doesNotMatch(production,/https?:|--sref|--seed/);
G.setBalance(30);
const back=mount();
assert.equal(back.G.current().balance,30);
assert.equal(back.W.live().balance,50);
assert.equal(back.mj('An old bridge','16:9'),production);
assert.equal(back.trial(),fixed);
assert.deepEqual(copy(back.W.current()),draft);
console.log('OK · Veiviser, lenker, fire motiver, blanding, vurdering, runder og aktiv stil. Avansert og S1 er uendret.');
