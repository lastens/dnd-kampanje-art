// Regler hentes fra motivtekst, aldri fra stilbildene.
const PromptRules=(()=>{
 const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const extras={human:['humans','mennesker','menneskelig','menneskemagiker','menneskegjest'],elf:['elven','elves','alvisk','alven'],dwarf:['dwarven','dwarves','dvergsmed','dvergen'],orc:['orcs','orker','orken'],gnome:['gnomes','gnomen'],halfling:['halflingen'],goblin:['goblins','gobliner']};
 function detect(text){
  const words=norm(text.replace(/human-sized|human proportions|human facial proportions/gi,'')).split(' '),known=[],ids=new Set(),chars=[];
  for(const [key,r] of Object.entries(D.races)){
   for(const alias of [r.en,...r.aliases,...(extras[key]||[])]){
    if(['stout','hin','elver'].includes(alias))continue;
    known.push([norm(alias).split(' '),key])
   }
  }
  known.sort((a,b)=>b[0].length-a[0].length);
  for(let i=0;i<words.length;i++){
   const c=D.characters.find(x=>norm(x.name).split(' ')[0]===words[i]);
   if(c){ids.add(c.race);if(!chars.includes(c))chars.push(c);continue}
   const hit=known.find(([parts])=>parts.every((w,j)=>w===words[i+j]));
   if(hit){ids.add(hit[1]);i+=hit[0].length-1}
  }
  return {ids:[...ids],chars}
 }
 function raceRows(id,i,cm){
  const r=D.races[id],label=r.name.split(' / ')[0],prefix='Raseatlas · '+label;
  // A default pose should never override a seated guest or a combat pose.
  const build=r.body.split(', '),pose=build.find(t=>['relaxed weight on both feet','upright stance'].includes(t));
  const rows=[['head','Ansikt',r.head],['body','Kropp',build.filter(t=>t!==pose).join(', ')],
   ['height','Høyde',cm?cm+' cm tall':null],['pose','Stilling',pose]];
  return rows.filter(x=>x[2]).map(([key,name,value])=>({group:prefix,label:name,text:r.en+' — '+value,kind:'race',id,on:key==='head'||i!==0&&key==='body'||i!==0&&key==='height'&&i!==2}))
 }
 function make(style,i,subject,no,available=[],auto=true){
  const rows=[],r=style.rules[i],{ids,chars}=detect(subject+' '+no);
  function add(group,kind,label,text,on=true){
   if(text&&!rows.some(x=>x.text===text))rows.push({group,kind,label,text,on})
  }
  add('Motiv','rule','Utsnitt og handling',r.text);
  for(const v of style.required)add('Stilord','tag','Fast',v);
  for(const v of [...style.optional,...r.optional])add('Stilord','tag','Tillegg',v);
  for(const v of available)add('Stilord','tag','Valgfritt',v,false);
  for(const c of chars){
   add('Karakter · '+c.name,'race','Kjennetegn',c.name+' — '+c.identity,auto);
   add('Karakter · '+c.name,'race','Antrekk',c.name+' — '+c.outfit,false);
   add('Karakter · '+c.name,'race','Utstyr',c.name+' — '+c.gear,false)
  }
  for(const id of ids){
   const people=chars.filter(c=>c.race===id);
   const rr=raceRows(id,i,people.length?null:D.races[id].cm);
   for(const row of rr){
    if(!auto||i===2||people.length&&row.label==='Ansikt')row.on=false;
    rows.push(row)
   }
  }
  for(const c of chars)if(c.cm)add('Karakter · '+c.name,'race','Høyde',c.name+' — '+c.cm+' cm tall',auto&&i!==0&&i!==2);
  return {subject,rows}
 }
 function renderLine(s,i,model){
  const enabled=model.rows.filter(r=>r.on),texts=type=>enabled.filter(r=>r.kind===type).map(r=>r.text);
  const subject=[model.subject,...texts('rule'),...texts('race')].join('. ');
  return Workshop.assemble({...s,required:texts('tag'),optional:[]},subject,s.rules[i].ar)
 }
 return {make,renderLine,raceRows,detect}
})();
