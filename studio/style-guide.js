// Enkel bildestyrt arbeidsflyt. De gamle stilutkastene ligger separat i Workshop.
const StyleGuide=(()=>{
 const storage='legacy-blanding-1', W=Workshop, clone=x=>JSON.parse(JSON.stringify(x));
 const steps=['Inspirasjon','Stilblanding','Prøvetegning','Vurdering','Finsliping','Lagre stil'];
 const labels=['A','B'], create='https://www.midjourney.com/imagine';
 const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
 const numeric=(v,min,max)=>Math.min(max,Math.max(min,Math.round(Number(v)||0)));
 const validBalance=v=>Number.isInteger(v)&&v>=0&&v<=100&&v%10===0;
 const title=(c,q=g)=>c.name+(q.withClasses?' · '+c.job:'');
 function parseJob(s){
  const match=String(s||'').trim().match(/^https:\/\/(?:www\.)?midjourney\.com\/jobs\/([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\/?(?:\?([^#\s]*))?(?:#[^\s]*)?$/i);
  if(!match)return '';
  const query=(match[2]||'').split('&').filter(t=>/^index(?:=|$)/i.test(t));
  if(query.length>1||query.length&&!/^index=[0-3]$/i.test(query[0]))return '';
  return 'https://www.midjourney.com/jobs/'+match[1].toLowerCase()+'?index='+(query[0]?.slice(-1)||'0')
 }
 const defaults=()=>labels.map((l,i)=>({url:parseJob(D.local.explore?.[i]),name:D.local.examples?.[i]?.name||'Bilde '+l,key:D.local.examples?.[i]?'example:'+i:''}));
 function firstCards(){
  const group=W.newGroup(),i=group.findIndex(c=>c.pool===1);
  [group[0],group[i]]=[group[i],group[0]];
  const ranger=group.find(c=>c.job==='Ranger');
  if(ranger)ranger.job=group[0].job;
  group[0]={pool:1,race:'half_orc',job:'Ranger',name:'Halvork',
   subject:'An adult female half-orc, '+D.races.half_orc.head+', dark braided hair, calm confident expression.',
   background:group[0].background};
  return group
 }
 function fresh(){
  return {refs:defaults(),balance:50,sw:100,stylize:100,seed:'37219',ar:'3:4',withClasses:true,
   cards:firstCards(),step:0,selected:0,name:'Legacy · Blanding 1',rounds:[],focus:'',saved:[],note:D.local.blendGoal||'',feedback:'',advanced:false}
 }
 let g=readPref(storage),busy=false;
 if(!Array.isArray(g.refs)||g.refs.length!==2)g=fresh();
 function persist(){
  try{localStorage.setItem(storage,JSON.stringify(g));return true}
  catch{toast('Kunne ikke lagre i nettleseren. Ta vare på bildene og oppskriften.');return false}
 }
 function show(top=false){persist();if(page==='stil'){render();if(top)window.scrollTo(0,0)}}
 function advanced(on=true){g.advanced=on;show(true)}
 const example=r=>/^example:[01]$/.test(r.key)?D.local.examples?.[+r.key.slice(-1)]:null;
 const refSrc=r=>example(r)?.file||r.key&&cache[r.key]||'';
 const usable=r=>!!(parseJob(r.url)||refSrc(r));
 function weights(q){return [q.balance,100-q.balance]}
 const activeRefs=q=>q.refs.map((ref,i)=>({ref,i,w:weights(q)[i]})).filter(x=>x.w);
 const ready=q=>activeRefs(q).every(x=>usable(x.ref));
 function release(key){
  if(!key||[g,...g.rounds,...g.saved,W.live()].some(q=>q?.refs?.some(r=>r.key===key)))return;
  StyleFiles.remove(key)
 }
 function setRef(i,ref){
  if(i!==0&&i!==1)return false;
  const url=parseJob(ref.url),key=ref.key||'',other=g.refs[1-i];
  if((ref.url&&!url)||(url&&url===other.url)||(key&&(!refSrc(ref)||key===other.key)))return false;
  const old=g.refs[i].key;
  if(old!==key&&g.note===D.local.blendGoal)g.note='';
  g.refs[i]={url,key,name:String(ref.name||'').trim().slice(0,65)||'Bilde '+labels[i]};
  g.feedback='';show();release(old);return true
 }
 function setBalance(n){if(!validBalance(n))return false;g.balance=n;persist();return true}
 function choose(i){if(Number.isInteger(i)&&i>=0&&i<4){g.selected=i;show()}}
 function draw(onlyJobs=false){
  if(onlyJobs){
   const jobs=W.jobsFor(g.cards);
   g.cards.forEach((c,i)=>c.job=jobs[i])
  }else{g.cards=W.newGroup(g.cards);g.selected=0}
  show()
 }
 const config=['refs','balance','sw','stylize','seed','ar','cards','withClasses','note'];
 const recipe=q=>clone(Object.fromEntries(config.map(k=>[k,q[k]])));
 function template(q){
  return {mode:'blend',name:q.name,refs:clone(q.refs),balance:q.balance,sw:q.sw,stylize:q.stylize,
   required:[],optional:[],locked:[],ar:q.ar,board:'',description:q.note}
 }
 function prompts(q=g){
  const test={...q,art:{rules:[]},rule:-1,frame:'portrait',background:''};
  return q.cards.map((_,i)=>W.assemble(template(q),W.rowText(test,i),q.ar,{seed:q.seed}))
 }
 function addRound(){
  const data=recipe(g),prev=g.rounds.at(-1);
  let r=prev;
  if(!r||JSON.stringify(recipe(prev))!==JSON.stringify(data)){
   r={...data,id:id(),n:g.rounds.length+1,lines:prompts(),pics:[],feedback:'',selected:g.selected};
   g.rounds.push(r)
  }
  r.selected=g.selected;g.focus=r.id;persist();return r
 }
 const currentRound=()=>g.rounds.find(r=>r.id===g.focus);
 function restore(key){
  const r=g.rounds.find(x=>x.id===key);
  if(!r)return false;
  Object.assign(g,recipe(r),{focus:r.id,selected:r.selected,feedback:r.feedback||''});show();return true
 }
 function go(step){
  if(!Number.isInteger(step)||step<0||step>5)return;
  if(step>0&&!ready(g)){toast('Legg til en Explore-lenke eller bildefil for hvert bilde du vil bruke.');return}
  if(step===3&&g.step!==3&&(g.step!==4||!currentRound()))addRound();
  g.step=step;show(true)
 }
 function approve(){
  if(!ready(g)||!g.name.trim()){toast('Velg stilbilder og gi stilen et navn.');return false}
  const s=template(g),last=g.saved.at(-1);
  if(!last||JSON.stringify(template(last))!==JSON.stringify(s)){
   g.saved.push({...recipe(g),id:id(),name:g.name,selected:g.selected});
   if(!persist()){g.saved.pop();return false}
  }
  if(!W.useBlend(s))return false;
  show();toast('Stilen er lagret og i bruk i hele verkstedet.');return true
 }
 function review(r=currentRound()){
  if(!r)return [];
  const entries=r.pics.map((p,i)=>({url:refSrc(p),name:'Prøve '+(i+1)+' · '+title(r.cards[p.card],r)}));
  for(const {ref,i} of activeRefs(r))if(refSrc(ref))entries.push({url:refSrc(ref),name:'Referanse '+labels[i]});
  return entries
 }
 function apply(a){
  const r=currentRound();
  if(!r||!validBalance(a?.balance)||typeof a.feedback!=='string'||!a.feedback.trim()||a.feedback.length>1800||
   !Array.isArray(a.favorites)||!a.favorites.every(n=>Number.isInteger(n)&&n>0&&n<=r.pics.length))throw Error('Ugyldig vurdering');
  if(!ready({...r,balance:a.balance}))throw Error('Bilde mangler');
  r.pics.forEach((p,i)=>p.star=a.favorites.includes(i+1));
  r.feedback=a.feedback.trim();
  Object.assign(g,recipe(r),{feedback:r.feedback,balance:a.balance,selected:r.selected});
  g.step=4;show(true)
 }
 function briefText(q){
  return activeRefs(q).map(({ref,i,w})=>labels[i]+' · '+ref.name+' ('+w+' %)'+(ref.url?' '+ref.url:'')).join('\n')
 }
 function task(r){
  const missing=activeRefs(r).filter(x=>!refSrc(x.ref)).map(x=>labels[x.i]);
  return ['Vurder stilblandingen i Legacy. Bildene 1–'+r.pics.length+' er prøvetegninger. Referansene er merket A og B og skal aldri være favoritter.',
   missing.length?'Referanse '+missing.join(' og ')+' følger separat. Be om manglende bilder hvis du ikke ser dem.':'Referansebildene ligger sist på arket.',
   briefText(r),'Samlet stilvekt '+r.sw+'. '+(r.note?'Mitt mål er '+r.note:''),
   'Velg de beste eksemplene på en felles strek, skyggene under kinn og hake, materialer og lys. Se bort fra personlikhet. Foreslå én justering i blandingen, eller behold den. Balance er ønsket andel A i hele tiere fra 0 til 100, resten er B. Favorites er numre på prøver, eventuelt tom liste.',
   'Avslutt med JSON til stilbyggeren i dette formatet, med din egen konkrete vurdering på norsk.',
   JSON.stringify({balance:r.balance,feedback:'Kort begrunnelse og neste grep',favorites:[]})].join('\n')
 }
 const filePick=(name,role,index=0,many=false)=>'<label class="pick">'+icon('plus')+esc(name)+'<input type="file" data-guidefile="'+role+'" data-i="'+index+'" accept="image/png,image/jpeg,image/webp" '+(many?'multiple':'')+'></label>';
 const action=(name,f,style='')=>button(name,f,style);
 const mini=(name,f)=>action(name,f,'bare');
 const external=(url,s,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+s+'</a>';
 const openMJ=()=>external(create,'Åpne Midjourney','btn');
 const field=(name,k,val,extra='')=>'<label>'+esc(name)+'<input data-guide="'+k+'" value="'+esc(val)+'" '+extra+'></label>';
 const ratio=q=>'A '+q.balance+' % · B '+(100-q.balance)+' %';
 const names=q=>activeRefs(q).map(({ref,i,w})=>'<span>'+labels[i]+' · '+(ref.url?external(ref.url,esc(ref.name)):esc(ref.name))+' <b>'+w+' %</b></span>').join('');
 function activeBrief(q,edit=false){
  return '<div class="stack tight"><p>Velg stilbildene i <b>Styles</b> og still inn forholdet manuelt. '+(edit?'':'La Attachments stå tomt.')+'</p>'+
   '<div class="row">'+activeRefs(q).map(({ref,i,w})=>'<div class="row">'+(refSrc(ref)?tile(refSrc(ref),ref.name):'')+'<span>'+labels[i]+' · '+(ref.url?external(ref.url,esc(ref.name)):esc(ref.name))+' · '+w+' %'+(!usable(ref)?' · bildefil mangler':'')+'</span></div>').join('')+
   '</div><a class="small" href="#stil">Åpne stilbyggeren</a></div>'
 }
 function artCard(ref,i){
  const thumb=refSrc(ref),label='<span class="g-id">'+labels[i]+'</span>';
  if(thumb)return action('<img alt="'+esc(ref.name)+'" src="'+esc(thumb)+'">'+label+icon('expand'),()=>view(thumb,ref.name),'g-art g-photo');
  const cover=guideArt(i)+label;
  return ref.url?external(ref.url,cover,'g-art'):action(cover,()=>editRef(i),'g-art')
 }
 function editRef(i){
  const ref=g.refs[i];
  modal('Stilbilde '+labels[i],'<div class="stack"><label>Lenke fra Midjourney Explore<input type="url" id="g-url" value="'+esc(ref.url)+'" placeholder="https://www.midjourney.com/jobs/…"></label>'+
   '<label>Navn på bildet<input id="g-label" maxlength="65" value="'+esc(ref.name)+'"></label><p>Endrer du lenken, fjernes den lokale forhåndsvisningen fra dette kortet.</p>'+
   action('Bruk bildet',()=>{
    const url=val('g-url'),key=parseJob(url)===ref.url?ref.key:'';
    if((!url&&!key)||!setRef(i,{url,key,name:val('g-label')})){
     $('#g-error').textContent='Bruk en egen Midjourney-lenke til hvert bilde. Kopier hele adressen med /jobs/ fra Explore.';return
    }
    $('dialog').close()
   },'primary')+'<p id="g-error" role="alert"></p></div>')
 }
 function card(ref,i){
  const info=example(ref);
  return '<article class="g-card">'+artCard(ref,i)+'<div class="g-meta">'+
   '<div class="between"><h3>'+esc(ref.name)+'</h3>'+
   (ref.url?external(ref.url,'Åpne i Explore','g-link'):'')+'</div>'+
   '<p>'+(info?esc(info.detail):refSrc(ref)?'Vis bildet i full størrelse ved å trykke på det.':ref.url?'Lenke til Explore. Legg ved bildet for å få det med på vurderingsarket.':'Velg en bildefil eller legg inn lenken fra Explore.')+'</p>'+
   (info?'<details><summary>Bytt bilde</summary><div class="row">':'<div class="row">')+
   filePick(refSrc(ref)?'Velg annen fil':'Velg bildefil','ref',i)+mini(ref.url?'Endre lenke':'Legg inn lenke',()=>editRef(i))+
   (ref.key&&!info?mini('Fjern fil',()=>setRef(i,{...ref,key:''})):maybeDownload(ref))+
   '</div>'+(info?'</details>':'')+'</div></article>'
 }
 function maybeDownload(r){
  return refSrc(r)?mini('Last ned original',()=>saveRef(refSrc(r),r.name)):''
 }
 function heading(h,p){return '<div class="g-heading"><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></div>'}
 function start(){
  const hasBoth=g.refs.every(usable),originals=D.local.examples&&g.refs.every(example);
  return heading(hasBoth?'Dine to stilbilder':'Velg to stilbilder',originals?'Begge bildene er klare. Trykk på et bilde for å studere streken, eller gå rett til blandingen.':
   hasBoth?'Du kan bytte bilder her eller gå videre med paret du har valgt.':'Bruk bildefiler eller lenker fra Midjourney Explore. Bildene blir i nettleseren.')+
   '<div class="g-pair">'+g.refs.map(card).join('')+'</div>'+
   '<div class="between g-hint"><details class="g-more"><summary>Hva vil du ta med videre?</summary><label>Mål for vurderingen<textarea rows="3" data-guide="note" maxlength="700" placeholder="For eksempel streken fra A og lyset fra B.">'+esc(g.note)+'</textarea></label></details>'+
   (D.local.explore&&!originals?mini('Hent originalparet',()=>{if(confirm('Gjenopprette begge originalene i dette utkastet?')){g.refs=defaults();g.balance=50;g.feedback='';g.note=D.local.blendGoal||'';show()}}):'')+'</div>'
 }
 function balancePanel(){
  return '<div class="g-blend"><div class="g-pair">'+g.refs.map((r,i)=>'<div class="g-card">'+artCard(r,i)+
   '<div class="between g-meta"><strong>'+esc(r.name)+'</strong><output class="gold" id="g-val'+i+'">'+weights(g)[i]+' %</output></div></div>').join('')+'</div>'+
   '<div class="g-slider"><label for="g-mix">Fordeling mellom stilene</label>'+
   '<input id="g-mix" data-guide="mix" type="range" min="0" max="100" step="10" value="'+(100-g.balance)+'" aria-valuetext="'+ratio(g)+'">'+
   '<div class="between"><span>Mer A</span>'+mini('Lik vekt',()=>{setBalance(50);show()})+'<span>Mer B</span></div></div></div>'
 }
 function mix(){
  return heading('Hvor mye av hver stil?', 'Start med lik vekt. Flytt bryteren mot bildet du vil se mer av.')+balancePanel()+
   '<p class="g-explain">Du stiller inn det samme forholdet under <b>Styles</b> i Midjourney. Prosentene viser ønsket vekt. Resultatet ser du etter prøvetegningen.</p>'
 }
 const advancedFields=()=>'<details class="g-more"><summary>Avansert · innstillinger for prøven</summary><div class="g-fields">'+
  '<label>Bildeformat<select data-guide="ar">'+options({'3:4':'3:4 · Portrett','2:3':'2:3 · Stående','1:1':'1:1 · Kvadrat','16:9':'16:9 · Bredt'},g.ar)+'</select></label>'+
  field('Samlet stilvekt','sw',g.sw,'type="number" min="0" max="1000"')+field('Stylize','stylize',g.stylize,'type="number" min="0" max="1000"')+
  field('Seed','seed',g.seed,'inputmode="numeric" placeholder="Tilfeldig"')+
  '</div><small>Stilvekten styrer styrken på hele blandingen. Utsnitt og seed gjelder bare prøvetegningene.</small></details>';
 function mjGuide(q){
  const refs=activeRefs(q),linked=refs.some(x=>x.ref.url),local=refs.some(x=>!x.ref.url);
  return '<section class="g-instruct stack tight"><h3>I Midjourney</h3><ol>'+
   (refs.some(x=>x.ref.url)?'<li>Trykk på hjertet i Explore for '+refs.filter(x=>x.ref.url).map(({ref,i})=>external(ref.url,'bilde '+labels[i])).join(' og ')+'.</li>':'')+
   '<li>Åpne <b>Create</b>. Under <b>Styles</b> velger du '+[linked&&'<b>Liked images</b>',local&&'<b>Uploads</b>'].filter(Boolean).join(' og ')+
   '. Bruk bare '+(refs.length===2?'disse to bildene':'dette bildet')+'.</li>'+
   '<li>Still inn '+(refs.length===2?(q.balance===50?'like mye av hvert bilde':'mer av '+(q.balance>50?'A':'B')+' med bryterne ved bildene'):'bare '+labels[refs[0].i])+
   '. Lim inn prompten og kjør én gang.</li></ol><div class="g-names">'+names(q)+'</div>'+
   '<details '+(local?'open':'')+'><summary>'+(local?'Hent stilbilder':'Mangler bildet i Liked images?')+'</summary><p>Lagre bildet her og legg det inn via <b>Styles · Uploads</b>. La Attachments stå tomt og slå av Personalization.</p>'+
   '<div class="row">'+refs.filter(x=>refSrc(x.ref)).map(({ref,i})=>mini('Last ned '+labels[i],()=>saveRef(refSrc(ref),ref.name))).join('')+'</div></details>'+openMJ()+'</section>'
 }
 function trial(){
  return heading('Prøv stilen på én figur','Start med det første portrettet. De tre andre er klare når du vil se om streken holder.')+
   '<div class="g-split"><section class="stack"><div class="g-tabs">'+g.cards.map((c,i)=>action(esc(title(c)),()=>choose(i),i===g.selected?'g-current':'')).join('')+'</div>'+
   '<div class="panel stack"><div class="between"><h3>'+esc(title(g.cards[g.selected]))+'</h3><span class="kicker">Midjourney V9</span></div>'+
   '<pre id="g-line">'+esc(prompts()[g.selected])+'</pre>'+
   action(icon('copy')+' Kopier prompt',()=>copy(addRound().lines[g.selected]),'primary')+'</div>'+
   '<details class="g-more"><summary>Velg andre figurer eller klasser</summary><div class="row"><label class="check"><input type="checkbox" data-guide="classes" '+(g.withClasses?'checked':'')+'>Tilfeldige klasser</label>'+
   (g.withClasses?action('Bytt klasser',()=>{addRound();draw(true)}):'')+action('Trekk fire nye',()=>{addRound();draw()})+'</div></details>'+advancedFields()+
   '</section>'+mjGuide(g)+'</div>'
 }
 function results(r,editable=true){
  return '<div class="g-results">'+r.pics.map((pic,i)=>'<figure class="g-result">'+(refSrc(pic)?
   action('<img alt="Prøve '+(i+1)+'" src="'+esc(refSrc(pic))+'">'+icon('expand'),()=>view(refSrc(pic),pic.name),'g-thumb'):'<p>Fil mangler i nettleseren</p>')+
   '<figcaption>Prøve '+(i+1)+(editable?action(pic.star?'♥ Valgt':'♡ Velg',()=>{pic.star=!pic.star;show()},'bare'):(pic.star?' ♥':''))+'</figcaption>'+
   (editable?mini('Fjern',()=>{if(confirm('Fjerne prøve '+(i+1)+' fra runden?')){r.pics.splice(i,1);r.feedback='';g.feedback='';show();StyleFiles.remove(pic.key)}}):'')+'</figure>').join('')+'</div>'
 }
 function importReview(r){
  modal('Svar fra chatten','<div class="stack"><p>Lim inn svaret med kodeblokken. Jeg henter ut anbefalt blanding og favoritter.</p>'+
   '<textarea rows="7" aria-label="Vurdering fra chatten" id="g-reply"></textarea><p id="g-error" role="alert"></p>'+
   action('Bruk vurderingen',()=>{
    const s=val('g-reply');
    try{
     if(r!==currentRound())throw Error();
     apply(JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1)));$('dialog').close()
    }catch{$('#g-error').textContent='Sjekk at svaret har balance, feedback og favorites for akkurat denne runden. Bruk hele tiere fra 0 til 100.'}
   },'primary')+'</div>')
 }
 function assessment(){
  const r=currentRound();
  if(!r)return heading('Ingen prøve ennå','Gå til Prøvetegning for å kopiere første prompt.');
  const both=activeRefs(r).every(({ref})=>refSrc(ref));
  return heading('Se hvilke bilder som treffer','Legg inn resultatene fra Midjourney. Jeg kan vurdere streken for deg i chatten.')+
   '<div class="g-split"><section class="stack"><div class="panel stack"><div class="between"><h3>Runde '+r.n+'</h3><span class="gold">'+ratio(r)+'</span></div>'+
   '<label>Motiv for nye bilder<select data-guide="which">'+options(Object.fromEntries(r.cards.map((c,i)=>[i,title(c,r)])),String(r.selected))+'</select></label>'+
   filePick('Legg til resultater','result',r.selected,true)+
   (r.pics.length?results(r):'<p>Velg ett eller flere enkeltbilder i PNG, JPG eller WebP.</p>')+'</div>'+
   (r.feedback?'<p class="tips">'+esc(r.feedback)+'</p>':'')+'</section>'+
   '<section class="g-instruct stack"><h3>Få min vurdering</h3>'+
   '<p>Last ned arket og legg det ved her i chatten sammen med oppdraget. '+(both?'Stilbildene følger med.':'Legg ved referansene som mangler på arket.')+'</p>'+
   (r.pics.length?action(icon('save')+' Last ned bildeark',()=>StyleFiles.review(review(r),'Legacy-runde-'+r.n),'primary')+
    action(icon('copy')+' Kopier oppdrag',()=>copy(task(r)))+action('Lim inn vurdering',()=>importReview(r)):'<p>Når du legger til bilder, kan du hente et nummerert ark.</p>')+
   '<small>Du bestemmer hva du sender. Ingenting deles automatisk.</small></section></div>'
 }
 function refine(){
  const r=currentRound();
  return heading('Juster én ting om gangen','Behold de samme figurene mens du justerer blandingen. Kjør den samme prompten på nytt.')+
   (g.feedback?'<p class="tips">'+esc(g.feedback)+'</p>':'')+
   '<div class="g-split"><section>'+balancePanel()+'</section><section class="g-instruct stack"><h3>Forrige prøve</h3>'+
   (r?'<p>Runde '+r.n+' · '+ratio(r)+'</p>'+(r.pics.length?results(r,false):'<p>Ingen resultater i denne runden ennå.</p>')+
    mini('Hent tilbake denne blandingen',()=>restore(r.id)):'<p>Du har ikke lagret noen runder ennå.</p>')+
   action('Prøv samme motiv igjen',()=>go(2),'primary')+'</section></div>'
 }
 function finalStep(){
  const active=JSON.stringify(W.live())===JSON.stringify(template(g));
  return heading('Gi stilen et navn','Når du godkjenner blandingen, blir den tilgjengelig i raseatlaset, karakterbiblioteket, arsenalet og scener.')+
   '<div class="g-split"><section class="panel stack">'+field('Stilnavn','name',g.name,'maxlength="65"')+
   '<div class="g-summary">'+g.refs.map((r,i)=>'<div class="row">'+(refSrc(r)?tile(refSrc(r),r.name):'')+
   '<div class="grow"><b>'+labels[i]+' · '+esc(r.name)+'</b><p>'+weights(g)[i]+' %</p></div></div>').join('')+'</div>'+
   (g.note?'<p>'+esc(g.note)+'</p>':'')+
   action(active?'Lagret og i bruk':'Godkjenn og bruk stilen',approve,'primary g-approve')+
   (active?'<p>Stilen er aktiv. '+['atlas','figur','utstyr','scene'].map(k=>'<a href="#'+k+'">'+esc(namesOfTools(k))+'</a>').join(' · ')+'</p>':'')+
   mini('Kopier oppskriften',()=>copy(g.name+'\n'+briefText(g)+'\nStyle weight '+g.sw+' · Stylize '+g.stylize+'\n'+g.note))+'</section>'+
   '<section class="g-instruct stack"><h3>Videre bruk</h3><p>Verkstedet husker blandingen i denne nettleseren. Du velger de samme bildene og vektene under Styles når du lager nye bilder i Midjourney.</p>'+
   (savedUI()||'<p>Lagrede blandinger vises her.</p>')+
   (W.live()?mini('Gå tilbake til S1',()=>{if(W.useBlend(null))show()}):'')+'</section></div>'
 }
 const namesOfTools=k=>({atlas:'Raseatlas',figur:'Karakterer',utstyr:'Arsenal',scene:'Scener'})[k];
 function savedUI(){
  if(!g.saved.length)return '';
  return '<details class="g-more"><summary>Lagrede stiler · '+g.saved.length+'</summary><div class="stack tight">'+[...g.saved].reverse().map(s=>
   '<div class="between"><span>'+esc(s.name)+' · '+ratio(s)+'</span>'+mini('Åpne',()=>{
    Object.assign(g,recipe(s),{selected:s.selected,name:s.name,feedback:'',focus:'',step:1});show(true)
   })+'</div>').join('')+'</div></details>'
 }
 function history(){
  if(!g.rounds.length)return '';
  return '<details class="g-more"><summary>Tidligere runder · '+g.rounds.length+'</summary><div class="stack tight">'+[...g.rounds].reverse().map(r=>
   '<div class="between"><span>Runde '+r.n+' · '+ratio(r)+' · '+r.pics.length+' bilder</span><div class="row">'+
   mini('Vis bilder',()=>{if(restore(r.id)){g.step=3;show(true)}})+mini('Gjenbruk',()=>{if(restore(r.id))go(2)})+'</div></div>').join('')+'</div></details>'
 }
 function pageHTML(){
  if(g.advanced)return '<div class="g-return between">'+action('Enkel stilbygger',()=>advanced(false))+'<span>Avansert har egne stilutkast og tidligere runder.</span></div>'+W.pageHTML();
  const next=['Bland stilene','Lag prøvetegning','Vurder resultatene','Finjuster blandingen','Lagre stil'];
  return '<div class="guide"><div class="between g-head"><h1>Stilbygger</h1><div class="row">'+
   (W.live()?'<span class="g-live">'+esc(W.live().name)+' i bruk</span>':'')+
   action('Avansert',()=>advanced(true))+'</div></div>'+
   '<nav class="g-steps" aria-label="Trinn i stilbyggeren">'+steps.map((s,i)=>action('<span>'+(i+1)+'</span>'+s,()=>go(i),i===g.step?'g-on':i<g.step?'g-done':'')).join('')+
   '</nav><div class="g-body">'+[start,mix,trial,assessment,refine,finalStep][g.step]()+
   '<div class="between g-bottom">'+(g.step?action('Tilbake',()=>go(g.step-1)):'<span class="small">Trinn 1 av 6</span>')+
   (g.step<5?action(next[g.step],()=>go(g.step+1),g.step===4?'':'primary'):mini('Start en ny blanding',()=>{
    if(!confirm('Lage et nytt utkast? Lagrede blandinger og tidligere runder beholdes.'))return;
    const {rounds,saved}=g;g={...fresh(),rounds,saved,name:'Legacy · Blanding '+(saved.length+1)};show(true)
   }))+'</div><div class="g-lower">'+history()+(g.step!==5?savedUI():'')+'</div></div></div>'
 }
 document.addEventListener('input',e=>{
  const el=e.target,k=el.dataset?.guide;if(!k)return;
  if(k==='mix'){
   setBalance(100-Number(el.value));el.setAttribute('aria-valuetext',ratio(g));
   weights(g).forEach((w,i)=>$('#g-val'+i).textContent=w+' %')
  }
  if(k==='note'||k==='name'){g[k]=el.value.slice(0,k==='name'?65:700);if(k==='name')$('.g-approve').textContent='Godkjenn og bruk stilen'}
  if(['seed','sw','stylize'].includes(k)){
   g[k]=k==='seed'?(el.value.trim()===''?'':String(numeric(el.value,0,4294967295))):numeric(el.value,0,1000);
   $('#g-line').textContent=prompts()[g.selected]
  }
  persist()
 });
 document.addEventListener('change',async e=>{
  const el=e.target,k=el.dataset?.guide,role=el.dataset?.guidefile;
  if(k==='ar'){g.ar=el.value;$('#g-line').textContent=prompts()[g.selected];persist()}
  if(k==='classes'){addRound();g.withClasses=el.checked;show()}
  if(k==='which'){currentRound().selected=g.selected=+el.value;persist()}
  if(['seed','sw','stylize'].includes(k))el.value=g[k];
  if(!role||!el.files?.length)return;
  if(busy)return toast('Vent på forrige bilde.');
  const r=currentRound(),i=role==='result'?r?.selected:+el.dataset.i,target=g;
  busy=true;
  try{
   const added=await StyleFiles.add(el.files);
   if(!added.length)return;
   if(role==='ref'){
    const old=target.refs[i],isNew=!!old.key;
    if(g===target)setRef(i,{...old,key:added[0].key,url:isNew?'':old.url,name:added[0].name});
    else StyleFiles.remove(added[0].key)
   }else if(r){
    for(const photo of added)r.pics.push({...photo,card:i,star:false});
    r.feedback='';if(currentRound()===r)g.feedback='';show()
   }
  }finally{busy=false;el.value=''}
 });
 return {pageHTML,current:()=>g,prompts,go,draw,setBalance,addRound,review,apply,approve,restore,parseJob,setRef,choose,advanced,activeBrief}
})();
