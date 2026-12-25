// Dekor på lenkekort. Ingen av merkene gjengir motiv eller stil i referansen.
function guideArt(i){
 const bg=i?'#102930':'#39201d', ink=i?'#9bc7bf':'#d19061', gold=i?'#f1dba6':'#ffda8d';
 const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
 const ring=(r,a)=>`<circle r="${r}" opacity="${a}"/>`;
 const spin=(n,f)=>repeat(n,j=>`<g transform="rotate(${j*360/n})">${f(j)}</g>`);
 const star=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-8Q.8-.8 5 0Q.8.8 0 8Q-.8.8-5 0Q-.8-.8 0-8Z" fill="${gold}" stroke="none"/>`;
 const peak=(x,y,w,h,flip)=>`<g transform="translate(${x} ${y}) scale(${w/100*(flip?-1:1)} ${h/100})" stroke-linejoin="round">
  <path d="M-106 100L-81 84-78 79-61 70-39 45-31 43-30 37-23 34-13 15-9 14 0 0 13 25 20 28 29 45 35 47 43 61 59 70 69 83 99 100V220H-106Z" fill="${bg}" stroke-width="1.5"/>
  <path d="M0 0L-4 24-12 35-15 48-24 52-43 80-26 66-19 62-8 49-4 38 0 36-1 23 4 9ZM-10 19L-24 40-25 37-41 60-61 76-33 58-25 49-17 46Z" fill="${ink}" opacity=".6"/>
  <path d="M0 4L6 36 4 40 19 65 20 73 29 89M11 25L18 36 24 49 33 56 39 67 57 79M-4 25L-3 36-9 45-10 53-16 56-25 69-37 76-58 95"/>
  <path opacity=".64" d="${repeat(15,n=>`M${-n*3} ${28+n*4}l-14 20-5 3-7 10m${33+n*4} -29l8 11 2 8 10 9`)}"/>
 </g>`;
 const moon=`<path fill="${gold}" d="M14-29A32 32 0 1 0 32 2A23 23 0 1 1 14-29Z"/>
 <path stroke="${bg}" d="M-7-26A29 29 0 0 0 25 14M-14-19A25 25 0 0 0 17 20" opacity=".55"/>
 ${star(10,-7,1.45)}${star(23,-19,.6)}${star(1,-21,.4)}${star(22,0,.38)}`;
 const sun=spin(24,j=>`<path d="M-1.7-24L0-${j%2?32:40} 1.7-24Z" fill="${j%2?gold:'none'}"/>`)+
 `<circle r="20" fill="${gold}"/><circle r="17" stroke="${bg}" opacity=".54"/>`+ring(22,.9);
 return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="100%" height="100%" viewBox="0 0 520 190" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${ink}" stroke-width=".8">
 <rect width="520" height="190" stroke="none" fill="${bg}"/>
 <g transform="translate(260 91)">
 <g fill="${ink}" stroke="none" opacity=".025">${repeat(9,j=>ring(64+23*j,1))}</g>
 <g opacity=".23">${repeat(11,j=>`<path d="M-282 ${153-j*12}Q0 ${-55-j*10} 282 ${153-j*12}"/>`)}
 ${spin(24,()=>'<path d="M0-74V-270"/>')}${ring(102,1)}${ring(109,1)}${ring(178,1)}${ring(184,1)}</g>
 ${repeat(80,n=>`<circle cx="${(n*89)%520-260}" cy="${(n*n*13+n*37)%146-84}" r="${n%3?.65:1.1}" opacity=".44" fill="${gold}" stroke="none"/>`)}
 ${ring(72,.6)}${ring(67,.8)}${ring(55,.9)}
 ${spin(72,j=>`<path d="M0-66v${j%3?3:7}"/>`)}
 <g stroke="${gold}">
 ${spin(8,j=>`<path d="M0-54L3-62 0-${j%2?77:82}-3-62Z" fill="${bg}"/><path d="M0-54V-75L3-62Z" fill="${gold}"/>`)}
 <circle r="48" fill="${bg}"/>${ring(45,.6)}
 ${i?moon:sun}
 <path d="M86 0H164M-86 0H-164" opacity=".6"/>
 ${star(-111,-39,.8)}${star(133,-51,.5)}${star(-170,0,1.2)}${star(170,0,1.2)}${star(117,10,.75)}${star(-92,30,.5)}
 </g></g>
 <g transform="${i?'translate(520 0) scale(-1 1)':'translate(0 0)'}">
 ${peak(167,130,120,72,1)}${peak(341,148,139,76)}${peak(68,98,137,98)}${peak(434,119,162,104,1)}
 ${peak(114,138,105,74)}${peak(376,158,154,56,1)}${peak(5,147,118,95,1)}${peak(510,146,184,87)}
 </g></svg>`;
}
