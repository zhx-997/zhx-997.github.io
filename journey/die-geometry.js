// CPU117 · stage seven, SKY130 HD. Origin at the centre of _6091_ in µm.
// In-plane geometry from the final GDS. Layer heights are illustrative.
(()=>{
'use strict';
const {plus,scale,yaw}=window.forge, pi=Math.PI;
function bench({group,mat,box,plane}){
 const part=window.cpuSection;
 const x=10.2375,z=-20.7875;
 group('mount',()=>{
  plane([x,-39,z],13200,13200,mat('#fff',0,.8,0,7));
  box([x,-16.3,z],[506.695,32.2,506.695],mat('#7f8998',.73,.39,0,4),1.25);
  box([x,-1.26,z],[506.695,1.8,506.695],mat('#c8c7c3',.76,.25),.27);
  box([x,-.26,z],[506.695,.44,506.695],mat('#444249',.56,.22),.11);
 });
 group('die',()=>plane([x,0,z],506.695,506.695,mat('#ffffff',.68,.21,0,1)));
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
const curve=[
 [0,1290,50,-24,0,.24,10,-21],
 [1.5,1160,54,-20,0,.25,9,-18],
 [3.2,625,63,-14,0,.26,5,-10],
 [4.55,249,70,-6,0,.34,2,-3],
 [6.1,78,71,3,.01,.35,.1,-.4],
 [7.65,30.5,51,15,1.51,.59,0,0],
 [8.55,25.6,38,24,1.42,.78,0,0],
 [9.92,15.0,32,29,.98,.93,0,0],
 [11.6,7.9,44,33,.39,1.21,0,-.02],
 [13.45,4.6,50,26,.154,1.45,-.016,.53],
 [15.76,2.92,37,16,.117,1.62,-.016,.8],
 [17,2.79,34,12,.114,1.68,-.016,.8]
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
 const target=[F(t,6),F(t,4),F(t,7)],d=Math.exp(F(t,1))*(1+Math.max(0,1.08/aspect-1)*(1-sat((t-1.8)/4))),e=F(t,2)*pi/180,az=F(t,3)*pi/180;
 const dir=yaw([0,Math.sin(e),Math.cos(e)],az);
 return {target,eye:plus(target,scale(dir,d)),d,fov:.319,blur:F(t,5),vertical:(aspect<1 ? .095:.023)*(1-sat(t/8)),horizontal:(aspect<1.13?0:.129)*(1-sat((t-1.2)/4.5))}
}
window.workshop={bench,frame}
})();
