// Flerskalamål for tegninger. Samme funksjon brukes i trening og i nettleseren.
function features(rgba, w, h) {
  const {max, min, abs} = Math;
  if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 || rgba.length !== 4*w*h)
    throw new Error('Ugyldig bildeformat.');
  const gray = new Float32Array(w*h);
  for (let i=0,j=0; i<gray.length; ++i,j+=4)
    gray[i] = (0.213*rgba[j]+0.715*rgba[j+1]+0.072*rgba[j+2])/255;
  const result = [];
  // Mål kontrast og mørke/lyse strøk på tvers av to retninger.
  for (const r of [1,2,4,8]) {
    let total=0, sum=0, quiet=0, soft=0, strong=0, dark=0, light=0, ridge=0, hollow=0, slope=0;
    const b = min(r, (min(w,h)-1)>>1);
    for (const d of [b,b*w]) {
      for(let y=b;y<h-b;y++) for(let i=y*w+b,end=(y+1)*w-b;i<end;i++){
        const v=gray[i],a=gray[i-d]-v,c=gray[i+d]-v,e=abs(c);
        total++;
        sum+=e;
        quiet+=e<0.006;
        soft+=e>0.018 && e<0.08;
        strong+=e>0.24;
        dark+=max(0,min(a,c)-0.06);
        light+=max(0,min(-a,-c)-0.06);
        ridge+=max(0,min(a,c)-0.16)*(1-v);
        hollow+=max(0,min(-a,-c)-0.16)*v;
        slope+=a*c<0 ? min(abs(a),e) : 0;
      }
    }
    result.push(quiet/total, soft/total, strong/total, sum/total,
      (dark-light)/(sum+1), (ridge-hollow)/(sum+1), slope/(sum+1),
      (dark+light)/(sum+1), (ridge+hollow)/(sum+1));
  }
  for (let i=0;i<3;i++) {
    const a=i*9;
    result.push(result[a+3]/(result[a+12]+0.001),result[a+8]/(result[a+17]+0.01));
  }
  return result;
}
