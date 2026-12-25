// Uavhengige former. Krever bare Node.js og ferdig modell.
const {strict:assert}=require('node:assert');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const source=readFileSync(join(__dirname,'../style-model.js'),'utf8');
const model=runInNewContext(source+'\nStyleModel',{Math});
function testPattern(ink=false,lineWidth=1,hard=false,grain=false){
  const w=160,h=160,rgba=new Uint8ClampedArray(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4,d=Math.hypot(x%45-22,y%45-22);
    let v=d>19?196:120+Math.max(-64,Math.min(64,(x%45-22)*(hard?100:3)));
    if(ink&&Math.abs(d-19)<lineWidth)v=3;
    if(grain)v+=((x*3+y*7)%8-3)*5;
    rgba[i]=rgba[i+1]=rgba[i+2]=v;rgba[i+3]=255;
  }
  const observed=model.predict(rgba,w,h);
  for (const axis of ['ink','bold','hard','texture']) {
    assert.ok(observed[axis]>=0 && observed[axis]<=1,axis);
  }
  return observed;
}
const soft=testPattern(), thin=testPattern(true,.55), thick=testPattern(true,1.5);
const sharp=testPattern(true,1.5,true), texture=testPattern(true,1.5,true,true);
assert.ok(thin.ink>soft.ink,'Mørke konturer');
assert.ok(thick.bold>thin.bold,'Strekbredde');
assert.ok(sharp.hard>thick.hard,'Skarpere skygger');
assert.ok(texture.texture>sharp.texture,'Finere detaljer');
assert.deepEqual(testPattern(true,1.5),thick);
assert.throws(()=>model.predict(new Uint8ClampedArray(0),160,160),/Ugyldig bildeformat/);
console.log('OK · Konturer, strekbredde, skyggekanter, smådetaljer og gjentakbarhet');
