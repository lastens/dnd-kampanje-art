// Kjør den ferdige HTML-filen med isolert lagring og uten nettverk.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]||new URL('./Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const storage=new Map();
const clone=obj=>JSON.parse(JSON.stringify(obj));
function mount(){
 const nodes=new Map();
 const get=k=>{if(!nodes.has(k))nodes.set(k,{value:'',dataset:{}});return nodes.get(k)};
 return runInNewContext(js+'\n;({W:Workshop,mj,pref,cache,D,testPrompt})',{
  location:{hash:'#stil'},clearTimeout(){},setTimeout(){},window:{addEventListener(){},scrollTo(){}},
  document:{addEventListener(){},getElementById:get,querySelector:get},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 });
}
const {W,mj,pref,cache,D,testPrompt}=mount(),start=testPrompt('A'),p=W.current();
const set=(k,v,final=true)=>W.change(k,v,false,final);
const code='7000000001';
assert.equal(p.sref,'');
set('required','Fine ink lines');
W.go(2);
const plain=clone(W.prompts());
assert.match(W.pageHTML(),/data-wf="sref"/);
assert.ok(plain.every(s=>!s.includes('--sref')&&!s.includes('--sw')));
for(let i=1;i<=code.length;i++)set('sref',code.slice(0,i),false);
set('sref',code);
assert.equal(p.rounds.length,2,'Ingen ekstra runde per tastetrykk');
const [none,withCode]=p.rounds;
assert.equal(none.data.sref,'');
assert.deepEqual(clone(none.lines),plain);
assert.equal(withCode.data.sref,code);
assert.equal(withCode.template.sref,code);
assert.ok(withCode.lines.every((s,i)=>s===plain[i]+' --sw 100 --sref '+code));
assert.match(W.historyUI(),/Stilkode 7000000001/);
assert.match(W.brief(W.tpl()),/Ikke legg til samme kode/);
set('sref',' --sref '+code+' ');
assert.equal(p.rounds.length,2);
set('sref','854');
assert.equal(p.rounds.length,3);
assert.equal(p.sref,'854');
assert.equal(p.rounds[1].data.sref,code);
W.restoreRound(withCode);
assert.equal(p.sref,code);
assert.deepEqual(clone(W.prompts()),clone(withCode.lines));
W.activate();
assert.equal(W.live().sref,code);
assert.ok(W.activeName().includes(code));
assert.ok(mj('A lantern').endsWith('--sw 100 --sref '+code));
assert.equal(testPrompt('A'),start);
const restored=mount();
assert.equal(restored.W.live().sref,code);
assert.equal(restored.W.current().sref,code);
W.restoreRound({...none,data:{...none.data,sref:undefined}});
assert.equal(p.sref,'');
assert.deepEqual(clone(W.prompts()),plain);
assert.equal(W.live().sref,code);

for(const bad of ['--p abc','--sref','--sref 18 --q 4','123 45','1e4','-1','random','123.4','https://site/','<img>']){
 set('sref',bad);
 assert.ok(W.reason(W.tpl()));
 assert.ok(W.prompts().every(t=>!t));
 assert.equal(W.assemble(W.tpl(),'test','1:1'),'');
 assert.throws(()=>W.loadReply({sref:bad},[]));
 W.activate();
 assert.equal(W.live().sref,code);
}
assert.throws(()=>W.loadReply({sref:['1']},[]));
assert.throws(()=>W.loadReply({sref:9007199254740992},[]));
set('sref','--sref '+code);
set('sw','1250');
assert.ok(W.prompts().every(s=>s.endsWith('--sw 1000 --sref '+code)));
set('sw','0');
set('required','');
assert.ok(W.prompts().every(s=>s.endsWith('--sw 0 --sref '+code)));
const recipe=clone(W.exportStyle());
W.addStyle();
W.loadReply(recipe,[]);
W.go(2);
assert.ok(W.prompts().every(s=>s.endsWith('--sw 0 --sref '+code)));
W.toggleLock('anchor:dvergsmed');
W.toggleLock('anchor:halflinggjeter');
assert.ok(W.prompts().every(s=>!s.includes('http')&&s.endsWith('--sw 0 --sref '+code)));
set('sw','100');set('seed','37219');
pref.channel='discord';
const linked=W.prompts();
assert.ok(linked.every(s=>s.match(/--sref/g).length===1&&/--sw 100 --sref https:\S+04\.webp https:\S+05\.png 7000000001 --seed 37219$/.test(s)));
const combined=clone(W.exportStyle());
W.addStyle();
W.loadReply(combined,[]);
W.go(2);
assert.deepEqual(clone(W.tpl().locked),combined.locked);
assert.equal(W.tpl().sref,code);
cache['builder:local']='blob:reference';
W.toggleLock('builder:local');
assert.ok(W.prompts().every(s=>!/(https?:|blob:|builder:)/.test(s)&&s.endsWith('--sref '+code)));
set('code','--p version');
assert.ok(W.prompts().every(s=>s.endsWith('--p version')&&!/--sref|--sw/.test(s)));
assert.equal(W.exportStyle().sref,'');
assert.doesNotMatch(W.codeControl(),/data-wf="sref"/);
set('mode','refs');
assert.equal(W.tpl().sref,code);
W.addStyle(true);
assert.equal(W.current().sref,code);
W.addStyle();
assert.equal(W.current().sref,'');
assert.equal(W.live().sref,code);
// Historiske prøver må fortsatt kunne vise lokale referanser etter at de fjernes som inspirasjon.
const cur=W.current();
for(const key of ['builder:goal','builder:style'])cache[key]='blob:'+key;
cur.lab={runs:[{target:'builder:goal',refs:['builder:style']}]};
for(const key of ['builder:goal','builder:style']){
 const pic={key,name:'Prøvebilde',role:'inspiration'};
 cur.pics.push(pic);
 W.removePic(pic);
 assert.equal(W.urlFor(key),'blob:'+key);
}
D.local.examples??=[];
D.local.examples[12]={file:'example12.webp',name:'Egen referanse'};
assert.equal(W.urlFor('example:12'),'example12.webp');
console.log('OK · Tallkode, stilvekt, historikk, gjenbruk, feltkontroll, JSON, bilder, nettleser, Discord, moodboard, S1 og aktiv stil.');
