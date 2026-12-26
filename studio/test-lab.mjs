// Node 18+. Kjør samme test med offentlig eller privat HTML. Ingen nettverk eller ekte innstillinger lagres.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]||new URL('Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const store=new Map(),blobs={},pending=new Map();
const settle=()=>new Promise(resolve=>setImmediate(resolve));
const clone=x=>JSON.parse(JSON.stringify(x));
let i=0;
const files=(n=1,hit=true)=>Array.from({length:n},()=>({name:'<&>'+ ++i,key:'builder:f'+i,hit}));
const metric={ink:.95,bold:.18,texture:.4,hard:.65,fine:.36,marks:.36};
const features={...metric,hist:[.2,.2,0,0,0,0,0,0,0,0,0],sat:.4,contrast:.55,value:.6,dark:.2,bright:.1,swatches:[]};
function boot(hash){
 const nodes=new Map(),winners=['A','B'].map(winner=>({dataset:{winner},hidden:true}));
 const get=key=>{
  if(!nodes.has(key))nodes.set(key,{dataset:{},value:'',textContent:'',innerHTML:'',close(){},showModal(){},scrollIntoView(){}});
  return nodes.get(key)
 };
 const location={hash},document={
  addEventListener(){},querySelector:get,getElementById:get,querySelectorAll:q=>q==='[data-winner]'?winners:[]
 };
 const scope=runInNewContext(js+'\n({render,cache,W:Workshop,L:StyleLab,F:StyleFiles,G:StyleSheet,R:StyleRegions,d:D.local.selection,esc,op:i=>ops[i]()})',{
  Math,URL,clearTimeout(){},setTimeout(){},confirm:()=>true,location,document,
  window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
 });
 const {F,G,R,cache}=scope;
 Object.assign(cache,blobs);
 G.prepare=async files=>({files,tiles:[]});
 F.add=async items=>items.map(f=>{
  const src='blob:'+f.key;
  pending.set(src,f);blobs[f.key]=cache[f.key]=src;
  return {key:f.key,name:f.name}
 });
 F.remove=async key=>{delete blobs[key];delete cache[key]};
 F.decode=async src=>src;
 R.read=src=>{
  const f=pending.get(src);
  const id=f?Number(f.key.split(':f')[1]):0;
  return {version:R.version,features,limited:false,patches:[],box:{x:0,y:0,w:.5,h:.5},
   metrics:{...metric,hard:f?.hit===false ? .07 : metric.hard},signature:Array(144).fill(id*6)}
 };
 const page=()=>get('main').innerHTML;
 const click=(label,index=0,src=page())=>{
  const matches=Array.from(src.matchAll(/<button\b[^>]*data-op="(\d+)"[^>]*>([\s\S]*?)<\/button>/g)).filter(x=>x[2].includes(label));
  assert.ok(matches[index],'Mangler knapp nr. '+(index+1));return scope.op(+matches[index][1])
 };
 const dialog=(label)=>click(label,0,get('#dialogBody').innerHTML);
 const decision=get('[data-decision], [data-check]');
 scope.render();
 return {...scope,get,click,page,dialog,location,decision,winners}
}
let env=boot('#laboratorium');
let {W,L,d}=env;
const field=(key,v)=>{env.get('lab-'+key).value=String(v)};
const current=()=>W.current().lab;
const active=()=>current().runs.find(x=>x.id===current().active);
assert.equal(W.live(),null);
assert.ok(env.page().includes('Stilgenerator'));
assert.ok(env.page().includes('Last opp referansebilder'));
assert.equal(L.params({code:'--sref 123',board:'--p m123'}),' --v 9 --sd --stylize 100 --sref 123 --p m123');
assert.throws(()=>L.params({code:'123 --q 2',board:''}));
let generator=current().generator;
env.get('#gen-status').isConnected=true;
generator.purpose='En gammel dverg reparerer et vognhjul ved et vertshus i regnet';
generator.code='123';generator.board='m123';
await L.generateFour();
assert.equal(generator.output.english,'An elderly dwarf repairs a wagon wheel by an inn in the rain');
assert.equal(new Set(generator.output.lines.map(row=>row[1])).size,4);
for(const [,line] of generator.output.lines){
 assert.ok(line.endsWith('--sref 123 --p m123'));
 assert.ok(!line.includes('--sw')&&!line.includes('dverg'))
}
if(d)assert.equal(generator.pics.length,2);
const firstTrial=clone(current().trials[0]);
assert.equal(current().recipes[0].recipe.board,'m123');
assert.equal(current().recipes[0].recipe.sref,'123');
assert.deepEqual(firstTrial.draft.output.lines,clone(generator.output.lines));
generator.purpose='Ashendir finner en ukjent runestein i fjæra';
await L.generateFour();
assert.equal(generator.output.english,'Ashendir finds an unfamiliar runestone on the rocky shore');
generator.kind='portrait';
generator.purpose='En alv i samme oppsett som gnomen';
await L.generateFour();
assert.equal(generator.output.lines.length,4);
assert.equal(current().trials.length,3);
assert.equal(current().recipes.length,1);
assert.deepEqual(clone(current().trials[0]),firstTrial);
env.click('Åpne prøve',2);
assert.deepEqual(clone(current().generator.output),firstTrial.draft.output);
env.click('Tilbake til utkast');
generator=current().generator;
assert.equal(current().generator.kind,'sheet');
for(const [,line] of generator.output.lines){
 assert.ok(line.startsWith('An elf')&&line.includes('strict right facing')&&line.includes('--ar 1:1'));
 assert.ok(!line.includes('gnome'))
}
generator.kind='scene';
generator.purpose='Helt ukjent motivtekst';
await L.generateFour();
assert.ok(!generator.output);
assert.equal(env.get('#gen-online').hidden,false);
current().tab='simple';env.render();
if(d){
 assert.ok(env.page().includes('Legg til bilde'));current().tab='goal';env.render();
 assert.equal(current().target,'example:'+d.target);
 assert.deepEqual(clone(W.tpl().locked),[d.target,d.second].map(x=>'example:'+x));
 assert.ok(!W.tpl().sref);
 assert.ok(W.current().wide);
 assert.ok(env.page().includes('Materialer'));
 assert.ok(env.page().includes('Kopier en illustrasjonsprompt'));
 const sample=W.prompts()[0];
 assert.ok(sample.includes('--sw 100')&&!sample.includes('--sref')&&sample.includes('broad color palette'));
 assert.equal(current().inspect,'example:'+d.example);
 assert.ok(env.page().includes(d.code));
 current().inspect='example:'+d.control;env.render();
 assert.ok(env.page().includes(env.esc(d.original)));
 assert.ok(env.page().includes('ukjent'));
 current().tab='study';
 const ids=new Set();
 for(const [j,g] of d.study.entries()){
  current().group=j;env.render();
  const ratings=Array.from(env.page().matchAll(/data-rating="([^"]+)"/g),v=>v[1]);
  assert.equal(ratings.length,4);
  for(let k=0;k<4;k++){
   assert.equal(ratings[k],'example:'+(g.start+k));ids.add(ratings[k]);
   assert.ok(W.urlFor(ratings[k]))
  }
 }
 assert.equal(ids.size,16);
 current().tab='goal';env.render()
}else{
 assert.ok(!current().target&&!W.current().locked.length);
 assert.ok(env.page().includes('data-lab-pick="target"'));
 await L.importFiles(files(2),'target');
 assert.ok(!current().target);
 await L.importFiles(files(),'target');
 assert.ok(current().target&&W.tpl().locked[0]===current().target);
 assert.ok(W.tpl().required.length);current().tab='goal';env.render()
 current().tab='designer';env.render();
 const draft=current().generator;
 draft.pics=[{k:current().target,use:['line'],full:true}];
 draft.purpose='En alv';draft.en='An elf';draft.board='m123';draft.code='123';
 await L.generateFour();
 const savedTrial=clone(current().trials.at(-1));
 assert.equal(savedTrial.attachments[0].k,current().target);
 env.click('Bruk v2 i A/B');
 field('refs','current');field('motif',0);field('seed',42);field('sw',100);field('code','123');
 env.click('Klargjør A og B');
 assert.equal(active().recipeId,savedTrial.recipeId);
 assert.ok(active().groups.every(g=>g.line.includes('--p m123')));
 assert.deepEqual(clone(active().refs),[current().target]);
 current().runs.pop();delete current().active;delete current().abRecipe;
 current().tab='designer';env.render();
 draft.code='';draft.board='';draft.pics[0].full=false;
 await L.generateFour();
 assert.equal(current().trials.at(-1).attachments.length,0);
 assert.equal(current().recipes.at(-1).parent,savedTrial.recipeId);
 assert.ok(draft.output.lines.every(([,line])=>!line.includes('--sref')&&!line.includes('--p ')));
 assert.deepEqual(clone(current().trials.at(-2)),savedTrial);
 current().tab='goal';env.render()
}
const original=current().target,first=clone(W.tpl().locked);
await L.importFiles(files(),'compare');
const pic=current().inspect;
assert.ok(pic!==original&&!env.page().includes('<&>'));
env.click('♡ Behold');env.click('Favoritter');
assert.equal(current().tab,'library');
assert.ok(env.page().includes('ZIP'));
env.click('Bruk som mål');
assert.equal(current().target,pic);
assert.deepEqual(clone(W.tpl().locked),first);
assert.equal(W.live(),null);
env.click('A/B-prøve');
const subject=L.motifs()[0],seed=String(2**8),sw=100,code=d?.code||String(2**32);
const attempt=(value,noise=seed,weight=sw)=>L.buildRun(W.tpl(),pic,subject,value,noise,weight);
assert.throws(()=>attempt(''),/numerisk/);
assert.throws(()=>attempt(code+' --p'),/numerisk/);
assert.throws(()=>attempt(code,String(2**32)),/heltall/);
assert.throws(()=>attempt(code,seed,1001),/heltall/);
field('refs','current');field('motif',0);field('seed',seed);field('sw',sw);field('code','--sref '+code);
env.click('Klargjør A og B');
const run=active();
assert.equal(run.target,pic);
assert.equal(run.groups.length,2);
const [a,b]=run.groups;
assert.ok(!a.line.includes('--sref')&&b.line.includes(' --sref '+code));
assert.ok(b.line.replace(' --sref '+code,'')===a.line);
assert.ok(a.line.includes(' --seed '+seed)&&a.line.includes(' --sw '+sw));
assert.ok(run.groups.every(g=>g.actual==='unknown'));
assert.deepEqual(clone(run.refs),first);
W.current().locked=[];current().target=original;
assert.equal(run.target,pic);assert.deepEqual(clone(a.style.locked),first);
await L.importFiles(files(5),'g0');
assert.equal(a.keys.length,0);
await L.importFiles(files(4,false),'g0');await L.importFiles(files(4),'g1');
assert.equal(a.keys.length,4);assert.equal(b.keys.length,4);
await settle();
assert.ok(env.decision.innerHTML.includes('Bekreft'));
const setup=(index,actual,materials,note='')=>{
 env.click('· Oppsett',index);
 field('actual',actual);field('materials',materials);field('actual-note',note);
 env.dialog('Lagre opplysningene')
};
setup(0,'changed','unknown');
assert.equal(a.actual,'unknown');
assert.ok(env.get('lab-validation').textContent);
setup(0,'yes','no');setup(1,'yes','unknown');await settle();
assert.ok(env.decision.innerHTML.includes('materialene'));
assert.ok(env.winners.every(x=>x.hidden));
setup(1,'yes','yes');await settle();
assert.ok(env.winners[0].hidden&&!env.winners[1].hidden);
assert.equal(W.live(),null);
env.click('Prøv B på fire scener');
assert.equal(current().runs.length,5);
const four=current().runs.slice(1);
assert.equal(new Set(four.map(x=>x.motif.name)).size,4);
assert.ok(four.every(c=>c.control&&c.groups.length===1&&c.groups[0].style.sref===code&&c.target===pic));
for(const c of four){
 current().active=c.id;env.render();
 await L.importFiles(files(4),'g0');
 setup(0,'yes','yes')
}
await settle();
assert.ok(env.decision.innerHTML.includes('4 av 4 scener'));
assert.equal(W.live(),null);
env.click('♡ Behold');
env.click('Favoritter');
assert.ok(env.page().includes('utelatt'));
let packed=[];
env.F.zip=items=>{packed=items.map(x=>x.url)};
env.click('Last ned stiltavle');
assert.ok(packed.includes(W.urlFor(pic)));
assert.ok(!packed.includes(W.urlFor(four.at(-1).groups[0].keys[0])));
const saved=clone(current());
env=boot('#laboratorium');({W,L}=env);
assert.ok(JSON.stringify(saved)===JSON.stringify(current()),'Lagret prøve ble endret ved ny innlasting');
assert.equal(W.live(),null);
current().active=run.id;current().tab='ab';env.render();
env.click('Ta ut',0);await settle();
assert.equal(active().groups[0].keys.length,3);
assert.equal(active().groups[0].actual,'unknown');
assert.ok(env.winners.every(x=>x.hidden));
env.click('Ny stil');
assert.equal(W.current().pics.length,0);
assert.equal(W.live(),null);
env.location.hash='#sjekk';env.render();
assert.ok(!current().target&&!W.tpl().locked.length);
await L.importFiles(files(),'target');
const goal=current().target;current().tab='goal';env.render();
env.click('Bruk i verkstedet');
assert.equal(W.live(),null);
env.dialog('Aktiver stilen');
assert.deepEqual(clone(W.live().locked),[goal]);
env.click('Ny stil');
assert.deepEqual(clone(W.live().locked),[goal]);
console.log('OK · Stilvelger, mål og kilder, separate runder, bekreftelser, fire kontroller, favoritter, historikk og fri start');

env.location.hash='#sjekk';env.render();
await L.importFiles(files(),'target');
const firstKey=current().target;
await L.importFiles(files(),'develop');
env.click('Oppdater stil');
assert.equal(W.live().locked.length,2);
assert.equal(W.live().locked[0],firstKey);
env.click('Gjenopprett');
assert.deepEqual(clone(W.live().locked),[firstKey]);
