// Sammenlign lokale prøvebilder på samme størrelse som i stilbyggeren.
const {loadImage,createCanvas}=require('@napi-rs/canvas');
const {readFileSync}=require('node:fs');
const {runInThisContext}=require('node:vm');
const {join,resolve}=require('node:path');
const model=runInThisContext(readFileSync(join(__dirname,'../style-model.js'),'utf8')+'\nStyleModel');
(async()=>{
  for (const path of process.argv.slice(2)){
    const image=await loadImage(resolve(path));
    const scale=Math.min(1,Number(process.env.RES||512)/Math.max(image.width,image.height));
    const w=Math.round(image.width*scale),h=Math.round(image.height*scale);
    const ctx=createCanvas(w,h).getContext('2d');
    ctx.fillStyle='white';
    ctx.fillRect(0,0,w,h);
    if(process.env.QUALITY)ctx.imageSmoothingQuality=process.env.QUALITY;
    ctx.drawImage(image,0,0,w,h);
    const bytes=ctx.getImageData(0,0,w,h).data;
    const start=performance.now();
    const prediction=model.predict(bytes,w,h);
    console.log(path.split('/').at(-1), Object.fromEntries(Object.entries(prediction).map(([k,v])=>[k,+v.toFixed(3)])), Math.round(performance.now()-start)+' ms');
  }
})();
