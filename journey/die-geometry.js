// CPU117 · stage seven, SKY130 HD. Origin at the centre of _6091_ in µm.
// In-plane geometry from the final GDS. Layer heights are illustrative.
(()=>{
'use strict';
const {plus,scale,yaw}=window.forge, pi=Math.PI;
function bench({group,mat,box,plane}){
 const part=window.cpuSection;
 const x=10.2375,z=-20.7875;
 group('mount',()=>{
  // The presentation rim surrounds the untouched routing field.
  plane([x,-18,z],13200,13200,mat('#fff',0,.8,0,7));
  box([x,-3.05,z],[534.695,6,534.695],mat('#303238',.22,.62,0,4),.21);
 });
 group('die',()=>plane([x,0,z],534.695,534.695,mat('#ffffff',.68,.21,0,1)));
 const style={
 nwell:[.002,.012,'#405868',0,.005],
 diff:[.016,.067,'#7594a8',0,.012],
 poly:[.067,.156,'#dd9060',0,.013],
 licon1:[.065,.239,'#b6a487',0,.012],
 li1:[.24,.326,'#dfc493',1,.011],
 mcon:[.326,.526,'#afbfca',1,.015],
 met1:[.526,.665,'#e3b47a',2,.015],
 via:[.665,.909,'#b7a18a',2,.012],
 met2:[.909,1.022,'#b1c1c6',3,.013],
 via2:[1.022,1.244,'#d9bf9e',3,.016],
 met3:[1.244,1.445,'#db9c68',4,.018],
 via3:[1.445,1.741,'#edbe90',4,.018],
 met4:[1.741,1.924,'#a4aaac',5,.022],
 via4:[1.924,2.274,'#bd966d',5,.026],
 met5:[2.274,2.57,'#d9aa77',6,.032]
 };
 for(let [key,[a,b,h,rank,r]] of Object.entries(style))group('trace'+key,()=>{
  for(const [which,source] of [part.routing,part.neighbors,part.layers].entries()){
   for(const [l,low,R,high] of source[key]||[]){
    let X=(l+R)*.5-.69,Z=1.36-(low+high)*.5;
    const base=key==='licon1'&&low>1.0&&high<1.4 ? .156:a;
    const gap=which===1?-.002:which===2 ? .001:0;
    const kind=which===2&&key==='poly'?3:2;
    const m=mat(h,key==='diff'?.7:.89,which===2 ? .24:.28,rank,kind);
    box([X,(base+b)*.5+gap,Z],[R-l,b-base,high-low],m,(Math.abs(X)<6&&Math.abs(Z)<6)||key==="met5"||key==="met4"?r:0)
   }
  }
 })
}
const sat=x=>Math.max(0,Math.min(1,x));
// Track across the die, hold on the lettering, then descend into cell _6091_.
// Camera distance, elevation, azimuth, height, aperture, target x/z and tan(FOV/2).
const curve=[
 [0,1535,49,16.5,0,.028,10.2375,-20.7875,.225],
 [1.14,1483,52,14,0,.027,10.2375,-20.7875,.225],
 [1.95,1412,57,11.3,0,.027,10.2375,-20.7875,.225],
 [2.59,1340,61,9.5,0,.027,10.2375,-20.7875,.225],
 [3.13,766,62,5.8,0,.024,-102,106,.225],
 [3.94,157,55,1.25,0,.019,-212,233,.225],
 [4.56,131,55,0,0,.015,-216,237.4,.225],
 [4.99,126,57,-.3,0,.02,-215,234,.225],
 [5.36,140,64,-2,0,.036,-191,182,.241],
 [5.8,168,72,-3,0,.036,-67,69,.286],
 [6.24,94,73,3,.01,.065,-.3,1,.319],
 [7.65,34,52,15,1.51,.17,0,0,.319],
 [8.55,27,42,24,1.42,.19,0,0,.319],
 [9.92,17.4,36,29,.98,.21,0,0,.319],
 [11.6,9.2,44,33,.39,.24,0,-.02,.319],
 [13.45,5.1,50,26,.154,.28,-.016,.53,.319],
 [15.76,3.38,37,24,.117,.29,-.016,.8,.319],
 [17,3.09,34,22,.114,.32,-.016,.8,.319]
];
function F(t,j){
 let i=0;while(i+2<curve.length&&curve[i+1][0]<t)i++;
 const x=n=>curve[n][0],y=n=>j===1?Math.log(curve[n][j]):curve[n][j];
 const D=n=>(y(n+1)-y(n))/(x(n+1)-x(n));
 function M(n){
  if(!n)return .68*D(0);
  if(n===curve.length-1)return 0;
  const a=D(n-1),b=D(n);return a*b<=0?0:2*a*b/(a+b)
 }
 const h=x(i+1)-x(i),u=sat((t-x(i))/h);
 return y(i)+(y(i+1)-y(i))*u*u*(3-2*u)+h*u*(1-u)*((1-u)*M(i)-u*M(i+1))
}
function frame(t,aspect){
 const target=[F(t,6),F(t,4),F(t,7)],e=F(t,2)*pi/180,az=F(t,3)*pi/180;
 const portrait=sat((1.32-aspect)*2.4),outer=1-sat((t-5.05)/1.4);
 const signature=sat((t-2.62)/1.31)*(1-sat((t-5)/1.16));
 const d=Math.exp(F(t,1))*(1+Math.max(0,(1.14+.64*signature)/aspect-1)*outer);
 const dir=yaw([0,Math.sin(e),Math.cos(e)],az);
 const vertical=.029+portrait*.065-sat((t-5.1)/1.35)*.027;
 const horizontal=(1-portrait)*(.025+.045*sat((1.8-aspect)*2))*(1-sat((t-2.5)/1.35));
 return {target,eye:plus(target,scale(dir,d)),d,fov:F(t,8),blur:F(t,5),vertical,horizontal}
}
window.workshop={bench,frame}
})();
