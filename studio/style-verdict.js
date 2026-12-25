// To forskjellige spørsmål. assess vurderer hvert resultat mot et fast mål.
// series vurderer par av forskjellige bilder uten å bruke målbildet.
const StyleVerdict=(()=>{
 const dimensions=['line','shade','surface'];
 const complete=row=>row&&['Treff','Delvis treff','Avvik'].includes(row.verdict)&&
  dimensions.every(k=>typeof row[k]==='boolean');
 const hit=row=>complete(row)&&!row.same&&row.verdict==='Treff'&&dimensions.every(k=>row[k]);
 function duplicate(rows){
  const seen=[];
  for(const row of rows){
   const sample=row?.signature;
   if(!sample?.length)continue;
   if(seen.some(s=>s.length===sample.length&&s.reduce((sum,v,i)=>sum+Math.abs(v-sample[i]),0)<4*s.length))return true;
   seen.push(sample)
  }
  return false
 }
 function assess(A,B,confirmed){
  const a=A.filter(hit).length,b=B.filter(hit).length;
  const result=(decision,title,reason)=>({decision,title,reason,a,b});
  const pending=why=>result('pending','Uavklart prøve',why);
  if(A.length!==4||B.length!==4)return pending('Legg inn fire bilder fra A og fire fra B før du sammenligner.');
  if(confirmed!==true)return pending('Bekreft at begge seriene følger planen og bare den valgte innstillingen er endret.');
  const all=[...A,...B];
  if(all.some(x=>!complete(x)))return pending('Minst ett bilde mangler en sikker måling. Bruk en tydeligere utgave fra samme runde.');
  if(all.some(x=>x.same))return pending('Ett av resultatene ligner selve målbildet for mye til å telle som en egen prøve.');
  if(duplicate(all))return pending('To bilder ser nesten like ut. Sjekk om samme resultat er lagt inn flere ganger.');
  const score='A har '+a+' av 4 treff. B har '+b+' av 4. ';
  if(b>=3&&b>a)return result('B','Prøv B videre',score+'B treffer oftere på både strek, skyggekanter og struktur.');
  if(a>=3)return result('A','Behold A som utgangspunkt',score+(b===a?'B gir ingen tydelig forbedring.':'A gir flest treff på alle tre trekkene samlet.'));
  return result('none','Ingen går videre',score+'Minst tre bilder i samme serie må treffe på strek, skyggekanter og struktur.')
 }
 function series(profiles){
  const uncertain=detail=>({title:'Uavklart serie',detail});
  if(profiles.length<2)return uncertain('Legg inn minst to forskjellige bilder.');
  const pairs=[];
  for(let i=0;i<profiles.length;i++)for(let j=0;j<i;j++){
   const a=profiles[i],b=profiles[j];
   if(!a||!b||a.version!==StyleRegions.version||b.version!==StyleRegions.version)return uncertain('Analyser bildene på nytt.');
   const pair=StyleRegions.compare(a,b);
   if(!complete(pair))return uncertain('Utsnittene er for små eller ensartede til å vurdere jevnheten.');
   if(pair.same)return uncertain('To bilder er nesten like. Bruk forskjellige resultater for å vurdere jevnheten.');
   pairs.push(pair)
  }
  const count=pairs.filter(hit).length;
  const gaps=dimensions.map(k=>pairs.filter(x=>!x[k]).length);
  const title=count===pairs.length?'Jevn serie':
   count*3>=pairs.length*2&&!pairs.some(x=>x.verdict==='Avvik')?'Stort sett jevn serie':
   count*3>=pairs.length?'Noe variasjon i serien':'Ujevn serie';
  const names=['strek','skyggekanter','overflatestruktur'];
  const main=names.filter((_,i)=>gaps[i]===Math.max(...gaps));
  const list=main.length===1?main[0]:main.slice(0,-1).join(', ')+' og '+main.at(-1);
  const detail=count+' av '+pairs.length+' bildepar ligner hverandre i strek, skyggekanter og struktur.'+
   (count===pairs.length?'':' Størst variasjon i '+list+'.');
  return {title,detail}
 }
 return {assess,series,duplicate}
})();
