// Kjør med Node 18+ etter python3 studio/build.py. Ingen nettverk eller bildegenerering.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]||new URL('Legacy.html',import.meta.url),'utf8');
const script=html.split('<script>')[1].split('</script>')[0].replace('openStore().then(render);','');
const nodes=new Map();
const get=id=>{
  if(!nodes.has(id)) nodes.set(id,{value:'',dataset:{},checked:false});
  return nodes.get(id);
};
const doc={querySelector:q=>get(q.slice(1)),getElementById:get,addEventListener(){}};
const app=runInNewContext(script+`
({
  D,S,cache,current,scene,pref,
  pair(t){trial=t;return [testPrompt('A'),testPrompt('B')]},
  race(k){race=k;atlasPage();return atlasPrompt()},
  char(c){charId=c.id;profilePage();return charPrompt()},
  item(i){itemId=i.id;arsenalPage();gearPrompts();return [current.gearMJ,current.gearNB]},
  makeScene(){scenePage();scenePrompts();return [current.sceneMJ,current.sceneNB]}
})
`,{document:doc,window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}}});
const {D,S,pref}=app;
const check=p=>{
  assert(!/undefined|null|\[object Object\]/.test(p),p);
  assert.equal(p.split(S.suffix).length,2);
  assert.equal(p.split('--v 7').length,2);
  assert.equal(p.split('--ar ').length,2);
  assert(p.split('--oref ').length<=2);
};
assert.equal(Object.keys(D.races).length,48);
assert.equal(D.characters.length,13);
for(const key of ['ash','shepherd','ferry','lock']){
  const [a,b]=app.pair(key);check(a);check(b);
  assert.equal(a,b.replace(/ https:\/\/\S+style-anchor-06.png/,''));
  assert.equal(a.includes('--oref '),key==='ash');
}
pref.board='example';const [a,b]=app.pair('pilot');
assert.equal(b,a+' --p example');assert(!b.includes('--sw'));assert(!b.includes('--sv'));
for(const key of Object.keys(D.races)){
  for(const frame of ['head','form','study','npc']){
    get('frame').value=frame;
    const p=app.race(key);check(p);assert(p.includes(D.races[key].head.slice(1)));
    assert(!p.includes('--sw'));assert(p.includes('--p example'));
  }
}
pref.board='';
for(const c of D.characters){
  for(const v of ['pair','front','three','side','back','face','sheet']){
    get('angle').value=v;get('wear').value='field';const p=app.char(c);
    check(p);assert(p.includes(c.identity));assert(p.includes('--sw 300'));
    if(c.id==='magna')assert(p.includes('Four digits'));
  }
}
for(const i of D.items){
  for(const v of ['side','sheet','detail',...(i.owner?['worn']:[])]){
    get('gearAngle').value=v;get('enchant').value='Silver runes';
    const [p,n]=app.item(i);check(p);assert(p.includes('Silver runes'));assert(!n.includes('--'));assert(!n.includes('http'));
  }
}
for(const n of [2,5,1]){
  app.scene.cast=D.characters.slice(0,n).map(c=>({id:c.id,v:'three'}));
  const [p,b]=app.makeScene();check(p);assert(!p.includes('--oref'));assert(!b.includes('--'));assert(!b.includes('http'));
  for(let k=0;k<n;k++)assert(b.includes('Image '+(k+2)+' = '+D.characters[k].name));
}
console.log('OK · 48 raser, 13 karakterer, '+D.items.length+' utstyrskort, 5 stilpar og scener med 1, 2 og 5 personer.');
