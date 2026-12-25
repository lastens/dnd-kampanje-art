// Standardvisningen og avansert redigering bruker samme stil, motivgruppe og historikk.
const StyleDesk=(()=>{
 const W=Workshop, stageNames=['Stilidé','Oppskrift','Prøvetegning','Utvalg og bruk'];
 const current=W.current, clone=x=>JSON.parse(JSON.stringify(x));
 const mini=(s,fn)=>button(s,fn,'bare');
 const fold=(name,body,open=false)=>'<details class="desk-fold" '+(open?'open':'')+'><summary>'+esc(name)+'</summary><div class="stack">'+body+'</div></details>';
 const hint=s=>'<small>'+esc(s)+'</small>';
 const line=(s,f)=>'<div class="between">'+s+f+'</div>';
 const lead=(s,t)=>'<div class="desk-title"><h2>'+esc(s)+'</h2><p>'+esc(t)+'</p></div>';
 let mode='free',pending=false;
 const defined=p=>p.wide||p.art.required.length||p.locked.length||p.board||p.sref;
 const name=p=>p.name||p.goal.trim().slice(0,42)||p.art.required[0]?.slice(0,45)||'Uten navn';
 const source=p=>JSON.stringify([p.goal.trim(),W.inspiration().map(x=>x.key)]);
 function open(which){
  mode=which;W.show(current().stage,true)
 }
 function newStyle(){
  mode='free';
  const p=current();
  if(!p.name&&!p.goal&&!defined(p)&&!p.pics.length&&!p.rounds.length&&!p.cards.length&&!p.stage&&!p.showAnchors&&
     !p.art.description&&!p.art.optional.length&&!p.art.rules.length&&!p.form.axes.length&&!p.memo&&!p.sourceSignature&&p.mode==='text'){W.show(0,true);return}
  W.addStyle()
 }
 function library(){
  const p=current();
  modal('Mine stiler','<div class="stack"><p>Utkast og lagrede stiler i denne nettleseren.</p>'+
   [...W.styles()].reverse().map(q=>button('<span>'+esc(name(q))+'</span><small>'+[q.id===W.live()?.id?'I bruk':'',q===p?'Åpen':'',q.rounds.length+' runder'].filter(Boolean).join(' · ')+'</small>',()=>{
    $('dialog').close();mode='free';W.useStyle(q)
   },'desk-row')).join('')+
   '<div class="between">'+button('Ny stil',()=>{$('dialog').close();newStyle()},'primary')+button('Lag kopi av åpen stil',()=>{$('dialog').close();W.addStyle(true)})+'</div></div>')
 }
 // Den private snarveien oppretter et eget utkast. Vanlig «Ny stil» forblir tom.
 function originals(){
  if(!D.local.examples?.[0]?.file||!D.local.examples?.[1]?.file||!D.local.paths?.includes(D.anchors.dvergsmed))return [];
  return [{key:'example:0',name:D.local.examples[0].name},{key:'example:1',name:D.local.examples[1].name},
   {key:'anchor:dvergsmed',name:'Dvergsmeden'}]
 }
 const trialKey='illustration-three-1';
 let preparing=false;
 async function startTrial(resume=false){
  const refs=originals();
  if(preparing||refs.length!==3)return;
  mode='free';
  const saved=resume&&[...W.styles()].reverse().find(x=>x.trialKey===trialKey&&x.vision);
  if(saved){W.useStyle(saved);return}
  preparing=true;
  try{
   newStyle();
   const p=current();
   Object.assign(p,{name:'Illustrasjon · Tre inspirasjonsbilder',preset:'illustration',ar:'auto',frame:'free',rule:-1,
    goal:'Fantasytegneserie, tusj, bredere fargepalett',wide:true});
   addInspirations(refs);
   await StyleAnalysis.analyze();
   if(current()!==p||p.stage!==1||!StyleAnalysis.current(p.proposal))return;
   p.proposal.choices={line:1,shade:1,surface:0,light:2};
   StyleAnalysis.apply();
   Object.assign(p,{trialKey,mode:'refs',locked:refs.map(x=>x.key),cards:StyleMotifs.firstTrial()});
   W.snapshot('Illustrasjon med tre inspirasjonsbilder',false);
   W.go(2)
  }finally{preparing=false}
 }
 function more(){
  modal('Flere verktøy','<div class="stack">'+
   (originals().length?button('Ny prøve med de tre inspirasjonsbildene',()=>{$('dialog').close();startTrial()}):'')+
   button('Avansert redigering',()=>{$('dialog').close();open('advanced')})+
   button('Bland to bilder',()=>{$('dialog').close();open('blend')})+
   button('Fast A/B-prøve',()=>{$('dialog').close();location.hash='prove'})+
   button('Importer stil eller motiver',()=>{$('dialog').close();W.importDialog()})+
   button('Kopier stiloppskrift',()=>{
    const p=current();$('dialog').close();
    copy(JSON.stringify(W.exportStyle(name(p)),null,2))
   })+
   link(repo+'studio/stilbygger.md','Bruksanvisning')+'</div>')
 }
 function assets(){
  const seen=new Set(W.inspiration().map(x=>x.key));
  const choices=[...(D.local.examples||[]).map((a,i)=>({name:a.name,key:'example:'+i})),
   ...W.styles().flatMap(q=>q.pics.filter(x=>!x.holdout&&(x.star||x.role==='inspiration'))),
   ...S.refs.map((id,i)=>({key:'anchor:'+id,name:refNames[i]}))].filter(x=>{
    if(seen.has(x.key)||!W.urlFor(x.key))return false;
    seen.add(x.key);return true
   });
  if(!choices.length)return toast('Ingen flere bilder i biblioteket akkurat nå.');
  const chosen=new Set();
  modal('Velg inspirasjon','<div class="stack"><p>Velg fritt. Bildene blir inspirasjon til denne stilen.</p>'+
   '<div class="desk-library">'+choices.map((x,i)=>'<label><img alt="" src="'+esc(W.urlFor(x.key))+'"><span><input type="checkbox" data-inspo="'+i+'"> '+esc(x.name)+'</span></label>').join('')+'</div>'+
   button('Legg til valgte bilder',()=>{
    for(const box of document.querySelectorAll('[data-inspo]:checked'))chosen.add(choices[+box.dataset.inspo]);
    if(!chosen.size)return toast('Velg ett eller flere bilder først.');
    $('dialog').close();addInspirations(chosen)
   },'primary')+'</div>')
 }
 function addInspirations(chosen){
  const existing=new Set(W.inspiration().map(x=>x.key));
  for(const {key,name,tile} of chosen)if(!existing.has(key)){
   current().pics.push({key,name,tile,role:'inspiration'});existing.add(key)
  }
  W.show()
 }
 function removeInspo(x){
  const pic=W.inspiration().find(a=>a.key===x.key);
  if(pic)W.removePic(pic)
 }
 function stripImages(xs,removable=false){
  return '<div class="desk-film">'+xs.map(x=>'<figure>'+
   (W.urlFor(x.key)?button('<img src="'+esc(W.urlFor(x.key))+'" alt="'+esc(x.name)+'">'+icon('expand'),()=>view(W.urlFor(x.key),x.name),'desk-photo'):hint('Filen mangler'))+
   (x.tile?'<small class="source-tile">Rute '+Number(x.tile)+'</small>':'')+(removable?mini('Fjern',()=>removeInspo(x)):'')+'</figure>').join('')+'</div>'
 }
 function help(pics){
  if(pics.length)return W.reviewTools(pics,'inspo');
  return fold('Få hjelp i chatten','<p>Få en fri tolkning av idéen din eller hjelp til å oversette stilord. Kopier oppdraget hit i chatten og lim inn svaret i verkstedet.</p>'+
   '<div class="row">'+button('Kopier oppdrag',()=>copy((current().goal.trim()?'Lag en gjenbrukbar stiloppskrift for Midjourney V9 ut fra denne idéen: '+current().goal:
    'Hjelp meg å finne et eget visuelt uttrykk for Midjourney V9. Begynn uten en bestemt retning. Still ett konkret spørsmål om gangen, med enkle visuelle valg. Vent på svaret mitt før neste spørsmål.')+
    '\nSkill teknikk, strek, lys og palett fra motiv. Når stilen er avklart, svar med kun JSON med description på norsk, required og optional som lister med engelske stiluttrykk uten parametere.'))+
   button('Lim inn stilforslag',()=>W.importDialog())+'</div>')
 }
 async function propose(){
  const p=current(),sig=source(p),urls=W.batchEntries(W.inspiration()).map(e=>e.url);
  if(pending)return;
  if(!p.vision&&!p.proposal&&p.sourceSignature===sig&&defined(p))return W.go(1);
  if(!p.goal.trim()&&!urls.length&&!p.sourceSignature){W.go(1);return}
  if(p.art.required.length&&(p.sourceSignature!==sig||p.vision||p.proposal)){
   const ask=p.goal.trim()||urls.length?'Lage et nytt forslag fra idéen?':'Tømme stilordene nå som idéen og bildene er fjernet?';
   if(!confirm(ask+' Forrige oppskrift blir liggende i historikken.'))return
  }
  pending=true;
  const b=$('.desk-build');if(b){b.disabled=true;b.textContent='Lager forslag …'}
  try{
   const palette=urls.length?await Palette.read(urls):null;
   if(p!==current()||sig!==source(p)||p.stage!==0||mode!=='free')return;
   if(p.art.required.length||p.cards.length)W.snapshot('Før nytt forslag',false);
   const form=StyleEngine.fromIdea(p.goal),art=StyleEngine.compile(form);
   if(palette?.count){
    const words=palette.words.filter(t=>!art.required.includes(t));
    if(art.required.length)art.optional.push(...words);
    else art.required=words;
    art.description=[art.description,palette.description].filter(Boolean).join(' ')
   }
   if(p.art.rules.length||(!p.goal.trim()&&!urls.length))art.rules=clone(p.art.rules);
   delete p.proposal;delete p.vision;
   Object.assign(p,{art,form,palette,wide:!!form.wide,optional:[],sourceSignature:sig,fromChat:false});
   W.go(1);
   if(urls.length&&palette?.count!==urls.length)toast('Kunne lese '+(palette?.count||0)+' av '+urls.length+' bilder. Du kan også bruke vurdering i chatten.')
  }finally{
   pending=false;if(b){b.disabled=false;b.textContent='Lag stilforslag'}
  }
 }
 function idea(p){
  const pics=W.inspiration();
  return lead('Hvilke bilder vil du kombinere?','Velg tegninger eller lim inn et bildeark. KI analyserer strek, skygger, tekstur, lys og farger direkte på enheten.')+
   '<section class="panel stack desk-start">'+
    '<div class="desk-drop"><div><h3>Inspirasjonsbilder</h3>'+hint('Enkeltbilder eller rutenett fra Midjourney')+'</div><div class="row">'+
     W.pick('Velg bilder','inspiration')+button('Fra biblioteket',assets)+'</div></div>'+
     (!pics.length&&originals().length?button('Prøv de tre inspirasjonsbildene',()=>startTrial(),'trial-link'):'')+
     W.sheetTools('inspiration')+
     (pics.length?stripImages(pics,true):'')+
     W.area('Din idé','goal',p.goal,3,'Valgfritt. For eksempel fantasytegneserie med tydelige ansiktstrekk.')+
    '<div class="between desk-actions">'+mini('Skriv stilord selv',()=>{delete p.proposal;W.go(1)})+
    (pics.length?'<div class="v-launch">'+StyleAnalysis.launch()+'</div>':button('Lag stilforslag',propose,'primary desk-build'))+'</div></section>'+
    (defined(p)?'<div class="desk-link">'+mini('Åpne gjeldende oppskrift',()=>{delete p.proposal;W.go(1)})+'</div>':'')+
    '<div class="desk-tools">'+W.ctrl('Stilnavn · valgfritt','name',p.name,'placeholder="Gi stilen et navn" maxlength="65"')+
     fold('Andre måter å lage stil på',(pics.length?mini('Bruk bare idé og fargemåling',propose):'')+help(pics))+'</div>'
 }
 function toggleAxis(i,enabled,value){
  const p=current(),axis=p.form.axes[i];
  if(!axis)return;
  const old=StyleEngine.compile(p.form),was=axis.enabled!==false;
  axis.enabled=enabled;
  if(value!==undefined)axis.value=+value;
  const next=StyleEngine.compile(p.form);
  const dropped=old.required.filter(x=>!next.required.includes(x));
  const added=next.required.filter(x=>!old.required.includes(x));
  p.art.required=[...new Set([...p.art.required.filter(x=>!dropped.includes(x)),...added])];
  if(!was&&enabled&&!added.length)p.art.required=[...new Set([...p.art.required,...axis.words[axis.value].split(/,\s*/)])];
  StyleAnalysis.override(p,axis,was);
  if(!p.fromChat&&(p.art.description===old.description||!p.art.description))p.art.description=next.description;
  W.persist();
  const input=$('[data-wf="required"]');if(input)input.value=p.art.required.join('\n');
  const desc=$('[data-wf="desc"]');if(desc)desc.value=p.art.description;
  const box=$('[data-enable="'+i+'"]');if(box)box.checked=enabled;
  const out=$('#deskaxis'+i);if(out)out.textContent=enabled?axis.words[axis.value]:'Ikke brukt';
  W.refresh()
 }
 function axes(p){
  const rows=p.form.axes.map((a,i)=>'<div class="axis"><div class="between"><label class="check"><input type="checkbox" data-enable="'+i+'" '+(a.enabled!==false?'checked':'')+'>'+esc(a.label)+'</label>'+
   '<small id="deskaxis'+i+'">'+esc(a.enabled===false?'Ikke brukt':a.words[a.value])+'</small></div>'+
   '<input type="range" data-slide="'+i+'" aria-label="'+esc(a.label)+'" min="0" max="4" value="'+a.value+'"><div class="between"><small>'+esc(a.left)+'</small><small>'+esc(a.right)+'</small></div></div>').join('');
  return fold('Finjuster med skyveknapper',hint('Bare valgte egenskaper følger prompten. Dra i en skyveknapp for å bruke den.')+rows)
 }
 function palette(p){
  if(!p.palette?.count)return '';
  return '<div class="desk-sample"><div class="desk-colors">'+p.palette.colors.filter(x=>/^#[a-f0-9]{6}$/i.test(x)).map(c=>'<span title="'+c+'" style="background:'+c+'"></span>').join('')+'</div>'+
   '<p>'+esc(p.palette.description)+'</p></div>'
 }
 function rules(p){
  const a=p.art;
  return fold('Valgfrie ord og regler',W.area('Ekstra stilord · ett per linje','optional',a.optional.join('\n'),3)+
    hint('Du bestemmer hvilke av disse ordene som skal brukes i prøvetegningen.')+
    a.rules.map((r,i)=>fold(r.name||'Egen regel',W.ctrl('Regelnavn','rn.'+i,r.name)+W.area('Instruks på engelsk','rt.'+i,r.text)+
    mini('Fjern regel',()=>{a.rules.splice(i,1);p.rule=-1;W.show()}),!r.text)).join('')+
    button('Legg til regel',()=>{a.rules.push({name:'Egen regel',text:''});W.show();$('.desk-rules details').open=true}))
 }
 function unresolved(p){
  const terms=(p.form.unmatched||[]).filter(t=>!/^bakgrunn i raser$/i.test(t)||! /d\s*&\s*d[- ‐‑–]+ras/i.test(p.goal));
  if(p.fromChat||!terms.length)return '';
  return '<div class="stack tight">'+note('Disse uttrykkene er utelatt fra prompten. Oversett dem i feltet over, eller velg uttrykk som allerede er på engelsk.')+
   terms.map(t=>line('<span>'+esc(t)+'</span>',mini('Bruk som engelsk',()=>{
    const term=StyleEngine.promptText(t);
    if(term&&!p.art.required.includes(term))p.art.required.push(term);
    p.form.unmatched=p.form.unmatched.filter(x=>x!==t);W.show()
   }))).join('')+'</div>'
 }
 function recipe(p){
  const a=p.art,pics=W.inspiration();
  if(StyleAnalysis.current(p.proposal))return StyleAnalysis.preview(p.proposal);
  return (pics.length?'<a class="btn" href="#sjekk">Sammenlign i stilvelgeren</a>':'')+lead('Lag din egen stiloppskrift','Stilordene følger alle motivene. La navn, klær og handling vente til prøvetegningen.')+
   StyleAnalysis.summary(p)+
   '<div class="desk-grid"><section class="panel stack">'+
    W.area(p.wide?'Stilord før fargevalg · ett per linje':'Faste stilord på engelsk · ett per linje','required',a.required.join('\n'),Math.min(9,Math.max(4,a.required.length+1)),'Skriv et uttrykk og trykk Enter for å legge til flere.')+
    W.paletteControl(p.wide)+unresolved(p)+W.codeControl(p)+
    '<div class="desk-rules">'+rules(p)+'</div>'+
    '<div class="desk-preview"><span class="kicker">Felles stiltekst</span><pre id="stylepreview">'+esc(W.tags(W.tpl()))+'</pre></div>'+
    button('Prøv på fire motiver',()=>go(2),'primary')+
    (p.cards.length?'':mini('Skriv egne motiver',()=>{
     if(W.reason(W.tpl()))return toast(W.reason(W.tpl()));
     W.change('preset','custom',false,true);go(2)
    }))+'</section>'+
   '<section class="stack"><div class="panel stack">'+
    (p.goal?'<p>'+esc(p.goal)+'</p>':'')+(pics.length?stripImages(pics)+palette(p):'')+
    W.ctrl('Stilnavn','name',p.name,'maxlength="65" placeholder="Navngi stilen"')+
    axes(p)+fold('Stilbeskrivelse',W.area('Notater til vurderingen','desc',a.description,4))+
    (W.choices().length?refs(p):'')+help(pics)+'</div>'+mini('Tilbake til idéen',()=>W.go(0))+'</section></div>'+W.historyUI()
 }
 function refs(p){
  return fold('Bruk bilder som stilreferanse',hint('Velg bare bilder som også skal legges i Styles i Midjourney.')+
   '<div class="row">'+W.choices().map(x=>
    button((W.urlFor(x.key)?'<img class="lockthumb" src="'+esc(W.urlFor(x.key))+'" alt="">':'')+(p.locked.includes(x.key)?'✓ ':'')+esc(x.name),()=>W.toggleLock(x.key),p.locked.includes(x.key)?'selected':'')).join('')+'</div>')
 }
 function optional(p){
  return p.art.optional.length?'<div class="stack tight"><b>Valgfrie stilord</b>'+p.art.optional.map((x,i)=>'<label class="check"><input type="checkbox" data-wf="opt.'+i+'" '+(p.optional.includes(x)?'checked':'')+'>'+esc(x)+'</label>').join('')+'</div>':''
 }
 const modeTip={
  illustration:'Karakter, handling, scene og miljø. Samme stil i alle fire.',
  random:'Fire ulike raser. Du kan bytte klasser og beholde figurene.',
  settings:'Fire møter mellom to personer i ulike omgivelser.',
  custom:'Skriv motiv og handling på engelsk i ett eller flere kort.'
 };
 function trialModes(p){
  const main=Object.entries(W.modesOfTrial);
  return '<div class="trial-modes" role="group" aria-label="Prøvemodus">'+main.map(([id,label])=>
   '<button type="button" data-trial="'+id+'" aria-pressed="'+(p.preset===id)+'">'+label+'</button>').join('')+'</div>'+
   hint(modeTip[p.preset]||'Du bruker en eldre motivserie. Flere serier er tilgjengelige i avansert redigering.')
 }
 document.addEventListener('click',e=>{
  const id=e.target.closest?.('[data-trial]')?.dataset.trial;
  if(Object.hasOwn(W.modesOfTrial,id)&&id!==current().preset)W.change('preset',id,false,true)
 });
 function trial(p){
  const lines=W.prompts(),s=W.tpl(),rule=p.art.rules[p.rule];
  const opts=(p.art.rules.length?W.sel('Regel for utsnitt','rule',{'-1':'Ingen ekstra regel',...Object.fromEntries(p.art.rules.map((r,i)=>[String(i),r.name]))},p.rule):'')+
    (rule?hint(rule.text):W.layered(p.preset)?'':W.sel('Utsnitt','frame',{portrait:'Portrett',body:'Hel figur',free:'Fritt motiv'},p.frame))+
    W.sel('Format','ar',W.trialFormats(p),p.ar)+
    W.ctrl('Stylize','stylize',p.stylize,'type="number" min="0" max="1000"')+
    W.ctrl('Seed · valgfritt','seed',p.seed,'type="number" min="0" max="4294967295"')+
    W.modeUI()+W.codeControl(p)+
    mini('Lag oppdrag til chatten',W.requestIdeas);
  const guide=StyleAnalysis.current(p.vision)&&p.trialKey===trialKey&&s.mode==='refs'&&
   s.locked.join()===originals().map(x=>x.key).join()&&p.vision.choices.line===1&&p.vision.choices.shade===1&&
   p.vision.choices.surface===0&&p.vision.choices.light===2;
  const heading=p.preset==='illustration'?'Prøv stilen i fire illustrasjoner':p.preset==='custom'?'Prøv stilen på egne motiver':'Samme stil, fire motiver';
  return lead(heading,'Kopier én prompt om gangen. Bruk de samme motivene når du finjusterer stilen.')+
   '<div class="desk-controls panel stack tight">'+trialModes(p)+
   W.drawUI()+W.paletteControl(p.wide)+(p.art.optional.length?optional(p):'')+
   fold('Motiver, regler og innstillinger','<div class="desk-fields">'+opts+'</div>')+
   '<div class="between trial-links">'+mini('Endre stilord',()=>W.go(1))+link('https://www.midjourney.com/imagine','Åpne Midjourney')+'</div>'+
   (guide?hint('I stiloppskriften styrer bilde 1 materialene, bilde 2 konturene og skyggene, og bilde 3 lyset.'):'')+
   '<div id="guidecopy">'+(W.reason(s)?note(W.reason(s)):W.brief(s,false,true))+'</div></div>'+
   '<div class="pair promptset">'+lines.map((l,i)=>W.preview(i,l)).join('')+'</div>'+
   '<div class="between desk-actions">'+button('Lagre runde',()=>{W.snapshot();W.show()})+button('Til utvalget',()=>go(3),'primary')+'</div>'+W.historyUI()
 }
 function results(p){
  return (W.inspiration().length?'<a class="btn" href="#sjekk">Se utsnitt i stilvelgeren</a>':'')+lead('Velg bildene som hører sammen','Samle de beste resultatene på tvers av motiver. Du kan bruke stiloppskriften direkte eller bygge et moodboard av favorittene.')+
    W.board()
 }
 function go(i){
  const p=current();
  if(i===2&&StyleAnalysis.current(p.proposal)){toast('Bruk forslaget eller avbryt før du går videre.');return W.go(1)}
  if(i===2&&W.reason(W.tpl())){toast(W.reason(W.tpl()));if(p.stage!==1)W.go(1);return}
  if(i===3)W.clearFilters();
  W.go(i)
 }
 function pageHTML(){
  W.enterDesk();
  if(location.hash==='#illustrasjon'&&originals().length){
   window.history.replaceState(null,'','#stil');
   Promise.resolve().then(()=>startTrial(true))
  }
  if(mode==='blend')return StyleGuide.pageHTML();
  if(mode==='advanced')return '<div class="g-return between">'+button('Til stilbyggeren',()=>open('free'))+'<span>Avansert redigering av samme utkast</span></div>'+W.pageHTML();
  const p=current();
  if(p.stage===1&&!p.form.axes.length)p.form.axes=StyleEngine.axisOptions();
  return '<div class="desk builder">'+
   '<div class="between desk-head"><h1>Stilbygger</h1><div class="row">'+mini('Mine stiler',library)+button(icon('plus')+' Ny stil',newStyle)+
   button('Flere valg',more)+'</div></div>'+
   '<nav aria-label="Stilbygger" class="desk-nav">'+stageNames.map((s,i)=>button(s,()=>go(i),p.stage===i?'here':'')).join('')+'</nav>'+
   '<div class="desk-content">'+[idea,recipe,trial,results][p.stage](p)+'</div>'+
   '<div class="between desk-foot">'+hint('Utkast lagres i denne nettleseren.')+(W.live()?hint('Aktiv stil · '+W.live().name):'')+'</div></div>'
 }
 document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset?.slide!==undefined)toggleAxis(+el.dataset.slide,true,el.value)
 });
 document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset?.enable!==undefined)toggleAxis(+el.dataset.enable,el.checked)
 });
 return {resetMode:()=>{mode='free'},pageHTML,open,startTrial,newStyle,go,propose,toggleAxis,addInspirations,removeInspo}
})();
