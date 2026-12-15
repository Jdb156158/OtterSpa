'use strict';
const arts={
 dango:'<path d="M6 43L39 7" stroke-width="4"/><circle cx="15" cy="33" r="9" fill="#9ed865"/><circle cx="25" cy="23" r="9" fill="#fff9d8"/><circle cx="35" cy="13" r="9" fill="#ff8f97"/><path d="M12 30l2-1m9-9l2-1m6-8l3-2" stroke="white" stroke-width="3"/>',
 book:'<g transform="rotate(12 24 24)"><rect x="7" y="6" width="33" height="38" rx="5" fill="#fff2c7"/><rect x="7" y="3" width="33" height="36" rx="5" fill="#cc6534"/><path d="M13 5v32"/><g fill="#ffeb9b" stroke="none"><path d="M19 27Q24 15 31 24Q38 31 28 30Q16 33 19 27"/><ellipse cx="19" cy="19" rx="2.3" ry="3.4"/><ellipse cx="25" cy="15" rx="2.5" ry="3.6"/><ellipse cx="32" cy="17" rx="2.3" ry="3.3"/></g></g>',
 moon:'<path fill="#ffd866" d="M34 36A18 18 0 1 1 21 5C11 22 24 32 40 28Z"/><path fill="#ffbc46" d="M35 4L37 12L45 15L37 17L35 25L32 17L25 15L32 12Z"/>',
 sun:'<circle cx="24" cy="24" r="12" fill="#ffd85c"/><path d="M24 3v4M24 41v4M3 24h4M41 24h4M9 9l3 3M36 36l3 3M9 39l3-3M36 12l3-3" stroke-width="4"/>',
 tea:'<path fill="#60b397" d="M4 28Q24 20 44 28L39 36Q24 42 9 36Z"/><path fill="#fcffe5" d="M9 20L14 34Q25 39 35 33L39 20Z"/><ellipse cx="24" cy="20" rx="15" ry="6.5" fill="#b6d853"/><path stroke="#388056" d="M22 12Q16 8 21 4M30 12Q26 9 30 6"/><path fill="#539043" d="M20 21Q23 14 31 17Q28 22 20 21Z"/>',
 towel:'<g fill="#fffbe5"><rect x="5" y="27" width="38" height="11" rx="5"/><rect x="7" y="18" width="35" height="10" rx="5"/><rect x="6" y="8" width="33" height="11" rx="5"/></g><path stroke="#e7754e" stroke-width="4" d="M28 12v4m1 5v4m-2 5v5"/><path stroke="#d6a577" d="M11 14h10m-9 10h11m-13 9h9"/>',
 coin:'<circle cx="24" cy="25" r="20" fill="#e38723"/><circle cx="23" cy="22" r="18" fill="#ffcf35" stroke="#a7531e"/><circle cx="23" cy="22" r="13" stroke="#ffed81" fill="#ffb922"/><path d="M23 12L33 22L23 32L13 22Z" fill="#fff593" stroke="#d87e19"/><path stroke="white" d="M10 17Q12 11 18 9"/>',
 heart:'<path fill="#fc6262" stroke="#fffbe6" stroke-width="4" d="M24 42Q-5 22 6 10Q15 1 24 13Q33 1 42 10Q53 22 24 42"/><path stroke="white" d="M11 17Q11 12 16 12"/>',
 map:'<path fill="#ffe29c" d="M3 12L17 6L31 11L43 5L46 36L31 42L17 37L4 43Z"/><path fill="#a1c763" stroke="none" d="M6 14L17 9L17 22L7 28ZM20 34L30 26L43 22L43 34L31 39Z"/><path d="M16 7L17 37M31 13V40" opacity=".4"/><path stroke-dasharray="2 4" d="M10 34Q16 19 21 26Q26 31 30 19"/><path fill="#f87042" d="M31 25Q15 8 31 6Q46 7 31 25Z"/><circle cx="31" cy="13" r="2" fill="white" stroke="none"/>',
 sound:'<path fill="#e88a37" d="M5 17H13L25 7V41L13 31H5Z"/><path stroke-width="3.5" d="M31 17Q38 24 31 31M37 11Q49 24 37 37"/>',
 mute:'<path fill="#ba8969" d="M5 17H13L25 7V41L13 31H5Z"/><path stroke-width="4" d="M32 18L43 30M43 18L32 30"/>',
 leaf:'<path fill="#ff7326" d="M23 37L9 38L11 33L2 25L8 24L7 16L17 21L15 9L20 13L24 2L29 13L34 8L32 21L42 16L40 24L46 25L36 33L39 38L25 37"/><path d="M24 45V20M14 26L24 33L35 25"/>',
 bamboo:'<path stroke="#527536" stroke-width="7" d="M18 43L24 5M28 43L35 17"/><path fill="#9fc844" d="M21 25Q2 25 4 10Q17 12 21 25M24 19Q29 3 44 7Q40 19 24 19Z"/>',
 snow:'<g stroke="#4799bc" stroke-width="4"><path d="M24 4V44M7 14L41 34M7 34L41 14M18 8L24 14L30 8M18 40L24 34L30 40M9 20L16 19L15 11M33 37L32 29L40 28M9 28L16 29L15 37M33 11L32 19L40 20"/></g>'
};
function icon(key){return '<i><svg viewBox="0 0 48 48" fill="none" stroke="#733c21" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+arts[key]+'</svg></i>'}
document.querySelectorAll('[data-art]').forEach(el=>el.outerHTML=icon(el.dataset.art));
const W=()=>innerWidth,H=()=>innerHeight;
function resize(){
 const aspect=W()/H(),height=aspect<.95?Math.max(12.4,9.75/aspect):Math.max(12.9,17.5/aspect);
 camera.left=-height*aspect/2;camera.right=-camera.left;camera.top=height/2;camera.bottom=-height/2;
 camera.position.set(0,24,24+(aspect<.95?-.24:-.98));camera.rotation.x=-PI/4;
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,2100/W()));renderer.setSize(W(),H(),false);
 if(compact!==(aspect<.95)){compact=aspect<.95;build()}else align()
}
function project(x,y,z){
 const v=new T.Vector3(x,y,z).project(camera);
 return {x:(v.x+1)*W()/2,y:(1-v.y)*H()/2}
}
const items=['tea','towel','dango'],names=['热茶','毛巾','三色团子'],sides=['左边的茶铺','右边的毛巾架','左下的团子摊'];
const friends={
 rabbit:['桃桃','小兔','泡完温泉，耳朵尖都暖啦。'],
 capy:['阿柚','水豚','今天也要让柚子稳稳地待在头顶。'],
 fox:['栗子','小狐狸','落叶飘进池子，像一只只小船。'],
 pig:['糯米','小猪','下次想带一整盒点心来野餐！'],
 bear:['松饼','棕熊','我刚刚是不是打了个小呼噜？'],
 panda:['竹卷','熊猫','听着竹叶沙沙响，真想多泡一会儿。'],
 kitten:['雪团','小猫','我的爪子终于暖起来了，喵。'],
 penguin:['冰糖','企鹅','雪落在鼻尖，一下子就化掉啦。']
};
const journal=$('journal');
const ready=a=>!a.changing&&a.happy<=0;

const saveKey='yuzu-inn-v1';
let save={stamps:{},coins:0,visits:0,open:1,area:0,mute:false};
try{Object.assign(save,JSON.parse(localStorage.getItem(saveKey)))}catch{}
const persist=()=>{try{localStorage.setItem(saveKey,JSON.stringify(save))}catch{}};
let audio;
function fx(type){
 if(!window.AudioContext||save.mute)return;
 audio??=new AudioContext();
 if(audio.state==='suspended')audio.resume();
 const t=audio.currentTime,osc=audio.createOscillator(),g=audio.createGain();
 const [f,end,len]=[[310,760,.105],[470,1260,.135],[690,192,.087],[170,520,.22]][type];
 osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+len);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.076,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 osc.connect(g).connect(audio.destination);osc.start(t);osc.stop(t+len)
}
const labels=$('labels'),keys=new Set(),map=$('areas');
let carried=-1,delivery=null,dest=null,pointer=null,joy=null,targets=[],last=0,elapsed=0,toastEnd=0;
let baking=0,clockOffset=0,night=0;
function funds(){
 $('total').textContent=Object.keys(save.stamps).length+'/8';
 $('coins').textContent=save.coins;
 $('map').classList.toggle('ready',save.open<themes.length&&save.coins>=themes[save.open].cost);
 $('place').textContent=theme.name;
 $('sound').innerHTML=icon(save.mute?'mute':'sound');
 $('sound').setAttribute('aria-label',save.mute?'打开音效':'关闭音效');
}
function hint(msg,art){
 if(msg){toastEnd=elapsed+1.65;$('hint').innerHTML=icon(art)+msg;return}
 toastEnd=0;
 if(carried!==-1&&guests.some(a=>ready(a)&&a.want===carried))$('hint').innerHTML=icon(items[carried])+'把'+names[carried]+'送给想要它的客人';
 else if(save.open<3&&save.coins>=themes[save.open].cost)$('hint').innerHTML=icon('map')+'点右上角地图，开放'+themes[save.open].name;
 else{
  const i=guests.find(ready)?.want;
  if(i===undefined){$('hint').innerHTML=icon('heart')+'客人正在换场，歇一会儿吧';return}
  $('hint').innerHTML=icon(items[i])+'点'+sides[i]+'取'+names[i];
 }
}
function refresh(){
 for(const t of targets){
  const a=t.guest,happy=a?.happy>0;
  t.button.hidden=a?a.changing:t.id===2&&baking>0;
  const key=happy?'heart':items[a?a.want:t.id];
  if(key!==t.key){t.button.innerHTML=icon(key);t.key=key}
  t.button.classList.toggle('happy',happy);
  t.button.classList.toggle('target',!happy&&(a?carried===a.want:carried<0&&guests.some(g=>g.want===t.id&&ready(g))));
  t.button.setAttribute('aria-label',a?['左边','中间','右边'][t.id]+'客人'+(happy?'很满意':'需要'+names[a.want]):'取'+names[t.id]);
 }
 funds();hint()
}
function align(){
 const scale=H()/(camera.top*2);
 for(const t of targets){
  const a=t.guest;
  const v=a?project(a.x,a.visitor.kind==='rabbit'?2.38:2.15,a.z):
   t.id===2?project(cart.x,1.46,cart.z):project((t.id?1:-1)*shopX,compact?2.68:3.29,shopZ);
  if(!a&&t.id===2){
   $('baking').style.left=v.x+'px';$('baking').style.top=(v.y-15)+'px'
  }
  const size=clamp(scale*(a?1.05:1.19),compact?37:39,68);
  t.button.style.setProperty('--size',size+'px');
  t.button.style.transform='translate('+v.x+'px,'+v.y+'px)';
 }
}
function build(){
 cancel();dest=null;delivery=null;carried=-1;baking=0;$('baking').hidden=true;
 rebuild(save.area);labels.replaceChildren();targets=[];
 function bubble(id,guest){
  const b=document.createElement('button');
  const t={button:b,id,guest};targets.push(t);
  b.className='marker'+(guest?'':' station');
  b.onclick=()=>choose(t);labels.appendChild(b)
 }
 for(let i=0;i<3;i++)bubble(i,null);
 guests.forEach((a,i)=>{a.want=(i+save.visits)%3;bubble(i,a)});
 refresh();align();
}
function front(x){
 const poolEdge=pool.z+3.52*Math.sqrt(Math.max(0,1-(x/4.46)**2));
 const stallEdge=shopZ+1.2-clamp((shopX-Math.abs(x)-1.22)*3,0,6);
 return Math.max(poolEdge,stallEdge,compact?1.29:.19)
}
function approach(t){
 if(!t.guest&&t.id===2)return {x:cart.x+1.32,z:cart.z-.52,t};
 const x=t.guest?t.guest.x*1.13:(t.id?1:-1)*(shopX-.34);
 return {x,z:front(x)+.08,t}
}
function choose(t){
 if(delivery||map.open||journal.open||baking)return;
 if(t.guest){
  if(t.guest.changing)return;
  if(t.guest.happy>0){hint('谢谢，泡得好舒服！','heart');return}
  const wanted=t.guest.want;
  if(carried!==wanted){fx(2);hint('先去'+sides[wanted]+'取'+names[wanted],items[wanted]);return}
 }
 dest=approach(t);fx(2)
}
function act(t){
 if(delivery||baking)return;
 if(!t.guest){
  if(carried===t.id)return;
  if(t.id===2){
   baking=1.35;t.button.hidden=true;grill.visible=true;$('baking').hidden=false;
   if(carried>=0)held[carried].visible=false;
   carried=-1;fx(2);hint('正在烤三色团子…','dango');return
  }
  carried=t.id;held.forEach((m,i)=>m.visible=carried===i);fx(0);refresh();
  if(!guests.some(a=>ready(a)&&a.want===carried)){
   const i=guests.find(ready)?.want;if(i!==undefined)hint('客人现在想要'+names[i]+'，去换一份吧',items[i])
  }
  return
 }
 const a=t.guest;
 if(!ready(a)||carried!==a.want)return;
 const item=held[carried];
 otter.updateMatrixWorld(true);
 world.attach(item);
 delivery={a,item,from:item.position.clone(),progress:0};
}
function bake(dt){
 baking=Math.max(0,baking-dt);
 const progress=1-baking/1.35;
 const v=clamp((progress-.74)/.26,0,1),p=otter.position;
 grill.rotation.x=progress*TAU*2;
 grill.position.set(cart.x+(p.x-cart.x)*v,1.28+.66*sin(PI*v)-.67*v,cart.z+(p.z+.65-cart.z)*v);
 $('baking').firstElementChild.style.transform='scaleX('+progress+')';
 if(!baking){
  grill.visible=false;$('baking').hidden=true;carried=2;held[2].visible=true;
  held[2].position.set(0,.515,.653);fx(0);refresh()
 }
}
function serve(dt){
 const d=delivery,a=d.a,k=Math.min(1,d.progress+=dt*1.85);
 d.item.position.set(d.from.x+(a.x-d.from.x)*k,d.from.y+((a.want===1?1.45:.68)-d.from.y)*k+1.24*sin(k*PI),d.from.z+(a.z+(a.want===1?.28:.65)-d.from.z)*k);
 d.item.rotation.y=k*TAU;
 if(k<1)return;
 a.happy=2.85;
 otter.add(d.item);d.item.visible=false;d.item.rotation.set(0,0,0);
 delivery=null;carried=-1;
 const kind=a.visitor.kind,first=!save.stamps[kind];
 save.stamps[kind]=(save.stamps[kind]||0)+1;
 save.coins+=10;save.visits++;persist();refresh();fx(1);
 if(first)$('album').animate([{rotate:'0deg'},{rotate:'-13deg',scale:1.23},{rotate:'8deg'},{rotate:'0deg'}],{duration:620});
 const v=project(a.x,1.62,a.z);
 const e=document.createElement('div');e.className='earn';e.innerHTML=icon('coin')+'+10';
 e.style.left=v.x+'px';e.style.top=v.y+'px';labels.append(e);e.onanimationend=()=>e.remove();
 $('wallet').animate([{scale:1},{scale:1.18},{scale:1}],{duration:350});
 hint(first?'手帐里多了新朋友 · '+friends[kind][0]:friends[kind][0]+'很满意，收到 10 枚金币',first?'book':'heart')
}
function backEdge(x){
 const limit=cart.z-.84+clamp((Math.abs(cart.x-x)-1.06)*2,0,4);
 return Math.min(limit,compact?clamp(7.35-Math.abs(x)*.74,4.78,6.9):clamp(5.48-Math.abs(x)*.47,3.35,4.8))
}
function point(e){
 const x=e.clientX,y=e.clientY;
 for(const t of targets){
  if(t.guest?.changing)continue;
  const p=t.guest?project(t.guest.x,1,t.guest.z):t.id===2?project(cart.x,.65,cart.z):project((t.id?1:-1)*shopX,1.27,shopZ);
  const scale=H()/(camera.top*2);
  if(Math.hypot(x-p.x,(y-p.y)*.92)<scale*(t.guest?.967:t.id===2?1.12:1.64)){choose(t);return}
 }
 const X=clamp((x/W()*2-1)*camera.right,-shopX-1,shopX+1);
 dest={x:X,z:clamp(camera.position.z-24+(y/H()*2-1)*camera.top*Math.SQRT2,front(X),backEdge(X))};
}
function cancel(){
 pointer=null;joy=null;keys.clear();$('pad').style.display='none'
}
canvas.onpointerdown=e=>{
 if(e.button!==0||pointer||map.open||journal.open||baking)return;
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove=e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y,len=Math.hypot(dx,dy);
 if(!joy&&len<9)return;
 dest=null;
 joy={x:dx/Math.max(len,32),z:dy/Math.max(len,32)};
 const pad=$('pad');pad.style.display='block';pad.style.left=pointer.x+'px';pad.style.top=pointer.y+'px';
 pad.firstElementChild.style.transform='translate('+joy.x*31+'px,'+joy.z*31+'px)';
};
canvas.onpointerup=e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 if(!joy&&!delivery)point(e);cancel()
};
canvas.onpointercancel=cancel;
window.onblur=cancel;
const keysUsed=['KeyA','KeyS','KeyD','KeyW','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
window.onkeydown=e=>{
 if(!map.open&&!journal.open&&keysUsed.includes(e.code)){e.preventDefault();dest=null;keys.add(e.code)}
};
window.onkeyup=e=>keys.delete(e.code);
function move(dt){
 const p=otter.position;
 const down=(a,b)=>Number(keys.has(a)||keys.has(b));
 let dx=joy?.x??(down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'));
 let dz=joy?.z??(down('ArrowDown','KeyS')-down('ArrowUp','KeyW'));
 const manual=!dest&&(dx||dz);
 if(dest){dx=dest.x-p.x;dz=dest.z-p.z}
 if(delivery||baking)dx=dz=0;
 const length=Math.hypot(dx,dz),stride=dt*5.85;
 const amount=dest?Math.min(1,stride/(length||1)):stride/Math.max(length,1);
 const walking=length>.05;
 if(walking){
  p.x=clamp(p.x+dx*amount,-shopX-1,shopX+1);
  p.z=clamp(p.z+dz*amount,front(p.x),backEdge(p.x));
  step+=dt*16;
 }
 if(dest&&length<.12){
  const t=dest.t;dest=null;if(t)act(t)
 }else if(manual&&!delivery){
  for(const t of targets){
   const stop=approach(t);
   if(Math.hypot(p.x-stop.x,p.z-stop.z)<.86)act(t)
  }
 }
 marker.visible=!!dest;
 if(dest){marker.position.set(dest.x,.092,dest.z);marker.scale.setScalar(.26+.03*sin(elapsed*6))}
 const angle=walking?Math.atan2(dx,dz):delivery?PI:-.23;
 const delta=angle-otter.rotation.y;
 otter.rotation.y+=Math.atan2(sin(delta),cos(delta))*Math.min(1,dt*14);
 const bounce=walking?Math.abs(sin(step))*.114:sin(elapsed*3.05)*.026;
 otter.body.position.y=bounce;otter.body.rotation.z=walking?sin(step)*.085:0;
 otter.tail.rotation.y=-.31+.31*sin(elapsed*4);otter.tail.rotation.x=.47+sin(elapsed*5)*.11;
 otter.feet.forEach((m,i)=>{
  const stride=walking?sin(step)*(i?-1:1):0;
  m.position.z=.095+stride*.19;m.position.y=.128+Math.max(stride,0)*.11;
  const paw=otter.paws[i];paw.rotation.x=carried<0?-stride*.6:1.15;
  paw.position.set((i?1:-1)*(carried<0?.437:.307),.5+bounce,carried<0?.209:.501)
 });
 if(carried>=0&&!delivery)held[carried].position.set(0,.515+bounce,.653);
}
function showJournal(){
 cancel();dest=null;
 const n=Object.keys(save.stamps).length;
 $('progress').textContent=n===8?'八位常客都来过啦！':'已收集 '+n+' / 8 枚印章';
 $('stamps').replaceChildren();
 $('memory').textContent='招待新朋友，收集印章。点头像翻看留言。';
 for(const [kind,[name,species,note]] of Object.entries(friends)){
  const amount=save.stamps[kind],b=document.createElement('button');
  b.innerHTML='<img alt="'+species+'" src="faces/'+kind+'.webp"><span>'+(amount?name:'？')+'</span>';
  b.className=amount?'seen':'unknown';
  b.onclick=()=>{
   for(const el of $('stamps').children)el.classList.toggle('picked',el===b);
   $('memory').textContent=amount?species+' · '+name+'，来过 '+amount+' 次\n“'+note+'”':species+'喜欢去'+themes.filter(area=>area.animals.includes(kind)).map(area=>area.name).join('、')
  };
  $('stamps').appendChild(b)
 }
 journal.showModal()
}
$('album').onclick=showJournal;
$('putBack').onclick=()=>journal.close();
function showMap(){
 cancel();dest=null;
 $('count').textContent='已招待 '+save.visits+' 位客人 · '+save.coins+' 枚金币';
 $('choices').replaceChildren();
 themes.forEach((area,i)=>{
  const b=document.createElement('button'),here=save.area===i;
  b.className='choice'+(here?' here':'');
  const price=i<save.open?here?'营业中':'前往':icon('coin')+area.cost;
  b.innerHTML=icon(area.icon)+area.name+'<span class="price">'+price+'</span>';
  b.onclick=()=>{
   if(i>save.open){$('count').textContent='先开放'+themes[save.open].name+'吧';return}
   if(i===save.open){
    if(save.coins<area.cost){$('count').textContent='再攒 '+(area.cost-save.coins)+' 枚金币就能开放'+area.name;fx(2);return}
    save.open++;save.coins-=area.cost
   }
   map.close();
   if(!here){save.area=i;persist();build();fx(3);hint('欢迎来到'+area.name,area.icon)}
  };
  $('choices').appendChild(b)
 });
 $('hour').innerHTML=night<.5?icon('moon')+'去看夜景':icon('sun')+'回到白天';
 map.showModal()
}
$('hour').onclick=()=>{clockOffset=(night<.5?57:0)-elapsed;map.close();fx(0)};
$('map').onclick=$('location').onclick=showMap;
$('close').onclick=()=>map.close();
$('sound').onclick=()=>{save.mute=!save.mute;funds();persist();fx(0)};
function animate(now){
 const dt=Math.min(.1,(now-last)/1000);last=now;
 if(!map.open&&!journal.open&&!document.hidden){
  elapsed+=dt;
  if(toastEnd&&elapsed>toastEnd)hint();
  const hour=(elapsed+clockOffset)%106;
  const shade=clamp(Math.min((hour-28)/19,(102-hour)/18),0,1);
  night+=((shade*shade*(3-2*shade))-night)*Math.min(1,dt*3);
  lights(elapsed,night);
  for(const a of guests)if(a.happy>0){
   a.happy=Math.max(0,a.happy-dt);
   if(a.happy===0){
    if(change){a.happy=.01;continue}
    a.want=(a.want+1)%3;exchange(a);refresh()
   }
  }
  walkPath(elapsed,dt);if(baking)bake(dt);
  move(dt);if(delivery)serve(dt);ambient(elapsed,dt);
  renderer.render(scene,camera)
 }
 requestAnimationFrame(animate)
}
window.addEventListener('resize',resize);resize();requestAnimationFrame(animate);
