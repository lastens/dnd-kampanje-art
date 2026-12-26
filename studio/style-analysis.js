// Stilanalysen tilhører utkastet. Først «Bruk …» endrer en oppskrift.
const StyleAnalysis=(()=>{
 const W=Workshop,V=StyleVision;
 const version=V.version;
 const sig=()=>JSON.stringify([W.current().goal.trim(),W.inspiration().map(x=>x.key)]);
 const current=a=>a?.version===version&&a.signature===sig();
 const clone=x=>JSON.parse(JSON.stringify(x));
 const unique=xs=>[...new Set(xs)];
 const list=xs=>xs.length>1?xs.slice(0,-1).join(', ')+' og '+xs.at(-1):xs[0];
 const swatches=xs=>'<div class="v-swatches">'+xs.filter(x=>/^#[a-f0-9]{6}$/.test(x)).map(x=>'<span style="background:'+x+'" title="'+x+'"></span>').join('')+'</div>';
 const title=a=>a.rows.length>1?'hybridstil':'stilforslag';
 const pause=()=>new Promise(ok=>setTimeout(ok,12));
 let operation=null;
 function notify(msg){
  const el=$('[data-analysis-status]');
  if(el)el.textContent=msg;
  else toast(msg)
 }
 function status(){
  return '<div class="v-status" data-analysis-status role="status" aria-live="polite"></div>'
 }
 function changeAllowed(job){
  return operation===job&&job.owner===W.current()&&job.signature===sig()&&job.stage===job.owner.stage&&
   job.node===$('[data-analysis-status]')
 }
 async function processSet(items,label,each,done){
  if(operation&&changeAllowed(operation))return;
  const node=$('[data-analysis-status]');
  const job=operation={owner:W.current(),stage:W.current().stage,signature:sig(),node};
  const trigger=$('.v-trigger');
  if(trigger)trigger.disabled=true;
  let index=0;
  try{
   const data=[];
   for(const x of items){
    if(!changeAllowed(job))return;
    notify(label+' '+(++index)+' av '+items.length+' …');
    await pause();
    if(!changeAllowed(job))return;
    data.push(await each(x,index))
   }
   if(changeAllowed(job)){notify('');done(data)}
  }catch(e){
   if(changeAllowed(job))notify('Bilde '+index+' · '+(e?.message||'Kunne ikke lese bildet.')+' Oppskriften er uendret.')
  }finally{if(trigger)trigger.disabled=false;if(operation===job)operation=null}
 }
 function analyze(){
  const p=W.current(),items=W.inspiration();
  if(!items.length)return;
  return processSet(items,'Analyserer bilde',async x=>({
   key:x.key,name:x.name,tile:x.tile,features:await V.read(W.urlFor(x.key))
  }),rows=>{
   const form=StyleEngine.fromIdea(p.goal);
   const explicit=form.axes.some(x=>x.id==='palette'&&x.enabled)||
    form.keywords.some(x=>/palette|black and white|monochrome/i.test(x));
   const colored=rows.filter(r=>r.features.sat>=.055&&r.features.hist.some(v=>v>=.012)).length;
   const wide=!!form.wide||(!explicit&&(p.wide??(colored>=2)));
   p.proposal={version,signature:sig(),rows,choices:{},goal:p.goal.trim(),wide};
   W.go(1)
  })
 }
 function suggestion(a){return V.suggest(a.rows,a.goal,a.choices,a.wide)}
 function apply(){
  const p=W.current(),a=p.proposal;
  if(!current(a))return toast('Bildene eller idéen har endret seg. Analyser på nytt.');
  const {art,form,target}=V.suggest(a.rows,a.goal,a.choices);
  if(a.wide)target.wide=true;
  if(p.art.required.length||p.cards.length||p.vision)W.snapshot('Før bildeanalyse',false);
  if(p.art.rules.length)art.rules=clone(p.art.rules);
  // Behold manuelt opprettede valgfrie ord som valgfrie. Unngå dobbelt palettforslag.
  art.optional=unique(p.art.optional.filter(t=>!p.palette?.words?.includes(t)&&!art.required.includes(t)));
  Object.assign(p,{art,form,wide:!!a.wide,optional:[],palette:null,sourceSignature:sig(),fromChat:false,
   vision:{...a,target,overrides:{}}});
  delete p.proposal;
  W.go(1)
 }
 function cancel(){
  const p=W.current();delete p.proposal;W.go(p.art.required.length||p.vision?1:0)
 }
 function adjust(){
  const p=W.current();if(!current(p.vision))return;
  p.proposal=clone(p.vision);W.go(1)
 }
 function launch(label='Analyser stil'){
  return button(label,analyze,'primary v-trigger')+status()
 }
 function reviewCard(row,i){
  const url=W.urlFor(row.key),name='Bilde '+(i+1)+(row.tile?' · Rute '+Number(row.tile):''),desc=V.describe(row.features);
  return '<article class="v-ref"><div class="v-thumb">'+
   (url?button('<img src="'+esc(url)+'" alt="'+esc(name+' · '+row.name)+'">'+icon('expand'),()=>view(url,row.name),'v-open'):'<small>Bildefilen mangler</small>')+
   swatches(row.features.swatches)+'</div><div><h3>'+name+'</h3><dl>'+V.dimensions.map(([id,label])=>
   '<dt>'+label+'</dt><dd>'+esc(desc[id][0])+'</dd>').join('')+'</dl></div></article>'
 }
 function shared(a,parts){
  const rows=a.rows.map(x=>x.features);
  const common=parts.filter(x=>x.match).map(x=>V.describe(rows[0])[x.id][0].toLowerCase());
  if(rows.every(x=>x.ink>.65)&&!parts[0].match)common.unshift('mørke streker');
  if(rows.every(x=>x.dark>.1)&&!parts[3].match)common.push('dype mørke partier');
  if(rows.every(x=>x.hard>.54)&&!parts[1].match)common.push('markerte skyggekanter');
  if(rows.every(x=>x.sat<.07)&&!parts[4].match)common.push('svært lite farge');
  if(rows.every(x=>x.sat>.1)&&!parts[4].match&&rows.every(x=>x.hist[1]+x.hist[2]>.07))common.push('varme jordtoner');
  return common.length?'Bildene har '+list(unique(common))+'.':'Bildene spriker på alle fem områdene. Se hvilke trekk forslaget kombinerer.'
 }
 function differences(a,parts){
  const xs=a.rows.map(r=>r.features);
  const candidates=parts.filter(p=>!p.match).map(part=>{
   const {id,label}=part;
   const groups=new Map();
   xs.forEach((x,i)=>{const name=V.describe(x)[id][0].toLowerCase();if(!groups.has(name))groups.set(name,[]);groups.get(name).push(i)});
   const reps=[...groups.values()].map(x=>x[0]);
   let dist=-1,pair;
   for(let i=0;i<reps.length;i++)for(let j=0;j<i;j++){
    const d=V.gap(xs[reps[j]],xs[reps[i]],id);
    if(d>dist){dist=d;pair=[reps[j],reps[i]]}
   }
   const [i,j]=pair;
   return {dist,text:'Bilde '+(i+1)+' har '+V.describe(xs[i])[id][0].toLowerCase()+', mens bilde '+(j+1)+' har '+V.describe(xs[j])[id][0].toLowerCase()+'.'}
  });
  return candidates.sort((a,b)=>b.dist-a.dist).slice(0,2).map(x=>x.text).join(' ')||'Modellen finner ingen klare forskjeller i disse egenskapene.'
 }
 function source(part,n){
  if(part.wide)return 'Bredere fargepalett';
  if(part.custom)return 'Fra idéen din';
  if(part.selected||n===1)return 'Bilde '+(part.near+1);
  if(part.match)return 'Alle bildene';
  if(part.matches.length)return 'Som bilde '+list(part.matches);
  return 'Blanding'
 }
 function reasoning(a,r){
  const byId=id=>r.parts.find(p=>p.id===id);
  const line=byId('line'),surface=byId('surface'),shade=byId('shade');
  const lineWidths=a.rows.map(x=>x.features.bold);
  const strongest=lineWidths.indexOf(Math.max(...lineWidths))+1;
  const finest=lineWidths.indexOf(Math.min(...lineWidths))+1;
  const why=[];
  if(!line.custom&&!line.selected&&Math.max(...lineWidths)-Math.min(...lineWidths)>.18&&r.target.ink>=.26){
   why.push('Bruk tyngden i konturene fra bilde '+strongest+' rundt de store formene. De finere strekene fra bilde '+finest+' gir plass til detaljer innenfor konturen.')
  }
  if(!shade.custom&&r.target.hard>.73)why.push('Skarpe skyggefelt gjør silhuetten lettere å lese også på avstand.');
  else if(!shade.custom&&r.target.hard<.42)why.push('Myke skyggekanter lar lyset forme volumet gradvis.');
  if(!surface.custom&&!surface.match&&surface.matches.length&&why.length<2)
   why.push('Behold detaljnivået fra bilde '+list(surface.selected?[surface.near+1]:surface.matches)+' for å gi overflatene samme preg på tvers av motiver.');
  if(!why.length)why.push('Trekkene som går igjen i bildene gir stilen et felles utgangspunkt. Der uttrykkene spriker, kan du la ett bilde styre trekket.');
  return '<p class="v-why">'+esc(why.slice(0,2).join(' '))+'</p>'
 }
 function explanation(a,r){
  const rows=a.rows,more=rows.length>1;
  return (more?reasoning(a,r):'')+'<div class="v-decision">'+r.parts.map(part=>'<div><strong>'+part.label+'</strong><span>'+esc(part.custom?'Eget stilønske går foran bildeforslaget':part.no)+'</span><small>'+source(part,rows.length)+'</small></div>').join('')+'</div>'+
   (more?'<div class="v-insights"><div><h3>Fellestrekk</h3><p>'+esc(shared(a,r.parts))+'</p></div><div><h3>Forskjeller</h3><p>'+esc(differences(a,r.parts))+'</p></div></div>':'')+
   '<div class="v-cards">'+rows.map(reviewCard).join('')+'</div>'+
   '<details class="desk-fold"><summary>Hvordan vurderes bildene?</summary><p>Et lite nevralt nettverk trent på syntetiske tegneprøver anslår konturer, skyggekanter og overflatestruktur. Lys, kontrast og farger måles direkte. Bakgrunn og utsnitt kan påvirke resultatet. Modellen gjenkjenner ikke personer, raser eller bestemte materialer.</p>'+
   (more?'<p>Alle bildene teller likt i utgangspunktet. Ved sprik får tydelige konturer, skarpere skygger og detaljer litt mer vekt. «Som bilde» angir hvilke tegninger som har det foreslåtte trekket.</p>':'')+'</details>'
 }
 function preview(a){
  const r=suggestion(a),multi=a.rows.length>1;
  const old=W.current().art.required.length;
  return '<section class="v-analysis stack"><div class="desk-title"><span class="kicker">Lokal KI · '+a.rows.length+' '+(multi?'bilder analysert':'bilde analysert')+'</span>'+
   '<h2>'+ (multi?'Anbefalt hybridstil':'Anbefalt stil')+'</h2><p>'+esc(r.art.description)+'</p></div>'+
   '<div class="panel stack v-proposal"><div class="row v-strip'+(a.rows.length>4?' v-many':'')+'">'+a.rows.map((row,i)=>{const url=W.urlFor(row.key);return url?button('<img src="'+esc(url)+'" alt="Bilde '+(i+1)+'"><span aria-hidden="true">'+(i+1)+'</span>',()=>view(url,row.name),'v-mini'):''}).join('')+'</div>'+
   W.paletteControl(a.wide,true)+
   '<div class="desk-preview">'+(a.rows.some(row=>row.tile)?'<p class="sheet-source">'+a.rows.map((row,i)=>row.tile?'Bilde '+(i+1)+' fra rute '+Number(row.tile):'').filter(Boolean).join(' · ')+'</p>':'')+'<b>Felles stiltekst for Midjourney</b><pre>'+esc(r.art.required.join(', '))+'</pre></div>'+
   (r.form.unmatched.length?note('Verkstedet kjente ikke igjen disse uttrykkene. Du kan legge dem til på engelsk etterpå. '+r.form.unmatched.join(' · ')):'')+
   '<div class="between">'+button('Avbryt',cancel,'bare')+button('Bruk '+(multi?'hybridstilen':'stilforslaget'),apply,'primary')+'</div>'+
   (old?'<small>Gjeldende oppskrift lagres i historikken når du bruker forslaget. Motivene beholdes.</small>':'')+'</div>'+
   (multi&&r.parts.some(p=>!p.custom)?'<details class="desk-fold v-choices"><summary>Velg hvilke bilder som styrer hvert trekk</summary><div class="v-select">'+r.parts.filter(p=>!p.custom).map(part=>'<label>'+part.label+'<select data-vision="'+part.id+'"><option value="">Automatisk</option>'+
   a.rows.map((row,i)=>'<option value="'+i+'" '+(a.choices[part.id]===i&&!part.wide?'selected':'')+'>Bilde '+(i+1)+' · '+esc(V.describe(row.features)[part.id][0])+'</option>').join('')+'</select></label>').join('')+'</div></details>':'')+
   explanation(a,r)+'</section>'
 }
 function choose(id,value){
  const a=W.current().proposal;
  if(!current(a)||!V.dimensions.some(([k])=>k===id))return;
  if(value==='')delete a.choices[id];
  else if(Number.isInteger(+value)&&a.rows[+value]){
   a.choices[id]=+value;
   if(id==='palette')a.wide=false
  }
  W.show();document.querySelector('[data-vision="'+id+'"]')?.focus?.({preventScroll:true})
 }
 document.addEventListener('change',e=>{if(e.target.dataset?.vision)choose(e.target.dataset.vision,e.target.value)});
 function summary(p){
  if(!W.inspiration().length)return '';
  if(!current(p.vision))return '<div class="v-remind panel"><div><b>'+ (p.vision?'Bildene eller idéen er endret':'Få en stil fra bildene dine')+'</b><p>Se hva hvert bilde bidrar med før du endrer oppskriften.</p></div><div>'+launch()+'</div></div>';
  const a=p.vision;
  return '<details class="panel v-summary desk-fold"><summary>Se bildeanalysen · '+a.rows.length+' '+(a.rows.length===1?'bilde':'bilder')+'</summary><div class="stack">'+
   '<p>Dette er grunnlaget for forslaget. Egne endringer vises i stilteksten under.</p>'+
   '<div class="row">'+button('Juster '+title(a),adjust)+launch('Analyser på nytt')+'</div>'+explanation(a,suggestion(a))+'</div></details>'
 }
 // Runden beholder tallprofilen selv om referansene i det åpne utkastet byttes ut.
 function baseline(p,x){
  const original=p.rounds.find(r=>r.id===x.round)?.data?.vision;
  if(original?.version===version)return {a:original,origin:'Rundens referanser'};
  if(current(p.vision))return {a:p.vision,origin:'Dagens referanser'};
 }
 function compareSet(shown){
  const p=W.current();
  return processSet(shown,'Sammenligner bilde',async x=>{
   const ref=baseline(p,x);
   if(ref?.a.rows.some(r=>r.key===x.key))return {skip:'Inngår i referansene'};
   try{return x.measured?.version===version?x.measured:{version,features:await V.read(W.urlFor(x.key))}}
   catch{return {skip:'Kunne ikke lese bildet'}}
  },items=>{
   shown.forEach((x,i)=>{if(!items[i].skip){x.measured=items[i];delete x.measureError}else if(items[i].skip==='Kunne ikke lese bildet')x.measureError=true});
   W.show()
  })
 }
 // Sammenlign par direkte, uavhengig av referansene. Lys og fargevalg får
 // variere mellom motiver. Behold også det største avviket i en lang serie.
 function series(rows,summary){
  const axes=[['line','konturene'],['shade','skyggekantene'],['surface','overflatestrukturen']];
  const pairs=rows.length*(rows.length-1)/2;
  const spread=axes.map(([id,label])=>{
   let total=0,max=-1,first,second;
   for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
    const d=V.gap(rows[i].features,rows[j].features,id);
    total+=d;
    if(d>max){max=d;first=rows[j].index;second=rows[i].index}
   }
   return {label,mean:total/pairs,max,first,second}
  });
  const widest=spread.reduce((a,b)=>a.max>=b.max?a:b);
  // Veiledende grenser i samme skala som bildeanalysen, ingen sannsynligheter.
  const close=spread.every(axis=>axis.mean<.1&&axis.max<.23);
  const varied=spread.some(axis=>axis.mean>.21);
  const text=close?'Jevnt uttrykk':varied?'Tydelig variasjon':'Noe variasjon';
  const detail=close?'Konturer, skyggekanter og overflatestruktur ligner på tvers av bildene.':
   'Størst forskjell i '+widest.label+' mellom bilde '+widest.first+' og '+widest.second+'.';
  const several=new Set(rows.map(r=>r.round)).size>1;
  Object.assign(summary,{text,detail,spread});
  return '<b>'+text+'</b><p>'+detail+'</p><small>'+rows.length+' bilder'+(several?' fra flere runder':'')+'</small>'
 }
 function board(shown){
  const p=W.current(),ratings=new Map(),rows=[],targets=new Set();
  let best=null,pending=false,failed=0,eligible=0,withRef=0,broad=false;
  const counts={Treff:0,'Delvis treff':0,Avvik:0};
  for(const [i,x] of shown.entries()){
   const ref=baseline(p,x);
   if(ref?.a.rows.some(r=>r.key===x.key)){ratings.set(x,'Inngår i referansene');continue}
   eligible++;
   if(ref){
    withRef++;broad||=!!ref.a.target.wide;
    targets.add(JSON.stringify([ref.a.target,ref.a.rows.map(r=>r.key).sort()]))
   }
   if(x.measured?.version!==version){
    if(x.measureError){failed++;ratings.set(x,'Kunne ikke lese bildet')}
    else pending=true;
    continue
   }
   rows.push({index:i+1,features:x.measured.features,round:x.round});
   if(!ref){ratings.set(x,'Uten referanse');continue}
   const rating=V.compare(x.measured.features,ref.a.target);
   counts[rating.verdict]++;
   ratings.set(x,{...rating,origin:ref.origin});
   if(!best||(rating.verdict==='Treff'&&best.rating.verdict!=='Treff')||((rating.verdict==='Treff')===(best.rating.verdict==='Treff')&&rating.score<best.rating.score))best={x,rating,index:i+1}
  }
  const mixed=targets.size>1;
  const action=withRef||eligible>=2?button(withRef?'Sammenlign med referansene':'Sammenlign bildene',()=>compareSet(shown),'primary v-trigger'):'';
  function target(){
   if(!eligible)return '<p>Resultatene inngår allerede i referansene.</p>';
   if(!withRef)return '<p>Analyser inspirasjonsbildene og bruk stilforslaget først.</p>'+button('Til stilidé',()=>W.go(0),'bare');
   if(mixed)return '<p>Ulike referanser i utvalget. Velg én runde for å finne nærmeste treff.</p>';
   if(!best)return '<p>Vurder bildene mot stilprofilen fra runden.</p>';
   return '<b>'+counts.Treff+' treff · '+counts['Delvis treff']+(counts['Delvis treff']===1?' delvis treff':' delvise treff')+' · '+counts.Avvik+' avvik</b>'+
    (pending?'':(counts.Treff?'':'<p><b>Ingen sikre treff.</b> Ingen bilder anbefales.</p>')+'<p>Nærmest i utvalget er bilde '+best.index+(best.x.tile?' · Rute '+Number(best.x.tile):'')+'.</p>')+
    (eligible>withRef?'<small>Uten referanse · '+(eligible-withRef)+'</small>':'')
  }
  const summary={};
  const group=eligible<2?'<p>Velg minst to resultatbilder.</p>':rows.length<2?'<p>Sammenlign konturer, skyggekanter og overflatestruktur.</p>':series(rows,summary);
  const verdict=best&&!mixed&&!pending&&!counts.Treff?'<div class="v-best"><b>Største målte forskjell i bilde '+best.index+'</b><p>'+esc(best.rating.difference)+'. Målet er '+esc(best.rating.aim.toLowerCase())+'.</p></div>':'';
  const intro='<div class="v-compare panel stack tight"><h3>Stilsammenligning</h3><p>To separate anslag. Bildene kan ligne på hverandre selv om de avviker fra inspirasjonen.</p>'+
   action+status()+'<div class="v-checks"><section><h4>Treff mot inspirasjonsbildene</h4>'+target()+'</section><section><h4>Likhet i serien</h4>'+group+'</section></div>'+
   (pending&&rows.length?'<small>Nye bilder venter på sammenligning. Viser bare målte bilder.</small>':'')+
   (failed?'<small>Kunne ikke lese '+failed+' av '+eligible+' bilder. Prøv igjen.</small>':'')+verdict+
   '<details><summary>Hva måles?</summary><p>Serien vurderes parvis etter konturer, skyggekanter og struktur. Lys og farger kan variere med motivet.</p>'+
   (withRef?'<p>Mot inspirasjonsbildene vurderes også lys og farger. Eldre runder uten egen analyse bruker dagens referanser. Endringer i stilteksten måles ikke.</p>':'')+
   (broad?'<p>Ved bred palett vurderes balansen mellom varme og kjølige farger i hele bildet.</p>':'')+
   '<p>Bakgrunn og utsnitt kan påvirke begge anslagene.</p></details></div>';
  const score=(x,i)=>{
   const r=ratings.get(x);
   return '<div class="v-rating"><b>Bilde '+(i+1)+(x.tile?' · Rute '+Number(x.tile):'')+(r?' · '+(typeof r==='string'?r:r.verdict):'')+'</b>'+
    (typeof r==='object'?'<small>'+esc(r.origin)+'</small><span>'+esc(r.hit)+'</span>'+(r.verdict==='Treff'?'':'<span>'+esc(r.difference)+'. Målet er '+esc(r.aim.toLowerCase())+'.</span>'):'')+'</div>'
  };
  function report(){
   const images=shown.map((x,i)=>{
    const r=ratings.get(x),ref=baseline(p,x),round=p.rounds.find(y=>y.id===x.round);
    return {number:i+1,name:x.name,round:round?.n??null,tile:x.tile??null,
     verdict:typeof r==='string'?r:r?.verdict||'Ikke analysert',
     source:ref?.origin,widePalette:!!ref?.a.target.wide,
     ...(typeof r==='object'?{hit:r.hit,difference:r.difference,aim:r.aim,
      distances:Object.fromEntries(V.dimensions.map(([id])=>[id,V.gap(x.measured.features,ref.a.target,id)]))}:{})}
   });
   return {version,counts,mixed,pending,failed,closest:!mixed&&!pending&&best?best.index:null,
    series:summary,images,method:'Lavere avstand betyr større likhet. Tallene er ikke prosenter. Motiv og anatomi må vurderes separat.'}
  }
  return {intro,score,report}
 }
 // La en manuell justering erstatte hele tilsvarende delen av forslaget.
 function override(p,axis,was){
  if(!current(p.vision))return;
  const part=suggestion(p.vision).parts.find(x=>x.axes.includes(axis.id));
  if(!part||part.custom)return;
  if(axis.enabled&&p.art.required.includes(part.en)){
   p.art.required=p.art.required.filter(x=>x!==part.en);
   (p.vision.overrides??={})[part.id]=true
  }else if(was&&!axis.enabled&&p.vision.overrides?.[part.id]&&!p.form.axes.some(a=>a.enabled&&part.axes.includes(a.id))){
   if(!p.art.required.includes(part.en))p.art.required.push(part.en);
   delete p.vision.overrides[part.id]
  }
 }
 return {override,launch,analyze,preview,current,summary,apply,cancel,choose,board,compareSet,baseline}
})();
