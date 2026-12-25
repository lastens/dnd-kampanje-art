// Tester det samme programmet som leseren får, med et isolert lager per test.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const storage=new Map();
const html=readFileSync(process.argv[2]||new URL('./Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const mount=()=>{
 const nodes=new Map();
 function get(q){if(!nodes.has(q))nodes.set(q,{value:'',dataset:{}});return nodes.get(q)}
 return runInNewContext(js+'\n({S,StyleEngine,Workshop,mj,pref,trial:v=>testPrompt(v)})',{
   location:{hash:'#stil'},clearTimeout(){},setTimeout(){},window:{addEventListener(){},scrollTo(){}},
   document:{addEventListener(){},getElementById:get,querySelector:get},
   localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 })
};
const {S,StyleEngine,Workshop:w,mj,pref,trial}=mount(),p=w.current(),choose=(k,v)=>w.change(k,v,false,false);
const fixed=trial('A');
assert.equal(w.live(),null);
assert.equal(w.tags(w.tpl()),'');
assert.equal(p.cards.length,0);
// Last et eksplisitt gammelt utkast. Ny bruker skal ikke ha denne oppskriften.
p.form=StyleEngine.suggest('Håndtegnet fantasytegneserie i tusj. Avsmalnende konturer, brutte innerstreker og kantede skygger. Dempede jordfarger, varme høylys og kjølige skygger. Naturlige proporsjoner for hver rase.');
p.art=StyleEngine.compile(p.form);
p.sw=300;p.stylize=250;
w.go(2);
assert.equal(w.tags(w.tpl()),S.suffix);
assert.equal(new Set(w.prompts()).size,4);
for(const l of w.prompts()){assert(l.includes(S.suffix));assert(!/--sref|--sw|--p /.test(l))}
for(const stage of [0,1,2,3]){w.go(stage);assert(w.pageHTML().includes('Stilbygger'))}
choose('rule','0');
for(const l of w.prompts())assert.match(l,/face on the left.*full-length figure on the right.*--ar 3:2/);
const saved=w.snapshot('Prøve',false);
choose('axis.0',1);w.generate();
assert.notEqual(w.tags(w.tpl()),S.suffix);
assert.equal(saved.lines[0].includes(S.suffix),true);
assert.equal(trial('A'),fixed);
w.change('opt.0','',true,false);
assert(w.prompts().every(l=>l.includes(p.art.optional[0])));
choose('required','Clean dark outlines\nDeep gold highlights');
choose('mode','refs');
assert(w.reason(w.tpl()));assert(w.prompts().every(l=>l===''));
p.locked=['anchor:dvergsmed','anchor:halflinggjeter'];
pref.channel='discord';
assert(w.prompts().every(l=>/--sw 300 --sref https:.*05\.png/.test(l)));
p.locked.push('builder:local');
assert(w.prompts().every(l=>!l.includes('http')&&!l.includes('builder:')));
choose('code','--p example9');
assert(w.prompts().every(l=>l.endsWith('--p example9')&&!l.includes('--sw')&&!l.includes('--sref')));
pref.channel='web';
w.activate();
const active=mj('One lantern','1:1');
assert(active.includes('Clean dark outlines, Deep gold highlights'));
assert(active.endsWith('--p example9'));assert.equal(trial('A'),fixed);
choose('code','--p example --q 4');
assert(w.reason(w.tpl()));assert.equal(mj('One lantern','1:1'),active);
choose('code','');
w.loadReply({subjects:['One hero','Two friends','A river','An oak']},[]);
assert(w.prompts()[2].startsWith('A river.'));
const pics=[{},{}];
w.loadReply({favorites:[2],required:['Fresh ink'],optional:['Mist']},pics);
assert.equal(pics[0].star,false);assert.equal(pics[1].star,true);
assert.throws(()=>w.loadReply({favorites:[-1]},pics));
assert.throws(()=>w.loadReply({subjects:['missing']},[]));
const next=mount();
assert.equal(next.Workshop.live().board,'example9');
assert.equal(next.Workshop.current().art.required[0],'Fresh ink');
assert.equal(next.Workshop.current().rounds[0].lines[0],saved.lines[0]);
assert.equal(next.trial('A'),fixed);
console.log('OK · Fire motiver, figurark, stilord, historikk, bildekilder, kode, aktivering, JSON, lagring og uavhengig S1-prøve.');
