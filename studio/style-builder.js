// Data for each style stays in the current browser. No connection to a Midjourney account.
const Workshop=(()=>{
 const storage='legacy-verksted-stiler-1',uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
 const num=n=>String(n).padStart(2,'0'),clone=x=>JSON.parse(JSON.stringify(x)),strip=StyleEngine.promptText;
 const list=t=>[...new Set(t.split(/\n|;/).map(strip).filter(Boolean))];
 const validCode=x=>/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(x);
 // Stil-ID er tekst. Den kan være større enn det som får plass i et 32-bits heltall.
 const validSref=x=>typeof x==='string'&&/^\d+$/.test(x);
 const parseSref=x=>String(x).trim().replace(/^--sref\s+/i,'');
 const srefOf=s=>s.mode==='board'||s.mode==='blend'?'':s.sref??'';
 const srefHint='Lim inn én tallkode, med eller uten --sref. Koden følger prompten. Velg den bare én gang i Midjourney.';
 const srefError='Stilkoden må være ett tall. Fjern andre parametere eller la feltet stå tomt.';
 const names=['Stilidé','Stilord og regler','Fire motiver','Moodboard'];
 const introText=['Beskriv uttrykket og samle inspirasjon.','Juster uttrykket før du prøver det på ulike motiver.','Behold stilordene og varier motivet.','Velg bilder med felles strek på tvers av ulike motiver.'];
 const modes={text:'Uten stilbilder',refs:'Med stilbilder',board:'Moodboard'};
 const formats={'1:1':'1:1 · Kvadrat','3:4':'3:4 · Stående','2:3':'2:3 · Portrett','3:2':'3:2 · Liggende','16:9':'16:9 · Scene'};
 const frame={portrait:'Portrait from the chest up, three-quarter angle, relaxed expression.',body:'Full-length figure, both feet visible, clear silhouette.',free:''};
 const modesOfTrial={illustration:'Illustrasjon',random:'Karakterer',settings:'Scener',custom:'Egendefinert'};
 const presets={...modesOfTrial,heroes:'Kjente karakterer',items:'Fire gjenstander',mix:'Blandet prøve'};
 const layered=k=>k==='illustration'||k==='settings';
 const trialFormats=q=>q.preset==='illustration'?{auto:'Tilpass hvert motiv',...formats}:formats;
 const aspectFor=(q,i)=>q.ar==='auto'?(['3:4','3:2','16:9','16:9'][i]||'3:2'):q.ar;
 const ferry=['Fergestedet',S.tests.ferry[2],''];
 const items=[['Revelåsen',S.tests.lock[2],''],['Flasken','A single angular sea-green glass flask in a knotted leather sleeve.','Dark wood, cool reflected light.'],['Reisekappen','A heavy wool travelling cloak on a wooden peg. Frayed red hem, hammered bronze clasp.','Worn plaster wall in pale daylight.'],['Kompasset','An open brass compass, precise needle, chipped enamel dial.','A single pool of amber sunlight on a navy cloth.']];
 const scenery=['Pale linen behind the sitter, soft side light.','Cool window light against a warm grey wall.','A shaded doorway with the suggestion of sunlit stone.','Quiet dark background, narrow rim light.'];
 function hero(id,i){
  const c=character(id);
  return {name:c.name,id,subject:c.identity,background:scenery[i]}
 }
 // Bare grunnrasene i PHB 2024 til nye trekk. Atlaset og historikken er ufiltrert.
 const pools=[
  ['human','elf','aasimar'],
  ['dwarf','gnome','halfling'],
  ['dragonborn','tiefling'],
  ['goliath','orc']
 ];
 const drawHint='Nye trekninger bruker bare de 10 grunnrasene i PHB 2024.';
 // Klassekjennetegnene må synes også når bildet slutter ved brystet.
 const jobs={
  Barbarian:'a rough hide mantle held by a carved bone toggle',
  Bard:'a slashed velvet doublet with a small lyre brooch',
  Cleric:'a linen stole over chain mail, a bronze sun medallion at the collar',
  Druid:'a woven rush mantle pinned with an oak leaf clasp',
  Fighter:'a dented steel shoulder plate over a quilted gambeson',
  Monk:'a wrapped linen robe with a simple knotted cord across the chest',
  Paladin:'polished plate armor with a small shield emblem embossed on the gorget',
  Ranger:'a weathered wool cloak, hood down, a leather strap with a leaf-shaped buckle',
  Rogue:'a dark fitted leather jerkin with a row of discreet metal clasps',
  Sorcerer:'a silk collar traced with branching embroidery and a small raw crystal clasp',
  Warlock:'a layered dark mantle with a tarnished crescent clasp',
  Wizard:'a star-embroidered robe with an astrolabe brooch'
 };
 const choose=arr=>arr[Math.floor(Math.random()*arr.length)];
 function sample(source,n){
  const bag=source.slice();
  return Array.from({length:n},()=>bag.splice(Math.floor(Math.random()*bag.length),1)[0])
 }
 const jobsFor=cards=>sample(Object.keys(jobs).filter(j=>!cards.some(c=>c.job===j)),4);
 function newGroup(previous=[]){
  const classes=jobsFor(previous);
  const ages=sample(['young adult','middle-aged adult','older adult','mature adult'],4);
  const people=sample(['male','female','male','female'],4);
  const expression=sample(['a curious sidelong glance','a quiet, steady gaze','a thoughtful gaze','a slight tilt of the head','an amused look','a watchful expression','a calm, direct gaze'],4);
  const available=pools.map(group=>group.filter(k=>!previous.some(c=>c.race===k)));
  const picks=available.map(group=>group.length?choose(group):null);
  // En eldre trekning kan ha brukt hele en av de nye gruppene, f.eks. både ork og goliath.
  const reserve=available.flat().filter(k=>!picks.includes(k));
  return sample([0,1,2,3],4).map((pool,i)=>{
   const race=picks[pool]??reserve.splice(Math.floor(Math.random()*reserve.length),1)[0];
   const r=D.races[race],name=r.name.split(' / ')[0].replace(' (humanoidform)','');
   const who='one '+ages[i]+' '+people[i]+' '+r.en;
   const subject=cap(who)+', '+r.head+', '+expression[i]+'. Keep the complete head silhouette visible and unobstructed.';
   return {race,pool,job:classes[i],name,subject,background:'',who}
  })
 }
 function draw(classesOnly=false){
  if(p.preset!=='random'&&!layered(p.preset))return;
  if(classesOnly&&(!p.withClasses||!p.cards.some(c=>c.job)))return;
  snapshot(classesOnly?'Før klassebytte':'Før nytt uttrekk',false);
  if(classesOnly){
   const next=jobsFor(p.cards);
   p.cards.forEach((c,i)=>{if(c.job)c.job=next[i]})
  }else p.cards=setOf(p.preset,p.cards);
  show()
 }
 function setOf(k,previous=[]){
  if(layered(k))return StyleMotifs.draw(k,newGroup(previous),previous);
  if(k==='random')return newGroup(previous);
  if(k==='heroes')return ['ashendir','magna','thaldric','aeryn'].map(hero);
  const from=([name,subject,background])=>({name,subject,background});
  if(k==='mix')return [...newGroup().slice(0,2),from(ferry),from(items[0])];
  if(k==='items')return items.map(from);
  return scenery.map((_,i)=>({name:'Motiv '+(i+1),subject:'',background:''}))
 }
 // Behold også håndskrevne kort når man bytter mellom prøvemodusene.
 function switchSeries(k){
  if(!Object.hasOwn(presets,k)||k===p.preset)return;
  if(p.cards.length){
   snapshot('Før ny motivserie',false);
   (p.series??={})[p.preset]=clone({cards:p.cards,frame:p.frame,ar:p.ar,background:p.background,withClasses:p.withClasses})
  }
  p.preset=k;p.rule=-1;
  const saved=p.series?.[k];
  if(saved){Object.assign(p,saved);delete p.series[k];return}
  p.cards=setOf(k);p.frame=['random','heroes'].includes(k)?'portrait':'free';
  p.ar=k==='illustration'?'auto':k==='settings'?'16:9':'1:1';p.background='';
 }
 function fresh(){
  return {id:uid(),name:'',goal:'',form:{free:true,medium:'',axes:[],keywords:[],unmatched:[]},
   art:{description:'',required:[],optional:[],rules:[]},showAnchors:false,optional:[],rule:-1,
   preset:'illustration',withClasses:true,cards:[],frame:'free',background:'',ar:'auto',stylize:100,sw:100,seed:'',
   mode:'text',board:'',sref:'',locked:[],pics:[],rounds:[],memo:'',stage:0}
 }
 // I første utgave havnet tolkningsrester også i de faste stilordene.
 // Begrens reparasjonen til disse ordene. Behold motivene og originalhistorikken.
 function repairDraft(q){
  const form=q.form;
  if(!form?.free||form.ideaVersion||q.fromChat||!form.unmatched?.length)return;
  const old=new Set(form.unmatched.filter(x=>form.keywords.includes(x)&&strip(x)!==x));
  if(!old.size)return;
  const replacements=new Map([...old].map(x=>[x,StyleEngine.compile(StyleEngine.fromIdea(x)).required]));
  const repair=words=>[...new Set(words.flatMap(x=>replacements.get(x)??[x]))];
  form.keywords=repair(form.keywords);
  q.art.required=repair(q.art.required);
  form.unmatched=form.unmatched.filter(x=>!old.has(x)||(!replacements.get(x).length&&strip(x)));
  form.ideaVersion=2
 }
 // Behold redigerte motiver, tidligere runder, bilder og aktiv stil ved oppgradering.
 function upgrade(q){
  repairDraft(q);
  q.sref??='';
  if(q.preset==='random'&&!q.cards.length&&!q.rounds.length&&!q.pics.length&&!q.name&&!q.goal&&!q.art.required.length&&q.stage===0&&q.frame==='portrait'&&q.ar==='1:1'&&!q.background&&q.rule===-1)
   Object.assign(q,{preset:'illustration',frame:'free',ar:'auto'});
  if(typeof q.withClasses==='boolean')return;
  const defaults=setOf('heroes');
  if(q.preset==='heroes'&&!q.rounds.length&&!q.pics.some(x=>x.role==='result')&&!q.background&&q.frame==='portrait'&&q.rule===-1&&
     q.cards.length===4&&q.cards.every((c,i)=>Object.keys(defaults[i]).every(k=>c[k]===defaults[i][k]))){
   q.preset='random';q.cards=newGroup()
  }
  q.withClasses=true
 }
 let state=readPref(storage);
 if(!state?.styles?.length)state={styles:[fresh()],id:null,live:null,openEdition:1};
 const current=()=>state.styles.find(p=>p.id===state.id)||state.styles[0];
 state.styles.forEach(upgrade);
 let p=current(),filter='all',roundFilter='',compareId='',expanded=false,busy=false;
 persist();
 function persist(){
  state.id=p.id;
  try{localStorage.setItem(storage,JSON.stringify(state));return true}
  catch{toast('Nettleseren kunne ikke lagre. Ta vare på stilteksten før du lukker siden.');return false}
 }
 function enterDesk(){
  // Ved første åpning etter oppgradering får den gamle økten ligge urørt i Mine stiler.
  if(!state.openEdition){
   state.openEdition=1;p=fresh();state.styles.push(p);persist()
  }
  if(p.stage===2&&!p.cards.length){p.cards=setOf(p.preset);persist()}
 }
 function show(stage=p.stage,top=false){
  const open=!top&&stage===p.stage?Array.from(document.querySelectorAll?.('.desk-fold[open]')||[],x=>x.firstElementChild.textContent):[];
  if(stage===2&&!p.cards.length)p.cards=setOf(p.preset);
  p.stage=stage;persist();render();
  if(open.length)for(const d of document.querySelectorAll('.desk-fold'))if(open.includes(d.firstElementChild.textContent))d.open=true;
  if(top)window.scrollTo(0,0)
 }
 function useStyle(s){p=s;filter='all';roundFilter=compareId='';expanded=false;show(p.stage,true)}
 const go=i=>show(i,true);
 // Åpne et eget utkast uten å endre forrige stil eller aktiv oppskrift.
 function project(key,make){
  let q=state.styles.find(s=>s.projectKey===key);
  if(!q){
   q=Object.assign(fresh(),make(),{projectKey:key});
   state.styles.push(q)
  }
  state.openEdition=1;p=q;filter='all';roundFilter=compareId='';expanded=false;persist();return p
 }
 function addStyle(copy=false){
  if(copy){
   const q=clone(p);q.id=uid();delete q.projectKey;q.name+=' · Kopi';q.stage=1;state.styles.push(q);useStyle(q)
  }else{const q=fresh();state.styles.push(q);useStyle(q)}
 }
 // Originalordene forblir urørt når paletten slås av og på.
 function effectiveArt(q,optional=q.art.optional){
  const art={...q.art,optional};
  if(!q.wide)return art;
  const result=StyleEngine.wideArt(art,q.palette?.words?.[0]);
  // Bytt bare beskrivelsen vi selv har laget. Ta vare på frie notater.
  if(q.vision?.rows?.length){
   const {rows,goal,choices}=q.vision;
   if(art.description===StyleVision.suggest(rows,goal,choices).art.description)
    result.description=StyleVision.suggest(rows,goal,choices,true).art.description
  }
  return result
 }
 function exportStyle(name=p.name){
  return {name,...effectiveArt(p),...(p.wide?{wide:true}:{}),mode:p.mode,board:p.board,sref:srefOf(p),
   ...(p.mode==='refs'?{locked:p.locked.slice()}:{}),stylize:p.stylize,sw:p.sw}
 }
 function tpl(q=p){
  const art=effectiveArt(q,q.optional.filter(t=>q.art.optional.includes(t)));
  return clone({id:q.id,name:q.name,description:art.description,required:art.required,optional:art.optional,
   ar:q.ar,mode:q.mode,board:q.mode==='board'?q.board:'',locked:q.mode==='refs'?q.locked:[],sw:q.sw,stylize:q.stylize,
   ...(srefOf(q)!==''?{sref:srefOf(q)}:{})})
 }
 const tags=s=>[...new Set([...s.required,...s.optional].map(strip).filter(Boolean))].join(', ');
 const live=()=>state.live;
 const pathFor=k=>k.startsWith('anchor:')?D.anchors[k.slice(7)]:null;
 const example=k=>/^example:\d+$/.test(k)?D.local.examples?.[Number(k.slice(8))]:null;
 const urlFor=k=>example(k)?.file||(pathFor(k)?img(pathFor(k)):cache[k]||'');
 const titleFor=k=>k.startsWith('anchor:')?(refNames[S.refs.indexOf(k.slice(7))]||'Stilbilde'):(p.pics.find(x=>x.key===k)?.name||example(k)?.name||'Eget bilde');
 const canDiscord=s=>s.mode!=='blend'&&s.locked.every(k=>!!pathFor(k));
 function reason(s){
  if(srefOf(s)!==''&&!validSref(srefOf(s)))return srefError;
  if(!tags(s)&&s.mode==='text'&&!srefOf(s))return 'Skriv et stilord, legg inn en stilkode eller velg et stilbilde.';
  if(s.mode==='board'&&!validCode(s.board))return 'Legg inn en gyldig moodboardkode eller velg «Uten stilbilder».';
  if(s.mode==='refs'&&!s.locked.length)return 'Velg minst ett stilbilde, eller velg «Uten stilbilder».';
  return ''
 }
 function assemble(s,subject,ar,{edit=false,hd=false,thinking=false,channel='web',seed='',ruleIndex}={}){
  if(s.rules&&ruleIndex!==undefined&&s.rules[ruleIndex]){
   const r=s.rules[ruleIndex];
   subject=[subject,r.text].filter(Boolean).join('. ');
   s={...s,optional:[...s.optional,...r.optional]}
  }
  if(s.mode==='blend')return strip(subject)+'. --ar '+ar+' --v 9 --'+(hd&&!edit?'hd':'sd')+
    ' --sw '+s.sw+(s.stylize!==100?' --stylize '+s.stylize:'')+(seed!==''?' --seed '+seed:'')+(thinking&&!edit?' --thinking':'');
  const b=validCode(s.board||''), refs=s.mode==='refs'&&s.locked.length>0;
  const code=srefOf(s);
  if(code!==''&&!validSref(code))return '';
  const sources=refs&&channel==='discord'&&!edit&&canDiscord(s)?s.locked.map(k=>raw+pathFor(k)):[];
  if(code)sources.push(code);
  const links=sources.length?' --sref '+sources.join(' '):'';
  return strip(subject)+'.'+(tags(s)?' '+tags(s):'')+' --ar '+ar+' --v 9 --'+(hd&&!edit?'hd':'sd')+' --stylize '+s.stylize+
   ((refs||code)&&(!b||refs)?' --sw '+s.sw:'')+links+(seed!==''?' --seed '+seed:'')+(b?' --p '+s.board:'')+(thinking&&!edit?' --thinking':'')
 }
 function paletteControl(wide,proposal=false){
  return '<div class="wide-colors"><label class="check"><input type="checkbox" data-wf="'+(proposal?'proposalWide':'wide')+'" '+(wide?'checked':'')+'>Bredere fargepalett</label>'+
   '<small>'+(wide?'Motiv, materialer og lys avgjør hvilke varme og kjølige farger som møtes.':'Varier fargene på tvers av materialer uten å øke metningen.')+'</small></div>'
 }
 function rowText(q,i){
  const c=q.cards[i],rule=q.art.rules[q.rule];
  if(!c||!strip(c.subject))return '';
  const anatomy=c.race&&(!rule?q.frame==='body':/full[- ](?:length|body)|head to toe/i.test(rule.text))?cap(D.races[c.race].body):'';
  const outfit=c.job?(q.withClasses?c.job+' wearing '+jobs[c.job]:c.kind?'':'A plain, unadorned linen tunic'):'';
  let shot=rule?rule.text:frame[q.frame];
  if(c.race){
   if(!rule&&q.frame==='portrait')shot='Chest-up portrait, three-quarter view at eye level';
   if(c.race==='bariaur')shot=shot.replace('both feet','all four hooves').replace('beneath the feet','beneath the hooves')
  }
  return [shot,c.subject,anatomy,outfit,rule?'':c.background,rule?'':q.background].map(strip).filter(Boolean).join('. ')
 }
 function prompts(q=p){
  const s=tpl(q);
  return q.cards.map((_,i)=>{const t=rowText(q,i);return t&&!reason(s)?assemble(s,t,aspectFor(q,i),{seed:q.seed,channel:pref.channel}):''})
 }
 const sourceLabel=s=>(srefOf(s)?(s.mode==='refs'?'Stilbilder og stilkode ':'Stilkode ')+srefOf(s):modes[s.mode]||'Stilblanding');
 function activeName(){const s=live();return s?'V9 · '+esc(s.name)+' · '+esc(sourceLabel(s)):''}
 function brief(s,edit=false,builder=false,channel=pref.channel){
  if(s.mode==='blend')return StyleGuide.activeBrief(s,edit);
  const web=channel!=='discord'||edit||!canDiscord(s);
  let desc=s.mode==='board'?'Koden '+esc(s.board)+' følger hver prompt. Fjern gamle stilbilder og andre profiler i Midjourney.':
   s.mode==='refs'?(web?'Velg de låste bildene i <b>Styles → Uploads</b> med lik vekt.':'Stilbildene følger med i Discord-linjen.'):'Bruk kun teksten. Fjern tidligere stilbilder og personlige profiler.';
  if(web&&!edit)desc+=' La Attachments stå tomt.';
  if(!canDiscord(s)&&!edit)desc='Velg '+(s.locked.length===1?'bildet':'bildene med lik vekt')+' i Midjourney under <b>Styles → Uploads</b>. La Attachments stå tomt. Bildene legges til separat.';
  if(s.mix&&s.mode==='refs'&&web&&!edit)desc='Midjourney på nett · Fjern gamle bilder i Styles. Legg til bildene under med disse vektene i samme rekkefølge: '+s.locked.map((k,i)=>'bilde '+(i+1)+' = '+s.mix[k]).join(', ')+'. Samlet styrke --sw '+s.sw+' følger teksten. La Attachments stå tomt.';
  if(srefOf(s))desc+=' Stilkode <b>'+esc(srefOf(s))+'</b> følger prompten. Ikke legg til samme kode i Styles.';
  const thumbs=s.locked.map((k,i)=>{
   const url=urlFor(k),title=titleFor(k);
   if(!url)return '<small>Mangler bilde '+(i+1)+'</small>';
   return '<div class="trial-ref">'+button('<img src="'+esc(url)+'" alt="'+esc(title)+'">',()=>view(url,title),'bare')+
    (builder?button(icon('save')+' Lagre '+(i+1),()=>saveRef(url,title),'bare small'):'')+'</div>'
  }).join('');
  return '<div class="stack tight"><p class="small">'+desc+'</p>'+(thumbs&&web?'<div class="trial-refs">'+thumbs+(builder&&s.locked.length>1?button('Last ned alle (ZIP)',()=>StyleFiles.zip(s.locked.map(k=>({url:urlFor(k),name:titleFor(k)})),'Stilreferanser'),'bare small'):'')+'</div>':'')+(builder?'':'<a class="small" href="#stilvelger">Åpne stilverkstedet</a>')+'</div>'
 }
 function activate(){
  if(!p.name.trim())p.name=p.goal.trim().slice(0,45)||p.art.required[0]?.slice(0,45)||'Min stil';
  const s=tpl();
  if(reason(s))return toast(reason(s));
  if(s.locked.some(k=>!urlFor(k)))return toast('Et stilbilde mangler i denne nettleseren.');
  state.live=s;const ok=persist();render();if(ok)toast('Aktiv stil i raseatlaset, karakterbiblioteket, arsenalet og scener')
 }
 const ctrl=(label,field,value,attr='')=>'<label>'+esc(label)+'<input data-wf="'+field+'" value="'+esc(value)+'" '+attr+'></label>';
 const area=(label,field,value,n=3,ph='')=>'<label>'+esc(label)+'<textarea data-wf="'+field+'" rows="'+n+'" placeholder="'+esc(ph)+'">'+esc(value)+'</textarea></label>';
 const sel=(label,field,values,now)=>'<label class="grow">'+esc(label)+'<select data-wf="'+field+'">'+options(values,now)+'</select></label>';
 const smallBtn=(name,fn)=>button(name,fn,'bare small');
 const dashed=(s)=>'<span class="small muted">'+esc(s)+'</span>';
 function bar(){
  const s=live();
  return '<div class="between intro studiohead"><div><h1>Stilbygger</h1><p>'+introText[p.stage]+'</p></div><div class="row styletools">'+
    sel('Stil','style',Object.fromEntries(state.styles.map(q=>[q.id,q.name||'Uten navn'])),p.id)+button('+ Ny stil',()=>addStyle())+button('Dupliser',()=>addStyle(true))+'</div></div>'+
    '<div class="steps">'+names.map((n,i)=>button('<span>'+num(i+1)+'</span>'+n,()=>go(i),i===p.stage?'chosen':'')).join('')+'</div>'+
    '<div class="between subnav"><div class="row">'+(s?'<span class="small">Aktiv i verkstedet · <b class="gold">'+esc(s.name)+'</b></span>'+smallBtn('Gå tilbake til S1',()=>{state.live=null;show()}):dashed('S1 er i bruk i resten av verkstedet.'))+'</div><div class="row"><a href="#prove">Fast A/B-prøve</a>'+link('https://youtu.be/cGjHUhZv7-E?t='+[45,138,228,570][p.stage],'Vis i videoen ↗')+'</div></div>'
 }
 function pick(label,role,card=-1,manual=false){
  return '<label class="pick">'+icon('plus')+esc(label)+'<input type="file" accept="image/png,image/jpeg,image/webp" '+(manual?'data-sheet="manual"':'multiple')+' data-wupload="'+role+'" data-card="'+card+'"></label>'
 }
 const anchors=()=>p.showAnchors?S.refs.map((a,i)=>({key:'anchor:'+a,name:refNames[i],role:'inspiration'})):[];
 const uniqueImages=xs=>[...new Map(xs.map(x=>[x.key,x])).values()];
 const inspiration=()=>uniqueImages([...anchors(),...p.pics.filter(x=>x.role==='inspiration')]);
 const choices=()=>uniqueImages([...inspiration(),...p.pics.filter(x=>x.role==='result'&&!x.holdout&&(x.star||p.locked.includes(x.key)))]);
 function removePic(item){
  const k=item.key;
  if(p.showAnchors&&pathFor(k)){
   const all=inspiration();
   p.showAnchors=false;
   p.pics=[...all,...p.pics.filter(x=>x.role!=='inspiration')]
  }
  p.pics=p.pics.filter(x=>x.key!==k||x.role!==item.role);
  if(!p.pics.some(x=>x.key===k))p.locked=p.locked.filter(x=>x!==k);
  if(!p.locked.length&&p.mode==='refs')p.mode='text';
  const retained=q=>q.lab?.generator?.pics.some(x=>x.k===k)||q.lab?.saved?.some(v=>v.locked.includes(k))||q.lab?.previous?.locked?.includes(k)||q.pics.some(x=>x.key===k)||q.rounds.some(r=>r.template?.locked?.includes(k)||r.data?.vision?.rows?.some(x=>x.key===k))||
   q.lab?.recipes?.some(v=>v.recipe.refs.some(x=>x.k===k))||
   q.lab?.trials?.some(t=>t.draft.pics.some(x=>x.k===k)||t.batches?.some(b=>b.goal===k||b.items.some(x=>x.key===k)))||
   q.vision?.rows?.some(x=>x.key===k)||q.lab?.target===k||q.lab?.runs?.some(r=>r.target===k||r.refs?.includes(k)||r.groups?.some(g=>g.keys.includes(k)));
  if(k.startsWith('builder:')&&!state.styles.some(retained)&&!live()?.locked?.includes(k))StyleFiles.remove(k);
  show()
 }
 function toggleLock(k){
  const a=p.locked;
  if(a.includes(k))a.splice(a.indexOf(k),1);else a.push(k);
  p.mode=a.length?'refs':'text';show()
 }
 function pic(item,big=false,rating=''){
  const k=item.key,src=urlFor(k),title=item.name,own=!pathFor(k),liked=item.star;
  return '<figure class="stack tight sample">'+(src?(big?button('<img src="'+esc(src)+'" alt="'+esc(title)+'"><span>'+esc(title)+'</span>'+icon('expand'),()=>view(src,title),'art'):tile(src,title)):'<p>Bildefilen mangler i denne nettleseren.</p>')+
   (!big?'<figcaption>'+esc(title)+'</figcaption>':'')+rating+'<div class="row">'+(own&&item.role==='result'?button(liked?'♥ Favoritt':'♡ Favoritt',()=>{item.star=!liked;show()},liked?'fav selected':'fav'):'')+
   button(p.locked.includes(k)?'✓ Låst':'Lås som stilbilde',()=>toggleLock(k),p.locked.includes(k)?'selected small':'small')+
   (own?smallBtn('Fjern',async()=>{
    if(!confirm('Fjerne «'+title+'» fra denne stilen? Originalfilen beholdes.'))return;
    removePic(item)
   }):smallBtn(icon('save')+' Lagre',()=>saveRef(src,title)))+'</div></figure>'
 }
 function idea(){
  const pics=inspiration();
  return '<div class="split"><section class="stack"><div class="between"><h2>Inspirasjon</h2>'+pick('Legg til bilder','inspiration')+'</div>'+
   (pics.length?'<div class="gallery samples">'+pics.map(x=>pic(x,true)).join('')+'</div>':'<div class="panel stack"><h3>Start med et bilde du liker</h3><p>Legg inn egne referanser eller beskriv stilen med ord. Bildene lagres i denne nettleseren.</p></div>')+
   '<div class="between">'+smallBtn(p.showAnchors?'Skjul de tre Legacy-bildene':'Vis de tre Legacy-bildene',()=>{
    p.showAnchors=!p.showAnchors;if(!p.showAnchors){p.locked=p.locked.filter(x=>!pathFor(x));if(!p.locked.length&&p.mode==='refs')p.mode='text'}show()
   })+link('https://www.midjourney.com/explore','Finn inspirasjon i Explore ↗')+'</div>'+
   '<p class="small">Inspirasjonsbildene er visuelle holdepunkter. Start med stilord alene. Lås et bilde når du vil prøve det som stilreferanse i Midjourney.</p>'+
   (pics.length?reviewTools(pics,'inspo'):'')+'</section>'+
   '<section class="panel stack"><div class="between"><h2>Hva vil du treffe?</h2><span class="kicker">V9</span></div>'+ctrl('Stilnavn','name',p.name,'maxlength="65"')+
   area('Inspirasjon og mål','goal',p.goal,5,'F.eks. en løs akvarell med tynn pennestrek, varme farger og leken anatomi.')+
   button('Lag stilforslag →',()=>{if(!p.goal.trim())return toast('Beskriv ønsket stil med noen ord.');p.form=StyleEngine.fromIdea(p.goal);if(p.form.wide)p.wide=true;expanded=true;go(1)},'primary')+
   '<small>Forslaget bygger på teksten. Gå tilbake til stilbyggeren for å analysere bildene med lokal KI.</small>'+
   smallBtn('Gå til lagrede stilord',()=>go(1))+'</section></div>'
 }
 function generate(){
  const a=StyleEngine.compile(p.form);
  if(!a.required.length&&!p.wide)return toast('Legg til noen stilord.');
  if(JSON.stringify(a)!==JSON.stringify(p.art))snapshot('Før ny stil',false);
  delete p.proposal;delete p.vision;p.art=a;p.optional=[];p.rule=-1;expanded=false;show();toast('Stilord og regler er oppdatert')
 }
 function sliders(){
  return '<section class="panel stack"><div class="between"><h2>Juster uttrykket</h2><span class="kicker">Forslag</span></div>'+
   ctrl('Medium · engelsk','medium',p.form.medium)+p.form.axes.map((a,i)=>
    '<div class="axis"><div class="between"><b>'+esc(a.label)+'</b><small id="axis'+i+'">'+esc((a.enabled===false?'Ikke valgt':a.words[a.value]))+'</small></div><input aria-label="'+esc(a.label)+'" type="range" min="0" max="4" data-wf="axis.'+i+'" value="'+a.value+'"><div class="between"><small>'+esc(a.left)+'</small><small>'+esc(a.right)+'</small></div></div>').join('')+
   area('Ekstra stikkord · ett per linje','keywords',p.form.keywords.join('\n'),2)+
   button('Generer stil',generate,'primary')+'<small>Oppdaterer stilbeskrivelsen, stilordene og reglene. Forrige oppskrift blir lagret i historikken hvis den endres.</small></section>'
 }
 function words(){
  const a=p.art;
  return '<div class="pair">'+sliders()+'<section class="panel stack"><div class="between"><h2>'+esc(p.name)+'</h2><span class="kicker">'+'Stiloppskrift'+'</span></div>'+
    '<div id="pendingstyle" '+(expanded?'':'hidden')+'>'+note('Trykk «Generer stil» for å overføre justeringene fra skyveknappene.')+'</div>'+
    area('Stilbeskrivelse · notat','desc',a.description,3)+
    area(p.wide?'Stilord før fargevalg · ett uttrykk per linje':'Faste stilord · ett uttrykk per linje','required',a.required.join('\n'),6)+
    paletteControl(p.wide)+codeControl(p)+
    area('Valgfrie stilord · ett uttrykk per linje','optional',a.optional.join('\n'),3)+
    '<div class="between line"><h3>Regler for motivet</h3>'+smallBtn('+ Ny regel',()=>{a.rules.push({name:'Egen regel',text:''});show()})+'</div>'+
    '<small>Velg en regel når du lager de fire promptene. Den erstatter utsnitt og bakgrunn i denne runden.</small>'+
    a.rules.map((r,i)=>'<details class="rule" '+(!r.text?'open':'')+'><summary>'+esc(r.name)+'</summary><div class="stack tight">'+ctrl('Navn','rn.'+i,r.name)+area('Instruks på engelsk','rt.'+i,r.text,3)+smallBtn('Fjern regelen',()=>{a.rules.splice(i,1);p.rule=-1;show()})+'</div></details>').join('')+
    '<div class="line stack tight"><h3>Felles stiltekst</h3><pre id="stylepreview">'+esc(tags(tpl()))+'</pre></div>'+button('Lag fire prompter →',()=>{if(expanded&&confirm('Bruke forslaget fra skyveknappene i stedet for teksten som står i oppskriften?'))generate();if(reason(tpl()))return toast(reason(tpl()));go(2)},'primary')+'</section></div>'+historyUI()
 }
 const fields=['vision','palette','wide','sourceSignature','fromChat','name','goal','form','art','optional','rule','preset','withClasses','cards','frame','background','ar','stylize','sw','seed','mode','board','sref','locked','showAnchors'];
 const freeze=()=>clone(Object.fromEntries(fields.map(f=>[f,p[f]])));
 function snapshot(label='Prøverunde',notify=true){
  const data=freeze(),last=p.rounds.at(-1);
  if(last&&JSON.stringify(last.data)===JSON.stringify(data)&&last.channel===pref.channel){if(notify)toast('Denne runden er allerede lagret');return last}
  const r={id:uid(),n:p.rounds.length+1,label,channel:pref.channel,template:tpl(),data,lines:prompts(),time:new Date().toLocaleString('nb-NO',{dateStyle:'short',timeStyle:'short'})};
  p.rounds.push(r);const ok=persist();if(ok&&notify)toast('Runde '+r.n+' lagret');return r
 }
 function restoreRound(a){
  snapshot('Før gjenbruk',false);
  Object.assign(p,{withClasses:true,wide:false,vision:null,proposal:null,palette:null,sourceSignature:'',fromChat:false,sref:''},clone(a.data));
  if(p.vision){
   const results=p.pics.filter(x=>x.role!=='inspiration');
   p.pics=[...p.vision.rows.map(({key,name,tile})=>({key,name,tile,role:'inspiration'})),...results];
   p.showAnchors=false
  }
  repairDraft(p);pref.channel=a.channel;save();compareId='';go(p.cards.length?2:1)
 }
 function historyUI(){
  if(!p.rounds.length)return '';
  const a=p.rounds.find(x=>x.id===compareId)||p.rounds.at(-1),old=a.template,now=tpl();
  const diff=(s,t)=>[...s.required,...s.optional].filter(x=>![...t.required,...t.optional].includes(x)).join(' · ');
  const summary=(s)=>sourceLabel(s)+' · '+(s.ar==='auto'?'Tilpasset format':s.ar)+' · stylize '+s.stylize+(s.board?' · '+s.board:'')+(s.locked.length?' · '+s.locked.length+' bilder':'')+(s.locked.length||srefOf(s)?' · sw '+s.sw:'');
  return '<details class="panel history" '+(compareId?'open':'')+'><summary>Historikk og sammenligning · '+p.rounds.length+'</summary><div class="stack">'+
   sel('Velg lagret runde','compare',Object.fromEntries([...p.rounds].reverse().map(x=>[x.id,'Runde '+x.n+' · '+x.label+' · '+x.time])),a.id)+
   '<div class="pair"><div class="stack tight"><h3>Runde '+a.n+'</h3><p>'+esc(summary(old))+'</p><pre>'+esc(tags(old))+'</pre><small>Utgått · '+esc(diff(old,now)||'Ingen stilord')+'</small></div><div class="stack tight"><h3>Nå</h3><p>'+esc(summary(now))+'</p><pre>'+esc(tags(now))+'</pre><small>Lagt til · '+esc(diff(now,old)||'Ingen stilord')+'</small></div></div>'+
   '<div class="row">'+button('Gjenbruk hele runden',()=>restoreRound(a))+
   button('Bruk motivene med dagens stil',()=>{snapshot('Før motivbytte',false);p.withClasses=a.data.withClasses??true;for(const k of ['cards','preset','frame','background','ar','seed'])p[k]=clone(a.data[k]);compareId='';go(2)})+
   button('Vis resultatbilder',()=>{roundFilter=a.id;filter='all';go(3)})+'</div>'+
   '<details><summary>Vis de lagrede promptene</summary><div class="stack tight">'+a.lines.map(StyleEngine.savedLine).map((t,i)=>t?'<div class="between"><b>'+num(i+1)+' · '+esc(cardTitle(a.data,a.data.cards[i]))+'</b>'+smallBtn('Kopier',()=>copy(t))+'</div><pre>'+esc(t)+'</pre>':'').join('')+'</div></details></div></details>'
 }
 function boardField(){
  return ctrl('Moodboardkode fra Midjourney','code',p.board,'placeholder="Lim inn --p og koden eller bare koden" maxlength="120"')+
    '<small>Bruk ID for å følge tavlen eller koden fra én jobb for en bestemt versjon. Verkstedet legger til --p og fjerner stilvekten.</small>'
 }
 function codeControl(q=p){
  if(q.mode==='board')return q.sref?'<small>Stilkoden er satt på pause mens du bruker moodboardet.</small>':'';
  const invalid=q.sref&&!validSref(q.sref);
  return '<div class="stack tight">'+ctrl('Stilkode · valgfritt','sref',q.sref||'','inputmode="numeric" autocomplete="off" placeholder="Tall eller --sref …" aria-describedby="sref-help" aria-invalid="'+!!invalid+'"')+
   '<small id="sref-help" role="status">'+(invalid?srefError:srefHint)+'</small>'+
   '<div id="sref-weight"'+(q.mode==='refs'||q.sref?'':' hidden')+'>'+ctrl('Samlet stilvekt','sw',q.sw,'type="number" min="0" max="1000"')+'</div></div>'
 }
 function modeUI(){
  return sel('Kilde til stil','mode',modes,p.mode)+(p.mode==='board'?boardField():'')+(p.mode==='refs'?
   '<div class="stack tight"><small>Bildene du låser, følger oppskriften til du selv fjerner dem.</small><div class="row">'+
   choices().map(x=>button((urlFor(x.key)?'<img class="lockthumb" src="'+esc(urlFor(x.key))+'" alt="">':'')+(p.locked.includes(x.key)?'✓ ':'')+esc(x.name),()=>toggleLock(x.key),p.locked.includes(x.key)?'selected small':'small')).join('')+'</div>'+
   smallBtn('Velg blant alle resultatene →',()=>go(3))+'</div>':'')
 }
 function applySection(){
  const same=JSON.stringify(tpl())===JSON.stringify(live());
  return '<div class="panel row spread"><div class="grow"><h3>Bruk samme stil videre</h3><p class="small">Overfører stilord og valgt stilkilde til nye V9-prompter i de andre fanene. Utsnitt styres fortsatt av hvert verktøy.</p></div>'+
   button(same?'✓ I bruk i verkstedet':'Bruk i verkstedet',activate,same?'selected':'primary')+'</div>'
 }
 function drawUI(){
  if(p.preset==='heroes')return smallBtn('Prøv fire tilfeldige figurer →',()=>change('preset','random',false,true));
  const random=p.preset==='random'||layered(p.preset);
  if(!random&&p.preset!=='mix')return '';
  const hasJobs=p.cards.some(c=>c.job);
  return '<div class="stack tight drawbox">'+
   (hasJobs?'<div class="between"><label class="check"><input type="checkbox" data-wf="withClasses" '+(p.withClasses?'checked':'')+'>Tilfeldige klasser</label>'+
   (random&&p.withClasses?smallBtn('Bytt klasser',()=>draw(true)):'')+'</div>':'')+
   (random?button('<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="2" y="2" width="16" height="16" rx="3"/><path stroke-linecap="round" stroke-width="2.4" d="M6 6h.1M14 6h.1M6 14h.1M14 14h.1M10 10h.1"/></svg> Trekk fire nye',()=>draw(),'roll')+
   '<small>'+drawHint+' Motivene beholdes mens du justerer stilen.</small>':'')+'</div>'
 }
 function cardTitle(q,c){return (c.kind?c.kind+' · ':'')+c.name+(c.job&&q.withClasses?' · '+c.job:'')}
 function preview(i,line){
  return '<article class="panel stack tight card"><div class="between"><h3><span class="gold">'+num(i+1)+'</span> · '+esc(cardTitle(p,p.cards[i]))+'</h3>'+button(icon('copy')+'Kopier',()=>{
    const t=prompts()[i];if(!t)return toast(reason(tpl())||'Skriv et motiv først.');snapshot('Prøverunde',false);copy(t)
   },'primary')+'</div><details '+(!p.cards[i].subject?'open':'')+'><summary>Endre motiv og bakgrunn</summary><div class="stack tight">'+
   (p.cards[i].race||p.cards[i].kind?'':sel('Fra biblioteket','character.'+i,{none:'Eget motiv',...opts(D.characters)},p.cards[i].id||'none'))+
   ctrl('Tittel','cn.'+i,p.cards[i].name,'maxlength="60"')+
   area('Motiv og handling · engelsk','cs.'+i,p.cards[i].subject,4)+
   (p.rule<0?area('Bakgrunn · engelsk','cb.'+i,p.cards[i].background,2):'<small>Aktiv regel styrer bakgrunnen.</small>')+'</div></details>'+
   '<pre id="out'+i+'">'+esc(line||reason(tpl())||'Fyll inn motivet ovenfor.')+'</pre>'+
   '<div class="between">'+pick('Legg til resultater','result',i)+
   smallBtn('Vis i utvalget →',()=>{filter='all';roundFilter='';go(3)})+'</div></article>'
 }
 function presetsUI(){
  const s=tpl(),r=p.art.rules[p.rule],webOnly=!canDiscord(s);
  const lines=prompts();
  return '<div class="workgrid"><section class="panel stack"><h2>Felles for alle fire</h2>'+
   sel('Motivserie','preset',presets,p.preset)+drawUI()+paletteControl(p.wide)+
   sel('Stilregel','rule',{'-1':'Ingen ekstra regel',...Object.fromEntries(p.art.rules.map((r,i)=>[String(i),r.name]))},p.rule)+
   (r?'<p class="small">'+esc(r.text)+'</p>':(layered(p.preset)?'':sel('Utsnitt','frame',{portrait:'Portrett',body:'Hel figur',free:'Fritt motiv'},p.frame))+area('Felles tillegg · engelsk','background',p.background,2,'F.eks. Each sitter wears a travel cloak.'))+
   '<div class="row">'+sel('Bildeformat','ar',trialFormats(p),p.ar)+ctrl('Stylize','stylize',p.stylize,'type="number" min="0" max="1000"')+'</div>'+
   modeUI()+codeControl(p)+
   '<details><summary>Faste stilord og seed</summary><div class="stack tight"><p class="small">'+esc(s.required.join(', '))+'</p>'+ctrl('Valgfri seed for gjentakelser','seed',p.seed,'type="number" min="0" max="4294967295" placeholder="Tilfeldig"')+smallBtn('Endre stilord',()=>go(1))+'</div></details>'+
   (p.art.optional.length?'<div class="stack tight"><b>Valgfrie stilord</b>'+p.art.optional.map((x,i)=>'<label class="check"><input type="checkbox" data-wf="opt.'+i+'" '+(p.optional.includes(x)?'checked':'')+'>'+esc(x)+'</label>').join('')+'</div>':'')+
   button('Lagre runde',()=>{snapshot();show()})+
   smallBtn('Lag oppdrag til chatten',()=>requestIdeas())+'</section>'+
   '<section class="stack"><div class="between"><h2>Midjourney V9</h2>'+(webOnly?dashed('Nettleser'):channelSwitch())+'</div>'+
   '<div id="guidecopy">'+(reason(s)?note(reason(s)):brief(s,false,true))+'</div>'+
   '<div class="pair promptset">'+lines.map((t,i)=>preview(i,t)).join('')+'</div>'+
   '<div class="between"><small>Kopier én og én til Midjourney. Hver kopiering lagrer runden. Last opp enkeltbilder fra resultatet.</small>'+
   button('Til moodboard →',()=>go(3))+'</div></section></div>'+historyUI()+applySection()
 }
 function batchEntries(pics){
  return pics.filter(x=>urlFor(x.key)).map(x=>({name:x.name,url:urlFor(x.key)}))
 }
 function reviewTools(pics,role){
  const inspo=role==='inspo',available=pics.filter(x=>urlFor(x.key)),e=batchEntries(available);
  const analysis=()=>inspo?null:StyleAnalysis.board(available).report();
  const save=()=>StyleFiles.review(e,'Legacy-vurdering',analysis());
  const msg=()=>[
   'Jeg jobber i Legacy-stilbyggeren. Se på de '+e.length+' nummererte bildene i vedlagte bildeark. '+(inspo?'Utled en gjenbrukbar stil fra referansene.':'Velg selv hvilke bilder som matcher stilen og hvilke som bør ut av moodboardet. Oppgi bildenumre og konkrete grunner.'),
   'Mål: '+p.goal,'Stilord: '+tags(tpl()),'Sammenlign kontur og innerstrek, skyggeplan, materialer, lys og dybde. Skill stilen fra identitet og anatomi. Gi én konkret endring.',
   'Avslutt med en ren JSON-blokk som kan importeres i stilbyggeren. description er norsk, required og optional inneholder engelske stiluttrykk uten parametere. '+(inspo?'':'favorites er én-basert bilderekkefølge på dette arket. '),
   '{"description":"…","required":["…"],"optional":["…"]'+(inspo?'':',"favorites":[1]')+'}'
  ].join('\n');
  return '<details class="panel"><summary>Valgfritt · Vurder i chatten · '+e.length+'</summary><div class="stack tight"><p class="small">Last ned ett nummerert ark og legg det ved i chatten med oppdraget. Du kan lime svaret inn igjen her. Bildene sendes bare når du gjør det selv.</p>'+
   (inspo?'':'<small>ZIP-filen inneholder bildeark og nettsidens vurderinger med samme bildenumre. Kjør sammenligningen først hvis det mangler målinger.</small>')+
   '<div class="row">'+button(icon('save')+(inspo?' Last ned bildeark':' Last ned bildeark og analyse'),save)+button(icon('copy')+' Kopier oppdrag',()=>copy(msg()+(inspo?'':'\n\n'+JSON.stringify(analysis()))))+'</div>'+
   smallBtn('Lim inn stilforslag fra chatten',()=>importDialog(inspo?[]:pics.filter(x=>urlFor(x.key))))+'</div></details>'
 }
 function importDialog(pics=[]){
  modal('Hent stil eller fire motiver','<div class="stack"><p>Lim inn JSON fra chatten. Den forrige runden blir lagret. Bare oppgitte felt endres.</p><textarea id="reply" rows="8" aria-label="Svar fra chatten"></textarea>'+
   button('Bruk forslaget',()=>{try{let a=JSON.parse(val('reply').replace(/^\x60{3}(?:json)?\s*|\x60{3}$/gi,''));loadReply(a,pics);$('dialog').close();go(a.subjects?2:1)}catch{toast('Kontroller JSON, de fire motivene og eventuelle bildenumre.')}},'primary')+'</div>')
 }
 function loadReply(a,pics){
  const strings=x=>Array.isArray(x)&&x.length<=50&&x.every(v=>typeof v==='string'&&v.length<=700&&!!strip(v));
  if(!a||(!a.subjects&&!a.required&&!a.favorites&&a.sref===undefined))throw Error();
  const code=a.sref===undefined?'':parseSref(a.sref);
  if(a.sref!==undefined&&(typeof a.sref!=='string'&&!Number.isSafeInteger(a.sref)||code&&!validSref(code)))throw Error();
  const recipe=a.required&&a.rules&&typeof a.name==='string';
  // Gjenbruk bare nøkler til kjente bilder. Eksport inneholder ingen bildefiler eller private adresser.
  const keys=recipe&&a.mode==='refs'?a.locked||[]:[];
  if(!Array.isArray(keys)||!keys.every(k=>typeof k==='string'))throw Error();
  const refs=[...new Set(keys)].filter(k=>k.startsWith('anchor:')?Object.hasOwn(D.anchors,k.slice(7)):
   !!example(k)||k.startsWith('builder:')&&Object.hasOwn(cache,k));
  if(a.subjects&&(!strings(a.subjects)||a.subjects.length!==4))throw Error();
  if(a.required&&(!strings(a.required)||!a.required.length&&!code&&!refs.length&&!(recipe&&a.mode==='board'&&validCode(a.board))))throw Error();
  if(a.optional&&!strings(a.optional))throw Error();
  if(a.favorites&&(!pics.length||!Array.isArray(a.favorites)||!a.favorites.every(i=>Number.isInteger(i)&&i>0&&i<=pics.length)))throw Error();
  if(a.rules&&(!Array.isArray(a.rules)||a.rules.length>20||!a.rules.every(x=>typeof x?.name==='string'&&typeof x?.text==='string')))throw Error();
  snapshot('Før innliming',false);
  if(a.rules){p.art.rules=a.rules.map(x=>({name:x.name.slice(0,60),text:strip(x.text).slice(0,1600)}));p.rule=-1}
  if(recipe){
   p.name=a.name.trim().slice(0,65)||p.name;p.stylize=Number.isInteger(a.stylize)?Math.min(1000,Math.max(0,a.stylize)):250;
   p.sw=Number.isInteger(a.sw)?Math.min(1000,Math.max(0,a.sw)):300;
   p.board=typeof a.board==='string'&&validCode(a.board)?a.board:'';
   p.sref=code;p.locked=refs;
   p.mode=a.mode==='board'&&p.board?'board':refs.length?'refs':'text';
   for(const k of refs)if(!choices().some(x=>x.key===k))p.pics.push({key:k,name:example(k)?.name||titleFor(k),role:'inspiration'});
   if(refs.length<keys.length)toast('Noen stilbilder mangler i denne nettleseren. Velg dem på nytt før kopiering.')
  }else if(a.sref!==undefined){
   p.sref=code;if(code&&p.mode==='board')p.mode='text'
  }
  if(a.required){
   delete p.proposal;delete p.vision;
   p.wide=a.wide===true;
   p.art.required=a.required.map(strip).filter(t=>!p.wide||t!==StyleEngine.wideText);p.fromChat=true;
   p.sourceSignature=JSON.stringify([p.goal.trim(),inspiration().map(x=>x.key)]);
   p.form=StyleEngine.fromIdea('')
  }
  if(a.optional){p.art.optional=a.optional.map(strip);p.optional=[]}
  if(typeof a.description==='string')p.art.description=a.description.slice(0,1200);
  if(a.favorites) pics.forEach((x,i)=>{x.star=a.favorites.includes(i+1)});
  if(a.subjects){p.cards=setOf('custom');a.subjects.forEach((s,i)=>p.cards[i].subject=strip(s));p.preset='custom';p.frame='free';if(p.ar==='auto')p.ar='3:2';p.background=''}
  expanded=false;persist()
 }
 function requestIdeas(){
  modal('Fire egne motiver','<div class="stack"><p>Skriv idéen din på norsk. Kopier oppdraget til chatten og lim inn svaret her, eller rediger motivene direkte i de fire kortene.</p><textarea id="idea4" aria-label="Kort idé" placeholder="Fire reisende i uvær ved elven" rows="3"></textarea>'+
   button('Kopier oppdrag',()=>copy('Lag fire ulike, konkrete beskrivelser av motiv og handling på engelsk til Midjourney V9. '+(p.preset==='random'?'Bruk disse fire anonyme figurene i samme rekkefølge, inkludert rasetrekk og eventuelle klær: '+p.cards.map(c=>c.subject+(p.withClasses?' '+c.job+' wearing '+jobs[c.job]+'.':'')).join(' / '):'Bruk Legacy-profilene for navngitte personer.')+' Utelat stilord, parametere og lenker. '+(p.art.rules[p.rule]?'Kun figurer, ingen bakgrunn.':'Angi også miljø, lys og plassering.')+' Ønske: '+val('idea4')+' Svar bare med gyldig JSON {"subjects":["…","…","…","…"]}.'),'primary')+
   button('Lim inn fire motiver',()=>{$('dialog').close();importDialog()})+'</div>')
 }
 function board(){
  const pics=p.pics.filter(x=>x.role==='result'),favs=pics.filter(x=>x.star&&!x.holdout),shown=pics.filter(x=>(!roundFilter||x.round===roundFilter)&&(filter==='all'||(filter==='favs'?x.star:p.locked.includes(x.key))));
  const analysis=shown.length?StyleAnalysis.board(shown):null;
  return '<div class="split"><section class="stack"><div class="between"><h2>Resultatbilder · '+pics.length+'</h2>'+pick('Legg til bilder','result')+'</div>'+sheetTools('result')+
   '<div class="row">'+sel('Vis bilder','filter',{all:'Alle bilder',favs:'Favoritter ('+favs.length+')',refs:'Låste resultater'},filter)+sel('Fra runde','round',{'':'Alle runder',...Object.fromEntries(p.rounds.map(r=>[r.id,'Runde '+r.n+' · '+r.label]))},roundFilter)+'</div>'+
   (shown.length?analysis.intro+'<div class="gallery results">'+shown.map((x,i)=>pic(x,false,analysis.score(x,i))).join('')+'</div>':
    '<div class="panel stack empty"><h3>'+(pics.length?'Ingen bilder i dette utvalget':'Her samler du resultatene')+'</h3><p>Legg inn enkeltbilder eller et bildeark fra Midjourney. Trykk på hjertet for å ta med et bilde i tavlen. Lås et bilde hvis du vil bruke det som stilreferanse i neste runde.</p>'+button('Se de fire promptene',()=>go(2))+'</div>')+
   (shown.length?reviewTools(shown,'result'):'')+
   area('Vurdering og neste justering','memo',p.memo,3)+
   '<div class="row">'+button('Juster stilord',()=>go(1))+button('Gjenta motivene',()=>go(2))+'</div></section>'+
   '<section class="panel stack"><div class="between"><h2>Mitt moodboard</h2><span class="tag">'+favs.length+' favoritter</span></div>'+
   (favs.length?'<div class="mosaic">'+favs.map(x=>urlFor(x.key)?tile(urlFor(x.key),x.name):'').join('')+'</div>':'')+
   step('1','Velg bilder med samme uttrykk på tvers av motiver. Spar ett nytt motiv til å teste tavlen på.')+
   (favs.length?button(icon('save')+' Hent favoritter som ZIP',()=>StyleFiles.zip(favs.map(x=>({url:urlFor(x.key),name:x.name})),p.name+'-moodboard')):'')+
   step('2','Pakk ut filene og velg <b>Create Moodboard</b> hos Midjourney. Last opp favorittene, eller velg dem direkte fra eget galleri.')+
   link('https://www.midjourney.com/moodboards','Åpne Moodboards ↗')+step('3','Kopier koden fra Midjourney og lim den inn her. Velg så hvordan du vil bruke stilen videre.')+
   boardField()+sel('Stil i neste runde','mode',modes,p.mode)+
   '<div id="guidecopy">'+(reason(tpl())?note(reason(tpl())):brief(tpl(),false,true))+'</div>'+
   button('Til de fire promptene →',()=>go(2))+
   '<small>Bildene er lagret i denne nettleseren. Du overfører dem selv til Midjourney. Ta vare på originalene.</small></section></div>'+historyUI()+applySection()
 }
 function pageHTML(){
  return '<div class="builder">'+bar()+[idea,words,presetsUI,board][p.stage]()+
   '<div class="between endline"><small>Stilene lagres i denne nettleseren. Midjourney lager bildene.</small><div class="row">'+smallBtn('Kopier stiloppskrift',()=>copy(JSON.stringify(exportStyle(),null,2)))+
   smallBtn('Lim inn fra chatten',()=>importDialog())+link(repo+'studio/stilbygger.md','Bruksanvisning')+'</div></div></div>'
 }
 function refresh(){
  const el=$('#stylepreview');if(el)el.textContent=tags(tpl());
  const active=$('.spread button');
  if(active){const same=JSON.stringify(tpl())===JSON.stringify(live());active.textContent=same?'✓ I bruk i verkstedet':'Bruk i verkstedet';active.className=same?'selected':'primary'}
  const lines=prompts();lines.forEach((l,i)=>{const el=$('#out'+i);if(el)el.textContent=l||reason(tpl())||'Fyll inn motivet ovenfor.'})
 }
 const editingSref=new WeakSet();
 function updateSref(v,final){
  const code=parseSref(v),invalid=code!==''&&!validSref(code);
  if(p.sref!==code&&!editingSref.has(p)){
   if(p.cards.length&&!reason(tpl()))snapshot('Før endring av stilkode',false);
   editingSref.add(p)
  }
  p.sref=code;
  if(final&&editingSref.delete(p)&&p.cards.length&&!reason(tpl()))snapshot('Endret stilkode',false);
  const el=$('[data-wf="sref"]'),help=$('#sref-help'),weight=$('#sref-weight');
  if(el)el.setAttribute?.('aria-invalid',String(invalid));
  if(help)help.textContent=invalid?srefError:srefHint;
  if(weight)weight.hidden=p.mode!=='refs'&&!code;
 }
 function change(field,v,checked,final){
  const [k,z]=field.split('.'),i=Number(z);
  if(k==='style'){useStyle(state.styles.find(x=>x.id===v)||p);return}
  if(k==='name')p.name=v.trim();
  if(['goal','memo','background'].includes(k))p[k]=v;
  if(k==='axis'){const a=p.form.axes[i];a.value=+v;if(a.enabled===false)a.enabled=true;const e=$('#axis'+i);if(e)e.textContent=a.words[a.value]}
  if(k==='medium')p.form.medium=v;
  if(k==='keywords')p.form.keywords=list(v);
  if(['axis','medium','keywords'].includes(k)){
   expanded=true;const changeNote=$('#pendingstyle');if(changeNote)changeNote.hidden=false
  }
  if(k==='desc')p.art.description=v;
  if(['required','optional'].includes(k)){p.art[k]=list(v);if(k==='optional')p.optional=p.optional.filter(x=>p.art.optional.includes(x))}
  if(k==='rn')p.art.rules[i].name=v;
  if(k==='rt')p.art.rules[i].text=v;
  if(k==='proposalWide'&&p.proposal){
   p.proposal.wide=checked;show();return
  }
  if(k==='wide'){
   if(!!p.wide!==checked&&p.cards.length)snapshot('Før endret fargepalett',false);
   p.wide=checked;
   if(p.vision){
    p.vision.wide=checked;
    if(checked)p.vision.target.wide=true;else delete p.vision.target.wide
   }
   show();return
  }
  if(k==='withClasses'){
   if(p.withClasses!==checked){snapshot('Før endret klassevalg',false);p.withClasses=checked}
   show();return
  }
  if(k==='preset')switchSeries(v);
  if(k==='frame'||k==='ar'||k==='mode')p[k]=v;
  if(k==='rule'){p.rule=+v;if(p.rule>=0)p.ar=/figurark|to visninger/i.test(p.art.rules[p.rule].name)?'3:2':/scene/i.test(p.art.rules[p.rule].name)?'16:9':p.ar}
  if(k==='stylize'||k==='sw')p[k]=Math.min(1000,Math.max(0,Math.round(+v)||0));
  if(k==='seed')p.seed=v===''?'':String(Math.min(4294967295,Math.max(0,Math.round(+v)||0)));
  if(k==='sref')updateSref(v,final);
  if(k==='code'){
   const code=v.trim().replace(/^--p\s+/i,'');p.board=code;
   if(code&&validCode(code))p.mode='board';else if(!code&&p.mode==='board')p.mode='text'
  }
  if(k==='opt'){const a=p.art.optional[i];p.optional=p.optional.filter(x=>x!==a);if(checked)p.optional.push(a)}
  if(k==='character')p.cards[i]=v==='none'?setOf('custom')[i]:hero(v,i);
  if(k==='cs'){p.cards[i].subject=v;delete p.cards[i].id}
  if(k==='cb')p.cards[i].background=v;
  if(k==='cn')p.cards[i].name=v;
  if(k==='filter')filter=v;
  if(k==='round')roundFilter=v;
  if(k==='compare')compareId=v;
  persist();
  if(['preset','frame','ar','rule','mode','opt','character','filter','round','compare'].includes(k)){show();return}
  if(final&&k==='name'){
   const select=document.querySelector('[data-wf="style"]');if(select?.selectedOptions?.length)select.selectedOptions[0].textContent=p.name||'Uten navn'
  }
  if(final&&k==='rn'){const node=document.querySelector('[data-wf="'+field+'"]');if(node)node.closest('details').querySelector('summary').textContent=v}
  if(final&&k==='cn'){const node=document.querySelector('[data-wf="'+field+'"]');if(node)node.closest('article').querySelector('h3').textContent=num(i+1)+' · '+cardTitle(p,p.cards[i])}
  if(final&&['code','sref','sw','stylize','seed'].includes(k)){
   const el=document.querySelector('[data-wf="'+field+'"]');if(el)el.value=k==='code'?p.board:p[k]
  }
  if(k==='code'||k==='sref'){
    const node=document.querySelector('[data-wf="mode"]');if(node)node.value=p.mode;
    const g=$('#guidecopy');if(g)g.innerHTML=reason(tpl())?note(reason(tpl())):brief(tpl(),false,true);
  }
  refresh()
 }
 document.addEventListener('input',e=>{
  const el=e.target;if(!el.dataset.wf||el.tagName==='SELECT'||el.type==='checkbox')return;
  change(el.dataset.wf,el.value,el.checked,false)
 });
 document.addEventListener('change',async e=>{
  const el=e.target;
  if(el.dataset.wf){change(el.dataset.wf,el.value,el.checked,true);return}
  if(!el.dataset.wupload||!el.files?.length)return;
  const files=Array.from(el.files);el.value='';
  await importPictures(files,el.dataset.wupload,+el.dataset.card,el.dataset.sheet==='manual')
 });
 // Bare bildefiler som brukeren selv limer inn i et synlig bildefelt.
 document.addEventListener('paste',e=>{
  if(page!=='stil'||$('dialog').open||e.target.closest?.('input,textarea,[contenteditable]'))return;
  const role=p.stage===0?'inspiration':p.stage===3?'result':null;
  if(!role||!$('[data-wupload="'+role+'"]'))return;
  const files=Array.from(e.clipboardData?.files||[]).filter(f=>/^image\/(png|jpeg|webp)$/.test(f.type));
  if(files.length){e.preventDefault();importPictures(files,role)}
 });
 async function importPictures(files,role,i=-1,manual=false){
  if(busy)return toast('Vent til forrige opplasting er ferdig.');
  busy=true;
  const q=p,stage=p.stage,isResult=role==='result',filterId=roundFilter;
  const prior=isResult&&stage===3&&q.rounds.find(x=>x.id===filterId);
  const target=isResult?(prior?.data?.vision||q.vision)?.target:null;
  const active=()=>p===q&&page==='stil'&&p.stage===stage&&(!isResult||roundFilter===filterId);
  try{
   const selected=await StyleSheet.prepare(files,role,target,manual);
   if(!selected||!active())return;
   const added=await StyleFiles.add(selected.files);
   if(!added.length)return;
   if(!active()||(selected.split&&added.length!==selected.files.length)){
    await Promise.all(added.map(x=>StyleFiles.remove(x.key)));
    return toast('Importen ble avbrutt. Ingen nye bilder ble lagt til.')
   }
   const r=isResult?(prior||snapshot('Prøverunde',false)):null;
   const items=added.map((a,j)=>({...a,name:r?'R'+r.n+' · '+(i>=0&&r.data.cards[i]?cardTitle(r.data,r.data.cards[i])+' · ':'')+a.name:a.name,
    role,round:r?.id,card:i,star:false,...(selected.tiles[j]?{tile:selected.tiles[j]}:{})}));
   q.pics.push(...items);
   if(!persist()){
    q.pics.splice(-items.length);await Promise.all(items.map(x=>StyleFiles.remove(x.key)));
    return
   }
   if(isResult){if(stage!==3)roundFilter='';filter='all'}
   if(selected.split&&isResult&&stage===3)roundFilter=r.id;
   render();
   if(selected.split&&!isResult&&stage===0&&$('.desk-start')){
    await StyleAnalysis.analyze()
   }else if(selected.split&&isResult&&stage===3&&(target||items.length>1)){
    await StyleAnalysis.compareSet(q.pics.filter(x=>x.role==='result'&&x.round===r.id))
   }else if(added.length===selected.files.length)toast(added.length+(added.length===1?' bilde lagt til':' bilder lagt til')+(r?' · Runde '+r.n:'')+(db?'':' · bare i denne økten'))
  }catch{toast('Kunne ikke hente bildene. Prøv JPG, PNG eller WebP.')}
  finally{busy=false}
 }
 async function exampleSheet(role){
  const owner=p,stage=p.stage;
  try{
   const response=await fetch(D.local.sheetFile,{mode:'same-origin'});
   if(!response.ok)throw Error();
   const file=new File([await response.blob()],'Portrettark.webp',{type:'image/webp'});
   if(page==='stil'&&p===owner&&p.stage===stage)return importPictures([file],role)
  }catch{toast('Kunne ikke hente portrettarket. Velg en lokal fil.')}
 }
 function sheetTools(role){
  return '<div class="row sheet-tools">'+(D.local.sheetFile?button('Åpne portrettarket',()=>exampleSheet(role),'bare'):'')+
   pick('Del bildeark',role,-1,true)+'</div>'
 }
 function useBlend(s){
  const previous=state.live;
  state.live=s?clone(s):null;
  if(persist())return true;
  state.live=previous;return false
 }
 return {project,startBlank:()=>{state.openEdition=1;p=fresh();filter='all';roundFilter=compareId='';expanded=false;state.styles.push(p);persist()},modesOfTrial,trialFormats,layered,paletteControl,codeControl,validSref,parseSref,exportStyle,drawHint,sheetTools,importPictures,enterDesk,restoreRound,styles:()=>state.styles,addStyle,useStyle,persist,show,pick,urlFor,pic,choices,removePic,sliders,preview,historyUI,board,boardField,
   ctrl,sel,area,drawUI,modeUI,applySection,importDialog,reviewTools,inspiration,cardTitle,requestIdeas,refresh,toggleLock,batchEntries,
   clearFilters:()=>{filter='all';roundFilter='';compareId=''},pageHTML,live,activeName,brief,assemble,canDiscord,useBlend,newGroup,jobsFor,rowText,
   current:()=>p,tpl,change,snapshot,draw,prompts,loadReply,reason,activate,tags,generate,go}
})();
