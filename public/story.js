(() => {
'use strict';
const copy=JSON.parse(document.getElementById('giftCopy').textContent);
for(const paragraph of copy.paragraphs){
 const p=document.createElement('p');p.textContent=paragraph;
 document.getElementById('letterCopy').append(p);
}
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const ar=n=>Number(n).toLocaleString('ar-EG',{useGrouping:false});
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scenes=all('.scene');
const icons={star:'<svg aria-hidden="true" class="icon"><use href="#spark"/></svg>',heart:'<svg aria-hidden="true" class="icon"><use href="#heart"/></svg>'};
const {score}=window;
let page=0,farthest=0,toastTimer;
function toast(text){
 $('#toast').textContent=text;$('#toast').style.opacity=1;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('#toast').style.opacity=0,3200);
}
for(let i=0;i<68;i++){
 const d=document.createElement('i'),star=i%6===0;
 if(star)d.className='star';
 d.style.cssText='--x:'+Math.random()*100+'%;--y:'+Math.random()*100+'%;--w:'+(star?7+Math.random()*9:1+Math.random()*3)+'px;--t:'+(2+Math.random()*4)+'s;--d:-'+Math.random()*6+'s';
 $('#motes').append(d);
}
function shimmer(x,y,n=9,hearts=false){
 if(reduced.matches||!Element.prototype.animate)return;
 for(let i=0;i<n;i++){
  const d=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const r=Math.random(),a=i*2.4,len=(n>15?195:65)*(.5+r),dx=Math.cos(a)*len,dy=Math.sin(a)*len-42;
  d.setAttribute('class','fly');
  const heart=hearts&&i%2===0, size=6+Math.random()*(n>15?20:11);
  d.innerHTML='<use href="#'+(heart?'heart':'spark')+'"/>';
  d.style.cssText='left:'+(x-size/2)+'px;top:'+(y-size/2)+'px;width:'+size+'px;height:'+size+'px;color:'+(heart?'#a45c3a':'#ffbe5c');
  $('#effects').append(d);
  d.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,offset:.14},{transform:'translate('+dx+'px,'+dy+'px) rotate('+dx+'deg) scale(.5)',opacity:0}], {duration:(n>15?1300:670)+Math.random()*460,easing:'cubic-bezier(.12,.52,.34,.97)'}).onfinish=()=>d.remove();
 }
}
function sparkleAt(el,n=9,h=false){const r=el.getBoundingClientRect();shimmer(r.x+r.width/2,r.y+r.height/2,n,h)}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#drawing,#field,dialog'))shimmer(e.clientX,e.clientY,4)});
$('#music').onclick=async()=>{
 const on=await score.toggle();
 $('#music').setAttribute('aria-pressed',String(on));
 $('#music').setAttribute('aria-label',on?'إيقاف الموسيقى':'تشغيل الموسيقى');
 $('#music span').textContent=on?'إيقاف اللحن':'الموسيقى';
 if(!on&&window.AudioContext===undefined&&window.webkitAudioContext===undefined)toast('المتصفّح ما بيدعم تشغيل اللحن.');
};
const titles=['البداية','الدباديب','باقتك','القلوب','كيكة العيد','حرفي','رسالتي','النجوم'];
const chapterBtns=scenes.map((scene,i)=>{
 const b=document.createElement('button');b.innerHTML=icons.star;
 b.setAttribute('aria-label',titles[i]);b.title=titles[i];b.onclick=()=>go(scene.id);$('#chapters').append(b);return b;
});
function go(id,focus=true){
 
 const idx=scenes.findIndex(s=>s.id===id);if(idx<0)return;
 if(scenes[page].id==='hearts'&&game.running)stopGame('left');
 if(scenes[page].id==='initial'){endDraw();clearInterval(autoTrace);$('#skipM').disabled=false}
 if(scenes[page].id==='letter'&&$('#envelope').classList.contains('open'))finishLetter();
 page=idx;farthest=Math.max(farthest,page);root.dataset.scene=id;
 scenes.forEach((s,i)=>s.hidden=i!==page);
 chapterBtns.forEach((b,i)=>{b.disabled=i>farthest;b.setAttribute('aria-current',i===idx?'step':'false')});
 $('#chapters').hidden=idx===0;$('#prev').hidden=idx===0;
 if(id==='garden')paintFlowers();
 if(id==='stars'){arrangeStars();if(bunch.length!==5)fillBunch();revealStar(picked,false)}
 if(focus){
  const h=scenes[page].querySelector('h1,h2');h.setAttribute('tabindex','-1');h.focus({preventScroll:true});
 }
 scrollTo(0,0);
}
all('[data-go]').forEach(b=>b.onclick=()=>{score.chime(page);go(b.dataset.go)});
$('#prev').onclick=()=>go(scenes[Math.max(page-1,0)].id);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('dialog[open]')&&page>0)$('#prev').click();
});
const hugs=copy.hugs;
const coffee=copy.coffee;
function say(where,msg){
 where.textContent=msg;if(!reduced.matches&&where.animate)where.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:380,fill:'both'});
}
let sugarChoice=-1;
all('.friend').forEach((b,i)=>b.onclick=()=>{
 all('.friend').forEach(friend=>friend.setAttribute('aria-pressed',String(b===friend)));
 b.classList.add('seen');$('#sugar').hidden=i!==0;
 say($('#bearTalk'),i===0&&sugarChoice>=0?coffee[sugarChoice]:hugs[i]);sparkleAt(b,16,true);score.chime(i+1);
});
all('#sugar button').forEach((b,i)=>b.onclick=()=>{
 sugarChoice=i;all('#sugar button').forEach((other,j)=>other.setAttribute('aria-pressed',String(i===j)));
 say($('#bearTalk'),coffee[i]);score.chime(i);
});
// Bouquet. Each stem meets the knot at the same point, and the selected colours are reused on the keepsake.
const rose=$('#stems'), bouquet=$('#bouquet'), bunch=[0];
const roseNotes=copy.roseNotes;
const sprays=[[0,0,248],[-51,0,248],[51,0,248],[-32,0,161],[32,0,161]];
const palette=all('[data-rose]');
palette.forEach((b,i)=>{const s=b.querySelector('span');s.style.backgroundImage='url("'+rose.src+'")';s.style.setProperty('--p',i*50+'%')});
function satin(c){
 c.save();c.translate(170,208);
 c.shadowOffsetY=2;
 function silk(path,x,y,color){
  const g="#b8693f";
  
  c.fillStyle=g;c.strokeStyle='#5e2e23';c.lineWidth=3.5;c.fill(new Path2D(path));c.stroke(new Path2D(path));
 }
 for(const sign of [1,-1]){
  c.save();c.scale(sign,1);if(sign===-1)c.rotate(.09);
  silk('M0 1 Q12 27 43 48 L29 46 L26 58 Q3 36 -7 3Z',18,6);
  silk('M0 4 C43 25 63 -16 43 -21 Q31 -26 0 -3Z',6,-22);
  c.shadowColor='transparent';silk('M1 3 C14 4 41 11 45 -10 Q29 1 1 0Z',30,5,'#8b1224');c.restore();
 }
 silk('M-8 -6 Q0 -9 8 -6 L7 7 Q1 9 -8 7Z',9,10);
 c.restore()
}
function drawBunch(c,animate=1){
 if(!rose.complete||!rose.naturalWidth)return;
 const cell=rose.naturalWidth/3;
 c.save();
 for(let i=0;i<bunch.length;i++){
  let [angle,_,height]=sprays[i],scale=i===bunch.length-1?animate:1;
  c.save();c.translate(170,208);c.rotate(Math.PI*angle/180);c.scale(scale,scale);
  c.drawImage(rose,bunch[i]*cell,0,cell,rose.naturalHeight,-height*.221,-height*.83,height*.442,height);
  c.restore();
 }
 satin(c);c.restore();
}
let growAnim=0;
function paintFlowers(animate=false){
 cancelAnimationFrame(growAnim);const c=bouquet.getContext('2d');const start=performance.now();
 function frame(now){
  const t=animate&&!reduced.matches?Math.min(1,Math.max((now-start)/490,0)):1;
  c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,340,280);
  drawBunch(c,1-Math.pow(1-t,3)*Math.cos(4*t));
  if(t<1)growAnim=requestAnimationFrame(frame);
 }
 frame(start);
 const n=bunch.length;$('#nflowers').textContent=ar(n)+' من ٥';
 $('#undo').disabled=n===1;palette.forEach(b=>b.disabled=n===5);
 $('#keep').textContent=n===5?'خبّيلي الباقة ونلعب':'كمّليلي الباقة';
 $('#petalText').textContent=roseNotes[n-1];
}
rose.addEventListener('load',()=>paintFlowers());
palette.forEach((b,i)=>b.onclick=()=>{if(bunch.length>=5)return;bunch.push(i);paintFlowers(true);score.chime(bunch.length-1);if(bunch.length===5)sparkleAt(bouquet,20)});
$('#undo').onclick=()=>{if(bunch.length>1)bunch.pop();paintFlowers()};
function fillBunch(){while(bunch.length<5)bunch.push([0,1,2,0,1][bunch.length]);paintFlowers(true)}
$('#keep').onclick=()=>{if(bunch.length===5)go('hearts');else{fillBunch();score.chime(4);sparkleAt(bouquet,21)}};
// Catching game: timing uses an independent monotonic clock and stops when the page loses visibility.
const field=$('#field'), game={running:false,items:[],total:0,frame:0,pausedAt:0,round:0};
function stats(left){
 $('#tally').textContent=ar(game.total)+' من ١٠';
 $('#secondsLeft').textContent=ar(Math.ceil(left/1000))+' ث';
 $('.meter i').style.transform='scaleX('+left/20000+')';
}
function stopGame(why){
 game.running=false;cancelAnimationFrame(game.frame);
 game.items.forEach(x=>x.el.remove());game.items=[];
 $('#prompt').hidden=false;$('#startGame').textContent='العبي مرّة تانية';
 const win=why==='win';
 $('#prompt').classList.toggle('done',win);
 $('#won').hidden=false;
 $('#won').textContent=win?copy.secret:why==='time'?'لمّيتي '+ar(game.total)+' من ١٠. منجرّب مرّة تانية؟':'فيكِ ترجعي تلعبي من الأوّل.';
 if(win){sparkleAt($('#won'),34,true);score.chime(4);$('#leaveGame').textContent='خلّينا نطفّي الشموع'}
}
function catchIt(item){
 if(!game.running||!item.el.isConnected||game.pausedAt)return;
 if(performance.now()>=game.end){stopGame('time');return}
 game.total=Math.min(10,game.total+(item.gold?2:1));score.chime(game.total);sparkleAt(item.el,7);item.el.remove();
 stats(Math.max(0,game.end-performance.now()));
 if(game.total>=10)stopGame('win');
}
function newHeart(t){
 let lane=(game.lastLane+1+Math.floor(Math.random()*4))%5;game.lastLane=lane;
 const b=document.createElement('button'),gold=++game.round%5===0;
 const item={el:b,start:t,lane,gold,duration:3850+Math.random()*800};
 b.className='catch'+(gold?' gold':'');b.setAttribute('aria-label',gold?'قلب ذهبي بنقطتين':'قلب');b.innerHTML=icons.heart;
 b.onpointerdown=e=>{e.preventDefault();catchIt(item)};b.onclick=()=>catchIt(item);
 field.append(b);game.items.push(item);
}
function gameTick(t){
 if(!game.running||game.pausedAt)return;
 const left=Math.max(0,game.end-t);stats(left);if(left<=0){stopGame('time');return}
 if(t>=game.spawn){newHeart(t);game.spawn=t+625}
 const w=field.clientWidth,h=field.clientHeight;
 game.items=game.items.filter(it=>{
  if(!it.el.isConnected)return false;
  const a=(t-it.start)/it.duration;
  if(a>=1){it.el.remove();return false}
  const y=reduced.matches?(it.lane*79+it.start%220)%(h-64):a*(h+62)-55;
  const x=it.lane*(w-66)/4+2;
  it.el.style.transform='translate3d('+x+'px,'+y+'px,0)';
  return true;
 });
 game.frame=requestAnimationFrame(gameTick);
}
field.addEventListener('pointermove',e=>{
 if(!game.running||!e.buttons||e.pointerType==='mouse')return;
 const el=document.elementFromPoint(e.clientX,e.clientY);
 const it=game.items.find(item=>item.el===el);if(it)catchIt(it)
});
$('#startGame').onclick=()=>{
 $('#leaveGame').textContent='خلّينا نروح عالكيكة';
 if(game.running)return;
 const t=performance.now();$('#prompt').hidden=true;
 Object.assign(game,{running:true,total:0,round:0,pausedAt:0,lastLane:2,spawn:t,end:t+20000});
 gameTick(t);
};
// Two gilded numeral candles.
const wicks=all('.wick');let wishReady=false;
function snuff(el){
 if(el.classList.contains('out'))return;
 el.classList.add('out');el.setAttribute('aria-pressed','true');score.chime(+el.dataset.candle+1);
 if(wicks.every(k=>k.classList.contains('out'))){
  wishReady=true;$('#cakeHint').textContent='يا رب تتحقّق أمنيِتك هالسنة.';
  $('#blow').textContent='اكتشفي توقيعي';$('#repeatCake').hidden=false;
  sparkleAt($('.dessert'),48,true);
 }else{
  $('#cakeHint').textContent='ضلّت شمعة وحدة…';$('#blow').textContent='طفّي آخر شمعة';
 }
}
wicks.forEach(el=>{
 el.onclick=()=>snuff(el);
 el.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();snuff(el)}};
});
$('#blow').onclick=()=>{if(wishReady)go('initial');else wicks.forEach(snuff)};
$('#repeatCake').onclick=()=>{
 wishReady=false;wicks.forEach(el=>{el.classList.remove('out');el.setAttribute('aria-pressed','false')});
 $('#cakeHint').textContent='خلّي أمنيِتك سرّ، ولمسي كل شمعة لتطفيها.';$('#blow').textContent='طفّي الشمعتين سوا';$('#repeatCake').hidden=true;
};
// M is a single stroke. Positions are relative to the fixed viewBox for touch, mouse and pen.
const route=[[53,276],[53,49],[210,194],[367,49],[367,276]],pad=$('#drawing');
let path=[],orientation=1,down=null,lastPoint=null,autoTrace=null;
const pinButtons=route.map((pos,i)=>{
 const b=document.createElement('button');b.className='pin';b.innerHTML=icons.star;b.style.left=pos[0]/420*100+'%';b.style.top=pos[1]/326*100+'%';
 b.setAttribute('aria-label','نجمة '+ar(i+1));b.onclick=()=>connect(i);
 $('#guide').append(b);return b;
});
function expected(){return orientation>0?path.length:4-path.length}
function updatePath(){
 const points=path.map(i=>route[i].join(',')).join(' ');
 $('#trace').setAttribute('points',points);$('#traceGlow').setAttribute('points',points);
 pinButtons.forEach((b,i)=>{
  b.classList.toggle('lit',path.includes(i));
  b.classList.toggle('beckon',expected()===i);b.setAttribute('aria-pressed',String(path.includes(i)));b.disabled=path.length===5;
  b.setAttribute('aria-label','نجمة '+ar(i+1)+(i===expected()?'، التالية':''));
 });
 $('#stepLabel').textContent=ar(path.length)+' من ٥ نجوم';
}
function connect(i){
 if(path.length===5||path.includes(i))return;
 if(path.length===0&&i===4)orientation=-1;
 if(i!==expected()){
  $('#stepLabel').textContent='جرّبي النجمة اللي عم تلمع';return;
 }
 path.push(i);score.chime(path.length-1);sparkleAt(pinButtons[i],7);updatePath();
 $('#pencil').setAttribute('opacity','0');
 if(path.length===5){
  endDraw();clearInterval(autoTrace);pad.classList.add('completed');
  $('#initialTitle').textContent=$('#initialTitle').dataset.result;$('#drawHelp').hidden=true;$('#traceBar').hidden=true;$('#skipM').hidden=true;
  $('#redoM').hidden=false;$('#together').hidden=false;$('#openLetter').hidden=false;
  setTimeout(()=>{if(root.dataset.scene==='initial'&&path.length===5)sparkleAt(pad,28,true)},925);
 }
}
function locate(e){
 const r=pad.getBoundingClientRect();return [(e.clientX-r.left)/r.width*420,(e.clientY-r.top)/r.height*326];
}
function checkLine(pos){
 const prev=lastPoint||pos,dx=pos[0]-prev[0],dy=pos[1]-prev[1];
 const target=route[expected()];if(!target)return;
 const t=Math.max(0,Math.min(1,((target[0]-prev[0])*dx+(target[1]-prev[1])*dy)/(dx*dx+dy*dy||1)));
 if(Math.hypot(target[0]-prev[0]-dx*t,target[1]-prev[1]-dy*t)<41)connect(expected());
 if(path.length>0&&path.length<5){
  const p=$('#pencil'),[x,y]=route[path[path.length-1]];
  p.setAttribute('x1',x);p.setAttribute('y1',y);p.setAttribute('x2',pos[0]);p.setAttribute('y2',pos[1]);p.setAttribute('opacity','.79');
 }
 lastPoint=pos;
}
pad.onpointerdown=e=>{
 if(down!==null||path.length===5)return;
 const pos=locate(e);
 if(!path.length&&Math.hypot(pos[0]-367,pos[1]-276)<41)orientation=-1;
 down=e.pointerId;lastPoint=null;pad.setPointerCapture(e.pointerId);checkLine(pos);
};
pad.onpointermove=e=>{if(down===e.pointerId)checkLine(locate(e))};
function endDraw(){down=null;lastPoint=null;$('#pencil').setAttribute('opacity','0')}
pad.onpointerup=e=>{if(e.pointerId===down){checkLine(locate(e));endDraw()}};
pad.onlostpointercapture=pad.onpointercancel=endDraw;
function clearPath(){
 clearInterval(autoTrace);endDraw();path=[];orientation=1;pad.classList.remove('completed');
 $('#initialTitle').textContent='فِيكِ ترسمي أوّل حرف من اسمي؟';$('#drawHelp').hidden=false;$('#traceBar').hidden=false;
 $('#skipM').disabled=false;$('#skipM').hidden=false;$('#redoM').hidden=true;$('#together').hidden=true;$('#openLetter').hidden=true;updatePath();
}
$('#erase').onclick=$('#redoM').onclick=clearPath;
$('#skipM').onclick=()=>{
 clearInterval(autoTrace);$('#skipM').disabled=true;autoTrace=setInterval(()=>connect(expected()),reduced.matches?100:425);
};
updatePath();
function finishLetter(){
 $('#sealed').hidden=true;$('#letterTitle').hidden=true;$('#letter .eyebrow').hidden=true;
 $('#paper').hidden=false;$('#showStars').hidden=false;
}
$('#envelope').onclick=()=>{
 if($('#envelope').classList.contains('open'))return;
 $('#envelope').classList.add('open');$('#envelope').setAttribute('aria-expanded','true');
 score.chime(2);sparkleAt($('.wax'),17,true);
 setTimeout(()=>{if(root.dataset.scene!=='letter')return;finishLetter();scrollTo(0,0);$('#paper').focus({preventScroll:true})},reduced.matches?0:570);
};
// The 24 messages are readable without completing a timed challenge.
const notes=copy.notes;
let picked=0;
const guidePath=$('#thread path');
guidePath.setAttribute('d','M188 81C132 -15 25 14 25 105C25 177 137 242 188 282C239 242 351 177 351 105C351 14 244 -15 188 81Z');
let length,pts=[];
function arrangeStars(){
 if(pts.length)return;
 length=guidePath.getTotalLength();
 pts=notes.map((text,i)=>{
 const p=guidePath.getPointAtLength(i*length/24),b=document.createElement('button');
 b.className='point';b.style.left=p.x/376*100+'%';b.style.top=p.y/307*100+'%';b.style.setProperty('--delay',i*.032+'s');
 b.setAttribute('aria-label','نجمة '+ar(i+1));b.innerHTML=icons.star;b.onclick=()=>revealStar(i,true);
 $('#constellation').append(b);return b;
});
}
function revealStar(i,clicked){
 picked=i;
 pts.forEach((b,n)=>{b.classList.toggle('chosen',n===i);b.setAttribute('aria-pressed',String(n===i))});
 pts[i].classList.add('seen');say($('#starWord'),notes[i]);
 if(clicked){sparkleAt(pts[i],12);score.chime(i)}
}
$('#surprise').onclick=()=>{
 let avail=pts.map((x,i)=>i).filter(i=>!pts[i].classList.contains('seen'));
 if(!avail.length){pts.forEach(x=>x.classList.remove('seen'));avail=pts.map((x,i)=>i).filter(i=>i!==picked)}
 revealStar(avail[Math.floor(Math.random()*avail.length)],true);
};
function showFutureText(){
 const unlocked=!!copy.future;
 $('#futureText').textContent=unlocked?copy.future:'بتنفتح هالرسالة بعيد ميلادِك الجاي. احفظي الرابط لوقتها.';
}
$('#future').onclick=async()=>{
 showFutureText();$('#later').showModal();
 if(copy.future)return;
 try{
  const response=await fetch('/api/gift?future=1',{cache:'no-store'});
  if(!response.ok)return;
  const data=await response.json();
  if(data.future){copy.future=data.future;showFutureText()}
 }catch{}
};
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
// Draw the chosen bouquet and star into a portrait keepsake. All assets stay in this document.
async function card(){
 const hero=$('#coverImg'), index=picked;
 const read=s=>$(s).textContent.trim();
 const title=read('#name'), greeting=read('#intro h2'), signature=read('.signed');
 const stamp=read('.coverText .eyebrow'), wish=notes[index];
 const assets=[document.fonts.ready,document.fonts.load('800 112px Arabic', title),hero.decode()];
 const stems=$('#stems');
 if(stems && stems.getAttribute('src'))assets.push(stems.decode());
 await Promise.all(assets);
 const el=document.createElement('canvas');el.width=1080;el.height=1440;
 const c=el.getContext('2d'), cocoa='#50291e', mocha='#784128', caramel='#ba7448', biscuit='#edb67e', cream='#fff7e7', blush='#f49a95';
 c.lineJoin='round';c.lineCap='round';c.textAlign='center';c.direction='rtl';
 function paint(fill,stroke='',weight=4){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke()}
 }
 function dot(x,y,r,fill,stroke='',weight){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);paint(fill,stroke,weight);
 }
 function panel(x,y,w,h,r,fill,stroke,weight){
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();paint(fill,stroke,weight);
 }
 function label(t,x,y,size,max,fill=cocoa,bold=800,dimensional=false){
  c.font=bold+' '+size+'px Arabic,sans-serif';
  const metrics=c.measureText(t);
  const base=y+((metrics.actualBoundingBoxAscent||size*.72)-(metrics.actualBoundingBoxDescent||size*.19))/2;
  if(dimensional){
   c.strokeStyle=cocoa;c.lineWidth=14;c.strokeText(t,x,base+5,max);
   c.fillStyle=cocoa;c.fillText(t,x,base+5,max);
   c.strokeStyle='#fffefa';c.lineWidth=7;c.strokeText(t,x,base,max);
  }
  c.fillStyle=fill;c.fillText(t,x,base,max);
 }
 function star(x,y,r,angle,chosen){
  c.save();c.translate(x,y);c.rotate(angle);c.beginPath();
  for(let j=0;j<10;j++){
   const a=Math.PI*j/5, rad=r*(j%2?.58:1);
   c[j?'lineTo':'moveTo'](Math.sin(a)*rad,-Math.cos(a)*rad);
  }
  c.closePath();paint(chosen?caramel:'#ffda82',cocoa,chosen?6:3.6);
  if(chosen){dot(-6,-7,4,'#fff');dot(1,-13,2.6,'#fff')}
  c.restore();
 }
 function cherries(x,y,turn){
  c.save();c.translate(x,y);c.rotate(turn);c.beginPath();
  c.moveTo(-23,15);c.quadraticCurveTo(8,-7,11,-43);c.quadraticCurveTo(34,-17,27,15);
  paint('',cocoa,6);
  c.beginPath();c.moveTo(10,-39);c.quadraticCurveTo(-25,-53,-41,-27);c.quadraticCurveTo(-9,-16,10,-39);
  paint('#b5b775',cocoa,5);
  for(const [cx,cy] of [[-23,19],[26,23]]){
   dot(cx,cy,24,blush,cocoa,6);dot(cx-8,cy-9,5,cream);
  }
  c.restore();
 }
 c.fillStyle=biscuit;c.fillRect(0,0,1080,1440);
 c.fillStyle=mocha+'66';
 for(let j=0;j<1440;j+=60){c.fillRect(j,0,30,1440);c.fillRect(0,j,1080,30)}
 panel(57,65,966,1322,64,cocoa+'66');
 panel(57,56,966,1322,64,cream,cocoa,6);
 c.setLineDash([10,16]);panel(80,79,920,1276,44,'',caramel,4);c.setLineDash([]);
 panel(337,114,406,68,34,'#ffdda9',cocoa,4);
 label(stamp,540,148,33,355);
 cherries(220,240,-.26);cherries(860,240,.29);
 label(title,540,266,114,454,mocha,800,true);
 label(greeting,540,375,49,796);
 // Caramel distinguishes the chosen star from the gold ones.
 for(let i=0;i<24;i++){
  const p=guidePath.getPointAtLength(length*i/24),a=i*Math.PI/12;
  const x=540-338*Math.sin(a)+(p.x-188)*.23;
  const y=683-231*Math.cos(a)+(p.y-144)*.145;
  star(x,y,i===index?30:14+i%3*2,-.24+(i%4)*.16,i===index);
 }
 const scale=Math.min(392/hero.naturalWidth,392/hero.naturalHeight);
 const w=hero.naturalWidth*scale,h=hero.naturalHeight*scale;
 c.drawImage(hero,462-w/2,675-h/2,w,h);
 c.save();c.translate(720,713);c.rotate(.23);c.scale(.94,.94);c.translate(-170,-140);drawBunch(c);c.restore();
 // Balance the line lengths and keep the signature clear even on long wishes.
 let lines=[],size=45;
 for(;size>=28;size--){
  c.font='600 '+size+'px Arabic,sans-serif';
  const target=Math.min(792,c.measureText(wish).width/Math.max(1,Math.ceil(c.measureText(wish).width/745))+60);
  lines=[''];
  for(const word of wish.split(/\s+/)){
   const last=lines.length-1,t=(lines[last]+' '+word).trim();
   if(lines[last]&&c.measureText(t).width>target)lines.push(word);else lines[last]=t;
  }
  if(lines.length*size*1.54<=220)break;
 }
 const spacing=Math.min(71,216/lines.length);
 lines.forEach((line,i)=>label(line,540,1082+(i-(lines.length-1)/2)*spacing,size,798,cocoa,600));
 c.beginPath();c.moveTo(385,1242);c.lineTo(478,1242);c.moveTo(602,1242);c.lineTo(695,1242);paint('',caramel,4);
 c.beginPath();c.moveTo(540,1261);c.bezierCurveTo(482,1226,526,1208,540,1230);
 c.bezierCurveTo(560,1206,597,1229,540,1261);paint(blush,cocoa,4);
 label(signature,540,1302,40,496,mocha);
 return el.toDataURL('image/png');
}

$('#keepsake').onclick=async()=>{
 const b=$('#keepsake');b.disabled=true;
 try{
  const url=await card();$('#cardPreview').src=url;$('#downloadCard').href=url;
  $('#downloadCard').download='Birthday-Star-'+(picked+1)+'.png';$('#cardDialog').showModal();
 }catch(e){toast('ما قدرنا نجهّز البطاقة. جرّبي مرّة تانية.')}
 finally{b.disabled=false}
};
$('#restart').onclick=()=>{
 farthest=0;go('intro');clearPath();$('#repeatCake').click();sugarChoice=-1;
 all('.friend').forEach(b=>{b.classList.remove('seen');b.setAttribute('aria-pressed','false')});
 $('#sugar').hidden=true;all('#sugar button').forEach(b=>b.setAttribute('aria-pressed','false'));
 $('#bearTalk').textContent='كل دبدوب معه هدية صغيرة.';
 bunch.splice(0,bunch.length,0);paintFlowers();
 $('#prompt').hidden=false;$('#prompt').classList.remove('done');
 $('#won').hidden=true;$('#startGame').textContent='يلا نلعب';game.total=0;stats(20000);
 $('#leaveGame').textContent='خلّينا نروح عالكيكة';
 $('#envelope').classList.remove('open');$('#envelope').setAttribute('aria-expanded','false');
 $('#sealed').hidden=false;$('#letterTitle').hidden=false;$('#letter .eyebrow').hidden=false;
 $('#paper').hidden=true;$('#showStars').hidden=true;
 picked=0;pts.forEach(p=>p.classList.remove('seen','chosen'));
};
document.addEventListener('visibilitychange',()=>{
 if(game.running){
  if(document.hidden&&!game.pausedAt){game.pausedAt=performance.now();cancelAnimationFrame(game.frame)}
  else if(!document.hidden&&game.pausedAt){
   const now=performance.now(),elapsed=now-game.pausedAt;
   game.items.forEach(item=>item.start+=elapsed);game.spawn+=elapsed;game.end+=elapsed;game.pausedAt=0;gameTick(now);
  }
 }
});
go('intro',false);
})();
