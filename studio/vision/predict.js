function predict(rgba, width, height) {
  const {mu,sigma,w1,b1,w2,b2}=model;
  const x=features(rgba,width,height).map((v,i)=>(v-mu[i])/sigma[i]);
  const dot=(v,w,b)=>w.reduce((s,a,i)=>s+v[i]*a,b);
  const hidden=w1.map((row,i)=>Math.tanh(dot(x,row,b1[i])));
  const [ink,bold,hard,texture]=w2.map((row,i)=>Math.min(1,Math.max(0,dot(hidden,row,b2[i]))));
  return {ink,bold,hard,texture};
}
return {predict};
