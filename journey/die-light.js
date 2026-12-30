/* One WebGL2 shot. Shadow map -> shaded geometry -> lens and light volume.
   See die-geometry.js for camera choreography. RGB radiance is stored as c/(1+c)
   so specular peaks survive on devices without float color targets. */
(() => {
'use strict';
const {plus,sub,scale,cross,unit,dot,model}=window.forge;
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec4 param;
layout(location=4) in vec2 uv;
uniform mat4 vp,object;
uniform float t;
out vec3 P,N,base;
out vec4 m;
out vec2 st;
void main(){
 P=(object*vec4(vertex,1.)).xyz;
 N=mat3(object)*normal;
 if(param.w==2.||param.w==3.)P.y*=max(.0001,smoothstep(6.19,7.65,t));
 m=param; base=color;st=uv;
 gl_Position=vp*vec4(P,1.);
}`;
const section=`
float edge(vec3 p,float rank){
 if(rank<.5)return -1e3;
 float when=7.74+(6.-rank)*.88;
 float width=1.62*pow(1.40,rank-1.);
 float cut=width*(1.64-3.28*smoothstep(when-.59,when+1.16,t));
 return (p.z+.17*p.x-cut)/width;
}
`;
const depth=`#version 300 es
precision highp float;
in vec3 P;
in vec4 m;
uniform float t;
`+section+`
void main(){if(edge(P,m.z)>0.)discard;}`;
const common=`
uniform vec3 eye,L;
uniform float t,day;
float sq(float x){return x*x;}
float saturate(float u){return clamp(u,0.,1.);}
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);
 return fract((a.x+a.y)*a.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`;
const surface=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 P,N,base;
in vec2 st;
in vec4 m;
uniform highp sampler2D wide,mid,detail,marks;
uniform highp sampler2D shadow;
uniform mat4 lightVP;
uniform float front,runner,radius;
out vec4 frag;
`+common+section+`
float shadowPCF(vec3 n){
 vec3 v=(lightVP*vec4(P+n*(radius*.00068),1.)).xyz*.5+.5;
 if(max(abs(v.x-.5),abs(v.y-.5))>.499)return 1.;
 float a=0.;
 vec2 r=1./vec2(textureSize(shadow,0));
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 uv=v.xy+vec2(i,j)*r;
  a+=step(v.z-.00048,textureLod(shadow,uv,0.).r);
 }
 return a/9.;
}
vec3 room(vec3 r,float rough){
 float q=sin(t*.779-1.38)*.36;
 float k=exp(-sq((r.x-.41*r.z-q-.48)/(.088+.21*rough)));
 float u=exp(-sq((r.x+.25*r.z+q*.4+.56)/(.16+.29*rough)));
 float b=exp(-sq((r.y-.09)/(.044+.14*rough)));
 float f=exp(-sq((r.z+.35*r.y+.26)/(.022+.14*rough)));
 float p=exp(-sq((r.z+.35*r.y+.18)/(.012+.06*rough)));
 float w=smoothstep(.18,.97,r.y);
 vec3 col=vec3(.014,.026,.047)+vec3(.12,.165,.21)*w;
 col+=vec3(1.,.817,.54)*k*1.92+vec3(.46,.79,1.02)*u*1.65;
 col+=vec3(.67,.857,1.1)*(.73*b+.65*f+.56*p)+vec3(1.,.45,.13)*pow(max(.0,dot(r,normalize(vec3(-.54,.11,.77)))),14.)*1.4;
 return col;
}
vec3 silicon(vec3 v,vec3 n,vec3 r){
 vec2 x=P.xz;
 vec3 thick=texture(wide,.5+x/556.,-.55).rgb;
 vec3 finer=texture(mid,.5+x/108.,-.37).rgb;
 vec3 local=texture(detail,.5+x/22.,-.35).rgb;
 float rad=max(abs(P.x),abs(P.z));
 vec3 a=mix(thick,finer,1.-smoothstep(34.,52.,rad));
 a=mix(a,local,1.-smoothstep(7.,10.8,rad));
 // Different effective grating periods pick up different wavelengths as the die tilts.
 vec2 q=x-vec2(10.2375,-20.7875);
 float border=267.3475-max(abs(q.x),abs(q.y));
 float wave=.0027*q.y+.0011*q.x+.18*sin(q.x*.011+.36*t)+.105*a.g+.095*a.r+.43*dot(n,v)+.17*sin(t*1.70)+.24;
 vec3 shift=vec3(.07,.39,.73);
 vec3 color=.63+.37*cos(6.283*(shift+wave));
 vec3 flare=.62+.38*cos(6.283*(shift+.41+1.43*wave));
 float reflection=exp(-sq((q.y*.0039+.4-.95*sin(t*.92-.2)-q.x*.0011)*1.75));
 float s=clamp(.07+.96*a.r+.83*a.g+.43*a.b,0.,1.6);
 vec3 c=vec3(.047,.046,.052)+(.014+.21*s)*color*color*(.4+1.58*reflection);
 c+=vec3(.095,.093,.09)*s+.25*flare*(a.b+a.g*.66)+.04*reflection;
 c+=a.r*a.g*.29*(.5+color)+vec3(.019,.017,.014)*s*s;
 c+=.0035*(hash(floor(x*17.))-.5);
 // Etched presentation frame. Only the interior samples real routing.
 if(border<14.){
   vec3 foil=.031+pow(color,vec3(1.6))*(.046+.145*reflection);
   float rim=267.3475-max(abs(q.x),abs(q.y));
   float seam=min(rim, (534.695-abs(q.x)-abs(q.y)-4.6)*.705);
   float dots=1.-smoothstep(.02,.32,fwidth(P.x));
   float mesh=step(.23,fract(q.x*4.6))*step(.23,fract(q.y*4.6));
   foil*=mix(1.,.48+.86*mesh,dots);
   if(seam>9.5)foil=vec3(.013,.015,.019);
   if(seam>11.3)foil=vec3(.10,.11,.14)+.112*color+.04*cos(31.*seam);
   if(seam<.5)foil*=.4;
   vec2 word=vec2((q.x+265.3)/81.,(q.y-259.0)/6.75);
   vec2 logo=vec2((q.x-225.5)/39.,(q.y+265.6)/6.75);
   float a1=texture(marks,word*vec2(.971,.473)).a;
   float a2=texture(marks,logo*vec2(.478,.473)+vec2(0.,.50)).a;
   if(max(abs(word.x-.5),abs(word.y-.5))<.5)foil=mix(foil,vec3(.44,.445,.48),a1*.86);
   if(max(abs(logo.x-.5),abs(logo.y-.5))<.5)foil=mix(foil,vec3(.37,.4,.415),a2*.86);
   c=foil;
 }
 // Locations of predict.direction[0..7] in the seven-stage final DEF (micrometres).
 float show=smoothstep(1.07,1.59,t)*(1.-smoothstep(2.56,2.98,t));
 if(show>.0){
   vec2 loc[8]=vec2[8](vec2(318.32,380.8),vec2(304.52,372.64),vec2(293.94,378.08),vec2(296.24,380.8),vec2(305.44,394.4),vec2(305.44,375.36),vec2(288.88,391.68),vec2(296.24,391.68));
   vec2 pos=vec2(243.11+x.x,232.56-x.y);
   float mark=1000.;
   for(int i=0;i<8;i++){
     vec2 ds=abs(pos-loc[i]-vec2(3.68,1.36))-vec2(3.68,1.36);
     mark=min(mark,max(ds.x,ds.y));
   }
   float aa=max(.03,fwidth(pos.x)*.65);
   float m=1.-smoothstep(-aa,aa,mark);
   vec2 b=abs(pos-vec2(307.28,384.88))-vec2(26.,20.);
   float frame=abs(max(b.x,b.y));
   c=mix(c,vec3(.033,.029,.024),show*.56*(1.-smoothstep(0.,aa,max(b.x,b.y))));
   c+=show*(m*vec3(1.55,.675,.066)+vec3(.76,.59,.33)*(1.-smoothstep(.52,.65+aa,frame)));
 }
 return c;
}
void main(){
 float kind=m.w,cut=edge(P,m.z);
 if(cut>0.)discard;
 vec3 v=normalize(eye-P),n=normalize(N);
 if(dot(n,v)<0.)n=-n;
 vec3 r=reflect(-v,n);
 float rough=m.y,metal=m.x;
 vec3 a=pow(base,vec3(2.2)),glow=vec3(0.);
 float sh=shadowPCF(n);
 if(kind==7.){
  frag=vec4(1.,1.,1.,0.);
  return;
 }
 if(kind==1.){
  vec3 sheet=silicon(v,n,r);
  float macro=1.-smoothstep(5.4,6.21,t);
  sheet=mix(sheet,pow(max(sheet,vec3(.0)),vec3(1.05))*vec3(1.04,1.03,1.025),macro);
  float e=smoothstep(6.27,7.66,t);
  vec3 floorColor=vec3(.037,.041,.047)+vec3(.035,.034,.033)*sh;
  vec3 c=mix(sheet,floorColor,e)*mix(1.,.39+.61*sh,e);
  frag=vec4(c/(1.+c),1.);
  return;
 }
 float grain=hash(floor(P.xz*(kind==5.?2.:1200.)+P.y*12.));
 if(kind==5.){
  float b=length(P.xz-vec2(10.2375,-20.7875));
  float wav=noise(vec2(b*1.053,0.));
  a*=.54+.21*grain+.41*wav;
  rough+=wav*.13;
 }else if(kind==4.){
  a*=.26+.38*noise(vec2(1.,P.y*2.08))+.32*grain;
 }else if(kind==2.||kind==3.){
  float b=noise(vec2((P.x+.019*P.z)*219.,(P.z+P.y)*15.));
  a*=.816+.096*grain+.165*b;
  float mono=smoothstep(6.6,8.32,t);
  a=mix(a,vec3(.76,.76,.76)*(.68+.32*grain),mono);
  rough+=.14*mono;
  rough+=b*.038;
  glow+=vec3(.31,.28,.235)*exp(-abs(cut)*125.)*.5;
  if(kind==3.){
   float pulse=smoothstep(13.0,15.0,t);
   glow+=vec3(1.26,.234,.014)*pulse*(.43+.57*n.y)*(.09+.91*smoothstep(.42,.50,P.z)*(1.-smoothstep(1.11,1.17,P.z)));
   glow+=vec3(.14,.066,.019)*exp(-sq((P.z-(t-13.85)*.82)/.185))*pulse;
  }else{
   float d=length(vec2(P.x+.015,P.y-.143));
   glow+=vec3(.28,.09,.008)*smoothstep(12.14,14.62,t)*exp(-d*7.3)*.62*exp(-sq((P.z-.8)/.47));
  }
 }
 float nl=max(.0,dot(n,L)),nv=max(.002,dot(n,v));
 vec3 h=normalize(L+v);
 float nh=max(.0,dot(n,h)),lv=max(.0,dot(h,v));
 float r2=max(.00085,pow(rough,4.));
 float D=r2/(3.14159*sq(nh*nh*(r2-1.)+1.));
 float k=.125*sq(rough+1.);
 vec3 f0=mix(vec3(.04),a,metal);
 vec3 F=f0+(1.-f0)*pow(saturate(1.-lv),5.);
 vec3 Fr=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-min(nv,1.),5.);
 vec3 spec=F*D/(4.*mix(nv,1.,k)*mix(nl,1.,k));
 vec3 irradiance=a*(1.-metal);
 vec3 c=(irradiance*.318+spec)*nl*sh*vec3(2.45,2.18,1.95);
 c+=irradiance*vec3(.062,.102,.167)*(.68+.31*n.y);
 c+=Fr*room(r,rough)*(.69-.17*rough)*(.35+.65*sh)*(.76+.24*n.y);
 if(kind==2.||kind==3.){
  float gray=dot(c,vec3(.27,.61,.12));
  c=mix(c,vec3(gray)*vec3(.98,1.,1.03),.91*smoothstep(6.6,8.32,t));
 }
 c+=glow;
 if((kind==2.||kind==3.)&&t<7.23)c=mix(silicon(v,n,r),c,smoothstep(6.23,7.23,t));
 frag=vec4(c/(1.+c),1.);
}`;
const screen=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`;
const post=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
uniform float sceneTime;
uniform sampler2D image;
uniform highp sampler2D rangeMap;
uniform vec3 X,Y,Z;
uniform vec4 lens;
uniform mat4 previous;
uniform vec2 resolution;
`+common+`
vec3 unpackAt(vec2 p){
 vec3 c=textureLod(image,p,0.).rgb;
 return c/max(1.-c,vec3(.032));
}
float distAt(vec2 p){return 1./mix(1./lens.x,1./(lens.y*7.),textureLod(rangeMap,p,0.).r);}
// Closest approach of a view ray to a finite light beam, clipped by depth.
void main(){
 vec2 px=1./resolution;
 float z=distAt(uv),D=lens.y;
 if(texture(image,uv).a<.5){frag=vec4(texture(image,uv).rgb,1.);return;}
 float defocus=abs(1.-D/z)*lens.z;
 float blur=clamp(defocus*resolution.y*.0065,.48,2.2);
 vec3 direction=Z+(uv.x-.5)*2.*X+(uv.y-.5-lens.w)*2.*Y;
 vec3 d=normalize(direction);
 vec4 prev=previous*vec4(eye+z*direction,1.);
 vec2 velocity=vec2(0.);
 vec3 col=unpackAt(uv)*2.,bloom=vec3(0.);
 float total=2.,ao=0.;
 vec2 q=vec2(.354,.935);
 for(int i=0;i<9;i++){
  float a=(float(i)+.5)/9.;
  q=mat2(-.73737,.67549,-.67549,-.73737)*q;
  vec2 offset=px*q*sqrt(a);
  vec2 sampleUv=uv+offset*blur+velocity*(fract(float(i)*.61803399)-.5);
  float z2=distAt(sampleUv);
  float weight=mix(1.,.04,smoothstep(.03,.15,(z-z2)/D));
  vec3 v=unpackAt(sampleUv);
  col+=v*weight;total+=weight;
  if(i<9){
   vec2 p=uv+offset*(2.+resolution.y*.015);
   float dd=(z-distAt(p))/D;
   ao+=smoothstep(.0015,.013,dd)*(1.-smoothstep(.019,.115,dd));
   bloom+=max(vec3(0.),unpackAt(uv+offset*resolution.y*.038)-1.19);
  }
 }
 col/=total;
 col*=1.-min(.48,ao*.079);
 col+=bloom*.0013;
 vec2 mid=uv-.5;
 col*=1.10-.39*dot(mid,mid);
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=pow(clamp(col,0.,1.),vec3(.45455));
 frag=vec4(col+(hash(gl_FragCoord.xy)-.5)*.007,1.);
}`;
function view(eye,target){
 const z=unit(sub(eye,target)),x=unit(cross([0,1,0],z)),y=cross(z,x);
 return {x,y,z,view:[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(eye,x),-dot(eye,y),-dot(eye,z),1]}
}
function mul(a,b){
 return new Float32Array(b.map((_,i)=>{
  let j=i%4,k=i-j;
  return a[j]*b[k]+a[j+4]*b[k+1]+a[j+8]*b[k+2]+a[j+12]*b[k+3]
 }))
}
function rigid([p,a,b]){
 const c=Math.cos(a),s=Math.sin(a),C=Math.cos(b),S=Math.sin(b);
 return new Float32Array([c*C,S,-s*C,0,-c*S,C,s*S,0,s,0,c,0,...p,1])
}
const identity=rigid([[0,0,0],0,0]);
function makeLens(canvas){
 const g=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,depth:false,powerPreference:'low-power'});
 if(!g)return null;
 function program(v,f){
  const p=g.createProgram();
  const shaders=[v,f].map((code,i)=>{
   const s=g.createShader(i?g.FRAGMENT_SHADER:g.VERTEX_SHADER);
   g.shaderSource(s,code);g.compileShader(s);g.attachShader(p,s);return s
  });
  g.linkProgram(p);
  if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(shaders.map(s=>g.getShaderInfoLog(s)).join(' ')+g.getProgramInfoLog(p));
  for(const s of shaders)g.deleteShader(s);
  const loc={};
  function uniform(name,val){
   const id=loc[name]??=g.getUniformLocation(p,name);if(id===null)return;
   if(typeof val==='number')g.uniform1f(id,val);
   else if(val.length===16)g.uniformMatrix4fv(id,false,val);
   else g['uniform'+val.length+'f'](id,...val)
  }
  uniform.use=(values)=>{g.useProgram(p);for(const key in values)uniform(key,values[key])};
  uniform.tex=(name,n)=>g.uniform1i(g.getUniformLocation(p,name),n);
  return uniform
 }
 const sun=program(vertex,depth),shade=program(vertex,surface),film=program(screen,post);
 shade.use({});shade.tex('shadow',0);shade.tex('wide',4);shade.tex('mid',5);shade.tex('detail',6);shade.tex('marks',7);
 film.use({});film.tex('image',2);film.tex('rangeMap',3);
 const scene=model(window.workshop.bench);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,scene.data,g.STATIC_DRAW);
 scene.data=null;
 const format=[3,3,3,4,2];let offset=0;
 format.forEach((size,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,size,g.FLOAT,false,60,offset);offset+=size*4});
 const map=g.TEXTURE_2D_ARRAY,flat=g.TEXTURE_2D;
 function create(type,n,filter){
  const a=g.createTexture();
  g.activeTexture(g.TEXTURE0+n);g.bindTexture(type,a);
  for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(type,k,g.CLAMP_TO_EDGE);
  g.texParameteri(type,g.TEXTURE_MIN_FILTER,filter);
  g.texParameteri(type,g.TEXTURE_MAG_FILTER,filter===g.NEAREST?g.NEAREST:g.LINEAR);
  return a
 }
 for(let [k,n] of [['wide',4],['mid',5],['detail',6]]){
  let im=window.loopImages[k],cn=document.createElement('canvas');
  cn.width=im.width;cn.height=im.height;cn.getContext('2d').drawImage(im,0,0);
  create(flat,n,g.LINEAR_MIPMAP_LINEAR);
  g.texImage2D(flat,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,cn);
  g.generateMipmap(flat)
 }
 // A rendering-only nameplate outside the active GDS region.
 const type=document.createElement('canvas');type.width=1024;type.height=192;
 const ink=type.getContext('2d');ink.fillStyle='#fff';
 const glyphs={H:[17,17,17,31,17,17,17],A:[14,17,17,31,17,17,17],O:[14,17,17,17,17,17,14],X:[17,17,10,4,10,17,17],U:[17,17,17,17,17,17,14],N:[17,25,25,21,19,19,17],Z:[31,1,2,4,8,16,31],E:[31,16,16,30,16,16,31],G:[14,17,16,23,17,17,14],C:[14,17,16,16,16,17,14],P:[30,17,17,30,16,16,16],1:[4,12,4,4,4,4,14],7:[31,1,2,4,8,8,8]};
 for(const [n,title] of ['HAOXUAN ZENG','CPU117'].entries())Array.from(title).forEach((c,i)=>{
   (glyphs[c]||[]).forEach((v,j)=>{for(let a=0;a<5;a++)if(v&(16>>a))ink.fillRect((i*6+a)*14,n*96+j*13,14,13)})
 });
 create(flat,7,g.LINEAR_MIPMAP_LINEAR);
 g.texImage2D(flat,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,type);g.generateMipmap(flat);
 const fb=g.FRAMEBUFFER;
 function check(){if(g.checkFramebufferStatus(fb)!==g.FRAMEBUFFER_COMPLETE)throw Error('Incomplete render target')}
 function attach(texture,n,w,h,depth){
  g.activeTexture(g.TEXTURE0+n);g.bindTexture(flat,texture);
  if(depth)g.texImage2D(flat,0,g.DEPTH_COMPONENT24,w,h,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);
  else g.texImage2D(flat,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
  g.framebufferTexture2D(fb,depth?g.DEPTH_ATTACHMENT:g.COLOR_ATTACHMENT0,flat,texture,0)
 }
 const shadow=g.createFramebuffer(),main=g.createFramebuffer(),S=canvas.width<810?768:1536;
 g.bindFramebuffer(fb,shadow);attach(create(flat,0,g.NEAREST),0,S,S,true);
 g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);check();
 const rgb=create(flat,2,g.LINEAR),distance=create(flat,3,g.NEAREST);
 const L=unit([-.63,.84,-.48]);
 let w,h;
 function draw(pass,trans,t){
  for(const {key,first,size} of scene.parts){
   if(key==='mount'&&t>6.23||key.startsWith('trace')&&t<=6.23)continue;
   pass('object',identity);
   g.drawArrays(g.TRIANGLES,first,size)
  }
 }
 return function render(t){
  if(w!==canvas.width||h!==canvas.height){
   w=canvas.width;h=canvas.height;g.bindFramebuffer(fb,main);
   attach(rgb,2,w,h,false);attach(distance,3,w,h,true);check()
  }
  const aspect=w/h,{target,eye,d,fov,blur,motion,vertical,horizontal}=window.workshop.frame(t,aspect);
  const basis=view(eye,target),n=d*.113,f=d*7.,shift=vertical;
  const vp=mul([1/(fov*aspect),0,0,0,0,1/fov,0,0,-2*horizontal,-2*shift,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],basis.view);
  const radius=d*.80;
  const lightVP=mul([1/radius,0,0,0,0,1/radius,0,0,0,0,-1/(d*2.),0,0,0,-1,1],view(plus(target,scale(L,d*2.)),target).view);
  const day=1;
  g.enable(g.DEPTH_TEST);
  g.bindFramebuffer(fb,shadow);g.viewport(0,0,S,S);g.clear(g.DEPTH_BUFFER_BIT);
  sun.use({vp:lightVP,t});draw(sun,motion,t);
  g.bindFramebuffer(fb,main);g.viewport(0,0,w,h);g.clearColor(.969,.966,.954,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  shade.use({vp,lightVP,eye,L,t,day,radius,front:0,runner:0});
  draw(shade,motion,t);
  g.disable(g.DEPTH_TEST);g.bindFramebuffer(fb,null);
  const prev=window.workshop.frame(Math.max(0,t-.009),aspect);
  const previous=mul([1/(fov*aspect),0,0,0,0,1/fov,0,0,-2*horizontal,-2*shift,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],view(prev.eye,prev.target).view);
  film.use({sceneTime:t,previous,resolution:[w,h],X:scale(basis.x,fov*aspect),Y:scale(basis.y,fov),Z:scale(basis.z,-1),eye,L,t,day,lens:[n,d,blur,shift]});
  g.drawArrays(g.TRIANGLES,0,3);return h/(2*d*fov)
 }
}
window.makeLens=makeLens;
})();
