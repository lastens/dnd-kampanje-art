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
  D,S,scene,pref,caseKey,
  quality(v){hd=v;thinking=v},
  pair(t){trial=t;return [testPrompt('A'),testPrompt('B')]},
  race(k){race=k;atlasPage();return atlasPrompt()},
  char(c){charId=c.id;profilePage();return charPrompt()},
  item(i){itemId=i.id;arsenalPage();gearPrompts();return [current.gearMJ,current.gearNB]},
  makeScene(){scenePage();scenePrompts();return [current.sceneMJ,current.sceneNB]}
})
`,{document:doc,window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}}});
const {D,S,pref}=app;
assert.equal(pref.channel,'web');
assert.equal(S.edition,'S1-V9');
assert.equal(S.edit_model,'8.2');
assert.equal(Object.keys(D.races).length,48);
assert.equal(D.characters.length,13);
const refs=['04.webp','05.png','06.png'].map(file=>
  'https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-'+file);

// Hele parameterlisten sammenlignes, uavhengig av rekkefølge. Da oppdages også
// duplikater, gamle V7-parametre og bildelenker utenfor Discord-feltet --sref.
function check(p,ar,{variant=pref.variant,edit=false,seed=false,board='',control=false}={}){
  const [subject,...params]=p.split(/\s+--/);
  assert.doesNotMatch(subject,/undefined|null|\[object Object\]|https?:\/\/|--/);
  assert.equal(subject.split(S.suffix).length,2,subject);
  const expected=['ar '+ar,'v 9','sd','stylize 250'];
  if(!board&&!control)expected.push('sw 300');
  if(seed)expected.push('seed 37219');
  if(board)expected.push('p '+board);
  if(pref.channel==='discord'&&!edit)expected.push('sref '+refs.slice(0,variant==='A'?2:3).join(' '));
  assert.deepEqual(params.sort(),expected.sort(),p);
  if(edit)assert.match(subject,/\bImage 1\b/);
  else assert.doesNotMatch(subject,/\bImage [12]\b/);
}
function checkNano(p){
  assert.match(p,/\bImage 1\b/);
  assert.doesNotMatch(p,/--|https?:\/\/|undefined|null|\[object Object\]/);
}
for(const channel of ['web','discord']){
  pref.channel=channel;
  pref.board='';
  const pairs={};
  for(const [key,ar] of Object.entries({ash:'3:4',shepherd:'3:4',ferry:'16:9',lock:'1:1'})){
    const [a,b]=pairs[key]=app.pair(key);
    assert.match(app.caseKey(),/S1-V9/);
    check(a,ar,{seed:true,variant:'A'});
    check(b,ar,{seed:true,variant:'B'});
    assert.equal(a,channel==='web'?b:b.replace(' '+refs[2],''));
  }
  app.pair('pilot');
  const noBoard=app.caseKey();
  pref.board='example';
  // En lagret kode skal bare endre B i kontrollen med losen.
  for(const key of Object.keys(pairs))assert.deepEqual(app.pair(key),pairs[key]);
  const [a,b]=app.pair('pilot');
  assert.match(app.caseKey(),/S1-V9/);
  assert.notEqual(app.caseKey(),noBoard);
  check(a,'3:4',{seed:true,variant:'B',control:true});
  check(b,'3:4',{seed:true,variant:'B',board:'example'});
  assert.equal(b,a+' --p example');
  for(const board of ['example','']){
    pref.board=board;
    for(const [key,r] of Object.entries(D.races)){
      for(const frame of ['head','form','study','npc']){
        get('frame').value=frame;
        const p=app.race(key);
        check(p,frame==='npc'?'3:4':'3:2',{board});
        assert(p.includes(r.head.slice(1)),key);
      }
    }
  }
  for(const mode of ['new','edit']){
    get('mode').value=mode;
    const edit=mode==='edit';
    for(const c of D.characters){
      for(const v of ['pair','front','three','side','back','face','detail','sheet']){
        get('angle').value=v;get('wear').value='field';
        const p=app.char(c);
        check(p,v==='pair'?'3:2':v==='sheet'?'16:9':'3:4',{edit});
        assert(p.includes(c.identity),c.id);
        if(c.id==='magna')assert(p.includes('Four digits'));
      }
    }
    for(const i of D.items){
      for(const v of ['side','front','three','back','sheet','detail',...(i.owner?['worn']:[])]){
        get('gearAngle').value=v;get('enchant').value='Silver runes';
        const [p,n]=app.item(i);
        check(p,v==='sheet'?'16:9':v==='worn'?'3:4':'1:1',{edit});
        assert.equal(p.includes('Image 2'),edit&&v==='worn',i.id);
        assert(p.includes('Silver runes'),i.id);
        checkNano(n);
        assert.equal(n.includes('Image 2'),v==='worn',i.id);
      }
    }
  }
  for(const n of [2,5,1]){
    app.scene.cast=D.characters.slice(0,n).map(c=>({id:c.id,v:'three'}));
    const [p,nb]=app.makeScene();
    check(p,'16:9');checkNano(nb);
    for(let k=0;k<n;k++)assert(nb.includes('Image '+(k+2)+' = '+D.characters[k].name));
  }
}
app.quality(true);
pref.channel='web';
get('frame').value='npc';
assert.match(app.race('halfling'),/--hd .* --thinking$/);
assert.doesNotMatch(app.pair('ash')[0],/--hd|--thinking/);
get('mode').value='edit';
assert.doesNotMatch(app.char(D.characters[0]),/--hd|--thinking/);
assert.equal(app.pair('pilot')[1],'');
console.log('OK · S1-V9 på nett og Discord, 5 stilpar, 48 raser, 13 karakterer og '+D.items.length+' utstyrskort med og uten Edit, scener med 1, 2 og 5 personer.');
