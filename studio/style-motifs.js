// Kortene lages ved trekning. Stil, farger og Midjourney-parametere legges til separat.
const StyleMotifs=(()=>{
 const characters=[
  ['Veivalget','studies a creased map, tracing the river with one finger','A waist-up view across a worn oak desk, slanting window light on the face and parchment.'],
  ['Brevet','breaks a wax seal with a wary glance at the door','A waist-up view beside a rain-streaked window in a roadside inn.'],
  ['Nøkkelen','holds a curious iron key up to the light, eyebrows raised','A waist-up view in a locksmith’s shop, rows of hooks fading into shadow.'],
  ['Varslet','pauses mid-bite to listen, a piece of bread still in hand','A waist-up view under a market awning, sunlight filtering through the canvas.'],
  ['Spor i stein','brushes dust from a carving, leaning closer with a puzzled frown','A waist-up view in a ruined gatehouse, light falling through a crack in the vault.']
 ];
 const actions=[
  ['Kjerrehjulet','kneels to repair a broken wagon wheel, tapping a new spoke into place with a wooden mallet','The whole figure and wheel in profile on a sunlit dirt road, wood shavings in the grass.'],
  ['Fortøyningen','plants both feet on a wet quay and leans back to haul in a mooring rope','Full figure seen from the side, a pitching boat below the pier in morning mist.'],
  ['Over bekken','leaps across a rocky stream, arms spread for balance','Full figure suspended between two boulders, spray catching the low sun.'],
  ['Vindkastet','lunges forward to catch a tent flap whipping in the wind','Full figure against a mountain pass, taut ropes and loose canvas in the foreground.'],
  ['Ved brønnen','braces one foot against a stone well and pulls a heavy bucket over the rim','Full figure in a village courtyard, spilled water sparkling in afternoon light.']
 ];
 // Fire ulike møter per scenerunde. Minst åtte valg gir rom for fire helt nye.
 const encounters=[
  ['Ved ildstedet','gestures at an empty coin purse in a heated argument','leans forward in reply, palms raised','Both travelers sit across a low table beside a hearth, firelight on their faces and dusk beyond the window.'],
  ['På brygga','casts a coiled line from a boat','reaches out to catch it on the dock','The rope arcs across the gap between boat and jetty, fishing nets hanging in the fog.'],
  ['På markedet','offers a single coin across a stall','holds up two fingers and smiles','A basket of pears sits between them beneath a striped canopy, with sunlit rooftops beyond.'],
  ['Fjellstien','kneels on a ledge and reaches down','grasps the offered wrist while climbing up','Seen from across a narrow ravine, loose stones tumbling into the gorge below.'],
  ['Hemmeligheten','leans in to whisper behind a raised hand','listens intently while keeping watch','They stand in the shadow of an archway overlooking a bright palace courtyard.'],
  ['Sårstellet','wraps a linen bandage around an outstretched arm','winces and holds the injured arm still','They sit on a fallen log at the edge of a torchlit camp.'],
  ['Smia','holds a hot iron bar steady with long tongs','raises a hammer over the anvil','A glowing forge lights the workshop from below, daylight spilling through an open door.'],
  ['Lønndøren','lifts a lantern high','turns a stone latch with both hands','A shaft of light spills through a hidden door in the cellar wall.'],
  ['Våpenhvile','lowers a sword and offers a hand','hesitates with a shield still raised','The figures face each other on a timber bridge, smoke drifting across the valley.']
 ];
 const places=[
  ['Vertshuset ved elva','A timber inn on a riverbank in steady rain, its lit windows reflected in the current.','Wide view from the opposite bank, reeds in the foreground and mist in the wooded hills.'],
  ['Tidevannet','A coastal watchtower on an island at low tide, a stone causeway winding across wet sand.','Wide view over tide pools to the distant surf, a break in the storm clouds.'],
  ['Sagnskogen','An ancient stone stairway swallowed by tree roots, leading to a ruined shrine.','Wide view through hanging branches, streaks of morning sunlight crossing the moss.'],
  ['Kvernfallet','A watermill perched above a waterfall, spray rising around the wooden wheel.','Wide view from the rocks below, a footbridge spanning the gorge overhead.'],
  ['Fjellpasset','A mountain fortress above a snowbound switchback road, banners straining in the wind.','Wide view past a wayside cairn toward the last sunlight on the high ridges.']
 ];
 // Korte kjennetegn fra raseatlaset gir plass til bevegelse og samspill.
 const feature={human:0,elf:3,aasimar:1,dwarf:0,gnome:3,halfling:3,dragonborn:1,tiefling:1,goliath:2,orc:1};
 function detail(race){
  const head=D.races[race].head.split(', ');
  const trait=head[feature[race]]||head[0];
  if(race==='gnome')return 'a '+head[2]+' and '+trait;
  if(race==='dwarf'||race==='dragonborn')return 'a '+trait.replace(' with ',' and ');
  return trait
 }
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 function solo(kind,{race,job,pool,who},[name,action,background]){
  const build=D.races[race].body.split(', ');
  const shape=race==='orc'?build[1]:race==='dwarf'?build[0]+', '+build[3]:build[0];
  const subject=cap(who)+' '+action+'. '+cap(shape)+', '+detail(race)+'.';
  return {kind,name,subject,background,race,job,pool,who}
 }
 function scene(a,b,[name,left,right,background]){
  const actor=p=>p.who+' with '+detail(p.race);
  const subject='Two figures in the same scene. On the left, '+actor(a)+' '+left+'. On the right, '+actor(b)+' '+right+'.';
  return {kind:'Scene',name,subject,background}
 }
 function series([a,b,c,d],pick){
  const [name,subject,background]=pick(places);
  return [solo('Karakter',a,pick(characters)),solo('Handling',b,pick(actions)),
   scene(c,d,pick(encounters)),{kind:'Miljø',name,subject,background}]
 }
 function draw(preset,people,previous=[]){
  const used=new Set(previous.map(c=>c.name));
  function pick(list){
   const options=list.filter(([name])=>!used.has(name));
   const row=options[Math.floor(Math.random()*options.length)];
   used.add(row[0]);
   return row
  }
  if(preset==='settings')return people.map((p,i)=>scene(p,people[(i+1)%people.length],pick(encounters)));
  return series(people,pick)
 }
 function firstTrial(){
  const person=(race,who,job,pool)=>({race,who:'one '+who+' '+D.races[race].en,job,pool});
  return series([person('gnome','middle-aged male','Ranger',1),person('dwarf','adult female','Fighter',1),
   person('elf','older male'),person('human','young adult female')],list=>list[0])
 }
 return {draw,firstTrial}
})();
