// One draft per workshop style. A trial and an approved style are independent snapshots.
const StyleFlow=(()=>{
 const W=Workshop,L=StyleLab,clone=x=>JSON.parse(JSON.stringify(x));
 const steps=['Stilreferanser','Stiloppskrift','Prøvetegninger','Finjustering','Godkjent stil'];
 const kinds=['Portrett','Hverdagsliv','Landskap','Handling'];
 const defaults=[
  ['En eldre menneskelig trollmann','An elderly human wizard','Chest-up portrait at eye level, expressive face','fine ink lines around the eyes','3:4'],
  ['En dvergsmed i smia si','A dwarf blacksmith forging a horseshoe in his smithy','Show the craftsman at work in his surroundings','worn leather and hammered metal','3:2'],
  ['En handelslandsby ved en elv','A riverside trading village with boats and a busy market','Wide establishing view with clear depth','distant atmospheric haze','16:9'],
  ['To eventyrere i kamp mot gobliner','Two adventurers fighting goblins on a woodland path','Distinct silhouettes, readable movement and clear spacing','short directional motion strokes','16:9']
 ];
 const p=()=>W.current(),lab=()=>p().lab,F=()=>lab().flow;
 const btn=(t,fn)=>button(t,fn,'primary');
 const next=i=>btn('Videre til '+steps[i].toLowerCase(),()=>go(i));
 const panel=(title,body)=>'<section class="panel stack"><h2>'+esc(title)+'</h2>'+body+'</section>';
 const fold=(title,body)=>'<details class="lab-fold"><summary>'+esc(title)+'</summary><div class="stack">'+body+'</div></details>';
 const split=s=>[...new Set(s.split(/\n|;/).map(StyleEngine.promptText).filter(Boolean))];
 function go(i){F().step=i;W.persist();render();window.scrollTo(0,0)}
 function initial(){
  const a=lab().generator,old=lab().recipes?.find(x=>x.id===a.recipeId)?.recipe;
  const motifs=defaults.map(([no,en,rule,extra,ar],i)=>({no,en,rule,extra,ar,use:true,title:kinds[i]}));
  const tpl=W.tpl();
  const refs=clone(a.pics.filter(x=>!x.layout));
  if(!old&&tpl.locked.length){
   for(const r of refs)r.full=tpl.locked.includes(r.k);
   for(const k of tpl.locked)if(!refs.some(r=>r.k===k))refs.push({k,full:true,use:[]})
  }
  return {step:0,references:{pics:refs,version:0},draft:{name:p().name||'Legacy Comic v1',required:(old?.words?.length?old.words:tpl.required).join('\n'),
   optional:tpl.optional.join('\n'),motifs,board:a.board||tpl.board||'',code:a.code||tpl.sref||'',notes:p().goal||'',stylize:tpl.stylize||100,sw:tpl.sw||100},
   trial:null,reuse:{no:'',en:'',kind:'0',online:false}}
 }
 function field(label,key,value,rows=0,placeholder=''){
  const attrs=' data-flow="'+key+'" placeholder="'+esc(placeholder)+'"';
  return '<label>'+esc(label)+(rows?'<textarea rows="'+rows+'"'+attrs+'>'+esc(value)+'</textarea>':'<input'+attrs+' value="'+esc(value)+'">')+'</label>'
 }
 function check(label,key,on){return '<label class="check"><input type="checkbox" data-flow="'+key+'" '+(on?'checked':'')+'>'+esc(label)+'</label>'}
 document.addEventListener('input',e=>{
  const key=e.target.dataset?.flow;
  if(!key||page!=='stilvelger')return;
  const parts=key.split('.'),k=parts.pop(),owner=parts.reduce((o,x)=>o[x],F());
  owner[k]=/^tag\d+$/.test(k)?(e.target.checked?e.target.parentElement.textContent.trim():''):e.target.type==='checkbox'?e.target.checked:e.target.value;
  if(k==='no'){owner.en='';const en=$('[data-flow="'+parts.concat('en').join('.')+'"]');if(en)en.value=''}
  if($('#flow-new'))$('#flow-new').innerHTML='';
  W.persist()
 });
 function fail(err){const out=$('#flow-status');if(out){out.textContent=err.message||String(err);out.scrollIntoView({block:'nearest'})}else toast(err.message||String(err))}
 async function propose(){
  const f=F(),a=F().references,src=L.selected(a),status=$('#flow-status'),before=JSON.stringify([a.pics,f.draft]);
  status.textContent='Leser valgte stiltrekk …';
  try{
   const rows=await Promise.all(src.map(async r=>({...r,features:(await L.read(r.k)).features})));
   if(!status.isConnected||before!==JSON.stringify([a.pics,f.draft]))return;
   const words=L.axes.flatMap(([id])=>{
    const group=rows.filter(r=>r.use.includes(id));
    return group.length?[StyleVision.compose(group).parts.find(x=>x.id===id).en]:[]
   });
   const idea=StyleEngine.fromIdea(f.draft.notes),terms=StyleEngine.compile(idea).required;
   if(!words.length&&!terms.length)throw Error('Velg trekk i et bilde, beskriv stilen eller skriv stilordene i trinn 2.');
   if(words.length&&!rows.some(r=>r.use.includes('palette'))&&!terms.length)words.push('varied warm and cool local colors');
   f.proposal=[...new Set([...terms,...words])].join('\n');
   f.unmatched=idea.unmatched;
   f.signature=JSON.stringify([a.pics,f.draft.notes]);go(1)
  }catch(e){if(status.isConnected)fail(e)}
 }
 function references(){
  const a=F().references;
  const library=p().pics.filter(x=>!x.holdout&&W.urlFor(x.key)&&!a.pics.some(r=>r.k===x.key));
  return panel('Hva skal tegningene ha til felles?',
   '<p>Velg strek, skygger, detaljer, lys og farger fra bildene. Et helt bilde må legges ved i Midjourney og kan også påvirke motivet.</p>'+
   L.picker('Last opp referansebilder','reference')+
   (library.length?fold('Velg fra bildebiblioteket ('+library.length+')','<div class="lab-mini">'+library.map(x=>'<figure>'+L.sample(x.key,'',()=>{L.addRefs(a,[x.key]);go(0)})+'<figcaption>'+esc(x.name)+'</figcaption></figure>').join('')+'</div>'):'')+
   '<div class="gen-cards">'+a.pics.map((r,i)=>L.refCard(a,r,i)).join('')+'</div>'+
   field('Beskriv tegnestilen på norsk','draft.notes',F().draft.notes,2,'For eksempel håndtegnet fantasytegneserie med tusj og myke skygger')+
   '<div class="row">'+btn('Foreslå stilord',propose)+button('Åpne oppskriften',()=>go(1))+'</div>')
 }
 function recipe(){
  const f=F(),d=f.draft,old=W.exportStyle();
  return (f.proposal?panel('Forslag fra referansene og stilideen','<pre>'+esc(f.proposal)+'</pre>'+
   (f.unmatched?.length?'<small>Ikke tolket automatisk · '+esc(f.unmatched.join(', '))+'</small>':'')+'<div class="row">'+
   btn('Bruk forslaget',()=>{if(f.signature!==JSON.stringify([F().references.pics,d.notes]))return fail('Referansene er endret. Lag et nytt forslag.');d.required=f.proposal;delete f.proposal;go(1)})+
   button('Behold egne stilord',()=>{delete f.proposal;go(1)})+'</div>'):'')+
   panel('Felles stil for alle motiver',field('Navn på stil','draft.name',d.name)+
   field('Faste stilord på engelsk · ett uttrykk per linje','draft.required',d.required,5)+
   '<p>Hold anatomi, antrekk, kameravinkel og bakgrunn utenfor de faste stilordene. De hører til motivet.</p>'+
   field('Valgfrie felles stilord · ett per linje','draft.optional',d.optional,2,'Eksempel: weathered wood')+
   button('Oppdater valg for motivene',()=>go(1))+
   (old.required.length||old.optional.length||old.rules?.length?fold('Hent fra tidligere stiloppskrift','<pre>'+esc([...old.required,...old.optional].join('\n'))+'</pre>'+
    button('Hent stilord',()=>{d.required=old.required.join('\n');d.optional=old.optional.join('\n');go(1)})+
    (old.rules||[]).map((r,i)=>'<div>'+esc(r.name)+' · '+esc(r.text)+'<div class="row">'+kinds.map((k,j)=>button('Bruk for '+k,()=>{d.motifs[j].rule=r.text;go(1)})).join('')+'</div></div>').join('')):'')+
   fold('Moodboard og stilkode',field('Moodboardkode fra Midjourney','draft.board',d.board)+field('Stilkode fra Midjourney','draft.code',d.code)+
    '<small>Et moodboard erstatter hele stilbilder. Velg enten moodboard eller stilkode. Uten kode brukes valgte bilder og tekst.</small>'))+
   panel('Motivregler og valgfrie stilord','<p>Hver regel gjelder bare sin motivtype. Slå av tillegg du ikke trenger. Skriv på engelsk.</p><div class="pair">'+
    d.motifs.map((m,i)=>'<div class="stack tight"><h3>'+kinds[i]+'</h3>'+field('Fast motivregel','draft.motifs.'+i+'.rule',m.rule,2)+
     field('Valgfrie stilord','draft.motifs.'+i+'.extra',m.extra,2)+check('Bruk tilleggene','draft.motifs.'+i+'.use',m.use)+
     split(d.optional).map((tag,j)=>check(tag,'draft.motifs.'+i+'.tag'+j,m['tag'+j]===tag)).join('')+'</div>').join('')+'</div>'+next(2))
 }
 function spec(){
  const d=clone(F().draft),refs=L.selected(F().references).map(r=>({...r,name:L.name(r.k)}));
  const board=d.board.trim().replace(/^--(?:p|profile|personalize)\s+/i,''),sref=W.parseSref(d.code);
  if(board&&sref)throw Error('Velg moodboard eller stilkode i trinn 2.');
  const locked=board?[]:refs.filter(r=>r.full).map(r=>r.k);
  const style={id:p().id,name:d.name.trim(),required:split(d.required),optional:[],mode:board?'board':locked.length?'refs':'text',
   locked,board,sref,stylize:d.stylize,sw:d.sw,ar:'auto',description:d.notes,
   rules:d.motifs.map(m=>({name:m.title,text:StyleEngine.promptText(m.rule),optional:[...(m.use?split(m.extra):[]),...split(d.optional).filter((tag,j)=>m['tag'+j]===tag)],ar:m.ar}))};
  if(refs.some(r=>r.weight))style.mix=Object.fromEntries(refs.filter(r=>r.full).map(r=>[r.k,r.weight||1]));
  if(!style.name||!style.required.length)throw Error('Gi stilen navn og faste stilord i trinn 2.');
  if(W.reason(style))throw Error(W.reason(style));
  if(locked.some(k=>!W.urlFor(k)))throw Error('Et valgt stilbilde mangler. Kontroller referansene.');
  return {style,refs}
 }
 const expression=(s,subject,i)=>W.assemble(s,subject,s.rules[i].ar,{ruleIndex:i});
 async function english(m,online){
  const typed=await L.translate({purpose:m.no,en:m.en},online);
  if(!typed)throw Error('Bruk engelskfeltet eller tillat nettoversettelse av motivet.');
  return typed[0]
 }
 async function create(){
  const f=F(),l=lab(),status=$('#flow-status');
  if(status.dataset.busy)return;
  status.dataset.busy='1';status.textContent='Lager fire prompter …';
  try{
   const {style,refs}=spec(),draft=clone(f.draft),before=JSON.stringify([f.draft,F().references.pics]),lines=[],ruleModels=[];
   for(const [i,m] of draft.motifs.entries()){
    try{
     const subject=await english(m,draft.online);
     const model=PromptRules.make(style,i,subject,m.no,split(draft.optional));
     ruleModels.push(model);
     lines.push([m.title,PromptRules.renderLine(style,i,model)])
    }catch(e){throw Error(m.title+' · '+e.message)}
   }
   if(!status.isConnected)return;
   if(before!==JSON.stringify([f.draft,F().references.pics]))throw Error('Utkastet ble endret. Prøv igjen.');
   const id=L.uid(),versions=l.recipes??=[],trials=l.trials??=[],old=f.trial;
   const version={id:L.uid(),n:versions.length+1,styleId:p().id,recipe:{refs,words:style.required,style}};
   const attachments=style.locked.map(k=>({k,name:L.name(k)}));
   const t={id,recipeId:version.id,created:new Date().toISOString(),ar:'flere format',attachments,
    ruleModels,flow:draft,inputs:clone(f.references.pics),parent:f.parent||null,
    draft:{purpose:style.name,output:{trialId:id,lines,full:style.locked}}};
   versions.push(version);trials.push(t);f.trial=id;f.step=2;
   if(!W.persist()){versions.pop();trials.pop();f.trial=old;throw Error('Ikke nok plass til runden.')}
   render();$('#flow-lines')?.scrollIntoView({block:'start'})
  }catch(e){if(status.isConnected)fail(e)}finally{delete status.dataset.busy}
 }
 const version=t=>lab().recipes.find(x=>x.id===t.recipeId);
 const count=(t,i)=>t.batches?.filter(b=>b.index===i).reduce((n,b)=>n+b.items.length,0)||0;
 const complete=t=>t?.flow&&kinds.every((_,i)=>count(t,i)>0);
 const publicRefs={
  'felix_blackwood.Avatar_1777206042873_1f4a368f.webp':['Felix','felix.webp'],
  'style-anchor-01.png':['Ashendir','style-anchor-01.png']
 };
 function refInfo(k){
  const name=L.name(k),pair=publicRefs[name];
  if(pair)return {title:pair[0],url:raw+'anchors/style-boards/'+pair[1]};
  const title=name.startsWith('felix_blackwood.Avatar_1777206042873_1f4a368f')?'Felix':name.includes('9a84a564-7dae-4062-b2ac-5d2ca9351d38_3')?'Dvergsmeden':name;
  return {title,url:''}
 }
 function mixPanel(t){
  if(!t?.flow||!t.inputs?.length)return '';
  const src=version(t).recipe.style;
  if(src.board||src.sref)return '<small>Fjern moodboard eller stilkode i en kopi før du tester bildemiks.</small>';
  const refs=t.inputs.filter(r=>!r.layout);
  if(!refs.length)return '';
  return '<section id="ref-mix" class="lab-note stack"><h3>Stilbilder til neste prøve</h3><small>Velg hvilke bilder som følger alle fire motivene. Vektene er relative. 2 mot 1 gir dobbelt så stor andel. Samlet styrke styres av --sw.</small><div class="pair">'+
   refs.map((r,i)=>{
    const {title,url}=refInfo(r.k),v=src.mix?.[r.k]||1;
    const on=src.locked.includes(r.k)&&(src.mix||title!=='Dvergsmeden');
    return '<div class="stack tight" data-mix-key="'+esc(r.k)+'" style="min-width:0;overflow-wrap:anywhere">'+
     '<div class="row"><img style="height:78px;width:64px;object-fit:contain" src="'+esc(W.urlFor(r.k)||'')+'" alt=""><label class="check"><input type="checkbox" '+(on?'checked':'')+'>'+esc(title)+'</label></div>'+
     '<label>Vekt <output>'+v+'</output><input type="range" min="1" max="10" value="'+v+'" aria-label="Vekt '+(i+1)+'"></label>'+
     (url?'<a href="'+esc(url)+'" target="_blank" rel="noopener">Original på GitHub</a>':'<small>Lokalt bilde · last opp i Styles</small>')+'</div>'
   }).join('')+'</div><label>Samlet stilvekt (--sw) <input id="mix-sw" type="number" min="0" max="1000" value="'+(src.sw??100)+'"></label>'+
   '<div id="mix-preview" role="status"></div>'+btn('Opprett prøve med valgte stilbilder',()=>applyMix(t))+'</section>'
 }
 function mixSelection(){
  const chosen=[];
  for(const el of document.querySelectorAll('[data-mix-key]')){
   const slider=el.querySelector('[type=range]');
   slider.disabled=!el.querySelector('[type=checkbox]').checked;
   el.querySelector('output').textContent=slider.value;
   if(!slider.disabled)chosen.push({k:el.dataset.mixKey,w:+slider.value,...refInfo(el.dataset.mixKey)})
  }
  return chosen
 }
 function previewMix(){
  if(!$('#mix-preview'))return;
  const chosen=mixSelection(),total=chosen.reduce((n,r)=>n+r.w,0);
  $('#mix-preview').textContent=chosen.map(r=>r.title+' '+Math.round(100*r.w/total)+' %').join(' · ')+(chosen.length?'':'Kun tekst')
 }
 document.addEventListener('input',e=>{if(e.target.closest('#ref-mix'))previewMix()});
 function applyMix(t){
  const chosen=mixSelection(),field=$('#mix-sw'),sw=field.valueAsNumber;
  if(!Number.isInteger(sw)||sw<0||sw>1000)return fail('Velg samlet stilvekt fra 0 til 1000.');
  if(chosen.some(r=>!W.urlFor(r.k)))return fail('Et valgt bilde mangler.');
  const f=F(),old=clone(f),l=lab(),v=clone(version(t)),s=v.recipe.style;
  v.id=L.uid();v.n=l.recipes.length+1;
  s.sw=sw;s.mode=chosen.length?'refs':'text';s.locked=chosen.map(r=>r.k);
  s.mix=Object.fromEntries(chosen.map(r=>[r.k,r.w]));
  const inputs=clone(t.inputs);
  for(const r of [...inputs,...v.recipe.refs]){r.full=s.locked.includes(r.k);r.weight=s.mix[r.k]||1}
  const draft=clone(t.draft),flow=clone(t.flow);
  flow.sw=sw;draft.output.full=clone(s.locked);
  draft.output.lines=draft.output.lines.map(([title,line])=>[title,line.replace(/\s+--sw\s+\d+/g,'')+(chosen.length?' --sw '+sw:'')]);
  const id=L.uid();draft.output.trialId=id;
  const trial={id,created:new Date().toISOString(),recipeId:v.id,ar:t.ar,inputs,flow,draft,parent:t.id,
   attachments:chosen.map(r=>({k:r.k,name:L.name(r.k)})),mixTrial:true,ruleModels:t.ruleModels?clone(t.ruleModels):undefined};
  l.trials.push(trial);l.recipes.push(v);
  f.references.pics=clone(inputs);f.draft=clone(flow);f.trial=id;f.parent=t.id;f.step=2;delete f.proposal;
  if(!W.persist()){l.trials.pop();l.recipes.pop();l.flow=old;return fail('Kan ikke lagre runden.')}
  render();$('#flow-lines')?.scrollIntoView()
 }
 function discordLine(s,line){
  if(!s.mix||!s.locked.length||!s.locked.every(k=>refInfo(k).url))return '';
  return line+' --sref '+s.locked.map(k=>refInfo(k).url+'::'+s.mix[k]).join(' ')
 }
 function mixCopy(s,line){
  const full=discordLine(s,line);
  return full?fold('Midjourney på nett · uten bildelenker','<p>Velg stilbildene i Styles med vektene ovenfor.</p><pre>'+esc(line)+'</pre>'+button('Kopier kun tekst',()=>copy(line))):''
 }
 function promptButton(s,line,label){
  const full=discordLine(s,line);
  return btn(full?'Kopier med stilreferanser':label,()=>copy(full||line))
 }
 function promptPreview(s,line){
  return '<pre style="overflow-wrap:anywhere">'+esc(discordLine(s,line)||line)+'</pre>'
 }
 function modelsFor(t,s){
  if(t.ruleModels)return clone(t.ruleModels);
  let source=t;
  while(source?.mixTrial&&!source.plan)source=L.trialBy(source.parent);
  return t.flow.motifs.map((m,i)=>{
   const plan=source?.plan?.[i],style=clone(s),line=t.draft.output.lines[i][1];
   if(plan){style.rules[i].text=plan.utsnitt;style.rules[i].optional=[plan.detaljer]}
   const rule=style.rules[i].text;
   const subject=plan?.en||m.en?.trim()||line.split(rule?'. '+rule:'. '+s.required[0])[0];
   return PromptRules.make(style,i,subject,m.no,split(t.flow.optional),false)
  })
 }
 function ruleFields(m){
  const groups=[...new Set(m.rows.map(x=>x.group))];
  return groups.map(g=>'<fieldset><legend>'+esc(g)+'</legend>'+m.rows.map((r,j)=>r.group!==g?'':'<label><input type="checkbox" data-rule-row="'+j+'" '+(r.on?'checked':'')+'><span><b>'+esc(r.label)+'</b> · '+esc(r.text)+'</span></label>').join('')+'</fieldset>').join('')
 }
 function activePreview(box,s,i,subject,no){
  const m=PromptRules.make(s,i,subject,no);
  box.innerHTML='<div class="active-preview"></div>'+fold('Se og endre regler for denne prompten','<div class="rule-columns"><div class="stack">'+ruleFields(m)+'</div></div>');
  const update=()=>{
   const line=PromptRules.renderLine(s,i,m);
   box.querySelector('.active-preview').innerHTML=promptPreview(s,line)+promptButton(s,line,'Kopier ny prompt')+mixCopy(s,line)
  };
  box.onchange=e=>{
   if(e.target.dataset.ruleRow==null)return;
   m.rows[+e.target.dataset.ruleRow].on=e.target.checked;update()
  };
  update()
 }
 function rulesEditor(t,s,i){
  const models=modelsFor(t,s),body=$('#dialogBody'),dlg=$('dialog');
  const baseline=clone(models);
  let current=i;
  function update(){
   const line=PromptRules.renderLine(s,current,models[current]);
   const shown=JSON.stringify(models[current])===JSON.stringify(baseline[current])?t.draft.output.lines[current][1]:line;
   $('#rule-line').textContent=discordLine(s,shown)||shown;
   $('#rule-total').textContent=models[current].rows.filter(x=>x.on).length+' aktive regler';
   const invalid=models.some(m=>!m.rows.some(r=>r.kind==='tag'&&r.on))&&s.mode==='text';
   const changed=models.flatMap((m,j)=>JSON.stringify(m)!==JSON.stringify(baseline[j])?['P'+(j+1)]:[]);
   $('#rule-save').disabled=invalid||!changed.length;
   $('#rule-save').textContent=changed.length?'Lagre som ny prøverunde':'Ingen endringer';
   $('#rule-error').textContent=invalid?'En tekstbasert stil må ha minst ett aktivt stilord per motiv.':changed.length?'Endret i kopien · '+changed.join(', '):'Originalen beholdes.'
  }
  function draw(){
   const m=models[current];

   body.innerHTML='<div class="stack rule-box"><div class="row">'+models.map((x,j)=>'<button data-rule-tab="'+j+'" aria-pressed="'+(current===j)+'">P'+(j+1)+' · '+esc(kinds[j])+'</button>').join('')+'</div>'+
    '<b>'+esc(t.flow.motifs[current].no)+'</b><small>Valgene gjelder bare denne prompten. Motivteksten og stilbildene beholdes. Lagre alle fire som ny runde når du er ferdig.</small>'+
    '<div class="row"><button id="atlas-suggest">Bruk foreslåtte atlasregler</button><select aria-label="Legg til rase" id="race-add"><option value="">Legg til rase …</option>'+
    Object.entries(D.races).filter(([id])=>!m.rows.some(r=>r.id===id)).map(([id,r])=>'<option value="'+esc(id)+'">'+esc(r.name)+'</option>').join('')+'</select></div>'+
    '<div class="rule-columns"><div class="stack">'+ruleFields(m)+'</div>'+
    '<div class="rule-live stack"><strong id="rule-total"></strong><pre id="rule-line"></pre><small id="rule-error" role="status"></small><button class="primary" id="rule-save">Lagre som ny prøverunde</button></div></div></div>';
   update()
  }
  function change(e){
   const el=e.target,m=models[current];
   if(el.dataset.ruleRow!=null){m.rows[+el.dataset.ruleRow].on=el.checked;update()}
   if(el.id==='race-add'&&el.value){m.rows.push(...PromptRules.raceRows(el.value,current,D.races[el.value].cm));draw()}
  }
  function click(e){
   const el=e.target;
   if(el.dataset.ruleTab!=null){current=+el.dataset.ruleTab;draw();dlg.scrollTop=0}
   if(el.id==='atlas-suggest'){
    const m=models[current],base=PromptRules.make(s,current,m.subject,t.flow.motifs[current].no);
    for(const r of m.rows.filter(x=>x.kind==='race')){
     const suggested=base.rows.find(y=>y.group===r.group&&y.text===r.text);
     if(suggested)r.on=suggested.on
    }
    draw()
   }
   if(el.id!=='rule-save'||el.disabled)return;
   if(F().trial!==t.id||s.locked.some(k=>!W.urlFor(k))){$('#rule-error').textContent='Kontroller runde og stilbilder.';return}
   const f=F(),old=clone(f),id=L.uid(),draft=clone(t.draft);
   draft.output.trialId=id;
   draft.output.lines=models.map((m,j)=>[t.draft.output.lines[j][0],PromptRules.renderLine(s,j,m)]);
   for(const [j,m] of models.entries()){
    if(JSON.stringify(m)===JSON.stringify(baseline[j]))draft.output.lines[j][1]=t.draft.output.lines[j][1]
   }
   const trial={id,recipeId:t.recipeId,parent:t.id,created:new Date().toISOString(),ar:t.ar,inputs:clone(t.inputs),
    flow:clone(t.flow),attachments:clone(t.attachments),ruleModels:models,draft};
   lab().trials.push(trial);
   f.trial=id;f.parent=t.id;f.draft=clone(t.flow);f.references.pics=clone(t.inputs);f.step=2;
   if(!W.persist()){lab().trials.pop();lab().flow=old;$('#rule-error').textContent='Kunne ikke lagre prøven.';return}
   dlg.close();render();$('#flow-lines')?.scrollIntoView()
  }
  modal('Regler per prompt · kopi av runde '+L.roundNo(t),'');draw();
  body.addEventListener('change',change);body.addEventListener('click',click);
  dlg.addEventListener('close',()=>{body.removeEventListener('change',change);body.removeEventListener('click',click)},{once:true})
 }
 function drawings(t){
  const f=F(),d=f.draft;
  const form='<p>Prøv samme stil på fire motiver. Når du endrer norsk tekst, tømmes den gamle oversettelsen.</p><div class="pair">'+
   d.motifs.map((m,i)=>'<article class="stack tight"><h3>'+kinds[i]+'</h3>'+field('Motiv på norsk','draft.motifs.'+i+'.no',m.no,2)+field('Engelsk tekst · valgfri','draft.motifs.'+i+'.en',m.en,2)+'</article>').join('')+'</div>'+
   check('Tillat MyMemory for motivtekst som ikke kan oversettes lokalt','draft.online',d.online)+
   btn(t?'Lag ny runde med disse motivene':'Lag fire prøveprompter',create);
  if(!t?.flow)return panel('Én stil · fire motiver',form);
  const changed=JSON.stringify([d,f.references.pics])!==JSON.stringify([t.flow,t.inputs]);
  const s=version(t).recipe.style;
  const savedRules=modelsFor(t,s);
  return (t.mixTrial?panel('Valgte stilbilder',esc(s.locked.map(k=>refInfo(k).title+' × '+s.mix[k]).join(' · ')||'Kun tekst')):'')+(changed?panel('Utkastet er endret','<p>De lagrede promptene under tilhører fortsatt forrige prøve.</p>'+form):'')+
   '<section id="flow-lines" class="stack"><div class="between"><h2>Runde '+L.roundNo(t)+' · '+esc(s.name)+'</h2>'+next(3)+'</div>'+
   (t.plan?'<p>Samme stiloppskrift og referanser som runde '+L.roundNo(L.trialBy(t.parent))+'. Nye motiver og scenedetaljer gjelder bare denne prøven.</p>':'')+
   (discordLine(s,'')?'<p>Hovedknappen inkluderer --sref for Discord. På nett bruker du «Midjourney på nett» under hver prompt og legger bildene i Styles.</p>':'')+W.brief(s,false,true,'web')+'<div class="pair">'+t.draft.output.lines.map(([title,line],i)=>
   '<article class="panel stack"><div class="between"><h3>P'+(i+1)+' · '+esc(title)+'</h3>'+promptButton(s,line,'Kopier tekst')+'</div><p>'+esc(t.flow.motifs[i].no)+'</p>'+button('Se og endre regler · '+savedRules[i].rows.filter(r=>r.on).length+' aktive',()=>rulesEditor(t,s,i))+promptPreview(s,line)+mixCopy(s,line)+L.promptImport(t,i)+'</article>').join('')+'</div></section>'+
   mixPanel(t)+(changed?'':fold('Lag en ny prøve fra utkastet',form))
 }
 function revise(t){
  const f=F();
  f.draft=clone(t.flow);f.parent=t.id;f.trial=null;
  F().references.pics=clone(t.inputs);L.invalidate(F().references);delete f.proposal;go(1)
 }
 const groupItems=(t,i)=>t.batches.filter(b=>b.index===i).flatMap(b=>b.items);
 const medal=['Urangert','🥇 Gull','🥈 Sølv','🥉 Bronse'];
 const rating=x=>x.rejected?'✕ Helt ute':medal[x.rank||0]||x.rank+'. plass';
 function judge(t,i,start=-1){
  const items=groupItems(t,i),title=t.draft.output.lines[i][0];
  let focus=start;
  const controls=j=>'<div class="medals">'+[1,2,3,-1].map(n=>
   '<button data-place="'+n+'" data-index="'+j+'" aria-pressed="'+(n<0?!!items[j].rejected:items[j].rank===n)+'">'+(n<0?'✕ Helt ute':medal[n])+'</button>').join('')+'</div>';
  const photo=j=>'<img src="'+esc(W.urlFor(items[j].key)||'')+'" alt="Bilde '+(j+1)+'">';
  const body=$('#dialogBody'),dlg=$('dialog');
  function draw(){
   const j=focus;
   body.innerHTML=j<0?'<div class="judge-grid">'+items.map((x,k)=>
    '<section><button class="judge-photo" data-open="'+k+'">'+photo(k)+'Bilde '+(k+1)+' · '+rating(x)+'</button>'+controls(k)+'</section>').join('')+'</div>':
    '<div class="row"><button data-open="-1">Alle bilder</button><button data-open="'+((j+items.length-1)%items.length)+'">← Forrige</button><b>Bilde '+(j+1)+' / '+items.length+' · '+rating(items[j])+'</b><button data-open="'+((j+1)%items.length)+'">Neste →</button></div>'+
    controls(j)+'<label>Min kommentar<input data-judge-note value="'+esc(items[j].note||'')+'" placeholder="Hva liker du, eller hva bommer?"></label><div class="viewer">'+photo(j)+'</div>';
  }
  function comment(e){
   if(!e.target.hasAttribute('data-judge-note'))return;
   const x=items[focus];
   x.note=e.target.value;
   if($('#mj-review')?.dataset.mjKey===x.key)$('[data-mj-field="note"]').value=x.note;
   W.persist()
  }
  function handle(e){
   const btn=e.target.closest('button');
   if(!btn){if(focus>=0&&e.target.matches('img'))e.target.classList.toggle('zoom');return}
   if(btn.hasAttribute('data-open')){focus=+btn.dataset.open;draw();dlg.scrollTop=0;return}
   if(!btn.hasAttribute('data-place'))return;
   const j=+btn.dataset.index,x=items[j],n=+btn.dataset.place;
   const old=items.map(y=>[y.rank,y.rejected]);
   const other=n>0&&items.find(y=>y!==x&&y.rank===n);
   if(other)other.rank=x.rank||null;
   x.rejected=n<0&&!x.rejected;
   x.rank=n>0&&x.rank!==n?n:null;
   if(!W.persist())items.forEach((y,k)=>{[y.rank,y.rejected]=old[k]});
   document.querySelector('[data-queue-panel]')?.dispatchEvent(new Event('ranks-changed'));
   items.forEach(y=>{
    const field=Array.from(document.querySelectorAll('[data-rank]')).find(el=>el.dataset.rank===y.key);
    if(field)field.value=y.rejected?'out':y.rank||''
   });
   const zoom=body.querySelector('img.zoom'),pos=dlg.scrollTop;
   draw();dlg.scrollTop=pos;
   if(zoom)body.querySelector('img').classList.add('zoom');
   body.querySelector('[data-index="'+j+'"][data-place="'+n+'"]').focus({preventScroll:true})
  }
  modal(title+' · Velg medaljer','');
  draw();body.addEventListener('input',comment);body.addEventListener('click',handle);
  dlg.addEventListener('close',()=>{body.removeEventListener('input',comment);body.removeEventListener('click',handle);body.replaceChildren()},{once:true})
 }
 function ranked(t,i){
  const items=t.batches.filter(b=>b.index===i).flatMap(b=>b.items);
  return btn('Vurder alle ('+items.length+')',()=>judge(t,i))+items.map((x,j)=>L.sample(x.key,t.focus===x.key?'selected':'',()=>judge(t,i,j))+
   '<label>Bilde '+(j+1)+'<select data-rank="'+esc(x.key)+'" aria-label="P'+(i+1)+' bilde '+(j+1)+'"><option value="">Urangert</option>'+
   items.map((_,k)=>'<option value="'+(k+1)+'"'+(x.rank===k+1?' selected':'')+'>'+(k===0?'1. Favoritt':(k+1)+'. plass')+'</option>').join('')+'<option value="out"'+(x.rejected?' selected':'')+'>✕ Helt ute</option></select></label>').join('')
 }
 document.addEventListener('change',e=>{
  const el=e.target;
  if(!el.dataset.rank)return;
  const t=L.trialBy(F().trial),b=t.batches.find(b=>b.items.some(x=>x.key===el.dataset.rank));
  const items=t.batches.filter(y=>y.index===b.index).flatMap(y=>y.items);
  const x=items.find(x=>x.key===el.dataset.rank),rank=Number(el.value)||null;
  const other=rank&&items.find(y=>y!==x&&y.rank===rank);
  if(other)other.rank=x.rank||null;
  x.rank=rank;x.rejected=el.value==='out';
  if(!W.persist())toast('Kunne ikke lagre rangeringen.');
  document.querySelector('[data-queue-panel]')?.dispatchEvent(new Event('ranks-changed'));
  for(const field of document.querySelectorAll('[data-rank]')){
   const row=items.find(y=>y.key===field.dataset.rank);
   if(row)field.value=row.rejected?'out':row.rank||''
  }
 });
 function roundPlan(t,file,box){
  if(!file)return;
  box.textContent='Leser fil …';
  if(file.size>100000){box.textContent='For stor planfil.';return}
  file.text().then(raw=>{
   const plan=JSON.parse(raw),src=version(t).recipe.style;
   if(plan.fra!==L.roundNo(t)||!Array.isArray(plan.motiver)||plan.motiver.length!==4)throw Error('Velg en plan for runde '+L.roundNo(t)+'.');
   const draft=clone(t.flow),ruleModels=[];
   const lines=plan.motiver.map((m,i)=>{
    if(![m.no,m.en,m.utsnitt,m.detaljer].every(v=>typeof v==='string'&&v.trim()&&v.length<500&&!v.includes('--')))throw Error('Ugyldig motivtekst.');
    const r=draft.motifs[i];
    r.no=m.no;r.en=m.en;
    // Keep the saved recipe intact. Only the four test prompts get scene-specific wording.
    const test=clone(src);
    test.rules[i].text=m.utsnitt;
    const common=split(draft.optional);
    test.rules[i].optional=[m.detaljer,...common.filter((tag,j)=>r['tag'+j]===tag)];
    const model=PromptRules.make(test,i,m.en,m.no,common);
    ruleModels.push(model);
    return [r.title,PromptRules.renderLine(test,i,model)]
   });
   box.innerHTML='<h3>Fra runde '+L.roundNo(t)+' til ny prøve</h3>'+lines.map(([title,line],i)=>
    '<p><b>'+esc(title)+'</b> · '+esc(t.flow.motifs[i].no)+' → '+esc(draft.motifs[i].no)+'</p>'+fold('Vis ny prompt', '<pre>'+esc(line)+'</pre>')).join('')+
    '<p>Motiv og scenedetaljer byttes. Atlasregler foreslås fra motivene. Stiloppskrift, formater, parametere og '+t.attachments.length+' stilbilder beholdes. Bilder og vurderinger blir i forrige runde.</p>'+
    btn('Opprett ny prøverunde',()=>{
     if(!box.isConnected||F().trial!==t.id)return;
     if(src.locked.some(k=>!W.urlFor(k)))return fail('Et stilbilde mangler.');
     const f=F(),old=clone(f),trials=lab().trials;
     const trial={id:L.uid(),recipeId:t.recipeId,created:new Date().toISOString(),ar:t.ar,attachments:clone(t.attachments),
      flow:draft,inputs:clone(t.inputs),parent:t.id,plan:plan.motiver,ruleModels,draft:clone(t.draft)};
     trial.draft.output.lines=lines;trial.draft.output.trialId=trial.id;
     f.references.pics=clone(t.inputs);f.draft=clone(draft);f.parent=t.id;f.trial=trial.id;f.step=2;delete f.proposal;
     trials.push(trial);
     if(!W.persist()){trials.pop();lab().flow=old;return fail('Kunne ikke lagre runden.')}
     render();$('#flow-lines')?.scrollIntoView()
    })
  }).catch(e=>box.textContent=e instanceof SyntaxError?'Ugyldig JSON-fil.':e.message)
 }
 document.addEventListener('change',e=>{
  if(e.target.id!=='round-plan')return;
  roundPlan(L.trialBy(F().trial),e.target.files[0],$('#plan-preview'));e.target.value=''
 });
 function tune(t){
  if(!t)return panel('Sammenlign motivene','<p>Lag en prøverunde eller åpne en lagret runde.</p>'+next(2));
  const stars=p().pics.filter(x=>x.star&&W.urlFor(x.key));
  const parent=L.trialBy(t.parent);
  const compare=parent?.flow?fold('Sammenlign med runde '+L.roundNo(parent),
   '<div class="pair">'+[parent,t].map(x=>'<div><h3>Runde '+L.roundNo(x)+'</h3><pre>'+esc(W.tags(version(x).recipe.style))+'</pre>'+
    x.draft.output.lines.map(([title,line],i)=>'<h3>'+esc(title)+'</h3><div class="lab-mini">'+
     (x.batches||[]).filter(b=>b.index===i).flatMap(b=>b.items).map(item=>L.sample(item.key)).join('')+'</div>'+
     fold('Prompt for '+title,'<pre>'+esc(line)+'</pre>')).join('')+'</div>').join('')+'</div>'):'';
  const controls=t.flow?'<div class="row">'+button('Juster oppskriften i en kopi',()=>revise(t))+button('Vis prompter og last opp',()=>go(2))+
   (complete(t)?next(4):'<small>Legg inn minst ett bilde per motiv for å godkjenne denne runden.</small>')+'</div>':
   '<div class="row">'+button('Åpne opprinnelig prøve',()=>{L.openTrial(t);location.hash='laboratorium'})+
   button('Bruk stilordene i utkastet',()=>{F().draft.required=version(t).recipe.words.join('\n');F().trial=null;go(1)})+'</div>';
  return panel('Runde '+L.roundNo(t)+' · Ser det ut som samme tegner?',
   (t.batches?.some(b=>b.items.length)?L.quickPack(t):'')+
   mixPanel(t)+(t.flow?'<div class="lab-note stack"><label>Ny prøverunde · åpne plan.json<input id="round-plan" type="file" accept=".json"></label><small>Se endringene før du oppretter en kopi.</small><div id="plan-preview" role="status"></div></div>':'')+
   '<p>Velg «Vurder alle» under et motiv. Klikk på et bilde for å forstørre det. Trykk på samme medalje igjen for å angre. Opptatte plasser byttes. «Helt ute» følger med i pakken som et avvist eksempel.</p><div class="flow-grid">'+
   t.draft.output.lines.map(([title],i)=>'<div><h3>'+esc(title)+'</h3>'+
    (count(t,i)?ranked(t,i):'Ingen bilder')+'</div>').join('')+'</div>'+controls+
    (stars.length?fold('Favoritter til moodboard · '+stars.length,'<p>Last opp favorittene i Midjourney og legg moodboardkoden inn i stiloppskriften før neste prøve.</p>'+button('Last ned favoritter',()=>StyleFiles.zip(stars.map(x=>({url:W.urlFor(x.key),name:x.name})),'Favoritter'))):''))+
   compare+L.reviewHTML(t,version(t))
 }
 function approved(t){
  const active=W.live(),f=F(),r=f.reuse;
  let out='';
  if(complete(t)){
   const candidate=version(t).recipe.style;
   out=panel('Runde '+L.roundNo(t)+' · '+candidate.name,'<pre>'+esc(W.tags(candidate))+'</pre>'+
    '<p>Godkjenning aktiverer den testede oppskriften i verkstedet. Senere utkast endrer ikke den aktive stilen.</p>'+
    (active?.approvedTrial===t.id?'<b>Godkjent og aktiv</b>':btn('Godkjenn og aktiver stilen',()=>{
     if(candidate.locked.some(k=>!W.urlFor(k)))return fail('Et stilbilde mangler.');
     if(active&&!confirm('Bytte aktiv stil fra «'+active.name+'» til «'+candidate.name+'»?'))return;
     if(W.useBlend({...candidate,approvedTrial:t.id}))go(4)
    })))
  }else out=panel('Klar for godkjenning?','<p>Se én prøve fra hver av de fire motivtypene før du velger en felles stil.</p>'+button('Til prøvetegningene',()=>go(2)));
  if(!active)return out;
  return out+panel('Aktiv stil · '+active.name,W.brief(active,false,true,'web')+
   (active.approvedTrial?'<label>Motivtype<select data-flow="reuse.kind">'+options(kinds,r.kind)+'</select></label>':'')+
   field('Nytt motiv på norsk','reuse.no',r.no,2)+field('Engelsk tekst · valgfri','reuse.en',r.en,2)+
   check('Tillat MyMemory for dette motivet ved behov','reuse.online',r.online)+btn('Lag prompt med aktiv stil',async()=>{
    const box=$('#flow-new'),before=JSON.stringify(r);
    try{
     const subject=await english(r,r.online);
     if(!box.isConnected||before!==JSON.stringify(r))return;
     if(active.approvedTrial)return activePreview(box,active,+r.kind,subject,r.no);
     const line=W.assemble(active,subject,'3:2');
     box.innerHTML=promptPreview(active,line)+promptButton(active,line,'Kopier ny prompt')+mixCopy(active,line)
    }catch(e){if(box.isConnected)fail(e)}
   })+'<div id="flow-new" class="stack"></div>')
 }
 function view(){
  queueMicrotask(previewMix);
  const l=lab();l.flow??=initial();
  const f=F(),t=L.trialBy(f.trial);
  const history=[...(l.trials||[])].reverse().map(x=>button('Runde '+L.roundNo(x)+' · '+esc(x.draft.purpose)+(x.flow?' · Fire motiver':' · Tidligere prøve'),()=>{f.trial=x.id;go(3)})).join('');
  const styles=W.styles().map(x=>button(esc(x.lab?.flow?.draft?.name||x.name||'Uten navn'),()=>W.useStyle(x),x===p()?'selected':'')).join('');
  return '<div class="desk lab flow"><div class="between desk-head"><h1>Stilverksted</h1><div class="row">'+
   button('Ny stil',()=>{W.startBlank();render()})+'</div></div>'+
   '<nav class="desk-nav" aria-label="Arbeidsflyt">'+steps.map((s,i)=>button((i+1)+' · '+s,()=>go(i),i===f.step?'here':'')).join('')+'</nav>'+
   '<div class="stack lab-content"><div class="between"><small>Utkast · '+esc(f.draft.name)+'　 Aktiv stil · '+esc(W.live()?.name||'Ingen')+'</small>'+
   fold('Stiler og historikk · '+(l.trials?.length||0)+' runder','<h3>Mine stiler</h3><div class="row">'+styles+'</div><h3>Prøver i denne stilen</h3>'+history+
    '<a href="#stil">Eldre stilutkast og prøver fra Stilbygger</a>')+'</div>'+
   [references,recipe,drawings,tune,approved][f.step](t)+'<p id="flow-status" role="status"></p>'+
   fold('Avanserte valg','<a href="#laboratorium">Figurark, enkeltmotiv, blindtest og tidligere forsøk</a><a href="#stil">Stilbyggerens detaljvalg, stilblanding og eldre arkiv</a>')+'</div></div>'
 }
 return {view}
})();
