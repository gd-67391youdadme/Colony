const CN=['Minim','Minor','Media','Major','Drone'];
let caste=0,guard=0,work=0,rocks=[],clouds=[],ground,wind=0;
const cap=i=>{let a=[12,10,8,5,4];if(S.sel==2)a=[30,24,16,8,6];if(S.sel==4)a=[4,4,3,2,2];return a[i]};
const storm=()=>t%120>80, sun=()=>Math.max(0,Math.min(1,.5+Math.cos((t%90-25)/90*6.283)*1.2));
const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const puff=cv(400,260);{let p=puff.getContext('2d');for(let i=0;i<60;i++){let x=80+R()*240,y=75+R()*110,r=30+R()*45,q=p.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#fff5');q.addColorStop(1,'#fff0');p.fillStyle=q;p.fillRect(x-r,y-r,r*2,r*2)}}
function gen(){ground=cv(W,W);let p=ground.getContext('2d');
 const O=(x,y,a,b,col,r=0)=>{p.fillStyle=col;p.beginPath();p.ellipse(x,y,a,b,r,0,7);p.fill()},pick=a=>a[R()*a.length|0];
 p.fillStyle='#6b4a2f';p.fillRect(0,0,W,W);
 for(let i=0;i<30000;i++)O(R()*W,R()*W,1+R()*5,1+R()*3,pick(['#5a3c25','#7d5a3a','#8a6a48','#4c331f']),R()*3);
 for(let i=0;i<14;i++){let x=R()*W,y=R()*W;for(let j=0;j<60;j++)O(x+R()*220-110,y+R()*160-80,30+R()*30,20+R()*20,'#d6b47655')}
 p.lineWidth=2;for(let i=0;i<2500;i++){let x=R()*W,y=R()*W;p.strokeStyle=pick(['#3f6b2a','#5c8a35','#7a9c3f']);p.beginPath();for(let j=-3;j<4;j++){p.moveTo(x+j*2,y);p.lineTo(x+j*5,y-8-R()*14)}p.stroke()}
 rocks=Array.from({length:110},(_,i)=>({x:R()*W,y:R()*W,r:i<15?45+R()*40:8+R()*18})).filter(o=>D(o,me)>o.r+60);
 for(let o of rocks){let{x,y,r}=o;O(x+r*.35,y+r*.35,r,r*.8,'#0005');O(x,y,r,r*.85,'#6f6d66');O(x-r*.2,y-r*.25,r*.6,r*.45,'#98968c');
  if(R()<.5)for(let j=0;j<25;j++)O(x+(R()-.5)*r*1.4,y+(R()-.6)*r,r*.12,r*.1,pick(['#4e7a2c','#6d9638']))}
 for(let i=0;i<28;i++){let x=R()*W,y=R()*W,a=R()*3,l=60+R()*100;p.save();p.translate(x,y);p.rotate(a);p.lineCap='round';
  if(i<18){p.fillStyle='#4a321f';p.fillRect(-l/2,-14,l,28);O(l/2,0,8,14,'#b08a5a');O(l/2,0,4,8,'#8a6438');for(let j=0;j<40;j++)O((R()-.5)*l,(R()-.7)*20,6,4,'#557f2e')}
  else{p.strokeStyle='#8b8073';for(let j=0;j<7;j++){p.lineWidth=12-j;p.beginPath();p.moveTo(0,0);p.lineTo(Math.cos(j*.9)*l,Math.sin(j*.9)*l);p.stroke()}O(0,0,18,18,'#6e6458')}
  p.restore()}
 clouds=Array.from({length:14},()=>({x:R()*W,y:R()*W,s:.8+R()}));
 me.marked=S.sel>7;me.wet=0;me.under=0;$('mk').style.display='none'}
const s0=start;$('play').onclick=()=>{s0();gen()};
move=(o,dx,dy)=>{o.x=Math.max(60,Math.min(W-60,o.x+dx));o.y=Math.max(60,Math.min(W-60,o.y+dy));
 if(o==me&&fly())return;for(let k of rocks){let d=D(o,k),m=k.r+8;if(d<m&&d>0){o.x=k.x+(o.x-k.x)*m/d;o.y=k.y+(o.y-k.y)*m/d}}};
const u0=update;update=dt=>{u0(dt);wind=Math.sin(t/13)*(storm()?70:15);me.wet-=dt;
 if(fly())move(me,wind*dt*.5,0);
 for(let c of clouds){c.x=(c.x+(20+wind*.4)*dt+W)%W}
 let under=clouds.some(c=>Math.abs(c.x-me.x)<150*c.s&&Math.abs(c.y-me.y)<90*c.s);
 me.under=fly()&&under?me.under+dt:0;if(me.under>4){me.wet=10;me.under=0;say('Wings soaked by the cloud. You fell!')}
 kids.forEach((k,i)=>{let g2=k.c>2,mode=g2?guard:work,home=nest||me,base=mode==1?home:me,to,prey;
  prey=bugs.find(b=>D(b,mode==2?k:base)<(mode==2?600:mode==1&&g2?200:70));
  if(mode==1&&!g2){let tr=k.tr||(k.tr=trees.reduce((a,b)=>D(b,home)<D(a,home)?b:a,trees[0]));to=k.load?home:tr;
   if(D(k,to)<30){if(k.load){S.coins+=R()<.15?1:0;save()}k.load=!k.load}}
  else to=prey||{x:base.x+Math.cos(i*2.4)*45,y:base.y+Math.sin(i*2.4)*45};
  k.a=Math.atan2(to.y-k.y,to.x-k.x);if(D(k,to)>18)move(k,Math.cos(k.a)*180*dt,Math.sin(k.a)*180*dt);
  if(prey&&D(k,prey)<prey.r+20)hit(prey,(3+k.c*3)*dt)})};
function body(x,y,a,s,col,wing){let h=(t%90)/90*6.283,dx=Math.cos(h)*14,al=sun()*.35+.1;
 g.globalAlpha=al;ant(x+dx,y+12,a,s,'#000');
 if(wing){g.save();g.translate(x+dx*2,y+30);g.rotate(a);g.scale(s,s);g.strokeStyle='#000';g.lineWidth=.8;g.beginPath();
  for(let k of[-1,1])for(let j of[4,9,14]){g.moveTo(0,0);g.quadraticCurveTo(-8,k*j,-18,k*(j+2))}g.stroke();g.restore()}
 g.globalAlpha=1;ant(x,y,a,s,col,wing)}
const d0=draw;draw=()=>{if(state=='menu')return d0();g.setTransform(2,0,0,2,0,0);
 cam.x=me.x-VW/2;cam.y=me.y-VH/2;g.fillStyle='#1a120b';g.fillRect(0,0,VW,VH);g.save();g.translate(-cam.x,-cam.y);g.drawImage(ground,0,0);
 for(let o of water){let{x,y,r}=o;g.save();oval(x,y,r+7,r+7,'#3d2a1a');oval(x,y,r,r,'#2f6f8f');g.clip();
  oval(x,y-r*.5,r,r*.7,sun()>.5?'#a9d6ee66':'#1a2a5066');
  g.strokeStyle='#bff6ff44';g.lineWidth=1.5;for(let i=-r;i<r;i+=22){g.beginPath();for(let j=-r;j<=r;j+=12)g.lineTo(x+j,y+i+Math.sin(j/17+t*2+i)*7);g.stroke()}
  if(D(me,o)<r+40){g.globalAlpha=.3;ant(me.x,me.y+22,-me.a,1.2,T[S.sel][2]);g.globalAlpha=1}
  if(storm()){g.strokeStyle='#fff5';for(let i=0;i<6;i++){g.beginPath();g.arc(x+(R()-.5)*r*1.6,y+(R()-.5)*r*1.6,R()*9,0,7);g.stroke()}}g.restore()}
 for(let o of holes)oval(o.x,o.y,18,13,'#2b1a0d');
 if(nest){oval(nest.x,nest.y,34,26,'#8b5a2b');oval(nest.x,nest.y,10,8,'#2b180b');text('Your nest',nest.x,nest.y-32,11)}
 for(let b of bugs){body(b.x,b.y,b.a,b.r/14,b.big?'#4b2a63':'#3e6b2a');g.fillStyle='#e33';g.fillRect(b.x-b.r,b.y-b.r-10,b.r*2*Math.max(0,b.hp/b.max),4)}
 for(let k of kids)body(k.x,k.y,k.a,.5+k.c*.13,T[S.sel][2],k.c==4);
 body(me.x,me.y,me.a,1.2,T[S.sel][2],fly());
 if(me.spray>0)oval(me.x,me.y,150,150,'#cf58');
 for(let o of trees){let sw=wind*.08*Math.sin(t*2+o.x);oval(o.x+o.r*.5,o.y+o.r*.5,o.r,o.r*.8,'#0003');oval(o.x,o.y,o.r*.3,o.r*.3,'#4a2e19');
  g.globalAlpha=D(o,me)<o.r?.4:.92;for(let i=0;i<6;i++)oval(o.x+sw+Math.cos(i)*o.r*.5,o.y+Math.sin(i)*o.r*.5,o.r*.55,o.r*.5,i%2?'#24521f':'#2f6427');g.globalAlpha=1}
 for(let c of clouds){let w=400*c.s,h=260*c.s;g.filter='brightness(0)';g.globalAlpha=.25*sun();g.drawImage(puff,c.x-w/2+90,c.y-h/2+110,w,h);
  g.filter=storm()?'brightness(.5)':'none';g.globalAlpha=.55;g.drawImage(puff,c.x-w/2,c.y-h/2,w,h);g.filter='none';g.globalAlpha=1}
 g.strokeStyle='#2b1c10';g.lineWidth=60;g.strokeRect(30,30,W-60,W-60);g.restore();
 let n=1-sun();g.fillStyle=`rgba(5,10,45,${n*.6+(storm()?.2:0)})`;g.fillRect(0,0,VW,VH);
 if(!storm()&&n<.6){g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){let x=i*VW/3+Math.sin(t/5+i)*30;g.fillStyle='rgba(255,220,140,.06)';g.beginPath();g.moveTo(x,0);g.lineTo(x+50,0);g.lineTo(x-90,VH);g.lineTo(x-220,VH);g.fill()}g.globalCompositeOperation='source-over'}
 if(storm()){g.strokeStyle='#cde8';g.lineWidth=1;g.beginPath();for(let i=0;i<150;i++){let x=R()*VW,y=R()*VH;g.moveTo(x,y);g.lineTo(x+wind/6,y+16)}g.stroke();if(R()<.004){g.fillStyle='#fff9';g.fillRect(0,0,VW,VH)}}
 g.fillStyle='#000';g.fillRect(10,10,150,12);g.fillStyle='#5d5';g.fillRect(10,10,1.5*Math.max(0,me.hp),12);
 if(joy)oval(joy.x*VH/innerHeight,joy.y*VH/innerHeight,40,40,'#fff3');
 if(state=='pause')text('Paused',VW/2,VH/2,40);if(mt>0)text(msg,VW/2,45,15);$('coins').textContent=S.coins+' DNA'};
$('nest').textContent='Mark';
$('act').insertAdjacentHTML('afterbegin','<button id="mk" style="display:none">Mark nest</button><button id="ca">Minim</button><button id="gd">Guards follow</button><button id="wk">Workers follow</button>');
$('act').style.width='310px';
$('nest').onclick=()=>$('mk').style.display=$('mk').style.display=='none'?'':'none';
$('mk').onclick=()=>{if(S.sel==9&&!trees.some(o=>D(o,me)<o.r+40))return say('Paper wasps nest only on trees');
 if(S.sel!=8&&S.sel!=9&&water.some(o=>D(o,me)<o.r))return say('Too wet to nest here');
 nest={x:me.x,y:me.y};$('mk').style.display='none';say(S.sel<8&&!me.marked?'Nest marked. Your wings fell off':'Nest marked');me.marked=true};
$('ca').onclick=e=>{caste=(caste+1)%5;e.target.textContent=CN[caste]};
$('gd').onclick=e=>{guard=(guard+1)%3;e.target.textContent='Guards '+['follow','defend','attack'][guard]};
$('wk').onclick=e=>{work=(work+1)%3;e.target.textContent='Workers '+['follow','work','attack'][work]};
$('egg').onclick=()=>{let cost=S.sel==6||S.sel==7?4:10,n=kids.filter(k=>k.c==caste).length;
 if(!nest||D(nest,me)>80)return say('Stand at your nest to lay eggs');
 if(n>=cap(caste))return say(CN[caste]+' cap reached: '+n);
 if(S.coins<cost)return alertMsg(cost-S.coins);
 S.coins-=cost;save();kids.push({x:nest.x,y:nest.y,a:0,c:caste});say(CN[caste]+' hatched '+(n+1)+'/'+cap(caste))};
