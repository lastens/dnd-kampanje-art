// Kjør med node studio/test-colors.mjs [sti til HTML]. Ingen nett- eller bildekall.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]||new URL('Legacy.html',import.meta.url),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const storage=new Map();
function boot(){
 const nodes=new Map();
 function get(k){if(!nodes.has(k))nodes.set(k,{dataset:{},value:''});return nodes.get(k)}
 return runInNewContext(js+'\n({W:Workshop,F:StyleDesk,V:StyleVision,A:StyleAnalysis,cache})',{
  Math,URL,location:{hash:'#stil'},confirm:()=>true,setTimeout:fn=>queueMicrotask(fn),clearTimeout(){},
  document:{addEventListener(){},getElementById:get,querySelector:get},
  window:{addEventListener(){},scrollTo(){}},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 })
}
let {W,F,V}=boot();
const wide=on=>W.change('wide','',on,true);
const lines=()=>Array.from(W.prompts());
const checkWide=text=>{
 assert.equal(text.match(/broad color palette/gi)?.length,1,text);
 assert.doesNotMatch(text,/palette of ochre|limited color scheme|bredere fargepalett/i);
};
F.pageHTML();F.go(1);F.pageHTML();
wide(false);
W.change('required','Tapered ink outlines\nbalanced palette of ochre, rust red, umber',false,true);
F.toggleAxis(W.current().form.axes.findIndex(a=>a.id==='detail'),true,3);
W.change('seed','37219',false,true);
W.change('preset','random',false,true);F.go(2);
const original=lines(),before=W.snapshot('Opprinnelig',false);
const cast=()=>JSON.stringify([W.current().cards,W.current().form.axes]);
const fixed=cast();
assert.equal(original.length,4);
assert.match(original[0],/balanced palette of ochre, rust red, umber/);
wide(true);
assert.equal(W.current().wide,true);
assert.equal(cast(),fixed);
checkWide(W.tags(W.tpl()));
for(const line of lines()){
 checkWide(line);
 assert.match(line,/Tapered ink outlines/);
 assert.match(line,/ --ar 1:1 --v 9 --sd --stylize 100 --seed 37219$/);
}
assert.match(F.pageHTML(),/Bredere fargepalett/);
for(const line of lines())assert.doesNotMatch(line,/Clothing in|saffron yellow|deep teal|coral red|plum violet/);
assert.doesNotMatch(F.pageHTML(),/wide-pairs|Petrolblått og safran/);
checkWide(W.exportStyle().required.join(', '));
const expanded=lines(),after=W.snapshot('Bred',false);
assert.equal(W.live(),null);
W.activate();checkWide(W.tags(W.live()));
({W,F,V}=boot());F.pageHTML();
assert.equal(W.current().wide,true);
assert.deepEqual(lines(),expanded);
wide(false);
assert.deepEqual(lines(),original);
assert.equal(cast(),fixed);
checkWide(W.tags(W.live()));
W.restoreRound(after);assert.deepEqual(lines(),expanded);
W.restoreRound(before);assert.deepEqual(lines(),original);

F.newStyle();F.pageHTML();
W.change('goal','Jeg vil ha en bredere fargepalett',false,false);
await F.propose();F.go(2);
assert.equal(lines().length,4);
lines().forEach(checkWide);

// Samme metning, lys og strek. Bare fordelingen av fargetonene varierer.
const earth={ink:.6,bold:.5,hard:.6,texture:.5,fine:.6,value:.5,contrast:.5,dark:.1,
 bright:.15,sat:.4,hist:[.12,.12,.12,0,0,0,0,0,0,0,0]};
const varied={...earth,hist:[.09,0,.09,0,0,.09,0,.09,0,0,0]};
const target={...earth,wide:true};
assert.ok(V.compare(varied,target).score<V.compare(earth,target).score);
assert.ok(V.compare(earth,earth).score<V.compare(varied,earth).score);
assert.equal(V.compare(earth,target).id,'palette');
checkWide(V.compare(earth,target).adjust);
const view=boot();
view.F.newStyle();view.F.pageHTML();
const pics=['builder:a','builder:b'].map(key=>({key,name:key}));
for(const x of pics)view.cache[x.key]='blob:'+x.key;
view.V.read=async()=>({...earth,swatches:[]});
view.F.addInspirations(pics);
await view.A.analyze();
assert.equal(view.W.current().proposal.wide,true);
assert.match(view.F.pageHTML(),/broad color palette/);
view.W.change('proposalWide','',false,true);
assert.doesNotMatch(view.F.pageHTML(),/broad color palette/);
view.W.change('proposalWide','',true,true);
view.A.apply();view.F.go(2);
const round=view.W.snapshot('Bred palett',false);
assert.ok(round.data.vision.target.wide);
checkWide(round.lines[0]);
view.W.change('wide','',false,true);
assert.ok(!view.W.current().vision.target.wide);
assert.ok(round.data.vision.target.wide);
assert.match(view.W.prompts()[0],/palette of rust red, umber, ochre/);
view.W.change('wide','',true,true);
assert.deepEqual(Array.from(view.W.prompts()),Array.from(round.lines));
view.F.go(0);
view.W.change('goal','Svart-hvitt',false,false);
await view.A.analyze();
assert.equal(view.W.current().proposal.wide,false);
console.log('OK · Bred palett, fire motiver, skyveknapper, V9-parametere, historikk, lagring, aktivering, fritekst og fargesammenligning');
