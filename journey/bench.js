/* The workbench is an imagined scale model. Packages, the signal and the
 * relative sizes of the samples are illustrative, not a single circuit. */
(() => {
'use strict';
const {plus,sub,scale,unit,yaw}=window.forge, pi=Math.PI;
const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,u)=>a+(b-a)*u;
function ease(a,b,t){const f=clamp((t-a)/(b-a));return f*f*(3-2*f)}
// Smooth detour around the loose brass spacer. Use an arc-length table
// for both travel and wheel rotation, including differential steering.
const path=x=>1+1.12*(ease(-.78,.89,x)-ease(1.28,3.38,x));
const route=[[-3.5,0]];
for(let j=1;j<=800;j++){
 const x=-3.5+j*.01;
 route.push([x,route[j-1][1]+Math.hypot(.01,path(x)-path(x-.01))])
}
function drive(t){
 const s=route.at(-1)[1]*ease(4.3,13.45,t);
 let i=route.findIndex(r=>r[1]>=s);if(i<1)i=1;
 const x=route[i-1][0]+.01*(s-route[i-1][1])/(route[i][1]-route[i-1][1]);
 const angle=-Math.atan((path(x+.01)-path(x-.01))*50),base=[x,.018,path(x)];
 const wheel=z=>[plus(base,yaw([-.076,.178,z],angle)),angle,-(s+angle*z)/.178];
 const lift=ease(3.55,5.35,t),lead=-2.74+2.03*ease(0,3.62,t);
 return {rover:[base,angle,0],nearWheel:wheel(.34),farWheel:wheel(-.34),
 pencil:[[lead-.38*lift,.028+6.8*lift,1-.66*lift],-.26*lift,0],
 front:mix(lead,5.46,ease(3.66,9.3,t)),x,base,angle};
}
function bench(api){
 const {box,rod,line,ball,mat,plane,texture,group}=api;
 const walnut=mat('#97552d',.01,.47,0,-1),dark=mat('#172129',.44,.36),rubber=mat('#17202a',0,.72),
 nickel=mat('#d2d7da',.92,.22),gold=mat('#ffbc5a',.87,.27),brass=mat('#dba45c',.83,.31),
 copper=mat('#fa9562',.87,.24),ceramic=mat('#e0e2d5',.09,.29),teal=mat('#0d7576',.33,.28),
 black=mat('#08121a',.26,.3),pin=mat('#d9effc',.68,.24),green=mat('#0d3937',.36,.46,0,-2),
 ins=mat('#101c2a',.25,.22,0,-2),guide=mat('#ffb858',.52,.28,0,-3),opt=mat('#71cbe5',.72,.15,0,-4);
 let seed=431;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const disk=(x,y,z,r,h,m,N=28)=>rod([x,y,z],[x,y+h,z],r,m,r,N);
 function bolt(x,y,z,r){
  disk(x,y,z,r,.28*r,nickel,16);disk(x,y+.28*r,z,.52*r,.02*r,dark,6)
 }
 group('room',()=>{
  box([4,-.31,0],[48,.62,25],walnut,.085);
  box([5,6,-8.25],[54,16,.3],mat('#244042',.04,.91));
  // Recessed frosted-glass lights and mullions at the edge of the bench.
  for(let j=-4;j<6;j++){
   const x=2.9*j;
   box([x,4.97,-7.88],[2.8,8.51,.12],mat(j<2?'#ffe4ae':j<4?'#8ac2d1':'#224155',0,.8,j<2?2.7:j<4?.29:.037));
   box([x+1.42,4.94,-7.73],[.16,8.8,.32],dark,.024)
  }
  for(let y of [.68,3.5,6.4])box([5,y,-7.68],[52,.2,.46],dark,.03);
  // Objects outside the working area provide near and far focus cues.
  for(const [x,z] of [[-5.9,-3.8],[4.63,-4.08]]){
   disk(x,0,z,.64,1.43,teal,48);disk(x,1.43,z,.654,.042,brass,48);disk(x,1.472,z,.60,.007,black);
   for(let j=0;j<12;j++){
    const a=j*2.4,l=2.4+rng()*1.34;
    rod([x+.44*Math.cos(a),1.46,z+.44*Math.sin(a)],[x+(.66+rng()*.4)*Math.cos(a),l,z+.9*Math.sin(a)],.081,[brass,walnut,dark,copper,ceramic][j%5],.081,8)
   }
  }
  for(let j=0;j<19;j++){
   const x=5.8+j*.405;
   box([x,.64,-5.15],[.34,1.28,1.56],[dark,teal,walnut,ceramic][j%4],.031);
   box([x,.98,-4.36],[.22,.026,.019],brass)
  }
  for(let j=0;j<4;j++){
   let x=-1.6+j*.25;
   box([x,.17+j*.35,-5.28],[4.84,.33,2.17],[rubber,teal,walnut,black][j],.065,.04*j);
   box([x,.17+j*.35,-5.28],[4.78,.243,2.2],ceramic,.01,.04*j)
  }
 });
 group('draft',()=>window.makeWorkbench(api));
 window.makeRover(api);
 group('guide',()=>{
  // A hollow brass bushing on the paper is the obstacle.
  const x=1.04,z=1.04;
  disk(x,.016,z,.415,.079,brass,56);disk(x,.095,z,.34,.432,brass,56);
  disk(x,.527,z,.36,.035,gold,56);disk(x,.562,z,.231,.001,dark);
  disk(x,.563,z,.181,.001,black);
  for(let k=0;k<4;k++)disk(x,.26+k*.036,z,.346,.009,copper,48);
  let p=[-2.74,.022,1];
  for(let j=1;j<=115;j++){
   const X=mix(-2.74,5.33,j/115),q=[X,.022,path(X)];
   rod(p,q,.009,guide,.009,6);p=q
  }
  for(let j=0;j<4;j++)disk(4.56,.018,1,.16-j*.042,.002+j*.001,[brass,dark,gold,guide][j],32);
 });
 const cpu=texture(1024,1024,(g,w)=>{
  g.fillStyle='#071223';g.fillRect(0,0,w,w);
  const data=window.CPU_CELLS,s=w/506.695;
  const inks=[['#719697','#658f96','#48667c','#627391','#547aa3'],['#c67e44','#f5b473','#df9a6d','#f0c58a','#ffe9ae'],['#516075','#e5bc71','#b9aca0','#56382c','#675b7f']];
  for(let i=0;i<data.length;i+=5){
   const x=data[i+1]*s,y=w-data[i+4]*s,a=(data[i+3]-data[i+1])*s,b=(data[i+4]-data[i+2])*s;
   g.fillStyle=inks[data[i]][Math.floor(rng()*5)];g.fillRect(x,y,a-.29,b-.75);
   g.fillStyle='#f5ffff75';g.fillRect(x,y,a-.29,.63)
  }
 });
 const traces=texture(1024,1024,(g,w)=>{
  g.fillStyle='#102033';g.fillRect(0,0,w,w);
  for(let i=0;i<14;i++)for(let j=0;j<8;j++){
   const x=j*128,y=i*w/14;
   g.fillStyle=['#2a5470','#49798b','#5f6f84','#355062'][Math.floor(rng()*4)];
   g.fillRect(x+2,y+1,122,69);
   for(let [l,a,b,c,d] of window.METAL){
    g.fillStyle=['#93c3bc','#faba65','#80a299','#fbe1b2','#e79652','#febe8a','#bcf3e9'][2*(l-2)];
    g.fillRect(x+a/12.25,y+b/12.25,(c-a)/12.25,(d-b)/12.25)
   }
  }
 });
 group('board',()=>{
  box([8.61,.079,1],[6.86,.14,4.49],green,.039);
  box([8.61,.065,1],[6.87,.015,4.5],brass);
  for(let x of [5.42,11.81])for(let z of [-1.01,3.01]){
   disk(x,.151,z,.148,.016,brass);bolt(x,.167,z,.109)
  }
  for(let j=0;j<104;j++){
   let x=5.5+rng()*6.25,z=j%2===0?2.29+rng()*.7:-.18-rng()*.73;
   const d=rng()*.25+.067;
   box([x,.154,z],[d,.012,.009],brass);
   box([x+d*.5,.154,z+.051],[.008,.012,.103],brass)
  }
  for(let j=0;j<36;j++){
   const x=5.66+j*.168;
   for(let z of [2.53,-.71]){
    const m=j%3===0;
    box([x,.176,z],[.084,.037,.17],nickel,.005);
    box([x,.184,z],[.088,.048,.096],m?brass:rubber,.006)
   }
  }
  line([[5,.023,1],[5.16,.02,1],[5.17,.15,1],[5.26,.158,1]],.009,guide);
  for(let k=0;k<21;k++){
   const z=k*.068+.32,off=z-1;
   const p=[[5.26,.158,z],[5.52,.158,z],[5.85,.158,1+off*1.22],[11.9,.158,1+off*1.22]];
   line(p,.008,k===10?guide:brass,5)
  }
  for(let j=0;j<4;j++){
   const x=8.25+(j%2)*.39,z=.22+Math.floor(j/2)*1.58;
   disk(x,.15,z,.162,.032,rubber);disk(x,.182,z,.14,.33,nickel);
   disk(x,.26,z,.147,.23,black);disk(x,.513,z,.121,.006,pin);box([x,.52,z],[.187,.004,.018],dark)
  }
 });
 function chip(x,idx,name){
  group(name,()=>{
   box([x,.205,1],[2.11,.105,2.11],rubber,.048);
   box([x,.266,1],[2.04,.036,2.04],ins,.013);
   box([x,.29,1],[1.61,.033,1.61],brass,.012);
   box([x,.353,1],[1.51,.114,1.51],black,.012);
   box([x,.404,1],[1.476,.024,1.476],nickel,.006);
   plane([x,.4164,1],1.442,1.442,mat('#ffffff',.63,.21,0,idx));
   for(let j=0;j<4;j++){
    const p=(r,y,z)=>plus([x,y,1],yaw([r,0,z],j*pi*.5));
    for(let k=0;k<23;k++){
     const z=(k-11)/15.8;
     box(p(.94,.289,z*1.218),[.143,.017,.032],brass,0,j*pi*.5);
     box(p(.70,.418,z*.955),[.031,.007,.03],gold);
     const arc=[];
     for(let h=0;h<=6;h++){
      const f=h/6;
      arc.push(p(.70+.237*f,mix(.42,.296,f)+.108*Math.sin(pi*f),z*mix(.955,1.218,f)))
     }
     line(arc,.004,gold,5)
    }
   }
   disk(x-.93,.29,.075,.037,.007,ceramic);
   const title=texture(768,768,(g,w)=>{
    g.fillStyle='#0c292c';g.fillRect(0,0,w,w);g.fillStyle='#f7deae';
    g.font='bold 88px monospace';g.textAlign='center';g.fillText(name==='core'?'CPU117':'STREAM72',384,404);
    g.fillRect(60,292,648,5);g.fillRect(60,470,648,5)
   });
   plane([x,.16,2.22],1.48,.48,mat('#ffffff',.18,.39,0,title))
  })
 }
 chip(6.83,cpu,'core');chip(9.96,traces,'accelerator');
 // The dissection rail in front of the packages carries two separate samples.
 group('rail',()=>{
  const s=.00095;
  box([9.91,.198,2.73],[2.89,.077,1.04],ins,.024);
  box([9.91,.24,2.73],[2.86,.013,1.02],brass,.005);
  box([9.91,.251,2.73],[2.83,.014,.989],black);
  for(let i=0;i<13;i++){
   const x=9.705+i*.029;
   box([x,.26,2.73],[.009,.003,.95],mat('#414958',.81,.23));
   for(let j=0;j<5;j++){
    const z=2.35+.17*j+rng()*.08;
    box([x,.263,z],[.018,.004,.021],brass);
   }
  }
  for(const [l,x,y,X,Y] of window.METAL){
   const k=(l-2)*2,h=k%2?.026:.011;
   box([9.32+((X+x)*.5-784)*s,.259+Math.floor(k/2)*.037+(k%2?.011:0)+h*.5,2.73+((Y+y)*.5-448)*s],[(X-x)*s,h,(Y-y)*s],[nickel,gold,copper,pin,gold,brass,nickel][k],.0018);
  }
  const d=.00029;
  for(let i=0;i<2;i++){
   const x=10.46+i*.48;
   box([x,.267,2.73],[.459,.018,.954],ins,.005);
   for(let [key,y,h,m] of [['diff',0,.006,teal],['poly',.007,.031,copper],['licon1',.007,.044,nickel],['li1',.051,.016,pin],['mcon',.067,.025,gold],['met1',.092,.022,copper]]){
    for(const [a,b,c,e] of window.INV.layers[key]){
     const lift=key==='licon1'&&b===1075?.031:0;
     box([x+((a+c)/2-690)*d,.276+y+(h+lift)/2,2.73+(1360-(b+e)/2)*d],[(c-a)*d,h-lift,(e-b)*d],m,.0023)
    }
   }
  }
 });
 // An independent optical sample sits on the second sheet.
 group('optic',()=>{
  const X=13.86,Z=2.05;
  box([14.48,.012,1.87],[5,.021,6.63],mat('#c6d3da',0,.86),.003,-.04);
  plane([14.48,.024,1.87],4.99,6.62,mat('#e1e4e0',.02,.8,0,-5),-.04);
  for(const [r,y,h,m] of [[1.58,.025,.10,dark],[1.48,.125,.031,nickel],[1.46,.156,.076,rubber],[1.411,.232,.017,gold],[1.388,.249,.035,dark]])
   disk(X,y,Z,r,h,m,96);
  for(let j=0;j<120;j++){
   const a=j*pi/60,r=j%5?.038:.071;
   box([X+1.31*Math.cos(a),.286,Z-1.31*Math.sin(a)],[r,.004,.009],j%5?nickel:gold,0,a)
  }
  box([X,.311,Z],[1.83,.067,1.83],opt,.018);
  box([X,.346,Z],[1.78,.01,1.78],black);
  for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){
   const x=X+i*.116,z=Z+j*.116;
   box([x,.371,z],[.081,.04,.044],opt,.005,.45);
   box([x-.018,.369,z+.034],[.031,.036,.049],opt,0,.45);
  }
  // Adjustable laser head and optical post.
  disk(12.63,.025,-.43,.32,.11,black);disk(12.63,.135,-.43,.086,2.49,nickel);
  for(let i=0;i<3;i++)disk(12.63,1.88+i*.06,-.43,.14,.041,brass);
  const p=f=>[X-1.23*f,.391+2.05*f,Z-2.48*f];
  rod(p(.76),p(1.15),.182,dark,.182,36);rod(p(.74),p(.79),.19,brass,.19,36);
  rod(p(.73),p(.741),.118,teal,.118,36);
  for(let j=0;j<7;j++)rod(p(.801+j*.019),p(.81+j*.019),.20,rubber,.20,32);
 });
}
// Camera keys are look target and offset in polar coordinates, not screen
// crops. Shape-preserving tangents slow the dolly into the macro shots.
const keys=[
 // seconds, look x/y/z, distance, elevation, azimuth, defocus
 [0,-.94,.08,.31,9.37,48,19,.63],
 [2.8,-1.31,.10,.82,6.45,36,10,.85],
 [4.45,-1.64,.12,1,5.47,32,-3,.82],
 [6.45,-2.29,.22,1.04,3.49,18,36,.96],
 [8.9,.65,.12,1.55,4.41,48,15,.56],
 [11.4,3.74,.21,1.29,4.23,29,-24,.89],
 [13.6,5.29,.25,1.02,4.05,21,-32,.92],
 [16.15,6.83,.34,1,3.52,42,-22,.91],
 [18.8,6.83,.41,1,2.22,63,11,.58],
 [20.6,7.34,.38,1,3.77,59,18,.49],
 [22.15,8.4,.30,1,5.21,53,3,.48],
 [24.2,9.94,.37,1.05,3.23,40,21,.71],
 [26.6,9.76,.39,1.84,2.83,54,6,.73],
 [28.85,9.18,.315,2.72,1.34,31,-21,.82],
 [30.25,9.32,.31,2.67,1.04,24,-24,.71],
 [31.48,9.95,.31,2.73,1.64,37,-17,.48],
 [32.95,10.462,.33,2.87,1.18,53,-9,.62],
 [34.35,10.595,.31,2.82,1.64,43,9,.88],
 [36.28,12.14,.26,2.43,4.61,32,13,.78],
 [38.7,13.86,.41,2.05,3.04,23,19,.71],
 [41.1,13.86,.99,2.05,5.44,15,10,.46],
 [44,13.86,1.13,2.04,6.61,18,-7,.55]
];
function sample(t,k){
 let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
 const slope=j=>(keys[j+1][k]-keys[j][k])/(keys[j+1][0]-keys[j][0]);
 function tangent(j){
  if(!j||j===keys.length-1)return 0;
  const a=slope(j-1),b=slope(j);return a*b<=0?0:2*a*b/(a+b)
 }
 const h=keys[i+1][0]-keys[i][0],u=clamp((t-keys[i][0])/h);
 return mix(keys[i][k],keys[i+1][k],u*u*(3-2*u))+h*u*(1-u)*((1-u)*tangent(i)-u*tangent(i+1))
}
function frame(t,aspect){
 const target=[1,2,3].map(k=>sample(t,k)),fov=.353;
 const vertical=clamp((1.23-aspect)/.77);
 const d=sample(t,4)*(1+vertical*.52),el=sample(t,5)*pi/180,az=sample(t,6)*pi/180;
 target[0]+=vertical*(-.72*(1-ease(1,3,t))+.27*(ease(5.9,8,t)-ease(9.2,11,t))-.32*(ease(10,11.4,t)-ease(12.4,14.5,t)));
 const dir=unit(yaw([0,Math.sin(el),Math.cos(el)],az));
 const eye=plus(target,scale(dir,d));
 return {target,eye,d,fov,blur:sample(t,7),motion:drive(t),vertical}
}
window.workshop={bench,frame};
})();