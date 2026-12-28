/* One WebGL2 shot. Shadow map -> shaded geometry -> lens and light volume.
   See bench.js for camera choreography. RGB radiance is stored as c/(1+c)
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
out vec3 P,N,base;
out vec4 m;
out vec2 st;
void main(){
 P=(object*vec4(vertex,1.)).xyz;
 N=mat3(object)*normal;
 m=param; base=color;st=uv;
 gl_Position=vp*vec4(P,1.);
}`;
const depth=`#version 300 es
precision highp float;
void main(){}`;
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
// Soft penumbras cast by the same window muntins on every surface, and in air.
float windowLight(vec3 p){
 vec2 s=p.xz-p.y*L.xz/L.y;
 float u=abs(fract((s.x+.63*s.y+.81)*.205)-.5);
 float v=abs(fract((s.y-.47*s.x-.69)*.24)-.5);
 return .08+.92*smoothstep(.022,.081,u)*smoothstep(.011,.061,v);
}
`;
const surface=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 P,N,base;
in vec2 st;
in vec4 m;
uniform sampler2DArray paper;
uniform highp sampler2D shadow;
uniform mat4 lightVP;
uniform float front,runner,radius;
out vec4 frag;
`+common+`
float shadowPCF(vec3 n){
 vec3 v=(lightVP*vec4(P+n*(radius*.00085),1.)).xyz*.5+.5;
 if(max(abs(v.x-.5),abs(v.y-.5))>.499)return 1.;
 float a=0.;
 vec2 r=1./vec2(textureSize(shadow,0));
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 uv=v.xy+vec2(i,j)*r;
  a+=step(v.z-radius*.000014,textureLod(shadow,uv,0.).r);
 }
 return a/9.;
}
vec3 studio(vec3 r,float rough){
 // Sky fill, two narrow softboxes and the warm reflection off the wood.
 vec3 c=mix(vec3(.057,.032,.018),vec3(.095,.155,.224),smoothstep(-.48,.55,r.y));
 float key=smoothstep(.805-rough*.23,.89+rough*.084,dot(r,normalize(vec3(-.45,.80,-.42))));
 float bars=smoothstep(.033,.07+rough*.24,abs(fract((r.x-.24*r.z)*2.5)-.5));
 float strip=exp(-sq((r.x+.36*r.z-.51)/(.046+.21*rough)))*smoothstep(-.1,.25,r.y);
 float rim=exp(-sq((r.y-.05)/(.043+.17*rough)));
 c+=vec3(1.,.79,.53)*key*mix(bars,1.,rough)*mix(.57,2.5,day);
 c+=vec3(.65,.84,1.)*strip*1.8+vec3(.38,.59,.94)*rim*.69;
 c+=vec3(1.,.47,.15)*exp(-sq((r.x-r.y*.3+.76)/(.085+.2*rough)))*.93;
 return c;
}
void main(){
 vec3 n=normalize(N),v=normalize(eye-P);
 if(dot(n,v)<0.)n=-n;
 float metal=m.x,rough=m.y,tex=m.w;
 vec3 a=base;
 float fleck=hash(floor((P.xz+P.y*.8)*995.));
 vec3 glow=vec3(0.);
 if(tex>0.){
  a*=texture(paper,vec3(st,tex)).rgb;
  if(metal>.5&&tex>2.5){
   // Thin film interference and directional scan on the two patterned dies.
   vec3 spectral=.5+.5*cos(6.283*(vec3(.22,.53,.82)+dot(n,v)*2.75+P.x*.21+P.z*.22));
   a*=.69+.5*spectral;
   float s=P.x<8.?mix(6.04,7.78,smoothstep(14.2,20.8,t)):mix(9.16,10.87,smoothstep(22.,26.7,t));
   glow+=vec3(1.,.48,.11)*exp(-abs(P.x-s)*20.)*a*1.79;
  }else a*=.966+.058*fleck;
 }else if(tex< -4.5){
  vec2 grid=abs(fract(P.xz*6.)-.5);
  a*=.79+.21*smoothstep(.001,.026,min(grid.x,grid.y));
 }else if(tex< -3.5){
  a*=.37+.68*(.5+.5*cos(vec3(.1,2.3,4.9)+dot(v,n)*14.+P.x*2.6+P.z*1.8));
 }else if(tex< -2.5){
  if(P.x>front&&P.y<.1)discard;
  float power=smoothstep(3.48,5.5,t);
  a=mix(vec3(.135,.113,.102),a,power);
  glow+=vec3(1.,.43,.055)*power*(.66+2.5*exp(-8.*abs(P.x-runner)));
 }else if(tex< -1.5){
  a*=.91+fleck*.16;
 }else if(tex< -.5){
  float k=noise(P.xz*vec2(.38,2.3));
  float grain=noise(vec2(P.x*1.7,(P.z+.028*k)*168.));
  a*=.62+.24*k+.18*grain+.10*sin(P.z*53.+5.*k);
  rough+=.09*grain;
 }
 a=pow(max(a,vec3(.0)),vec3(2.2));
 float nl=max(.0,dot(n,L)),nv=max(.002,dot(n,v));
 vec3 h=normalize(L+v);
 float nh=max(.0,dot(n,h)),lv=max(.0,dot(h,v));
 float r2=max(.0015,pow(rough,4.));
 float D=r2/(3.14159*sq(nh*nh*(r2-1.)+1.));
 float k=.125*sq(rough+1.);
 vec3 f0=mix(vec3(.04),a,metal);
 vec3 F=f0+(1.-f0)*pow(saturate(1.-lv),5.);
 vec3 Fr=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-min(nv,1.),5.);
 vec3 spec=F*D/(4.*mix(nv,1.,k)*mix(nl,1.,k));
 float sh=shadowPCF(n);
 float sun=windowLight(P)*sh;
 vec3 diffuse=a*(1.-metal);
 vec3 key=mix(vec3(.77,1.09,1.51),vec3(3.78,2.745,1.62),day);
 vec3 c=(diffuse*.31831+spec)*nl*sun*key;
 vec3 ambient=mix(vec3(.11,.157,.23),vec3(.146,.198,.265),day);
 c+=diffuse*ambient*(.56+.44*n.y)*(.62+.38*sh);
 vec3 R=reflect(-v,n);
 c+=Fr*studio(R,rough)*(.94-.47*rough)*(.71+.29*sh);
 c+=a*m.z+glow;
 if(P.y<.027 && P.x<5.){
  c*=1.-.3*exp(-sq(length((P.xz-vec2(1.04,1.04))/.52)));
  c*=1.-.23*exp(-sq(length(max(abs(P.xz-vec2(1.,-.75))-vec2(1.13,.68),0.)/.2)));
 }
 float travel=5.09+1.74*smoothstep(12.8,16.2,t)+3.13*smoothstep(19.6,24.4,t)
  -.88*smoothstep(25.,28.8,t)+1.38*smoothstep(29.45,33.1,t)+3.40*smoothstep(34.4,38.6,t);
 float z=mix(1.,2.73,smoothstep(25.,28.3,t));
 z-=.68*smoothstep(34.4,38.6,t);
 float dist=length(P.xz-vec2(travel,z));
 c+=smoothstep(12.,13.5,t)*vec3(.95,.42,.071)*exp(-dist*7.4)*(.26+1.22*metal);
 c+=vec3(.27,.61,1.)*exp(-length(P-vec3(13.86,.394,2.05))*5.)*smoothstep(38.,40.,t);
 frag=vec4(c/(c+1.),1.);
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
uniform sampler2D image;
uniform highp sampler2D rangeMap;
uniform vec3 X,Y,Z;
uniform vec4 lens;
uniform vec2 resolution;
`+common+`
vec3 unpackAt(vec2 p){
 vec3 c=textureLod(image,p,0.).rgb;
 return c/max(1.-c,vec3(.032));
}
float distAt(vec2 p){return 1./mix(1./lens.x,1./85.,textureLod(rangeMap,p,0.).r);}
// Closest approach of a view ray to a finite light beam, clipped by depth.
float beam(vec3 d,vec3 a,vec3 b,float maxDist,float w){
 vec3 u=normalize(b-a),v=a-eye;
 float c=dot(d,u);
 float along=clamp((c*dot(v,d)-dot(v,u))/max(.001,1.-c*c),0.,length(b-a));
 vec3 q=v+along*u;
 float r=length(q-clamp(dot(q,d),0.,maxDist)*d)/w;
 return exp(-r*r)*2.7+.46*exp(-r*.6)+.08*exp(-r*.14);
}
void main(){
 vec2 px=1./resolution;
 float z=distAt(uv),D=lens.y;
 float defocus=abs(1.-D/z)*lens.z;
 float blur=clamp(defocus*resolution.y*.016,.4,resolution.y*.016);
 vec3 direction=Z+(uv.x-.5)*2.*X+(uv.y-.5-lens.w)*2.*Y;
 vec3 d=normalize(direction);
 float len=z*length(direction);
 vec3 col=unpackAt(uv)*2.,bloom=vec3(0.);
 float total=2.,ao=0.;
 vec2 q=vec2(.354,.935);
 for(int i=0;i<14;i++){
  float a=(float(i)+.5)/14.;
  q=mat2(-.73737,.67549,-.67549,-.73737)*q;
  vec2 offset=px*q*sqrt(a);
  vec2 sampleUv=uv+offset*blur;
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
 col*=1.-min(.48,ao*.103);
 col+=bloom*.012;
 // Integrate light scattered between the lens and the first opaque surface.
 float shaft=0.;
 for(int i=0;i<8;i++){
  vec3 p=eye+d*min(len,17.)*((float(i)+.5)/8.);
  shaft+=windowLight(p)*smoothstep(.02,.91,p.y);
 }
 vec3 mist=mix(vec3(.13,.27,.39),vec3(.95,.61,.28),day);
 float glow=pow(max(0.,dot(d,L)),6.);
 float haze=(.0017+shaft*.00089)*min(len,19.);
 col=col*exp(-haze*.76)+mist*haze*(.49+glow*4.);
 if(t>36.8){
  vec3 o=vec3(13.86,.398,2.05);
  float u=smoothstep(36.8,38.97,t),v=smoothstep(38.86,41.4,t);
  vec3 source=o+.727*vec3(-1.23,2.05,-2.48);
  col+=vec3(.56,.89,1.)*beam(d,source,mix(source,o,max(.001,u)),len,.018)*u;
  for(int j=-1;j<=1;j++){
   float f=float(j);
   vec3 tint=mix(vec3(.21,.72,1.),vec3(.46,.93,1.),abs(f));
   col+=tint*beam(d,o,o+vec3(f*3.2,4.24-abs(f)*.8,1.56)*max(.001,v),len,.014)*v;
  }
 }
 // A few back-lit airborne grains. Project fixed particles in camera space.
 if(t<15.){
  for(int i=0;i<2;i++){
   vec2 p=(d.xy+eye.xy*.037)*vec2(39.,39.)+float(i)*16.+vec2(t*.14,-t*.05);
   vec2 cell=floor(p);float h=hash(cell);
   float r=length(fract(p)-.5);
   col+=vec3(1.,.73,.31)*smoothstep(.94,1.,h)*exp(-r*r*310.)*day*min(.15,len*.013);
  }
 }
 vec2 mid=uv-.5;
 col*=1.13-.79*dot(mid,mid);
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=pow(clamp(col,0.,1.),vec3(.45455));
 frag=vec4(col+(hash(gl_FragCoord.xy)-.5)*.014,1.);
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
 const g=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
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
 shade.use({});shade.tex('shadow',0);shade.tex('paper',1);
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
 create(map,1,g.LINEAR_MIPMAP_LINEAR);
 g.texImage3D(map,0,g.RGBA8,1024,1024,scene.atlases.length,0,g.RGBA,g.UNSIGNED_BYTE,null);
 scene.atlases.forEach((a,i)=>{if(a)g.texSubImage3D(map,0,0,0,i,1024,1024,1,g.RGBA,g.UNSIGNED_BYTE,a)});
 scene.atlases=null;g.generateMipmap(map);
 const fb=g.FRAMEBUFFER;
 function check(){if(g.checkFramebufferStatus(fb)!==g.FRAMEBUFFER_COMPLETE)throw Error('Incomplete render target')}
 function attach(texture,n,w,h,depth){
  g.activeTexture(g.TEXTURE0+n);g.bindTexture(flat,texture);
  if(depth)g.texImage2D(flat,0,g.DEPTH_COMPONENT24,w,h,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);
  else g.texImage2D(flat,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
  g.framebufferTexture2D(fb,depth?g.DEPTH_ATTACHMENT:g.COLOR_ATTACHMENT0,flat,texture,0)
 }
 const shadow=g.createFramebuffer(),main=g.createFramebuffer(),S=canvas.width<810?1024:2048;
 g.bindFramebuffer(fb,shadow);attach(create(flat,0,g.NEAREST),0,S,S,true);
 g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);check();
 const rgb=create(flat,2,g.LINEAR),distance=create(flat,3,g.NEAREST);
 const L=unit([-.63,.84,-.48]);
 let w,h;
 function draw(pass,trans,t){
  for(const {key,first,size} of scene.parts){
   if((key==='pencil'&&t>5.4)||(key==='draft'&&t>28)||(key==='optic'&&t<9)||
    (key==='rail'&&t<8)||(key==='core'&&t>28)||(key==='guide'&&t>28)||
    (key==='accelerator'&&t<5)||(key==='board'&&t<2)||
    (t>28&&(key==='nearWheel'||key==='farWheel'||key==='rover')))continue;
   pass('object',trans[key]?rigid(trans[key]):identity);
   g.drawArrays(g.TRIANGLES,first,size)
  }
 }
 return function render(t){
  if(w!==canvas.width||h!==canvas.height){
   w=canvas.width;h=canvas.height;g.bindFramebuffer(fb,main);
   attach(rgb,2,w,h,false);attach(distance,3,w,h,true);check()
  }
  const aspect=w/h,{target,eye,d,fov,blur,motion,vertical}=window.workshop.frame(t,aspect);
  const basis=view(eye,target),n=d*.034,f=85,shift=.064+.023*vertical;
  const vp=mul([1/(fov*aspect),0,0,0,0,1/fov,0,0,0,-2*shift,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],basis.view);
  const radius=Math.max(.92,d*Math.max(1,aspect*.71));
  const lightVP=mul([1/radius,0,0,0,0,1/radius,0,0,0,0,-1/29,0,0,0,0,1],view(plus(target,scale(L,29)),target).view);
  const day=1-Math.min(1,Math.max(0,(t-10.5)/18));
  g.enable(g.DEPTH_TEST);
  g.bindFramebuffer(fb,shadow);g.viewport(0,0,S,S);g.clear(g.DEPTH_BUFFER_BIT);
  sun.use({vp:lightVP});draw(sun,motion,t);
  g.bindFramebuffer(fb,main);g.viewport(0,0,w,h);g.clearColor(.066,.123,.176,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  shade.use({vp,lightVP,eye,L,t,day,radius,front:motion.front,runner:motion.x});
  draw(shade,motion,t);
  g.disable(g.DEPTH_TEST);g.bindFramebuffer(fb,null);
  film.use({resolution:[w,h],X:scale(basis.x,fov*aspect),Y:scale(basis.y,fov),Z:scale(basis.z,-1),eye,L,t,day,lens:[n,d,blur,shift]});
  g.drawArrays(g.TRIANGLES,0,3)
 }
}
window.makeLens=makeLens;
})();