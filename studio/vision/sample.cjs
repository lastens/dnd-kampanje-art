// Syntetiske tegneprøver uten eksterne bilder. Bruker Node og @napi-rs/canvas.
const {createCanvas}=require('@napi-rs/canvas');
const {readFileSync}=require('node:fs');
const {runInThisContext}=require('node:vm');
const {join}=require('node:path');
const extract=runInThisContext(readFileSync(join(__dirname,'inference.js'),'utf8')+'\nfeatures');
let state=Number(process.argv[2]||94715);
function rand(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
const gray=n=>{const v=Math.max(0,Math.min(255,Math.round(n)));return 'rgb('+v+','+v+','+v+')'};
const size=112;
const c=createCanvas(size,size);
const ctx=c.getContext('2d');
function sample(){
  const ink=rand(), bold=rand(), hard=rand(), texture=rand();
  const line=0.3+bold*3.4, base=65+rand()*100;
  const fade=rand()*14;
  ctx.fillStyle=gray(rand()<0.14?255:base+(rand()-.5)*92);
  ctx.fillRect(0,0,size,size);
  const shapes=5+Math.floor(rand()*15);
  for(let i=0;i<shapes;i++){
    ctx.save();
    ctx.translate(rand()*size,rand()*size);
    ctx.rotate(rand()*6.28);
    const w=10+rand()*43,h=7+rand()*31;
    ctx.beginPath();
    if(rand()<.5)ctx.ellipse(0,0,w,h,0,0,Math.PI*2);
    else{
      for(let a=0;a<7;a++){
        const angle=Math.PI*2*a/7;
        ctx.lineTo(Math.cos(angle)*w*(0.6+rand()*.7),Math.sin(angle)*h*(0.6+rand()*.7));
      }
      ctx.closePath();
    }
    const value=base+(rand()-.5)*116;
    const shadow=value*(0.1+rand()*.75), lit=value+rand()*50;
    const gradient=ctx.createLinearGradient(-w,0,w,rand()*h);
    const edge=0.35+rand()*.3, span=(1-hard)**2*.34+.002;
    gradient.addColorStop(0,gray(shadow-rand()*30));
    gradient.addColorStop(edge-span,gray(shadow));
    gradient.addColorStop(edge+span,gray(lit));
    gradient.addColorStop(1,gray(lit+rand()*16));
    ctx.fillStyle=gradient;
    ctx.fill();
    ctx.lineWidth=line*(0.5+rand()*.85);
    ctx.strokeStyle=gray(fade+rand()*16);
    ctx.globalAlpha=ink;
    ctx.stroke();
    ctx.globalAlpha=1;
    ctx.clip();
    // Korte, smale strøk med varierende helning og avstand.
    const lines=Math.floor(texture**1.5*(4+rand()*28)),tilt=rand()*4;
    ctx.beginPath();
    for(let j=0;j<lines;j++){
      const x=(rand()-.5)*2*w,y=(rand()-.5)*2*h;
      ctx.moveTo(x,y);ctx.lineTo(x+tilt,y+rand()*h);
    }
    ctx.lineWidth=.35+rand()*.8;
    ctx.strokeStyle=gray(rand()*value*.4);
    ctx.globalAlpha=.2+rand()*.7;
    ctx.stroke();
    ctx.restore();
  }
  const data=ctx.getImageData(0,0,size,size).data;
  const grain=texture**1.5*(4+rand()*25);
  for(let i=0;i<data.length;i+=4){
    const v=data[i]+grain*(rand()-.5);
    data[i]=data[i+1]=data[i+2]=v;
  }
  return [extract(data,size,size),[ink,bold,hard,texture]];
}
for(let i=0;i<Number(process.argv[3]||4200);i++)console.log(JSON.stringify(sample()));
