// Each section owns its animation. Only visible scenes render.
(()=>{
const films=[...document.querySelectorAll('.film')];
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function startClip(film,running){
 const video=film.querySelector('video');
 if(!video.src)video.src=video.dataset.file;
 if(running)video.play().catch(()=>{});else video.pause();
}
if(!window.THREE){
 const observer=new IntersectionObserver(items=>items.forEach(entry=>startClip(entry.target,entry.isIntersecting)));
 films.forEach(f=>observer.observe(f));return;
}
const T=THREE,{sin,cos,PI,sqrt,pow}=Math,TAU=2*PI;
let seed=457;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),noise=()=>rnd()+rnd()+rnd()-1.5;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.1,100);
scene.background=new T.Color(0x010508);scene.fog=new T.FogExp2(0x010508,.043);
const roots=films.map(()=>{let g=new T.Group;scene.add(g);return g});
const uniform={tick:{value:0},res:{value:1},rush:{value:0}};
function cloud(parent,kind=0){
 let pos=[],rad=[],col=[],key=[];
 return {add(x,y,z,size,color,alpha=1,id=rnd()){
 pos.push(x,y,z);rad.push(size);col.push(...color.map(c=>c*alpha));key.push(id)
 },end(){
 const geo=new T.BufferGeometry;
 for(let [name,data,num] of [['position',pos,3],['tint',col,3],['radius',rad,1],['seed',key,1]])geo.setAttribute(name,new T.Float32BufferAttribute(data,num));
 const mat=new T.ShaderMaterial({uniforms:uniform,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`attribute float radius,seed;attribute vec3 tint;uniform float tick,res,rush;varying vec3 c;varying float blur;
 void main(){
 vec3 p=position;float t=tick;float a=seed*6.283;
 float amp=0.72+0.28*sin(a*13.+t*2.);
 #if KIND == 1
 p.y=mod(p.y+11.+t*.48,22.)-11.;
 float angle=p.y*.91+t*.76;
 p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
 amp*=.8+1.1*pow(.5+.5*sin(p.y*1.45-t*2.),7.);
 #elif KIND == 4
 p.z=mod(p.z+tick*.95+20.,29.)-20.;
 p.y+=.22*sin(a+tick*.63);
 #elif KIND == 5
 amp*=.6+3.*pow(.5+.5*cos(position.x*2.-position.y-t*2.+seed*.7),14.);
 p*=1.+.022*sin(t*2.1+position.y*1.2);
 #elif KIND == 6
 p.y=mod(p.y+t*(.65+seed*1.4)+2.,7.)-2.;
 amp*=(1.-smoothstep(2.,5.,p.y));
 #endif
 vec4 v=modelViewMatrix*vec4(p,1.);
 float dist=max(1.,-v.z);
 blur=smoothstep(3.,9.,abs(dist-12.));
 gl_Position=projectionMatrix*v;
 gl_PointSize=clamp((radius*res*12./dist)*(1.+blur*1.6),1.,150.);
 c=tint*amp*(1.-blur*.6);}`.replaceAll('KIND',String(kind)),
 fragmentShader:`varying vec3 c;varying float blur;
 void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;if(r>1.)discard;
 float light=exp(-r*5.)*.29+exp(-r*28.)*.78+.19*(1.-smoothstep(.09,.15,r));
 gl_FragColor=vec4(c*light,1.);}`});
 const points=new T.Points(geo,mat);points.frustumCulled=false;parent.add(points);return points;
 }};
}
function lines(parent,coords,color,opacity){
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
 let o=new T.LineSegments(g,new T.LineBasicMaterial({color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));parent.add(o);return o
}
const mint=[.18,1,.62],lime=[.69,1,.18],cyan=[.2,.83,1],white=[.85,1,1],blue=[.24,.48,1],violet=[.6,.34,1];
const dust=cloud(scene,4);
for(let i=0;i<4200;i++)dust.add(noise()*16,noise()*10,rnd()*28-20,1+rnd()**6*10,i%3?mint:cyan,.2+.6*rnd());
dust.end();
// Translucent code panes distributed in depth.
function pane(parent,n,color){
 const cv=document.createElement('canvas');cv.width=620;cv.height=472;
 const c=cv.getContext('2d');c.fillStyle=color;c.strokeStyle=color;
 const script=['import numpy as np','from sklearn.linear_model import LogisticRegression','from sklearn.feature_extraction.text import TfidfVectorizer','','def train(messages, labels):','    tf = TfidfVectorizer()','    X = tf.fit_transform(messages)','    model = LogisticRegression()','    model.fit(X, labels)','    return model, tf','','def predict(model, tf, mail):','    features = tf.transform([mail])','    return model.predict(features)[0]','','#  local inference   /   python','import ollama','models = ollama.list()'];
 c.font='15px monospace';c.fillText(['PHISHGUARD  /  PREDICTOR.PY','LOCAL  /  INFERENCE','DATA  /  TRAIN.PY'][n%3],16,26);
 c.strokeRect(2,2,616,468);c.fillRect(0,38,615,2);
 for(let j=0;j<18;j++){c.globalAlpha=.5+rnd()*.5;c.fillText(('0'+j).slice(-2)+'   '+script[(j+n*3)%18],12,65+j*21)}
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
 const plane=new T.Mesh(new T.PlaneGeometry(6,4.57),new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.56,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));
 parent.add(plane);return plane
}
const panels=[];
for(let j=0;j<11;j++){
 let q=pane(scene,j,j%3?'#73ffbf':'#b1ff61');q.position.set((j%3-1)*7-2,(Math.floor(j/3)-1)*5,-4-rnd()*7);q.rotation.y=noise()*.65;panels.push(q)
}
// Molecular strands, individual cross-links and a suspended particle mist.
const dna=cloud(roots[0],1);
for(let i=0;i<36000;i++){
 const sign=i%2?1:-1,y=rnd()*22-11,w=i%7===0?1.65:i%3?.13:.42;
 dna.add(sign*2.07+noise()*w,y,noise()*w,3+rnd()**4*16,i%4?lime:mint,.3+rnd()*.8)
}
for(let j=0;j<66;j++){
 let y=j/3-11;
 for(let k=0;k<95;k++){
 let x=(k/94-.5)*4.14;
 dna.add(x,y,noise()*.035,5+rnd()*2,k%3?cyan:mint,.95)}
 for(let sign of [-1,1]){dna.add(sign*2.07,y,0,30,white,1.2);dna.add(sign*2.07,y,0,94,lime,.17)}
}
dna.end();
// Processor stack, raised contacts, circuit traces and moving signals.
const chip=roots[1],boxGeo=new T.BoxGeometry(1,1,1);
function box(parent,x,y,z,w,h,d,color,shine=false){
 const mesh=new T.Mesh(boxGeo,shine?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:.38,roughness:.38}));
 mesh.position.set(x,y,z);mesh.scale.set(w,h,d);parent.add(mesh);return mesh
}
scene.add(new T.HemisphereLight(0xc8efff,0x304689,2));
let lamp=new T.DirectionalLight(0xaaddff,3);lamp.position.set(2,6,4);scene.add(lamp);
let glow=new T.PointLight(0x4dcaff,80);glow.position.y=1;chip.add(glow);
const slabs=[],traces=[],connections=cloud(chip,6),board=cloud(chip);
box(chip,0,-2.08,0,32,.16,32,0x081629);
for(let i=0;i<5;i++){
 let slab=new T.Group;slabs.push(slab);chip.add(slab);
 let w=[5.3,4.95,4.5,4.18,3.9][i];
 box(slab,0,0,0,w,.21,w,0x193049);
 box(slab,0,-.12,0,w+.02,.048,w+.02,i%2?0x3b95ff:0x9effff,true);
 let edge=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,.21,w)),new T.LineBasicMaterial({color:0x9fdaff}));slab.add(edge);
 for(let a of [-1,1])for(let j=-13;j<=13;j++){
 box(slab,w*.51*a,.01,j*w/30,.24,.1,.065,0x90b6cd);
 box(slab,j*w/30,.01,w*.51*a,.065,.1,.24,0x90b6cd)
 }
const pins=slab.children.slice(3);
 let batch=new T.InstancedMesh(boxGeo,pins[0].material,pins.length);
 pins.forEach((m,k)=>{m.updateMatrix();batch.setMatrixAt(k,m.matrix);slab.remove(m)});slab.add(batch);
 
}
let cv=document.createElement('canvas');cv.width=cv.height=512;let ink=cv.getContext('2d');
ink.fillStyle='#071932';ink.fillRect(0,0,512,512);ink.strokeStyle='#7ae6ff';ink.lineWidth=3;ink.strokeRect(15,15,482,482);
ink.fillStyle='#cdefff';ink.textAlign='center';ink.font='bold 190px monospace';ink.fillText('AI',256,308);ink.font='26px monospace';ink.fillText('SK  /  LOCAL INFERENCE',256,380);
const die=new T.Mesh(new T.PlaneGeometry(3.65,3.65),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));die.rotation.x=-PI/2;die.position.y=.111;slabs[4].add(die);
for(let j=0;j<4;j++){
 const d=j*PI/2,F=(x,z)=>[cos(d)*x-sin(d)*z,-1.962,sin(d)*x+cos(d)*z];
 for(let i=-23;i<24;i++){
 let z=i*.117,a=3+rnd()*1.9,b=Math.sign(z)*rnd()*2;
 traces.push(...F(2.6,z),...F(a,z),...F(a,z),...F(a+Math.abs(b),z+b),...F(a+Math.abs(b),z+b),...F(13,z+b));
 for(let k=0;k<17;k++)board.add(...F(5+rnd()*8,z+b),rnd()*12,cyan,rnd());
 for(let k=0;k<14;k++)connections.add(...F(1.9+rnd()*.7,z),rnd()*10,cyan,rnd());
 }
}
lines(chip,traces,0x5faaff,.66);board.end();connections.end();
const parts=new T.InstancedMesh(boxGeo,new T.MeshStandardMaterial({color:0x1a3458}),950);
let dummy=new T.Object3D;
for(let i=0;i<950;i++){let x=noise()*13,z=noise()*13;if(Math.abs(x)<3.2&&Math.abs(z)<3.2)x+=Math.sign(x)*4;dummy.position.set(x,-2,z);dummy.scale.set(.08+rnd()*.5,rnd()*.8,.15+rnd()*.6);dummy.updateMatrix();parts.setMatrixAt(i,dummy.matrix)}chip.add(parts);
// Folded hemispheres and synaptic paths
const brain=roots[2],cortex=cloud(brain,5),wires=[],nodes=[];
function fold(a,b,sign){
 const x=cos(a)*sin(b),y=cos(b),z=sin(a)*sin(b);
 const k=1+.065*sin(17*x+3*cos(8*y)+4*z)*cos(14*y+4*sin(z*4))+.034*sin(23*z+4*sin(5*x));
 return [sign*(1.22+1.43*x*k+.12*y),2.08*y*k+.33-.37*z,3.05*z*k*(1+.12*y)]
}
for(let sign of [-1,1]){
 for(let j=0;j<165;j++){
 let a=rnd()*TAU,b=rnd()*PI;
 for(let i=0;i<130;i++){
 let p=fold(a+.35*sin(b*5+j),b,sign);b+=.008;
 cortex.add(...p,1+rnd()*5,j%4?blue:violet,.65);
 if(i%30===0){nodes.push(p);cortex.add(...p,12,cyan,1);cortex.add(...p,36,blue,.35)}
 }}
}
for(let p of nodes)for(let k=0;k<15;k++){
 let q=nodes[Math.floor(rnd()*nodes.length)];if(Math.hypot(...q.map((v,i)=>v-p[i]))<1.22)wires.push(...p,...q)
}
lines(brain,wires,0x699cff,.34);
for(let i=0;i<5000;i++){
 let f=rnd(),a=rnd()*TAU;
 cortex.add((.45+f*.45)*sin(a)+noise()*.12,-3.55+2.4*f,-1.3+f+.56*cos(a),rnd()*6,violet,.65)
}
cortex.end();

let mx=0,my=0,px=0,py=0,time=0;
window.addEventListener('pointermove',event=>{mx=event.clientX/innerWidth-.5;my=event.clientY/innerHeight-.5});
function paint(view){
 const {i,engine,canvas,film}=view;
 const w=film.clientWidth,h=film.clientHeight,mobile=w<=760;
 if(!w||!h)return;
 if(view.w!==w||view.h!==h){
  view.w=w;view.h=h;
  engine.setPixelRatio(Math.min(devicePixelRatio,1.5,1550/w));engine.setSize(w,h,false);
 }
 const t=time+i*3;
 uniform.tick.value=t;
 camera.fov=mobile?(i===0?83:48):45;
 if(!mobile&&w/h<1.46)camera.fov=2*Math.atan(Math.tan(PI/8)*1.46*h/w)*180/PI;
 camera.setViewOffset(w,h,w*(mobile?0:-.223),h*(mobile&&i===0?-.184:.005),w,h);
 camera.position.z=12+.6*sin(t*.6)-(i===0?Math.min(scrollY/h,1)*1.6:0);
 uniform.res.value=canvas.height/850*Math.tan(PI/8)/Math.tan(camera.fov*PI/360);
 const g=roots[i];roots.forEach((item,j)=>item.visible=j===i);
 if(i===0){
  g.rotation.set(.18+py*.6,px*.8,-.31+.16*sin(t*.52));g.position.x=.28*sin(t*.65)
 }else if(i===1){
  g.rotation.set(.84+.24*sin(t*.55)+py*.35,t*.36+.5+px*.7,0,'XYZ');
  slabs.forEach((s,j)=>s.position.y=-1.78+j*(.67+.29*sin(t*1.16)));
  glow.position.y=slabs[4].position.y+.6;
 }else g.rotation.set(.22+py*.5,t*.5+.77+px,-.16,'XYZ');
 panels.forEach((p,j)=>{p.position.y=(Math.floor(j/3)-1)*5+sin(t*.52+j)*.64;p.rotation.y=.46*sin(t*.25+j)+px*.5;p.material.opacity=(i===0?.92:.27)+.11*sin(t*2+j)});
 engine.render(scene,camera);
 canvas.style.opacity=1;
}
const views=films.map((film,i)=>({film,i,canvas:film.querySelector('canvas'),visible:false,slow:0}));
function useClip(v){
 v.clip=true;v.canvas.style.opacity=0;startClip(v.film,v.visible);
 if(v.engine){v.engine.dispose();v.engine=null}
}
const observer=new IntersectionObserver(items=>{
 items.forEach(entry=>{
  const v=views.find(item=>item.film===entry.target);
  v.visible=entry.isIntersecting;v.slow=0;
  if(v.clip){startClip(v.film,v.visible);return}
  if(v.visible&&!v.engine){
   try{
    v.engine=new T.WebGLRenderer({canvas:v.canvas,antialias:false,alpha:false});
    v.canvas.addEventListener('webglcontextlost',()=>useClip(v),{once:true});
   }catch(e){useClip(v)}
  }
 })
});
films.forEach(film=>observer.observe(film));
let last=0;
function animate(now){
 requestAnimationFrame(animate);
 if(document.hidden||now-last<16)return;
 const dt=Math.min(.1,(now-last)/1000);last=now;
 time+=dt;px+=(mx-px)*.055;py+=(my-py)*.055;
 for(const view of views){
  if(!view.visible||!view.engine)continue;
  view.slow=dt>.08?view.slow+1:Math.max(0,view.slow-1);
  if(view.slow>32)useClip(view);else paint(view);
 }
}
requestAnimationFrame(animate);
})();
