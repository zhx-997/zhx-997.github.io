/* Local mesh builder. Positions in tabletop units, +Y up, +Z towards the viewer.
 * Geometry is baked once. Each moving rigid body gets one contiguous draw range. */
(() => {
'use strict';
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
 scale=(a,s)=>[a[0]*s,a[1]*s,a[2]*s], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 unit=a=>scale(a,1/(Math.sqrt(dot(a,a))||1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const yaw=(a,t)=>[Math.cos(t)*a[0]+Math.sin(t)*a[2],a[1],Math.cos(t)*a[2]-Math.sin(t)*a[0]];
const TAU=2*Math.PI;
function model(build){
 const atlases=[null],parts=[];
 let data=new Float32Array(1<<20),i=0,key='world';
 const flush=()=>{if(i)parts.push({key,first:parts.length?parts.at(-1).first+parts.at(-1).size:0,size:i/15});i=0};
 function group(name,draw){
  const last=key;flush();key=name;draw();flush();key=last;
 }
 function mat(h='#ffffff',m=0,r=.55,e=0,tex=0){
  if(h.length===4)h='#'+[...h.slice(1)].map(x=>x+x).join('');
  return [1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255).concat(m,r,e,tex);
 }
 function texture(w,h,draw){
  const a=document.createElement('canvas');a.width=a.height=1024;
  const c=a.getContext('2d',{alpha:false});c.scale(1024/w,1024/h);draw(c,w,h);
  return atlases.push(a)-1;
 }
 let start=0;
 function point(p,n,m,s=0,t=0) {
  // 3 position, 3 normal, 3 albedo, 4 material parameters, 2 uv.
  if(start+15>data.length){const a=new Float32Array(data.length*2);a.set(data);data=a}
  data[start++]=p[0];data[start++]=p[1];data[start++]=p[2];
  data[start++]=n[0];data[start++]=n[1];data[start++]=n[2];
  for(let k=0;k<7;k++)data[start++]=m[k];
  data[start++]=s;data[start++]=t;i+=15;
 }
 function tri(a,b,c,m){
  const n=unit(cross(sub(b,a),sub(c,a)));point(a,n,m);point(b,n,m);point(c,n,m);
 }
 function plane(c,w,d,m,a=0){
  for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
   point(plus(c,yaw([(u-.5)*w,0,(v-.5)*d],a)),[0,1,0],m,u,v);
  }
 }
 function box(c,d,m,r=0,a=0){
  const h=scale(d,.5);r=Math.max(0,Math.min(r,Math.min(...h)*.98));
  const core=h.map(l=>l-r);
  for(let k=0;k<3;k++)for(const sign of [-1,1]){
   const u=(k+1)%3,v=(k+2)%3;
   const row=j=>r?[-h[j],-core[j],core[j],h[j]]:[-h[j],h[j]];
   const X=row(u),Y=row(v),l=X.length,verts=[];
   for(let y of Y)for(let x of X){
    let p=[0,0,0],n=[0,0,0];p[k]=sign*h[k];p[u]=x;p[v]=y;n[k]=sign;
    if(r){
     const b=p.map((x,j)=>Math.max(-core[j],Math.min(x,core[j])));
     n=unit(sub(p,b));p=plus(b,scale(n,r));
    }
    verts.push([plus(c,yaw(p,a)),yaw(n,a)]);
   }
   for(let y=0;y<l-1;y++)for(let x=0;x<l-1;x++){
    const j=y*l+x;
    for(const off of sign>0?[0,1,l+1,0,l+1,l]:[0,l+1,1,0,l,l+1]){
     const [p,n]=verts[j+off];point(p,n,m);
    }
   }
  }
 }
 function rod(a,b,r,m,R=r,sides=24){
  const vec=sub(b,a),d=unit(vec),u=unit(cross(d,Math.abs(d[1])<.8?[0,1,0]:[1,0,0])),v=cross(d,u);
  const circle=t=>plus(scale(u,Math.cos(t)),scale(v,Math.sin(t)));
  const normal=t=>unit(plus(circle(t),scale(d,(r-R)/(Math.hypot(...vec)||1))));
  for(let j=0;j<sides;j++){
   const f=TAU*j/sides,g=TAU*(j+1)/sides,q=circle(f),w=circle(g);
   const A=plus(a,scale(q,r)),B=plus(a,scale(w,r)),C=plus(b,scale(w,R)),D=plus(b,scale(q,R));
   const n=normal(sides<=8?(f+g)/2:f),N=sides<=8?n:normal(g);
   if(r){point(A,n,m);point(B,N,m);point(C,N,m);tri(a,B,A,m)}
   if(R){point(A,n,m);point(C,N,m);point(D,n,m);tri(b,D,C,m)}
  }
 }
 function line(p,r,m,s=8){for(let j=1;j<p.length;j++)rod(p[j-1],p[j],r,m,r,s)}
 function ball(p,r,m,s=14){
  const sphere=(a,b)=>[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)];
  for(let j=0;j<s;j++)for(let k=0;k<s/2;k++){
   for(const [x,y] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
    let n=sphere((j+x)*TAU/s,(k+y)*TAU/s-TAU/4);point(plus(p,scale(n,r)),n,m);
   }
  }
 }
 const api={mat,box,rod,ball,line,tri,group,texture,plane};
 build(api);flush();
 return {parts,atlases,data:data.subarray(0,start)};
}
window.forge={plus,sub,scale,dot,unit,cross,yaw,model};
})();