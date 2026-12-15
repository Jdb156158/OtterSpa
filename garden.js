'use strict';
const T=THREE,$=id=>document.getElementById(id),canvas=$('scene');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.OrthographicCamera(-9,9,6,-6,.1,110);
const sun=new T.DirectionalLight(0xffebc1,2.05);
sun.position.set(-7,15,6);
sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:42});
sun.shadow.mapSize.set(2048,2048);
sun.shadow.bias=-.00022;sun.shadow.normalBias=.024;
const sky=new T.HemisphereLight(0xfff6eb,0xffdbcd,1.78);
const poolLight=new T.PointLight(0x71ffed,0,6);
poolLight.position.set(0,3.3,-1.25);
const yardLight=new T.PointLight(0xffb865,0,10);
yardLight.position.set(0,3.7,3);
scene.add(sun,sky,poolLight,yardLight);
const PI=Math.PI,sin=Math.sin,cos=Math.cos,TAU=PI*2;
const clamp=(x,a,b)=>Math.min(b,Math.max(x,a));
let seed=137;
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[Math.floor(rand()*a.length)];
const sphere=new T.SphereGeometry(1,20,14),small=new T.SphereGeometry(1,10,7),
 stone=new T.DodecahedronGeometry(1,0),block=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,14),
 earCone=new T.ConeGeometry(1,1,7),cone=new T.CylinderGeometry(.68,1,1,12),ring=new T.TorusGeometry(1,.095,7,28);
const surface=new T.MeshLambertMaterial(),materials=new Map();
function put(p,m,x,y,z){p.add(m);m.position.set(x,y,z);return m}
function group(p,x=0,y=0,z=0){return put(p,new T.Group(),x,y,z)}
function piece(p,geo,c,x,y,z,w,h,d){
 if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}));
 const m=put(p,new T.Mesh(geo,materials.get(c)),x,y,z);
 m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;return m
}
const box=(p,c,...a)=>piece(p,block,c,...a),egg=(p,c,...a)=>piece(p,sphere,c,...a),
 bead=(p,c,...a)=>piece(p,small,c,...a),rock=(p,c,...a)=>piece(p,stone,c,...a),
 cyl=(p,c,x,y,z,r,h)=>piece(p,rod,c,x,y,z,r,h,r);
function hoop(p,c,x,y,z,r,thick=1){
 const m=piece(p,ring,c,x,y,z,r,r,r*thick);m.rotation.x=PI/2;return m
}
function stick(p,c,a,b,r){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a)),mid=v.clone().multiplyScalar(.5).add(new T.Vector3(...a));
 const m=cyl(p,c,...mid.toArray(),r,v.length());m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
}
// Pack static decorations into one instanced draw per primitive.
function pack(p){
 const sets=new Map();
 p.updateWorldMatrix(true,true);
 const inv=p.matrixWorld.clone().invert();
 p.traverse(m=>{
  if(!m.isMesh)return;
  if(!sets.has(m.geometry))sets.set(m.geometry,[]);
  sets.get(m.geometry).push(m);
 });
 p.clear();
 for(const [geo,parts] of sets){
  const batch=new T.InstancedMesh(geo,surface,parts.length);
  parts.forEach((m,i)=>{batch.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));batch.setColorAt(i,m.material.color)});
  batch.castShadow=batch.receiveShadow=true;p.add(batch);
 }
}
function texture(size,paint){
 const c=document.createElement('canvas');c.width=c.height=size;paint(c.getContext('2d'),size);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
const glow=texture(128,(ctx,n)=>{
 const r=ctx.createRadialGradient(64,64,0,64,64,64);
 r.addColorStop(0,'white');r.addColorStop(.48,'#ffffff9a');r.addColorStop(1,'#ffffff00');ctx.fillStyle=r;ctx.fillRect(0,0,n,n)
});
const plane=new T.PlaneGeometry(1,1);
function shadow(p,x,y,z,w,d,opacity=.38){
 const m=put(p,new T.Mesh(plane,new T.MeshBasicMaterial({map:glow,color:0x542716,transparent:true,opacity,depthWrite:false})),x,y,z);
 m.rotation.x=-PI/2;m.scale.set(w,d,1);return m
}
const wood=0x9e4d28,bark=0x68331f,honey=0xf4ab55,cream=0xfff4d1,black=0x341d21,red=0xe64825,green=0x449452;
const themes=[
 {name:'枫叶汤',icon:'leaf',cost:0,trees:[0xcd3521,0xfc6030,0xff9525,0xe2441d,0xffb528],sand:'#ffc782',roof:0x425065,grass:0x8da333,water:0x47d7c6,coat:0x0c9397,animals:['rabbit','capy','fox','pig','bear']},
 {name:'竹影汤',icon:'bamboo',cost:40,trees:[0x659631,0x9abb2e,0x328057,0xb7d43e],sand:'#f2dca0',roof:0x215c56,grass:0x70ab36,water:0x52d3a8,coat:0xff7556,animals:['panda','pig','bear','rabbit','fox']},
 {name:'初雪汤',icon:'snow',cost:80,trees:[0xaecbdd,0xedf5ff,0xd1e3f7,0xfffbfd],sand:'#e2f2fb',roof:0x555c8e,grass:0xe5f6ff,water:0x6bc4e6,coat:0xd3324b,animals:['kitten','penguin','panda','capy','bear']}
];
const pool={x:0,z:-1.93,w:3.65,d:2.48};
let world,land,theme,groundTex,water,shopX,shopZ,otter,guests,held,step,steam,foam,leaves,waves,compact,marker;
let lamps,fireflies,grill,cart,visitors,line,change;
function floor(){
 groundTex=texture(1536,(ctx,n)=>{
  ctx.fillStyle=theme.sand;ctx.fillRect(0,0,n,n);
  for(let i=0;i<38000;i++){
   ctx.fillStyle=pick(['#fffbcd50','#c88a422e','#fff6df60','#84411e12']);
   ctx.beginPath();ctx.ellipse(rand()*n,rand()*n,rand()*3+.45,rand()*2+.45,0,0,TAU);ctx.fill()
  }
 });
 const base=put(world,new T.Mesh(plane,new T.MeshLambertMaterial({map:groundTex})),0,0,0);
 base.receiveShadow=true;base.scale.set(40,40,1);base.rotation.x=-PI/2;
}
function shade(x,z,w,d,a=.43){
 const ctx=groundTex.image.getContext('2d'),s=groundTex.image.width/40;
 ctx.save();ctx.translate((20+x)*s,(20+z)*s);ctx.scale(w*s,d*s);
 const grad=ctx.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,'rgba(89,40,24,'+a+')');grad.addColorStop(.6,'rgba(124,57,31,'+a*.61+')');grad.addColorStop(1,'rgba(101,39,13,0)');
 ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
function lamp(p,x,y,z,r){
 const pos=p.localToWorld(new T.Vector3(x,y,z));
 const halo=put(world,new T.Sprite(new T.SpriteMaterial({map:glow,color:0xff9b36,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),pos.x,pos.y+.28,pos.z+.25);
 halo.scale.setScalar(r*6.5);
 const light=put(world,new T.Mesh(plane,new T.MeshBasicMaterial({map:glow,color:0xff9332,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),pos.x,.085,pos.z+.48);
 light.rotation.x=-PI/2;light.scale.set(3.6,3.2,1);
 lamps.push({halo,light})
}
function lantern(p,x,y,z,r){
 lamp(p,x,y,z,r);
 cyl(p,bark,x,y+r*1.65,z,.022,r*1.5);
 bead(p,0xff4b2d,x,y,z,r,r*1.35,r);
 for(const sign of [-1,1])cyl(p,black,x,y+r*1.23*sign,z,r*.62,.095);
 for(const q of [-.7,-.42,.42,.7])hoop(p,0xb9321f,x,y+r*q,z,r*.87,.32);
 box(p,0xffdc71,x,y,z+r*.985,r*.5,r*1.1,.04);
 cyl(p,honey,x,y-r*1.67,z,.034,.21);
}
function tiledRoof(p,x,y,z,w,d){
 for(const s of [-1,1]){
  const roof=group(p,x,y,z+s*d*.25);
  roof.rotation.x=s*.38;
  box(roof,bark,0,-.13,0,w,.21,d*.56);
  box(roof,theme.roof,0,0,0,w,.16,d*.56);
  for(let i=0;i<=w/.24;i++)cyl(roof,theme.roof,i*.24-w*.5,.07,0,.095,d*.57).rotation.x=PI/2;
  if(theme===themes[2])box(roof,0xf1fbff,0,.16,0,w+.04,.14,d*.53);
 }
 cyl(p,theme.roof,x,y+d*.105+.06,z,.145,w+.25).rotation.z=PI/2;
}
function bathhouse(x,z){
 const p=group(land,x,0,z);
 box(p,wood,0,1,0,5,3,2.6);
 for(let i=-7;i<=7;i++){
  box(p,i%2?0xbf6938:0xb75f30,i*.33,1.25,1.31,.312,2.5,.12);
  if(Math.abs(i)>3)box(p,0xffc15c,i*.33,1.3,1.405,.25,1.3,.07)
 }
 for(const i of [-2.42,-1.19,1.19,2.42])box(p,bark,i,1.28,1.42,.18,2.56,.16);
 for(const i of [.74,1.3,1.91,2.35])box(p,bark,0,i,1.44,5,.08,.08);
 box(p,black,0,1,1.47,2.25,2,.08);

 for(let i=0;i<3;i++)box(p,wood,0,.09+i*.15,2.1-i*.28,3.15,.18,.45);
 tiledRoof(p,0,3.03,.15,5.83,3.36);
 for(const i of [-1,0,1]){
  box(p,0x1d5366,i*.74,1.66,1.86,.71,1.37,.06);
  box(p,0xffc365,i*.74,1.08,1.91,.7,.028,.022)
 }
 const mark=group(p,0,1.46,1.926);
 const tub=hoop(mark,cream,0,0,0,.23);tub.rotation.x=0;tub.scale.y=.082;
 for(const i of [-1,0,1])stick(mark,cream,[i*.12-.03,.08,0],[i*.12+.03,.295,0],.026);
 for(const s of [-1,1])lantern(p,s*1.85,1.9,1.92,.31);
}
function bush(x,z,r){
 shade(x,z,r*1.15,r,.48);
 for(let i=0;i<6;i++){
  const a=i*2.4,h=(.36+rand()*.32)*r;
  rock(land,pick([0x4c802f,theme.grass,0x779536,0x9bab32]),x+sin(a)*r*.52,h*.4,z+cos(a)*r*.48,h,h,h)
 }
 if(theme===themes[2])rock(land,0xf4fcff,x,.6*r,z,r*.88,r*.33,r*.79);
 else if(rand()<.62)for(let i=0;i<6;i++)bead(land,i%2?cream:0xffae1f,x+sin(i*4)*r*.48,r*.78+rand()*.09,z+cos(i*4)*r*.5,.081,.081,.081)
}
function tree(x,z,r){
 shade(x,z,1.85*r,1.4*r,.5);
 piece(land,cone,bark,x,1.2*r,z,.33*r,2.5*r,.31*r);
 const c=pick(theme.trees);
 for(let i=0;i<8;i++){
  const a=i*2.4,h=(2.4+rand()*.85)*r,dx=sin(a)*r*(i?1.02:0),dz=cos(a)*r*(i?.87:0);
  if(i<5)stick(land,bark,[x,1.14*r,z],[x+dx,h,z+dz],.14*r);
  const col=i%3?c:pick(theme.trees);
  rock(land,col,x+dx,h,z+dz,1.1*r,r*.89,r*1.04);
  if(theme!==themes[2]&&z>-9)for(let k=0;k<9;k++){
   const v=cos(k*2.4+i),u=sin(k*2.4+i),a=sin(k+i)*.47+.31;
   const leaf=piece(land,leafGeo,pick(theme.trees),leafGeo,x+dx+v*r*cos(a),h+r*.83*sin(a),z+dz+u*r*cos(a),r*.174,1,r*.174);
   leaf.rotation.x=u*.97;leaf.rotation.z=-v*.8;leaf.rotation.y=k*1.3
  }
  for(let j=0;j<7;j++){
   const b=rand()*TAU,size=(.23+rand()*.29)*r;
   rock(land,j%3?col:pick(theme.trees),x+dx+cos(b)*r*.88,h+(.6-rand())*r,z+dz+sin(b)*r*.84,size,size*.74,size)
  }
 }
}
function bamboo(x,z,h){
 for(let i=0;i<4;i++){
  const dx=x+rand()*.6,height=h*(.75+rand()*.5);
  cyl(land,0x619034,dx,height*.5,z,.089,height);
  for(let j=.65;j<height;j+=.65){
   cyl(land,0xb6c451,dx,j,z,.098,.044);
   if(j>1.6)bead(land,0x448239,dx+.24*sin(j*10),j,z,.09,.42,.1).rotation.z=sin(j*10)*1.12
  }
 }
}
function grounds(){
 floor();
 shade(0,-1.9,5.1,3.45,.72);
 bathhouse(-2.32,-6.45);
 for(let i=-36;i<=36;i++){
  const x=i*.42,z=-5.7;
  if(x>-4.95&&x<.24)continue;
  cyl(land,i%2?0xe49145:0xf2a14b,x,.85,z,.2,1.68+rand()*.15);
  if(i%3===0)bush(x,z+.33,.58+rand()*.44)
 }
 for(const y of [.57,1.26]){
  box(land,wood,7.88,y,-5.46,15.4,.1,.09);box(land,wood,-10.28,y,-5.46,10.6,.1,.09)
 }
 for(let i=-8;i<=8;i++){
  tree(i*2,-9.6+rand(),1.15+rand()*.72);
  if(i%2===0&&i>=1)tree(i*2,-6.74,1.19);
  if(theme===themes[1]||i===-3||i===2)bamboo(i*1.65,i>=-3&&i<=0?-9.65:-5.55,3.7)
 }
 for(let i=0;i<8;i++){
  const x=.8+i*1.05;
  const y=2.75+Math.pow(i-3.5,2)*.057;
  if(i<7)stick(land,bark,[x,y,-5.19],[x+1.05,2.75+(i-2.5)**2*.057,-5.19],.028);
  lantern(land,x,y-.48,-5.19,.225)
 }
 for(const side of [-1,1]){
  for(let j=-5;j<12;j++){
   const x=side*((compact?6.6:9.16)+rand()*.85);
   bush(x,j,1.18);
   if(j%3===0)tree(x+side*(j>1?1.36:.52),j,1.11+rand()*.47);
   if(j%2===0)tree(x+side*3,j,1.32+rand()*.54)
  }
  for(let j=0;j<8;j++){
   const x=side*(2.32+j*1.27),z=(compact?8.12:5.98)+rand()*.62;
   bush(x,z+(side<0?1.26:0),1.02);bush(x,z+1.43,1.13);
   if(j%2===1)tree(x+side*(side<0?3.31:1.5),z+(side<0?3.85:2.89),.94+rand()*.19)
  }
  for(let j=0;j<8;j++){
   const x=side*(2+j*.62),z=compact?7.3:5.56;
   cyl(land,bark,x,.39,z,.08,.78);
   box(land,wood,x+.26*side,.55,z,.79,.14,.12)
  }
 }
 if(compact){
  for(const s of [-1,1]){
   const post=group(land,s*1.88,0,8.69);
   cyl(post,bark,0,1.22,0,.117,2.46);
   box(post,wood,0,2.34,0,.78,.132,.16);lantern(post,-s*.28,1.82,0,.254);
   for(let i=0;i<5;i++)bush(s*(2.53+i*.56),10.6,.98)
  }
 }
 {
  const x=compact?2.55:3.15,z=compact?5.76:4.45;
  const light=group(land,x,0,z);lamp(light,0,1.06,0,.28);
  shade(x,z,.89,.61);
  const grey=0x887468;
  rock(light,grey,0,.12,0,.48,.26,.47);
  cyl(light,grey,0,.49,0,.157,.7);
  box(light,grey,0,.829,0,.66,.14,.65);
  box(light,0xffde78,0,1.04,0,.386,.36,.39);
  for(const sx of [-1,1])for(const sz of [-1,1])box(light,bark,.21*sx,1.04,.21*sz,.06,.4,.06);
  piece(light,earCone,grey,0,1.37,0,.61,.46,.61);
  bead(light,grey,0,1.629,0,.127,.132,.129);
 }
 const z0=compact?6.05:4.41;
 for(let j=0;j<9;j++){
  for(let i=0;i<3;i++){
   const x=(i-1)*.94+sin(j)*.21;
   box(land,pick([0xc89a74,0xd9a677,0xeabc8e]),x,.012,z0+j*.64,.905,.073,.6).rotation.y=rand()*.075;
  }
 }
 for(let i=0;i<68;i++){
  const x=rand()*15-7.5,z=rand()*11-5;
  if(Math.abs(x)<3.97&&z<.68)continue;
  rock(land,0xd99c68,x,.028,z,.04+rand()*.069,.058,.08);
  if(i%3===0)for(let j=-1;j<=1;j++)bead(land,theme.grass,x+.08*j,.085,z+.08,.04,.17,.037).rotation.z=-j*.57
 }
}
function towel(p,x,y,z){
 for(let i=0;i<3;i++){
  const a=group(p,x,y+i*.125,z);a.rotation.y=i*.1;
  box(a,0xfff9e9,0,0,0,.55,.125,.37);
  for(const s of [-1,1])cyl(a,0xfff9e9,.275*s,0,0,.062,.37).rotation.x=PI/2;
  box(a,i%2?0xff9281:0x48bebb,.178,0,.19,.044,.124,.015)
 }
}
function tea(p,x,y,z){
 cyl(p,bark,x,y,z,.32,.055);
 piece(p,cone,0xfff2cd,x,y+.153,z,.248,.26,.248).rotation.z=PI;
 cyl(p,0x73aa36,x,y+.287,z,.216,.012);
 hoop(p,0x3c9787,x,y+.231,z,.221,.75);
 bead(p,0x318144,x+.09,y+.31,z,.1,.028,.048).rotation.z=-.35;
}
function dango(p){
 stick(p,honey,[-.3,-.072,0],[.306,.245,0],.026);
 for(let j=0;j<3;j++){
  const x=j*.162-.14;
  const ball=egg(p,[0x8bc14b,0xfff2d9,0xff8f9c][j],x,.026+j*.082,0,.115,.112,.116);
  ball.rotation.z=.43;
  bead(p,cream,x-.036,.1+j*.082,.071,.026,.025,.014)
 }
}
function sweetCart(){
 const {x,z}=cart;
 shade(x,z,1.37,.93,.62);
 const p=group(land,x,0,z);p.rotation.y=-.16;
 for(const s of [-1,1]){
  cyl(p,bark,s*.63,.33,0,.373,.13).rotation.z=PI/2;
  cyl(p,honey,s*.71,.33,0,.156,.14).rotation.z=PI/2;
 }
 box(p,wood,0,.472,0,1.55,.57,.82);
 for(let i=-2;i<=2;i++)box(p,i%2?0xe26444:cream,i*.29,.536,.43,.285,.41,.045);
 box(p,honey,0,.805,0,1.78,.14,1);
 box(p,0x512e26,0,.889,0,1.43,.08,.79);
 for(let j=-4;j<=4;j++)box(p,0x965749,.15*j,.945,0,.038,.04,.73);
 for(const i of [-1,1]){
  const skewer=group(p,i*.42,1.09,0);skewer.rotation.y=PI*.5;skewer.rotation.x=.5;
  dango(skewer)
 }
 for(const i of [-1,1])mist(x+i*.21,1.12,z,.55);
 lamp(p,0,.93,0,.23);
 grill=group(world,x,1.21,z);dango(grill);grill.visible=false;
}
function stalls(){
 for(const s of [-1,1]){
  const x=s*shopX,z=shopZ;
  shade(x,z,2,1.46,.69);
  const p=group(land,x,0,z);p.rotation.y=-s*.27;
  box(p,bark,0,.41,0,2.33,.79,1.18);
  for(let i=-4;i<=4;i++)box(p,i%2?0xab5829:0xc77133,i*.25,.42,.594,.225,.8,.055);
  for(const y of [.12,.68])box(p,wood,0,y,.622,2.37,.072,.072);
  box(p,honey,0,.86,0,2.52,.16,1.39);
  for(const u of [-1,1])cyl(p,bark,1.01*u,1.26,-.46,.079,2.48);
  if(s<0){
   tiledRoof(p,0,2.54,-.45,2.97,1.52);
   for(let i=-2;i<=2;i++){
    const c=i%2?0x38897c:0x2b6f62;
    box(p,c,i*.49,1.98,.3,.47,.45,.06);
    box(p,0xffe7a8,i*.49,1.82,.335,.45,.038,.01)
   }
   lantern(p,-1.24,1.76,.19,.195);
   tea(p,.64,.98,.27);tea(p,-.02,.98,.27);
   egg(p,0x11645a,-.68,1.21,.05,.331,.273,.327);
   cyl(p,0x215044,-.68,1.44,.05,.22,.07);bead(p,honey,-.68,1.52,.05,.073,.072,.072);
   stick(p,0x11645a,[-.51,1.18,.12],[-.253,1.42,.22],.082);
   hoop(p,bark,-.68,1.48,.03,.278).rotation.x=0;
  }else{
   stick(p,wood,[-1.29,2.39,-.45],[1.29,2.39,-.45],.073);
   for(let i=-1;i<=1;i++){
    box(p,i===0?0xffdb98:0xf4f3e3,i*.613,1.92,-.438,.54,1,.12);
    for(let j=0;j<2;j++)box(p,0xe47051,i*.613,1.55+j*.08,-.37,.54,.05,.013)
   }
   towel(p,-.56,1.01,.21);towel(p,.17,1.01,.21);towel(p,-.45,1.38,.19);
   cyl(p,wood,.79,1.12,.12,.29,.38);hoop(p,honey,.79,1.28,.12,.276);
   for(let i=-1;i<=1;i++)cyl(p,cream,.792+i*.126,1.37,.15,.094,.32).rotation.z=-i*.47;
  }
  bush(x+s*1.55,z-.96,.86);
  bush(x+s*1.49,z+.81,.7);
 }
}
function mist(x,y,z,r){
 const m=put(world,new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,opacity:.26,depthWrite:false})),x,y,z);
 steam.push({m,x,y,z,r,k:rand()});
}
const reflections=texture(256,(ctx,n)=>{
 ctx.fillStyle='#e1eeec';ctx.fillRect(0,0,n,n);
 for(let i=0;i<135;i++){
  const x=rand()*n,y=rand()*n;
  ctx.fillStyle=i%3?'#c0e3e347':'#ffffff94';
  ctx.beginPath();ctx.ellipse(x,y,rand()*13+2,rand()*2+1,rand()*.47,0,TAU);ctx.fill()
 }
});
reflections.wrapS=reflections.wrapT=T.RepeatWrapping;reflections.repeat.set(2,2);
function onsen(){
 const {x,z,w,d}=pool;
 for(let i=0;i<33;i++){
  const a=i*TAU/33,X=x+sin(a)*w,Z=z+cos(a)*d,h=.45+rand()*.21,r=.49+rand()*.25;
  const m=rock(land,pick([0x99705b,0xa18068,0x805f53,0xbb9071,0xb58868]),X,.24,Z,r,h,r*.91);m.rotation.y=a+rand();m.rotation.x=rand()*.5;
  shade(X,Z,.97,.89,.66);
  if(theme===themes[2])rock(land,0xfffafa,X,h+.14,Z,r*.82,.234,r*.8);
  if(i%3===0)rock(land,theme.grass,X+sin(a)*.25,.46,Z+cos(a)*.28,.45,.295,.45);
  if(i%2)rock(land,0x85654e,X+sin(a)*.63,.14,Z+cos(a)*.63,.33,.26,.25)
 }
 const base=cyl(land,0x209f97,0,.24,z,1,.48);base.scale.set(w,.46,d);
 water=put(world,new T.Mesh(new T.CylinderGeometry(1,1,.05,60),new T.MeshPhongMaterial({color:theme.water,map:reflections,shininess:55,specular:0x93ffdf,transparent:true,opacity:.86})),0,.556,z);
 water.scale.set(w,1,d);water.receiveShadow=true;
 const sp=group(land,2.36,0,-4.29);
 cyl(sp,0x6c8332,0,1,0,.19,2.14);
 for(const j of [1.23,1.94])cyl(sp,0xb9a963,0,j,0,.202,.068);
 stick(sp,0xb4ac49,[0,1.84,-.25],[0,1.61,1.15],.162);
 stick(sp,0x554226,[0,1.61,1.145],[0,1.61,1.16],.117);
 cyl(sp,0xabffff,0,1.055,1.17,.066,.957);
 for(let j=0;j<3;j++){
  const m=hoop(world,0xd5fff4,2.36,.598,-3.12,.4,.4);m.castShadow=false;waves.push(m);
 }
 for(let i=0;i<26;i++){
  const a=rand()*TAU,r=Math.sqrt(rand())*.81,X=sin(a)*w*r,Z=z+cos(a)*d*r;
  const m=bead(world,0xb9ffef,X,.596,Z,.098,.012,.03);m.castShadow=false;
  foam.push({m,k:a,x:X,z:Z});
  if(i%2===0)mist(X,.69,Z,1.33)
 }
 for(let i=0;i<5;i++){
  const x=sin(i*1.56)*2.99,Z=z+cos(i*1.56)*1.82;
  bead(land,0xffab11,x,.63,Z,.137,.133,.137);bead(land,green,x+.04,.77,Z,.106,.032,.056)
 }
 mist(-shopX,1.3,shopZ+.22,.62)
}
const leafGeo=(()=>{
 const shape=new T.Shape();
 for(let i=0;i<14;i++){const a=TAU*i/14,r=i%2?.51:1;shape.lineTo(cos(a)*r,sin(a)*r)}
 shape.closePath();const geo=new T.ShapeGeometry(shape);geo.rotateX(-PI/2);return geo
})();
function scatter(){
 for(let i=0;i<400;i++){
  const x=rand()*22-11,z=rand()*17-7;
  const c=pick(theme.trees),r=.063+rand()*.09;
  if(i<28){
   const m=piece(world,theme===themes[2]?small:leafGeo,c,x,rand()*7,z,r,r,r);m.castShadow=false;
   leaves.push({m,x,z,s:.45+rand()*.79});
  }
  if(z<.88&&Math.abs(x)<4)continue;
  piece(land,leafGeo,c,x,z>4.25?.059:.015,z,r,1,r).rotation.y=rand()*TAU
 }
}
const fur={otter:0x9e4b24,rabbit:0xfff4e6,fox:0xf67b21,bear:0xaa6235,capy:0xcd833f,panda:0xfff9ef,pig:0xffaf9c,kitten:0xfff9ee,penguin:0x304566};
function animal(parent,kind){
 const p=group(parent),f=fur[kind],ot=kind==='otter',cap=kind==='capy',rabbit=kind==='rabbit',panda=kind==='panda',fox=kind==='fox',pig=kind==='pig';
 const cat=kind==='kitten',penguin=kind==='penguin';
 const h=ot?.94:.655,skin=ot?0xffdb9b:cream;
 egg(p,ot?theme.coat:f,0,.481,0,.47,.49,.405);
 egg(p,f,0,h,0,.625,.515,.547);
 if(penguin){
  egg(p,cream,0,h-.006,.266,.523,.415,.338);
  egg(p,cream,0,.28,.22,.327,.275,.254)
 }
 if(cat)for(let j=-1;j<=1;j++)bead(p,0xbea89b,j*.116,h+.388,.307,.04,j?.086:.128,.068).rotation.x=-.6;
 if(ot||fox)egg(p,skin,0,h-.15,.18,.595,.327,.416);
 for(const s of [-1,1]){
  if(rabbit){
   egg(p,f,s*.259,h+.489,0,.159,.478,.149).rotation.z=-s*.19;
   egg(p,0xff9e93,s*.276,h+.528,.091,.094,.343,.081).rotation.z=-s*.19;
  }else if(fox||cat){
   const ear=piece(p,earCone,f,s*.393,h+.437,0,.234,.58,.234);ear.rotation.z=-s*.29;
   piece(p,earCone,cat?0xff9689:0x893821,s*.408,h+.45,.098,.146,.36,.146).rotation.z=-s*.29;
  }else if(!penguin){
   egg(p,panda?black:f,s*.458,h+.37,-.038,.168,.17,.138);
   egg(p,panda?black:pig?0xe57b75:0x7b3e28,s*.467,h+.37,.042,.091,.098,.083)
  }
  const ex=s*(cap?.333:.244),ey=h+.084,eyeZ=penguin?.562:.506;
  if(panda)egg(p,black,ex,ey,.46,.157,.185,.072).rotation.z=s*.48;
  if(cap)egg(p,black,ex,ey,.461,.087,.027,.04).rotation.z=s*.08;
  else{
   egg(p,black,ex,ey,eyeZ,.056,.075,.049);
   bead(p,0xffffff,ex-.014,ey+.028,eyeZ+.043,.019,.021,.014)
  }
  egg(p,0xff8b7f,s*.382,h-.026,.433,.087,.041,.039);
  if(!ot)egg(p,panda?black:f,s*.375,.276,.361,.137,.144,.165);
 }
 if(penguin){
  egg(p,0xffab22,0,h-.024,.609,.127,.065,.095)
 }else if(cap||pig){
  egg(p,pig?0xf68180:0x83442d,0,h-.066,.491,.245,.178,.165);
  for(const s of [-1,1])bead(p,black,s*.073,h-.011,.647,.021,.034,.023)
 }else{
  if(!rabbit)for(const s of [-1,1])egg(p,skin,s*.082,h-.039,.519,.146,.113,.107);
  egg(p,black,0,h+.005,rabbit?.545:.615,.066,.046,.051);
  for(const s of [-1,1])bead(p,black,s*.036,h-.073,rabbit?.546:.619,.045,.014,.012).rotation.z=.35*s;
 }
 if(ot){
  cyl(p,0xe45231,0,.571,0,.482,.133).scale.z=.412;
  for(const s of [-1,1])box(p,cream,s*.115,.631,.385,.089,.32,.057).rotation.z=-s*.72;
  box(p,honey,0,.541,.418,.15,.113,.057);
  const cap=group(p,-.14,h+.499,-.043);cap.rotation.z=.16;
  for(let i=0;i<2;i++)box(cap,0xfff7e6,0,i*.056,0,.572,.082,.37);
  box(cap,0x4ac2b8,-.151,.095,0,.043,.022,.38);
 }else if(!rabbit){
  bead(p,0xff9a07,.058,h+.607,.024,.166,.162,.166);
  bead(p,green,.147,h+.76,.021,.128,.048,.066).rotation.z=.41
 }else{
  for(let i=0;i<5;i++)bead(p,0xff6b64,.348+sin(i*TAU/5)*.087,h+.379+cos(i*TAU/5)*.086,.269,.066,.065,.052);
  bead(p,0xffc62d,.348,h+.379,.331,.052,.052,.039);
 }
 pack(p);return p
}
function cast(){
 otter=group(world,0,0,compact?3.61:2.77);otter.rotation.y=-.31;
 otter.body=animal(otter,'otter');
 otter.tail=egg(otter,0x7f371c,.18,.307,-.599,.236,.211,.582);otter.tail.rotation.x=.33;
 otter.paws=[];otter.feet=[];
 for(const s of [-1,1]){
  otter.paws.push(egg(otter,fur.otter,s*.438,.506,.235,.124,.217,.152));
  otter.feet.push(egg(otter,bark,s*.22,.122,.096,.148,.132,.192))
 }
 shadow(otter,0,.064,0,1.92,1.33,.51);
 held=[group(otter),group(otter),group(otter)];dango(held[2]);
 tea(held[0],0,0,0);towel(held[1],0,.05,0);
 for(const o of held){o.visible=false;pack(o)}
 visitors=theme.animals.map(kind=>{
  const m=animal(world,kind),robe=group(m),feet=[];
  cyl(robe,theme===themes[2]?0x9f4458:0x427789,0,.255,0,.45,.37);
  cyl(robe,0xffb241,0,.175,0,.462,.09);
  for(const s of [-1,1])feet.push(egg(robe,fur[kind],s*.205,-.008,.09,.154,.132,.185));
  const shade=shadow(world,0,.077,0,1.55,.98,.45);
  return {kind,m,robe,feet,shade}
 });
 line=visitors.slice(3);change=null;
 line[1].m.visible=line[1].shade.visible=false;
 guests=visitors.slice(0,3).map((visitor,i)=>{
  const x=(i-1)*2.037,z=i===1?-2.22:-1.283;
  const ripple=hoop(world,0xaaffec,x,.587,z,.58,.27);ripple.castShadow=false;
  const cup=group(world),cloth=group(world),skewer=group(world);
  tea(cup,0,0,0);towel(cloth,0,0,0);dango(skewer);
  for(const obj of [cup,cloth,skewer]){pack(obj);obj.visible=false}
  cloth.scale.set(.81,.43,.83);cloth.rotation.x=.42;
  return {x,z,visitor,cup,cloth,skewer,ripple,want:i,happy:0,changing:false}
 });
 marker=hoop(world,cream,0,.084,0,.33,.4);marker.castShadow=false;marker.visible=false;
}
function rebuild(index){
 if(world){
  world.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.isSprite||m.material?.transparent)m.material.dispose()});
  water.geometry.dispose();groundTex.dispose();scene.remove(world);
 }
 seed=137;theme=themes[index];step=0;
 steam=[];foam=[];waves=[];leaves=[];lamps=[];fireflies=[];
 world=group(scene);land=group(world);
 shopX=compact?3.39:5.52;shopZ=compact?2.43:1.03;
 cart={x:compact?-2.87:-3.76,z:compact?5.82:4.72};
 grounds();stalls();onsen();scatter();sweetCart();pack(land);cast();
 for(let i=0;i<24;i++){
  const m=put(world,new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffed67,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),0,0,0);
  fireflies.push({m,x:rand()*14-7,z:rand()*10-5})
 }
}
function lights(t,night){
 sky.intensity=1.78-night*.57;sky.color.setRGB(1-.64*night,.92-.474*night,.83+.17*night);
 sky.groundColor.setRGB(1-.54*night,.712-.452*night,.61-.15*night);
 sun.color.setRGB(1-.74*night,.83-.52*night,.53+.34*night);
 sun.intensity=2.05-1.13*night;
 poolLight.intensity=night*7;yardLight.intensity=night*25;
 for(const {halo,light} of lamps){
  light.visible=halo.visible=night>.005;
  halo.material.opacity=night*(.86+.07*sin(t*3+halo.position.x));light.material.opacity=(light.position.z<-3?.18:.58)*night
 }
 fireflies.forEach(({m,x,z},i)=>{
  m.visible=night>.2;if(!m.visible)return;
  m.position.set(x+.43*sin(i+t),1.28+.62*cos(i+t*1.44),z+.45*cos(i+t));
  m.scale.setScalar(.121+.072*sin(i+t*3));m.material.opacity=night
 })
}
function stroll(v,x,y,z,angle,phase){
 const {m,robe,feet,shade}=v;
 m.visible=robe.visible=true;
 m.position.set(x,y+.16+.076*Math.abs(sin(phase)),z);
 m.rotation.set(0,angle,.064*sin(phase));m.scale.setScalar(.88);
 feet[0].position.z=.08+.152*sin(phase);feet[1].position.z=.08-.152*sin(phase);
 shade.position.set(x,.077,z);shade.visible=y<.23&&z>1
}
function exchange(a){
 a.changing=true;a.ripple.visible=false;
 change={seat:a,time:0,out:a.visitor};
 a.visitor=line.shift();line.push(change.out)
}
function walkPath(t,dt){
 const waitZ=compact?6.86:5.36;
 if(!change){stroll(line[0],.73,0,waitZ,-.63+.15*sin(t*1.25),.51*sin(t*3));return}
 const {seat:a,out}=change;
 const k=Math.min(1,(change.time+=dt)/2.65),u=clamp(k/.296,0,1),v=clamp((k-.296)/.704,0,1);
 const x=a.x,z=a.z,edge=x===0?1.49:1.13;
 const end=waitZ+6,walk=clamp((k-.1)/.59,0,1),jump=clamp((k-.69)/.31,0,1);
 // Keep the outgoing guest on the left until both have passed on the path.
 const lane=x*.36-.99;
 stroll(out,lane+(x-lane)*(1-u)+(-.75-lane)*Math.min(v*4,1),.21*(1-u)+1.03*sin(PI*u),z+(edge-z)*u+(end-edge)*v,v<.5?-.21:0,t*14);
 const arrive=a.visitor;
 const turn=clamp((walk-.66)/.34,0,1);
 const bank=x*.54+.33;
 stroll(arrive,.73+(bank-.73)*turn+(x-bank)*jump,1.15*sin(jump*PI)+.21*jump,waitZ+(edge-waitZ)*walk+(z-edge)*jump,PI+.32*(.73-x)*(1-jump),t*14);
 const next=clamp((k-.45)/.55,0,1);
 stroll(line[0],.73,0,end+(waitZ-end)*next,PI+2.52*next**6,t*12);
 if(k>=1){
  out.m.visible=out.shade.visible=false;
  a.changing=false;a.ripple.visible=true;
  change=null;refresh();align();fx(2)
 }
}
function ambient(t,dt){
 reflections.offset.set(.042*sin(t*.99),.024*cos(t*1.31));
 guests.forEach((a,i)=>{
  const {m,robe,shade}=a.visitor;
  a.cup.visible=a.happy>0&&a.want===0;
  a.cloth.visible=a.happy>0&&a.want===1;
  a.skewer.visible=a.happy>0&&a.want===2;
  if(a.changing)return;
  robe.visible=shade.visible=false;m.scale.setScalar(1);
  const sip=sin((2.85-a.happy)*2.15)**2;
  const y=.369+sin(t*2.5+i*2)*.043+(a.happy>1?Math.abs(sin((a.happy-1)*PI*2))*.155:0);
  m.position.set(a.x,y,a.z);m.rotation.set(0,(1-i)*.32,sin(t*1.68+i)*.052);
  if(a.cloth.visible)a.cloth.position.set(a.x-.02,y+1.098,a.z+.28);
  if(a.cup.visible){
   a.cup.position.set(a.x+.18*(1-i),y+.285+.198*sip,a.z+.67);
   a.cup.rotation.x=-.46*sip
  }
  if(a.skewer.visible){
   a.skewer.position.set(a.x+.18*(1-i),y+.34+.156*sip,a.z+.71);
   a.skewer.scale.setScalar(.36+.74*a.happy/2.85);a.skewer.rotation.z=.23*sip
  }
  a.ripple.scale.setScalar(.61+sin(t*2+i)*.062)
 });
 waves.forEach((m,i)=>{const k=(t*.82+i/3)%1;m.scale.set(.07+k*.49,.07+k*.49,.31*(1-k))});
 for(const {m,k,x,z} of foam){m.position.x=x+.14*sin(t+k);m.position.z=z+.072*cos(t*1.5+k);m.scale.x=.081+.064*sin(t*3+k)}
 for(const {m,k,x,y,z,r} of steam){
  const v=(t*.344+k)%1;m.position.set(x+v*.38+sin(k*23+t)*.123,y+v*r,z);
  m.material.opacity=sin(v*PI)*.42;m.scale.setScalar((.58+v*.74)*r);
 }
 for(const {m,x,z,s} of leaves){
  m.position.y-=dt*s;if(m.position.y<.1)m.position.y=7.2;
  m.rotation.y=t*s;m.rotation.z=sin(t*2.3+x)*.9;m.position.x=x+sin(t*s+z)*.62
 }
}
