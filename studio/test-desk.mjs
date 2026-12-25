// Kjør med node studio/test-desk.mjs [sti til HTML]. Ingen nett- eller bildekall.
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
 return runInNewContext(js+'\n({F:StyleDesk,W:Workshop,Palette,cache})',{
  Math:math,URL,confirm:()=>true,location:{hash:'#stil'},clearTimeout(){},setTimeout(){},
  window:{addEventListener(){},scrollTo(){}},
  document:{addEventListener(){},getElementById:get,querySelector:get},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 });
}
const key='legacy-verksted-stiler-1';
let {F,W,Palette,cache}=mount();
const reload=()=>{({F,W,Palette,cache}=mount());F.pageHTML()};
const tags=()=>W.tags(W.tpl());
function blank(){
 const html=F.pageHTML(),p=W.current();
 assert.match(html,/data-wf="goal"/);
 assert.doesNotMatch(html,/<img\b|midjourney\.com\/jobs\/|data:image\//i);
 assert.equal(p.stage,0);
 assert.equal(p.name,'');assert.equal(p.goal,'');assert.equal(p.board,'');
 assert.equal(p.mode,'text');assert.equal(tags(),'');assert.equal(p.showAnchors,false);
 for(const xs of [p.art.required,p.art.optional,p.pics,p.locked,p.cards,p.rounds,W.inspiration(),W.prompts()])assert.equal(xs.length,0);
}
function four(mode='illustration'){
 const p=W.current(),lines=W.prompts();
 assert.equal(p.stage,2);assert.equal(p.preset,mode);
 assert.equal(lines.length,4);assert.equal(new Set(lines).size,4);
 if(mode==='illustration'){
  assert.deepEqual(Array.from(p.cards,c=>c.kind),['Karakter','Handling','Scene','Miljø']);
  assert.ok(lines.every(line=>line.includes(tags())&&line.includes(' --v 9 ')&&!line.includes(' --ar auto')));
  return
 }
 assert.equal(new Set(p.cards.map(c=>c.race)).size,4);
 assert.equal(new Set(p.cards.map(c=>c.job)).size,4);
 assert.ok(tags());
 lines.forEach((line,i)=>{
  assert.ok(!p.cards[i].id&&p.cards[i].race&&p.cards[i].job);
  assert.ok(line.includes(p.cards[i].job)&&line.includes(tags()));
  assert.match(line,/ --v 9\b/);
 });
}

// Idé først. Manuell finjustering skal overleve ny visning av samme idé.
blank();
W.change('goal','Akvarell med mykt lys',false,false);
await F.propose();
assert.equal(W.current().stage,1);
assert.match(tags(),/watercolor/i);
assert.equal(W.current().cards.length,0);
F.go(2);four();
assert.match(F.pageHTML(),/10 grunnrasene i PHB 2024/);
assert.ok(W.prompts().every(x=>!/(?:--seed|--p |--sw |--sref|warm grey background|light from the left)/i.test(x)));
const group=copy(W.current().cards);
F.go(1);W.change('required','Copperpoint\nNatural shadows',false,false);
F.go(0);await F.propose();
assert.equal(tags(),'Copperpoint, Natural shadows');
F.go(2);four();
assert.deepEqual(copy(W.current().cards),group);
W.snapshot('Prøverunde',false);W.activate();
const saved=copy(W.current()),lines=copy(W.prompts()),live=copy(W.live());
assert.equal(live.id,saved.id);
reload();
assert.deepEqual(copy(W.current()),saved);
assert.deepEqual(copy(W.prompts()),lines);
assert.deepEqual(copy(W.live()),live);

// En ny stil får ingen tidligere ord eller bilder. Direkte innskriving uten idé.
F.newStyle();blank();
assert.notEqual(W.current().id,saved.id);
assert.deepEqual(copy(W.live()),live);
F.go(1);
assert.ok(W.current().form.axes.length&&W.current().form.axes.every(a=>a.enabled===false));
W.change('required','Cut paper collage',false,false);
F.go(2);four();assert.equal(tags(),'Cut paper collage');
assert.ok(W.prompts().every(l=>!l.includes('Copperpoint')&&!l.includes(' --sw ')));
assert.deepEqual(copy(W.live()),live);

// En favoritt kan også være inspirasjon i samme utkast, uten å bli duplisert.
F.newStyle();blank();
const fav={key:'builder:test',name:'Et blått bilde',role:'result',star:true};
W.current().pics.push(fav);cache[fav.key]='blob:test';
F.addInspirations([fav]);F.addInspirations([fav]);
assert.equal(W.inspiration().length,1);
assert.equal(W.current().pics.filter(x=>x.role==='inspiration').length,1);
assert.equal(W.inspiration()[0].key,fav.key);
assert.equal(W.current().mode,'text');assert.equal(W.current().locked.length,0);
Palette.read=async urls=>({count:urls.length,words:['blue palette'],colors:['#1122bb'],description:'Blå palett.'});
await F.propose();
assert.equal(tags(),'blue palette');
F.go(2);four();
assert.ok(W.prompts().every(l=>!l.includes(' --sw ')));
F.go(1);W.toggleLock(fav.key);F.go(2);four();
assert.deepEqual(copy(W.tpl().locked),[fav.key]);
assert.ok(W.prompts().every(l=>l.includes(' --sw 100')&&!/blob:|builder:/.test(l)));
W.toggleLock(fav.key);
F.go(0);F.removeInspo(W.inspiration()[0]);
assert.equal(W.inspiration().length,0);
assert.equal(W.current().mode,'text');assert.equal(W.current().locked.length,0);
assert.ok(W.current().pics.some(x=>x.key===fav.key&&x.role==='result'&&x.star));
assert.equal(W.urlFor(fav.key),'blob:test');
await F.propose();
assert.equal(tags(),'');
assert.equal(W.current().palette,null);
assert.ok(W.current().rounds.some(r=>r.template.required.includes('blue palette')));

// En ren referanse uten resultat i dette utkastet mister også låsen ved fjerning.
F.newStyle();F.addInspirations([fav]);
W.toggleLock(fav.key);F.go(2);
assert.equal(tags(),'');assert.equal(W.prompts().length,4);
assert.ok(W.prompts().every(l=>l.includes(' --sw 100')));
F.go(0);F.removeInspo(W.inspiration()[0]);
assert.equal(W.current().mode,'text');assert.equal(W.current().locked.length,0);
assert.equal(W.inspiration().length,0);assert.equal(W.urlFor(fav.key),'blob:test');

// En gammel økt får én tom start. Gammelt utkast og aktiv stil er fortsatt tilgjengelige.
const old=JSON.parse(storage.get(key));
delete old.openEdition;old.id=saved.id;
storage.set(key,JSON.stringify(old));reload();blank();
const freshId=W.current().id;
assert.notEqual(freshId,saved.id);assert.equal(W.styles().length,old.styles.length+1);
reload();blank();
assert.equal(W.current().id,freshId);assert.equal(W.styles().length,old.styles.length+1);
W.useStyle(W.styles().find(q=>q.id===saved.id));
assert.deepEqual(copy(W.current()),saved);
assert.deepEqual(copy(W.prompts()),lines);
assert.deepEqual(copy(W.live()),live);
F.newStyle();W.current().showAnchors=true;
const previous=W.inspiration();
assert.equal(previous.length,3);
F.removeInspo(previous[1]);
assert.deepEqual(copy(W.inspiration()),copy([previous[0],previous[2]]));
F.removeInspo(previous[0]);F.removeInspo(previous[2]);
assert.equal(W.inspiration().length,0);
F.go(1);
W.change('required','Embossed copper',false,true);
F.toggleAxis(0,true,4);assert.match(tags(),/Embossed copper, /);
F.toggleAxis(0,false);assert.equal(tags(),'Embossed copper');
W.change('preset','custom',false,true);F.go(2);
W.change('cs.0','An arch over a stream',false,true);
assert.match(W.prompts()[0],/^An arch over a stream\. Embossed copper --ar/);
assert.ok(W.prompts().slice(1).every(x=>!x));
// En gammel økt med rester fra en sammensatt stilidé må kunne fortsette
// med samme portretter, også etter at et utkast er blitt tatt i bruk.
F.newStyle();
const trait='Noe som gjør karakterenes særtrekk tydelige';
W.change('goal','Tegneserie i fantasy-stil. '+trait,false,true);
await F.propose();W.change('preset','random',false,true);F.go(2);four('random');
const desired=tags();
assert.match(desired,/distinctive facial features/);
const cards=copy(W.current().cards);
const suffix=' --ar 1:1 --v 9 --sd --stylize 100';
for(const line of W.prompts()){
 assert.ok(line.endsWith(suffix));
 assert.doesNotMatch(line.split(' --ar ')[0],/(^|\s)-|særtrekk|karakterenes/);
 assert.match(line,/Chest-up portrait, three-quarter view/);
}
const legacy=W.current();
delete legacy.form.ideaVersion;
legacy.form.unmatched=['-stil',trait];
legacy.form.keywords=['fantasy',...legacy.form.unmatched];
legacy.art.required=['Comic book illustration',...legacy.form.keywords,'extra crosshatching'];
const oldRound=W.snapshot('Tidligere forsøk',false);
oldRound.lines[0]='A high elf. Comic book illustration, fantasy, -stil, '+trait+suffix;
W.activate();reload();
assert.deepEqual(copy(W.current().cards),cards);
assert.equal(tags(),desired+', extra crosshatching');
assert.equal(W.tags(W.live()),tags());
assert.ok(W.prompts().every(line=>line.includes(desired)));
assert.ok(W.current().rounds.at(-1).lines[0].includes('-stil'));
assert.doesNotMatch(W.historyUI(),/<pre>[^<]*(?:-stil|særtrekk)/);
F.go(0);await F.propose();assert.equal(tags(),desired+', extra crosshatching');
W.change('required','cel-shaded\n-stil\n-ink',false,true);
assert.equal(tags(),'cel-shaded, ink');
F.newStyle();W.change('goal','Tusj, dette forstår vi foreløpig ikke',false,true);
await F.propose();
assert.match(F.pageHTML(),/Bruk som engelsk/);
assert.equal(tags(),'Pen and ink drawing');
console.log('Stilbygger OK · tom start, idé, stilord, fire motiver, favoritt, referanse og migrering');
