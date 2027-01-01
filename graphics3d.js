let fp=false,shake=0;window.rods=[];
// build check: v1.2
let biteT=0,dmg=0,corpses=[],lastHit=null,netDeath=null;
let edits=[],mounds=[],flowers=[],gm=null,lock=false,hatch=[],rockList=[];
let zm=1,balls=[],held=null,digT=0,drn=0;
let yaw=0,tilt=.42,aim=null,colony=null,inHole=false;
(()=>{const X=THREE,V=(x,y,z)=>new X.Vector3(x,y,z),ren=new X.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.shadowMap.enabled=true;ren.shadowMap.type=X.PCFSoftShadowMap;
ren.outputEncoding=X.sRGBEncoding;ren.toneMapping=X.ACESFilmicToneMapping;document.body.insertBefore(ren.domElement,c);
const cam3=new X.PerspectiveCamera(42,1,5,12000),M={},mat=(col,rough=.35,o={})=>M[col+rough+JSON.stringify(o)]||(M[col+rough+JSON.stringify(o)]=new X.MeshStandardMaterial(Object.assign({color:new X.Color(col).convertSRGBToLinear(),roughness:rough,metalness:.1},o)));
const ball=new X.SphereGeometry(1,16,12),tube=new X.CylinderGeometry(.7,1,1,7),rockG=new X.IcosahedronGeometry(1,1);
function add(p,geo,m,x,y,z,sx=1,sy=sx,sz=sx){let o=new X.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function rod(p,a,b,r,m){let d=b.clone().sub(a),o=add(p,tube,m,0,0,0,r,d.length(),r);if(p===scene&&r>3){o.userData.rod=1;window.rods.push(o)}o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function leaf(p,x,y,z,s,ry){let g2=new X.Group();add(g2,ball,mat('#4f9a22',.6),0,0,0,s,s*.06,s*.65);rod(g2,V(-s,s*.08,0),V(s,s*.08,0),s*.025,mat('#a9cf6a'));g2.position.set(x,y,z);g2.rotation.set(.2,ry,.25);p.add(g2);return g2}
// kind 0-9 matches the shop; heads face +x
function insect(k,col,Q){if(k==10){const G=new X.Group(),red=mat('#4a0b0a',.12,{metalness:.35}),blk=mat('#14090a',.15,{metalness:.35}),fur=mat('#7a4a14',.9);
 add(G,ball,red,-9,13,0,15,8.5,10.5);rod(G,V(-23,17,0),V(-2,21.6,0),.35,blk);add(G,ball,fur,-7,9,0,14,4,8);add(G,ball,fur,3,13,0,3,7,8);add(G,ball,blk,10,14,0,9,8,9);add(G,ball,blk,19,10,0,5,4,5);
 const horn=(pts,r)=>pts.slice(1).forEach((p,i)=>rod(G,V(...pts[i]),V(...p),r*(1-i*.22),blk));horn([[10,19,0],[16,27,0],[23,30,0],[29,28,0]],3.6);horn([[21,11,0],[29,14,0],[31,20,0],[29,26,0]],2.4);
 for(const q of[-1,1])add(G,ball,mat('#020202',.05),21,11,q*4,1.6,1.6,1.4);
 G.legs=[];[-1,0,1].forEach((i,n)=>{for(const q of[-1,1]){const L=new X.Group();L.position.set(2+i*6,9,q*6);rod(L,V(0,0,0),V(i*6,2,q*9),1.7,blk);rod(L,V(i*6,2,q*9),V(i*10,-6,q*13),1.1,blk);rod(L,V(i*10,-6,q*13),V(i*13+3,-9,q*16),.6,blk);L.ph=(n+(q>0))%2*3.14;G.add(L);G.legs.push(L)}});
 G.wings=new X.Group();G.add(G.wings);return G}const G=new X.Group(),bee=k==8,wasp=k==9,term=k==6||k==7;
 const skin=mat(col||['#a82a14','#0d0c0c','#b4481c','#c2661f','#3b140d','#8e1f10','#c97a2a',Q?'#6e1606':'#a85a20','#8a5a14','#7a2a12'][k],bee?.75:.25),dark=mat('#1a0d08',.3),pale=mat(bee?'#e8a81c':wasp?'#f2c318':'#5a3216',bee?.8:.3);
 if(term){for(let i=0;i<6;i++)add(G,ball,Q&&k==7?mat(i%2?'#c98a22':'#7a3a0c',.1):i%2?pale:dark,-4-i*3,9,0,3,5.5-Math.abs(i-2)*.6,6-Math.abs(i-2)*.6)}
 else{add(G,ball,skin,-13,10,0,9,6.5,7);if(bee||wasp)for(let i=0;i<3;i++)add(G,ball,dark,-9-i*5,10,0,1.3,6.7-i*.6,7.2-i*.6);add(G,ball,skin,-4.5,9,0,wasp?3:2,wasp?1:2.4)}
 add(G,ball,bee?pale:skin,1,10,0,6,bee?5.5:3.8,bee?5.5:4);
 let hs=k==4?1.25:term?1.35:1;add(G,ball,skin,11,10.5,0,6*hs,4.6*hs,5.4*hs);
 for(let s of[-1,1]){add(G,ball,mat('#050505',.05),13,12,s*5*hs,2.2,2.2,1.4);
  if(k!=7){const J=new X.Group();J.position.set(15*hs,9,s*3);rod(J,V(0,0,0),V(6*hs,-1,s),k==4?1.6:1,dark);rod(J,V(6*hs,-1,s),V(8*hs,-1,-s*2),.8,dark);G.add(J);(G.jaws||(G.jaws=[])).push([J,s])}
  rod(G,V(14,13,s*2),V(19,19,s*8),.55,dark);rod(G,V(19,19,s*8),V(27,13,s*11),.4,skin)}
 if(k==7&&!Q)rod(G,V(16,11,0),V(27,11,0),2.2,skin);
 if(k==2){for(let s of[-1,1]){rod(G,V(1,13,s*2),V(-1,17,s*4),.8,skin);rod(G,V(9,14,s*3),V(8,18,s*5),.8,skin)}leaf(G,6,27,0,13,0).rotation.x=1.45}
 if([4,5,8,9].includes(k)){const st=new X.Group();st.position.set(-19,9,0);rod(st,V(0,0,0),V(-5,-4,0),2,dark);rod(st,V(-5,-4,0),V(-2,-9,0),1.3,dark);rod(st,V(-2,-9,0),V(7,-9,0),.6,mat('#fff2c0',.1));st.visible=false;G.add(st);G.sting=st}
 G.legs=[];let n=0,len=k==3?1.25:term?.8:1;
 for(let i of[-1,0,1])for(let s of[-1,1]){let L=new X.Group();L.position.set(1+i*3,8,s*3);let a=V(i*5,5,s*8*len),b=V(i*10,-5,s*13*len);
  rod(L,V(0,0,0),a,1,skin);rod(L,a,b,.7,skin);rod(L,b,V(i*12+2,-8,s*16*len),.45,dark);L.ph=(n++%3==0||n==6)?0:3.14;G.add(L);G.legs.push(L)}
 if(wasp){for(let i=0;i<4;i++)for(let q of[-1,1])rod(G,V(-7-i*3.6,16.4-i*.5,0),V(-9.5-i*3.6,13-i*.5,q*6),.9,pale);
  for(let q of[-1,1]){rod(G,V(-3,13,q*2),V(5,13.5,q*2.5),.7,pale)}for(let L of G.legs)L.children.slice(1).forEach(m=>m.material=mat('#d8901a',.3))}
 G.wings=new X.Group();for(let s of[-1,1]){let w=new X.Group();w.position.set(0,15,s*3);
  let m=add(w,ball,mat(wasp?'#8a4a14':'#dfefff',.05,{transparent:true,opacity:wasp?.55:.3,depthWrite:false}),-12,0,s*7,15,.15,5);m.castShadow=false;m.rotation.y=s*.5;
  if(wasp){m.position.set(-17,0,s*6);m.scale.set(21,.15,2.8)}for(let j of[3,8,12])rod(w,V(0,0,0),V(-22,0,s*j),.18,dark);G.wings.add(w)}if(Q&&k==7){G.wings.children.forEach((w,i)=>{w.clear();let z=i?3:-3,m=add(w,ball,mat('#5a3a10',.3,{transparent:true,opacity:.8}),-20,1+i,z,26,.3,5.5);m.castShadow=false;for(let j of[-3,0,3])rod(w,V(0,1.5+i,0),V(-44,1.5+i,z+j),.2,dark)})}G.add(G.wings);return G}
function home(k){const G=new X.Group();
 if(k==3)for(let i=0;i<14;i++)leaf(G,Math.cos(i)*14,12+i%5*6,Math.sin(i*1.7)*14,20,i);
 else if(k>7){for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(i*i+j*j<11){let x=i*9+(j&1)*4.5,z=j*8;add(G,new X.CylinderGeometry(5,4,18,6,1,true),mat(k==8?'#e0a21a':'#a9a49a',.6,{side:2}),x,14,z);add(G,ball,mat(k==8?'#7a4a05':(i+j)%3?'#57534c':'#c9c6bd',.9),x,(i+j)%3?8:21,z,(i+j)%3?3.5:4.6,(i+j)%3?1:3,(i+j)%3?3.5:4.6)}}
 else{let col=k==6||k==7?'#a8481c':'#6b4427',h=k==6||k==7?75:18;add(G,new X.ConeGeometry(38,h,11),mat(col,1),0,h/2,0);for(let i=0;i<30;i++)add(G,rockG,mat(col,1),Math.cos(i)*(24+i%5*4),3,Math.sin(i)*(24+i%4*4),4)}
 return G}
let scene,sunL,hemi,rain,cache,built,hero,heroKey,nestObj,nestKey,holeN,stage,stageKey;
function lights(s){hemi=new X.HemisphereLight(0xbfdcff,0x4a3018,.8);sunL=new X.DirectionalLight(0xfff0d0,2.2);sunL.castShadow=true;sunL.shadow.mapSize.set(1024,1024);let q=sunL.shadow.camera;q.left=q.bottom=-350;q.right=q.top=350;q.far=1500;sunL.shadow.bias=-.001;s.add(hemi,sunL,sunL.target)}
function hh(x,z){window.hy=hh;let f=1;for(let o of water){let d=Math.hypot(o.x-x,o.y-z)-o.r;if(d<160){f=Math.min(f,Math.max(0,d/160));if(!f)break}}let y=f*(45*Math.sin(x/230)*Math.cos(z/270)+22*Math.sin((x+z)/120));for(const m of mounds){const d=((x-m.x)**2+(z-m.z)**2)/(m.r*m.r);if(d<1)y+=f*m.h*(1-d)*(1-d)}for(const e of edits){const d=((x-e.x)**2+(z-e.z)**2)/(e.r*e.r||900);if(d<1)y+=e.d*Math.min(1,2-2*d)}return y}
window.hy=hh;
function hills(f){ground.getContext('2d').save();let q=ground.getContext('2d');q.setTransform(1,0,0,1,0,0);q.fillStyle='rgba(105,180,40,.7)';q.restore();
 gm=f;f.geometry.dispose();let p=f.geometry=new X.PlaneGeometry(W,W,300,300),a=p.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,hh(a.getX(i)+W/2,W/2-a.getY(i)));p.computeVertexNormals();
 let m=new X.Matrix4(),v=V(0,0,0);for(let o of scene.children){if(o===f||o.isLight||o===rain||o===sunL.target)continue;
  if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.setFromMatrixPosition(m);m.setPosition(v.x,v.y+hh(v.x,v.z),v.z);o.setMatrixAt(i,m)}o.instanceMatrix.needsUpdate=true}else o.position.y+=hh(o.position.x,o.position.z)}chunks(f)}
window.mk3d=insect;window.mkHome=home;
let tiles=[];
function shade(m){const g2=m.geometry,a=g2.attributes.position,uv=g2.attributes.uv,cl=g2.attributes.color;for(let i=0;i<a.count;i++){const x=m.position.x+a.getX(i),z=m.position.z-a.getY(i);a.setZ(i,hh(x,z));uv.setXY(i,x/W,1-z/W);let dp=0;for(const e of edits){const q=1-((x-e.x)**2+(z-e.z)**2)/(e.r*e.r||900);if(q>0)dp-=e.d*Math.min(1,q*2)}const k=1-Math.max(0,Math.min(.65,dp/28));cl.setXYZ(i,k,k*.92,k*.85)}a.needsUpdate=cl.needsUpdate=uv.needsUpdate=true;g2.computeVertexNormals();g2.computeBoundingSphere()}
function grid(n){const g2=new X.PlaneGeometry(W/16,W/16,n,n);g2.setAttribute('color',new X.BufferAttribute(new Float32Array(g2.attributes.position.count*3),3));return g2}
function chunks(f){const mt=f.material.clone();mt.vertexColors=true;tiles=[];for(let i=0;i<256;i++){const m=new X.Mesh(grid(18),mt);m.rotation.x=-Math.PI/2;m.position.set((i%16+.5)*W/16,0,((i/16|0)+.5)*W/16);m.receiveShadow=true;shade(m);scene.add(m);tiles.push(m)}scene.remove(f)}
window.redig=(x,z)=>{for(const m of tiles)if(Math.abs(m.position.x-x)<W/32+75&&Math.abs(m.position.z-z)<W/32+75){if(!m.userData.fine){m.userData.fine=1;m.geometry.dispose();m.geometry=grid(80)}shade(m)}};
function build(){window.rods=[];built=ground;cache=new Map();hero=nestObj=null;heroKey=nestKey='';holeN=0;colony=null;scene=new X.Scene();scene.fog=new X.Fog(0x9cc4e4,450,1100);scene.background=new X.Color();lights(scene);
 let tex=new X.CanvasTexture(ground);tex.encoding=X.sRGBEncoding;tex.anisotropy=4;
 let f=add(scene,new X.PlaneGeometry(W,W),new X.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:2,roughness:.95}),W/2,0,W/2);f.rotation.x=-Math.PI/2;f.castShadow=false;
 for(let o of rockList){let r=add(scene,rockG,mat('#7b776e',.9,{flatShading:true}),o.x,o.r*.25,o.y,o.r,o.r*.65,o.r*.9);r.rotation.y=o.x;add(scene,ball,mat('#4e7a2c',1),o.x,o.r*.75,o.y,o.r*.55,o.r*.18,o.r*.5)}
 for(let o of water){let w=add(scene,new X.CircleGeometry(o.r,48),mat('#2a6f8c',.03,{transparent:true,opacity:.8,metalness:.6}),o.x,1,o.y);w.rotation.x=-Math.PI/2;w.castShadow=false}
 for(let o of trees){add(scene,new X.CylinderGeometry(1,1,1,40),mat('#4a2e19',1),o.x,500,o.y,o.r,1000,o.r);for(let i=0;i<6;i++)rod(scene,V(o.x,25,o.y),V(o.x+Math.cos(i)*o.r*2,0,o.y+Math.sin(i)*o.r*2),o.r*.3,mat('#4a2e19',1))}
 for(let i=0;i<30;i++){let x=R()*W,z=R()*W;if(i<18){rod(scene,V(x,12,z),V(x+110,12,z+R()*80),15,mat('#4a321f',1));add(scene,ball,mat('#557f2e',1),x+50,24,z+20,35,6,12)}else{rod(scene,V(x,0,z),V(x,150,z),12,mat('#8b8073',1));for(let j=0;j<4;j++)rod(scene,V(x,60+j*22,z),V(x+Math.cos(j*2)*55,100+j*25,z+Math.sin(j*2)*55),5,mat('#8b8073',1))}}
 let blade=new X.ConeGeometry(1,1,3),grass=new X.InstancedMesh(blade,mat('#5c8a35',.9),12000),d=new X.Object3D(),cx=0,cz=0;
 for(let i=0;i<12000;i++){if(i%8==0){cx=R()*W;cz=R()*W*.55}d.position.set(cx+R()*24,9,cz+R()*24);d.scale.set(1.5,14+R()*16,1.5);d.rotation.set(R()*.5-.25,0,R()*.5-.25);d.updateMatrix();grass.setMatrixAt(i,d.matrix)}
 grass.receiveShadow=true;scene.add(grass);
 let p=new X.BufferGeometry(),a=new Float32Array(3600);for(let i=0;i<3600;i+=3){a[i]=R()*600-300;a[i+1]=R()*300;a[i+2]=R()*600-300}p.setAttribute('position',new X.BufferAttribute(a,3));rain=new X.Points(p,new X.PointsMaterial({color:0xbbd8ff,size:2}));scene.add(rain);hills(f)}
function pose(o,x,z,a,moving,fly){o.position.set(x,(state=='menu'?0:surf(x,z))+(o===hero?me.alt||0:o.air||0),z);o.rotation.y=-a;o.wings.visible=fly;if(o.air>2)fly=true;
 o.wings.children.forEach((w,i)=>w.rotation.x=fly&&(o!==hero||me.alt>2)?Math.sin(t*60)*.5*(i?1:-1):0);let up=(o===hero&&me.alt>2)||o.air>2;o.rotation.order='YZX';o.rotation.z=o===hero&&me.climbing?1.35:0;if(o===hero&&biteT>0){const q=Math.sin((.5-biteT)/.5*3.14);o.rotation.z-=q*.4;o.position.x+=Math.cos(a)*q*10;o.position.z+=Math.sin(a)*q*10}for(let l of o.legs){let q=Math.sign(l.position.z);l.rotation.y=up?-q*1.1:moving?Math.sin(t*18+l.ph)*.35:0;l.scale.y=up?.35:1;if(o===hero&&me.climbing){l.scale.y=1;l.rotation.y=me.scurry?Math.sin(t*22+l.ph)*.65:0}}o.rotation.x=o===hero&&me.climbing&&me.scurry?Math.sin(t*11)*.14:0;const p=o===hero?(biteT>0?1-biteT/.5:0):o.atk||0;
 if(o.jaws)for(const[J,s]of o.jaws)J.rotation.y=!p?0:p<.5?-s*Math.sin(p*3.14)*.9:s*.3*Math.sin((1-p)*3.14);
 if(o.sting){const q=p>.4?Math.sin((p-.4)/.6*3.14):0;o.sting.visible=q>0;o.sting.position.x=-19+q*12;o.sting.rotation.z=q*.5;o.rotation.z-=q*.45}}
function actor(key,make){let o=cache.get(key);if(!o){o=make();cache.set(key,o);scene.add(o)}o.seen=t;return o}
function hud(){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();for(let[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(VW/2+a*4,VH/2+b*4);g.lineTo(VW/2+a*12,VH/2+b*12)}g.stroke();g.fillStyle='#000';g.fillRect(10,10,150,12);g.fillStyle='#5d5';g.fillRect(10,10,1.5*Math.max(0,me.hp),12);if(state=='pause')text('Paused',VW/2,VH/2,40)}
draw=()=>{let w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam3.aspect=w/h;cam3.updateProjectionMatrix();g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,VW,VH);
 if(state=='menu'){if(!stage){stage=new X.Scene();stage.background=new X.Color(0x1c2a16);lights(stage);add(stage,new X.CylinderGeometry(45,45,5,48),mat('#6e4522',.5),0,-12,0);rod(stage,V(0,-70,0),V(0,-12,0),9,mat('#4a2c15'))}
  if(stageKey!==S.sel){if(stage.pet)stage.remove(stage.pet);stageKey=S.sel;stage.add(stage.pet=insect(S.sel))}
  let p=stage.pet;pose(p,0,0,performance.now()/1500,false,false);p.position.y=-1;p.wings.visible=S.sel>7||S.sel<8;sunL.position.set(80,150,90);
  cam3.position.set(0,55,125);cam3.lookAt(0,-12,0);ren.render(stage,cam3);text('COLONY',VW/2,45,36);text(T[S.sel][0],VW/2,75,16);text(S.coins+' DNA coins',90,30,16)}
 else{if(built!==ground)build();
  let key=S.sel+'';if(heroKey!==key){if(hero)scene.remove(hero);heroKey=key;scene.add(hero=insect(S.sel,0,true));for(let i=0;i<6;i++){let a=i*1.047;add(hero,new X.ConeGeometry(1.3,5,5),mat('#ffce2e',.2,{metalness:.8}),11+Math.cos(a)*3.6,19,Math.sin(a)*3.6)}let cr=add(hero,new X.TorusGeometry(3.8,1,6,16),mat('#ffce2e',.2,{metalness:.8}),11,16.5,0);cr.rotation.x=Math.PI/2;hero.scale.setScalar(1.2)}
  let moving=joy&&(joy.dx||joy.dy)&&state=='play';pose(hero,me.x,me.y,me.a,moving,fly());
  for(let b of bugs){if(D(b,me)>500)continue;let o=actor(b,()=>{let m=insect(b.big?10:0,b.big?null:'#3e5a1c');m.scale.setScalar(b.r/13);return m});o.atk=state=='play'&&D(b,me)<b.r+24?(t*1.8)%1:0;pose(o,b.x,b.y,b.a,state=='play',false)}
  for(let k of kids){let o=actor(k,()=>{let m=insect(S.sel);m.scale.setScalar(.5+k.c*.13);return m});o.air=k.air||0;o.atk=bugs.some(b=>D(b,k)<b.r+24)?(t*1.8+k.c*.2)%1:0;pose(o,k.x,k.y,k.a,!k.rest,k.c==4||S.sel>7)}
  for(let[k,o]of cache)if(o.seen!==t){scene.remove(o);cache.delete(k)}
  let nk=nest?nest.x+','+nest.y:'';if(nk!==nestKey){if(nestObj)scene.remove(nestObj);nestKey=nk;if(nest){scene.add(nestObj=home(S.sel));nestObj.position.set(nest.x,hh(nest.x,nest.y),nest.y)}}
  while(holeN<holes.length){let o=holes[holeN++];add(scene,ball,mat('#090502',1),o.x,hh(o.x,o.y)+1,o.y,18,1.5,18);let rim=add(scene,new X.TorusGeometry(21,7,7,18),mat('#6b4427',1,{flatShading:true}),o.x,hh(o.x,o.y)+2,o.y);rim.rotation.x=Math.PI/2}
  let day=daylight(),wet=storm(),ph=(t%1800)/1800*6.283;scene.background.setRGB(.02+.45*day,.04+.6*day,.12+.7*day).multiplyScalar(wet?.5:1);scene.fog.color.copy(scene.background);
  sunL.intensity=(.15+2.2*day)*(wet?.4:1);sunL.color.setHSL(.1,.8,day>.8?.9:.65);hemi.intensity=.25+.6*day;sunL.target.position.set(me.x,0,me.y);sunL.position.set(me.x+Math.cos(ph)*300,350,me.y+Math.sin(ph)*200);
  rain.visible=wet;rain.position.set(me.x,0,me.y);if(wet){let a=rain.geometry.attributes.position;for(let i=0;i<a.count;i++){a.setY(i,(a.getY(i)+292)%300)}a.needsUpdate=true}
  const head=V(me.x+Math.cos(me.a)*13,surf(me.x,me.y)+(me.alt||0)+13,me.y+Math.sin(me.a)*13),dir=V(-Math.sin(yaw)*Math.cos(tilt),-Math.sin(tilt),-Math.cos(yaw)*Math.cos(tilt));
  const cp=fp?head.clone().add(V(Math.cos(me.a)*10,5,Math.sin(me.a)*10)):head.clone().addScaledVector(dir,-150*zm);hero.visible=!fp;
  if(shake>0){shake-=.016;cp.x+=(R()-.5)*shake*20;cp.y+=(R()-.5)*shake*20}cp.y=Math.max(cp.y,surf(cp.x,cp.z)+9);for(let i=1;i<=24;i++){const q=head.clone().lerp(cp,i/24);if(q.y<surf(q.x,q.z)+5){cp.copy(head.clone().lerp(cp,(i-1)/24));break}}
  cp.y=Math.max(cp.y,surf(cp.x,cp.z)+9);cam3.position.copy(cp);cam3.lookAt(cp.clone().add(dir));
  aim=head.clone().addScaledVector(dir,150);for(let q=12;q<330;q+=5){const p2=head.clone().addScaledVector(dir,q);if(p2.y<=surf(p2.x,p2.z)+1){aim=p2;break}}
  if(nest&&!colony){colony=new X.Group();let ring=add(colony,new X.TorusGeometry(120,4,8,64),mat('#ffd34a',.5),0,3,0);ring.rotation.x=Math.PI/2;
   let cv2=document.createElement('canvas');cv2.width=512;cv2.height=128;let q=cv2.getContext('2d');q.font='bold 90px sans-serif';q.textAlign='center';q.lineWidth=10;q.strokeText('Colony',256,95);q.fillStyle='#ffd34a';q.fillText('Colony',256,95);
   let sp=new X.Sprite(new X.SpriteMaterial({map:new X.CanvasTexture(cv2),depthTest:false}));sp.scale.set(140,35,1);sp.position.y=95;colony.add(sp);scene.add(colony)}
  if(colony){colony.visible=!!nest;if(nest)colony.position.set(nest.x,hh(nest.x,nest.y)+6,nest.y)};ren.render(scene,cam3);
  for(let b of bugs){if(D(b,me)>350)continue;let p=V(b.x,hh(b.x,b.y)+b.r*2+8,b.y).project(cam3),x=(p.x+1)/2*VW,y=(1-p.y)/2*VH;g.fillStyle='#e33';g.fillRect(x-15,y,30*Math.max(0,b.hp/b.max),3)}hud()}
 if(mt>0)text(msg,VW/2,state=='menu'?95:45,15);$('coins').textContent=S.coins+' DNA'}})();

;(()=>{let hold=false,last=0;
const svg=s=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" '+s+'</svg>')+'")';
let veins='';for(let i=22;i<85;i+=13)veins+=`M${i} ${100-i}q2 -16 -4 -28M${i} ${100-i}q16 -2 28 4`;
const leafImg=svg(`viewBox="0 0 100 100"><radialGradient id="a" cx=".4" cy=".35"><stop stop-color="#8fce3c"/><stop offset="1" stop-color="#265c14"/></radialGradient><path d="M4 96C0 40 35 2 97 3C99 62 62 100 4 96Z" fill="url(#a)" stroke="#1c430d" stroke-width="2"/><path d="M4 96Q45 60 92 8${veins}" fill="none" stroke="#c9e88a" stroke-width="1.3" opacity=".75"/>`);
let bark='';for(let i=0;i<40;i++)bark+=`<path d="M${i*47%170} ${6+i*29%48}q14 ${i%3*3-3} ${18+i%5*7} 0" stroke="${i%3?'#2e1a0c':'#a5754a'}" stroke-width="${1+i%3}" fill="none"/>`;
const logImg=svg(`viewBox="0 0 200 60"><linearGradient id="b" x2="0" y2="1"><stop stop-color="#8a5c36"/><stop offset=".45" stop-color="#6b4224"/><stop offset="1" stop-color="#2b180a"/></linearGradient><rect width="200" height="60" rx="14" fill="url(#b)"/>${bark}<ellipse cx="188" cy="30" rx="12" ry="29" fill="#c99a62" stroke="#3a220f" stroke-width="3"/><ellipse cx="188" cy="30" rx="7" ry="18" fill="none" stroke="#8a6036" stroke-width="2"/><ellipse cx="188" cy="30" rx="3" ry="8" fill="none" stroke="#8a6036" stroke-width="2"/><path d="M10 6q25 -7 50 0q-20 10 -50 0" fill="#5c8a2c"/>`);
const st=document.createElement('style');
st.textContent=`button{border:0!important;background:${logImg} center/100% 100%!important;text-shadow:0 1px 3px #000,0 0 4px #000;font-weight:bold;filter:drop-shadow(0 3px 3px #0009);padding:10px 18px}
#act button{background-image:${leafImg}!important;width:72px;height:64px;font-size:12px}
button:active{transform:scale(.92);filter:brightness(1.25)}.on{filter:brightness(1.35) drop-shadow(0 0 5px #ffe27a)!important}#jump{touch-action:none}`;
document.head.appendChild(st);
$('act').insertAdjacentHTML('beforeend','<button id="jump">Jump</button>');
const J=$('jump');
J.onpointerdown=e=>{if(state!='play')return;J.setPointerCapture(e.pointerId);let n=performance.now();
 if(n-last<400&&fly())hold=true;else if(!(me.alt>0))me.vy=110;last=n};
J.onpointerup=J.onpointercancel=()=>hold=false;J.oncontextmenu=e=>e.preventDefault();
const u1=update;update=dt=>{let hp=me.hp;u1(dt);me.alt=me.alt||0;me.vy=me.vy||0;
 if(hold&&fly())me.vy=70;else if(fly()&&me.vy<=0)me.vy=me.alt>0?-25:0;else me.vy-=320*dt;
 me.alt=Math.max(0,Math.min(600,me.alt+me.vy*dt));if(me.alt==0&&me.vy<0)me.vy=0;
 if(me.alt<10)me.under=0;else if(me.alt>30&&me.hp<hp)me.hp=hp};
const m1=move;move=(o,dx,dy)=>{m1(o,dx,dy);if(o!==me||!fly()||me.alt>20)return;
 for(let k of rocks){let d=D(o,k),r=k.r+8;if(d<r&&d>0){o.x=k.x+(o.x-k.x)*r/d;o.y=k.y+(o.y-k.y)*r/d}}};
})();
;(()=>{const el=(html,css)=>{const d=document.createElement('div');d.innerHTML=html;d.style.cssText=css;document.body.appendChild(d);return d};
const full='position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#1c2a16';
let user='';
// accounts are stored on this phone only
const load=()=>{try{return JSON.parse(localStorage.colonyUsers)||{}}catch(e){return{}}};
const hash=s=>{let h=5381;for(const ch of s)h=(h*33^ch.charCodeAt(0))>>>0;return h};
const form=el('<h2>Colony</h2><input id="un" placeholder="Username"><input id="pw" type="password" placeholder="Password"><div><button id="li">Log in</button> <button id="su">Sign up</button></div><div id="er"></div>',full);
form.querySelectorAll('input').forEach(i=>i.style.cssText='padding:8px;width:240px;border-radius:8px;user-select:text;-webkit-user-select:text');
function keep(){if(!user)return;let a=load();a[user].data=S;localStorage.colonyUsers=JSON.stringify(a)}
setInterval(keep,1000);
function enter(isNew){let n=$('un').value.trim().toLowerCase(),p=$('pw').value,a=load(),er=$('er');
 if(n.length<3||p.length<4)return er.textContent='Username needs 3 letters, password 4';
 if(isNew){if(a[n])return er.textContent='That username is taken';a[n]={h:hash(n+p),data:{coins:0,own:[0],sel:0}}}
 else if(!a[n]||a[n].h!=hash(n+p))return er.textContent='Wrong username or password';
 localStorage.colonyUsers=JSON.stringify(a);localStorage.colonySession=n;signed(n,a)}
function signed(n,a){user=n;S=a[n].data;if(S.shop!==2){S.own=[0];S.sel=0;S.shop=2}save();shop();form.style.display='none';acc.textContent='Account: '+n;if(n=='spryreb')bubble()}
$('li').onclick=()=>enter(false);$('su').onclick=()=>enter(true);
const acc=document.createElement('button');acc.style.cssText='position:fixed;top:8px;right:8px;z-index:5';document.body.appendChild(acc);
let sure=0;acc.onclick=()=>{if(Date.now()-sure>3000){sure=Date.now();acc.textContent='Tap again to log out'}else{keep();delete localStorage.colonySession;location.reload()}};
setInterval(()=>acc.style.display=state=='menu'&&user?'':'none',200);
function bubble(){const b=el('DNA','position:fixed;left:150px;top:40px;z-index:30;width:38px;height:38px;font-size:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#bff,#17a);display:flex;align-items:center;justify-content:center;font-weight:bold;touch-action:none');
 const p=el('<b>Give DNA coins</b><br><input id="amt" type="number" inputmode="numeric" style="width:160px;padding:8px"> <button id="give">Enter</button><br><button id="rst" style="margin-top:6px">Reset DNA coins</button>','position:fixed;left:90px;top:60px;z-index:30;display:none;background:#222e;padding:10px;border-radius:12px');
 let s=null,moved=false;
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);s={x:e.clientX-b.offsetLeft,y:e.clientY-b.offsetTop,px:e.clientX,py:e.clientY};moved=false};
 b.onpointermove=e=>{if(!s)return;if(Math.hypot(e.clientX-s.px,e.clientY-s.py)>8)moved=true;if(moved){b.style.left=e.clientX-s.x+'px';b.style.top=e.clientY-s.y+'px'}};
 b.onpointerup=()=>{s=null;if(!moved)p.style.display=p.style.display=='none'?'block':'none'};
 const give=()=>{let n=Math.floor(Number($('amt').value));if(!(n>0))return;S.coins+=n;save();keep();shop();say('+'+n+' DNA');$('amt').value='';p.style.display='none'};
 $('give').onclick=give;let rs=0;$('rst').onclick=()=>{if(Date.now()-rs>3000){rs=Date.now();$('rst').textContent='Tap again to reset';return}rs=0;$('rst').textContent='Reset DNA coins';S.coins=0;save();keep();shop();say('DNA coins reset')};$('amt').onkeydown=e=>{if(e.key=='Enter')give()}}
{const n=localStorage.colonySession,a=load();if(n&&a[n])setTimeout(()=>signed(n,a))}
// underground nest: dig tunnels, lay eggs, hatch workers
const under=el('<canvas id="uc" width="480" height="320" style="position:static;width:min(96vw,108vh);height:auto"></canvas><div><button id="lay">Lay egg</button> <button id="up">Surface</button></div><div id="ui"></div>',full);under.style.display='none';
const u=$('uc').getContext('2d');let eggs=[];
const dug=()=>S.dug||(S.dug=['6,0']);
$('uc').onclick=e=>{let r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*12|0,y=((e.clientY-r.top)/r.height*8|0)-1;
 if(y<0||dug().includes(x+','+y))return;
 if([[1,0],[-1,0],[0,1],[0,-1]].some(d=>dug().includes((x+d[0])+','+(y+d[1])))){dug().push(x+','+y);save()}};
$('lay').onclick=()=>{if(!nest)return $('ui').textContent='Mark your nest first';if(dug().length<8)return $('ui').textContent='Dig at least 8 rooms first';
 let cost=S.sel==6||S.sel==7?4:10;if(S.coins<cost)return $('ui').textContent='Eggs cost '+cost+' DNA';
 if(kids.filter(k=>k.c==caste).length+eggs.filter(q=>q.c==caste).length>=cap(caste))return $('ui').textContent=CN[caste]+' cap reached';
 S.coins-=cost;save();eggs.push({c:caste,at:Date.now()+6000})};
function paint(){if(under.style.display=='none')return;
 u.fillStyle='#8fc4ea';u.fillRect(0,0,480,40);u.fillStyle='#4d7a2c';u.fillRect(0,34,480,8);
 for(let y=0;y<7;y++){u.fillStyle=`hsl(25,45%,${32-y*3}%)`;u.fillRect(0,40+y*40,480,40)}
 let d=dug();for(const k of d){let[x,y]=k.split(',').map(Number);u.fillStyle='#d9a860';u.beginPath();u.ellipse(x*40+20,y*40+60,23,19,0,0,7);u.fill()}
 const at=i=>d[i%d.length].split(',').map(Number),col=T[S.sel][2];
 const mini=(x,y,s)=>{u.fillStyle=col;for(const[dx,r]of[[-8,6],[0,4],[7,5]]){u.beginPath();u.arc(x+dx*s,y,r*s,0,7);u.fill()}u.strokeStyle='#210';u.beginPath();for(let i=-4;i<5;i+=4){u.moveTo(x+i*s,y);u.lineTo(x+i*2*s,y+9*s);u.moveTo(x+i*s,y);u.lineTo(x+i*2*s,y-9*s)}u.stroke()};
 let q=at(d.length-1);mini(q[0]*40+20,q[1]*40+60,1.5);
 kids.forEach((k,i)=>{let c=at(i*3+(Date.now()/1500|0));mini(c[0]*40+20+Math.sin(Date.now()/300+i)*8,c[1]*40+64,.7)});
 eggs.forEach((e,i)=>{u.fillStyle='#fffbe8';u.beginPath();u.ellipse(q[0]*40+8+i%6*6,q[1]*40+72,3,5,0,0,7);u.fill()});
 u.fillStyle='#000';u.font='bold 14px sans-serif';u.fillText(`Tap dirt to dig. Rooms ${d.length}  Ants ${kids.length}  DNA ${S.coins}  Egg: ${CN[caste]}`,8,20)}
setInterval(()=>{if(state!='menu')eggs=eggs.filter(e=>{if(Date.now()<e.at)return true;kids.push({x:nest.x,y:nest.y,a:0,c:e.c});return false});paint()},200);
$('act').insertAdjacentHTML('afterbegin','<button id="ug">Under ground</button>');
window.goUnder=()=>{state='pause';joy=null;$('ui').textContent='';under.style.display='flex'};$('ug').onclick=()=>{if(!nest||D(nest,me)>120)return say('Stand inside your colony circle');goUnder()};
$('up').onclick=()=>{under.style.display='none';state='play'};
const s1=$('play').onclick;$('play').onclick=()=>{eggs=[];s1()};
})();

;(()=>{let drag=null;
c.addEventListener('pointerdown',e=>{if(state=='play'&&e.clientX>=innerWidth/2)drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!=drag.id)return;yaw-=(e.clientX-drag.x)*.008;tilt=Math.max(-1.45,Math.min(1.45,tilt+(e.clientY-drag.y)*.005));drag.x=e.clientX;drag.y=e.clientY});
const end=e=>{if(drag&&e.pointerId==drag.id)drag=null};addEventListener('pointerup',end);addEventListener('pointercancel',end);
const u2=update;update=dt=>{let j=joy,a,b;if(j){a=j.dx;b=j.dy;j.dx=a*Math.cos(yaw)+b*Math.sin(yaw);j.dy=b*Math.cos(yaw)-a*Math.sin(yaw)}
 u2(dt);if(j){j.dx=a;j.dy=b}
 let on=!(me.alt>5)&&holes.some(o=>D(o,me)<18);if(on&&!inHole)goUnder();inHole=on};
$('dig').onclick=()=>{if(!aim)return;let p={x:aim.x,y:aim.z};
 if(D(p,me)>170||p.x<60||p.y<60||p.x>W-60||p.y>W-60)return say('Too far. Tilt the camera down');
 if(water.some(o=>D(o,p)<o.r))return say('You can’t dig in water');
 if(holes.some(o=>D(o,p)<45))return say('Already dug here');
 holes.push(p);inHole=D(p,me)<18;say('Hole dug. Walk in to go underground')};
const s2=$('play').onclick;$('play').onclick=()=>{yaw=0;tilt=.42;inHole=false;s2()};
})();

;(()=>{const st=document.createElement('style');
st.textContent=`.side{position:fixed;display:none;flex-direction:column;gap:3px;top:58px;width:128px}.side button{background:#10233acc!important;border:1px solid #6fa8dc!important;border-radius:6px;padding:5px!important;font-size:11px;filter:none}
#act{width:230px;height:170px;display:block}#act button{position:absolute;border-radius:50%}
#bite{right:62px;bottom:6px;width:88px!important;height:84px!important}#jump{right:0;bottom:62px}#dig{right:74px;bottom:96px}#sp{right:150px;bottom:30px}`;
document.head.appendChild(st);
const panel=css=>{const d=document.createElement('div');d.className='side';d.style.cssText=css;document.body.appendChild(d);return d},L=panel('left:8px'),Rt=panel('right:8px');
for(const id of['gd','wk','nest','mk','ug'])L.appendChild($(id));
const rows=CN.map((n,i)=>{const b=document.createElement('button');b.onclick=()=>{caste=i;$('egg').onclick()};Rt.appendChild(b);return b});
$('ca').style.display=$('egg').style.display='none';
const d2=draw;draw=()=>{d2();const on=state!='menu';L.style.display=Rt.style.display=on?'flex':'none';$('act').style.display=on?'block':'none';if(!on)return;
 rows.forEach((b,i)=>{const h=CN[i]+' '+kids.filter(k=>k.c==i).length+'/'+capX(i)+' · '+price(i)+' food';if(b.textContent!=h)b.textContent=h});
 text((me.marked&&S.sel<8?'Queen ':'')+T[S.sel][0],VW/2,VH/2-48,12)}})();

;(()=>{const X=THREE,M=c=>new X.MeshStandardMaterial({color:c,roughness:.9,side:2}),dirt=M(0x5a3718),green=M(0x3f7a1e),food=M(0xd8b060),ball=new X.SphereGeometry(1,12,9),cone=new X.ConeGeometry(1,1,3);
const add=(p,g2,m,x,y,z,a,b,c3)=>{const o=new X.Mesh(g2,m);o.position.set(x,y,z);o.scale.set(a,b,c3);o.castShadow=true;p.add(o);return o};
// pinch to zoom on the right side
const P=new Map();let gap=0;
c.addEventListener('pointerdown',e=>{if(e.clientX>=innerWidth/2)P.set(e.pointerId,e);gap=0});
addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,e);if(P.size<2)return;const[a,b]=[...P.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(gap)zm=Math.max(.45,Math.min(2.2,zm*gap/d));gap=d});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{P.delete(e.pointerId);gap=0});
// buttons
$('ug').remove();$('sp').textContent='Build';
const dry=p=>!water.some(o=>D(o,p)<o.r);
$('sp').onclick=()=>{if(me.alt>5||!dry(me))return say('Build on dry dirt or sand');balls.push({x:me.x+Math.cos(me.a)*30,y:me.y+Math.sin(me.a)*30});say('Built a dirt ball')};
$('act').insertAdjacentHTML('beforeend','<button id="carry">Carry</button>');
$('carry').onclick=()=>{if(held){held={x:me.x+Math.cos(me.a)*30,y:me.y+Math.sin(me.a)*30};held.top=surf(me.x,me.y)+14;balls.push(held);held=null;return}
 if(me.alt>5||!dry(me))return say('Find dry dirt or sand');const i=balls.findIndex(b=>D(b,me)<60);held=i<0?{}:balls.splice(i,1)[0]};
$('dig').addEventListener('click',()=>digT=4);
$('gd').textContent='Majors follow';$('gd').onclick=e=>{guard=(guard+1)%3;e.target.textContent='Majors '+['follow','defend','attack'][guard]};
const db=document.createElement('button');db.textContent='Drones follow';db.onclick=()=>{drn=(drn+1)%3;db.textContent='Drones '+['follow','defend','attack'][drn]};$('gd').before(db);
const st=document.createElement('style');st.textContent=`.side{top:52px!important;gap:2px!important}.side button{padding:3px!important;font-size:10px;line-height:14px}
#act{width:220px;height:150px}#act button{width:60px!important;height:54px!important}#bite{right:0!important;bottom:0!important}#jump{right:0!important;bottom:62px!important}#dig{right:66px!important;bottom:0!important}#sp{right:132px!important;bottom:0!important}#carry{right:66px;bottom:62px}`;document.head.appendChild(st);
// movement: no drifting, solid trees, separate drones, slow worker queues
const u3=update;update=dt=>{const x=me.x,y=me.y,still=!joy||!(joy.dx||joy.dy),old=kids.map(k=>[k.x,k.y]);u3(dt);digT-=dt;
 if(still&&Math.hypot(me.x-x,me.y-y)<20){me.x=x;me.y=y}
 for(const o of trees){const d=D(me,o),r=o.r+8;if(d<r&&d>0){me.x=o.x+(me.x-o.x)*r/d;me.y=o.y+(me.y-o.y)*r/d}}
 const seen=[0,0,0,0,0];kids.forEach((k,i)=>{const j=seen[k.c]++;if(!old[i])return;
  if(k.c<3&&work==1&&nest){const F=S.sel>7&&flowers.length&&flowers.slice().sort((a,b)=>D(a,nest)-D(b,nest))[(j+k.c*5)%12],an=F?Math.atan2(F.y-nest.y,F.x-nest.x):k.c*2.1+.5,L=F?Math.max(60,D(F,nest)):420,u=t+i*3.7,q=(Math.floor(u/14)*10+Math.min(u%14,10))*28-j*26;k.rest=u%14>10;const p=q<0?0:q%(2*L),back=p>L,d=back?2*L-p:p;
   if(k.haul&&!back){S.food=(S.food||0)+1;save()}k.haul=back;k.load=back;k.x=nest.x+Math.cos(an)*d;k.y=nest.y+Math.sin(an)*d;k.a=back?an+3.14:an}
  else if(k.c==4){[k.x,k.y]=old[i];const base=drn==1&&nest||me,prey=bugs.find(b=>D(b,drn==2?k:base)<(drn==2?600:drn?200:70)),to=prey||{x:base.x+Math.cos(j*1.6)*60,y:base.y+Math.sin(j*1.6)*60};
   k.a=Math.atan2(to.y-k.y,to.x-k.x);if(D(k,to)>18){k.x+=Math.cos(k.a)*150*dt;k.y+=Math.sin(k.a)*150*dt}if(prey&&D(k,prey)<prey.r+20)hit(prey,15*dt)}})};
// jump higher to reach leaves
$('jump').addEventListener('pointerdown',()=>{if(me.vy==110)me.vy=200});
// extra plants, dirt balls, leaf loads
let world,pool=[],carried,sc;
const R3=THREE.WebGLRenderer,probe=(s2)=>{sc=s2};
const oa=X.Scene.prototype.onBeforeRender;X.Scene.prototype.onBeforeRender=function(r,s2,cam){if(state=='menu'||!me)return;const h=(x,z)=>{const rc=hy;return rc(x,z)};
 r.toneMappingExposure=digT>0?2.4:1;
 if(world!==this){world=this;pool=[];carried=null;const big=new X.InstancedMesh(cone,green,1600),weed=new X.InstancedMesh(ball,M(0x55902a),1600),d=new X.Object3D();
  for(let i=0;i<1600;i++){const x=R()*W,z=R()*W,tall=28+R()*45;d.position.set(x,hy(x,z)+tall/2,z);d.scale.set(3,tall,1);d.rotation.set(R()*.4-.2,R()*6,R()*.4-.2);d.updateMatrix();big.setMatrixAt(i,d.matrix);
   const wx=R()*W,wz=R()*W;d.position.set(wx,hy(wx,wz)+4,wz);d.scale.set(11,1,4);d.updateMatrix();weed.setMatrixAt(i,d.matrix)}this.add(big,weed);
  for(let i=0;i<220;i++){const x=R()*W,z=R()*W,y=hy(x,z);add(this,cone,green,x,y+28,z,2,56,2);for(let j=0;j<4;j++)add(this,ball,green,x+Math.cos(j*1.6)*13,y+26+j*10,z+Math.sin(j*1.6)*13,15,1.2,8).rotation.y=-j*1.6}}
 balls.forEach((b,i)=>{if(!pool[i])pool[i]=add(this,ball,dirt,0,0,0,19,8,19);pool[i].position.set(b.x,(b.top??hy(b.x,b.y)+14)-7,b.y);pool[i].visible=true;pool[i].material=window.tint(b)});for(let i=balls.length;i<pool.length;i++)pool[i].visible=false;
 if(!carried)carried=add(this,ball,dirt,0,0,0,6,6,6);carried.visible=!!held;carried.position.set(me.x+Math.cos(me.a)*25,hy(me.x,me.y)+me.alt+11,me.y+Math.sin(me.a)*25);
 kids.forEach(k=>{if(!k.g){k.g=new X.Group();if(S.sel==2)add(k.g,ball,green,0,14,0,9,9,1);else add(k.g,ball,food,8,6,0,3,3,3)}if(k.g.parent!==this)this.add(k.g);k.g.visible=!!k.load;k.g.position.set(k.x,hy(k.x,k.y),k.y)})};
const d3=draw;draw=()=>{d3();if(state!='menu')$('coins').textContent='Food '+(S.food||0)+' | '+S.coins+' DNA'}})();

;(()=>{const X=THREE,B='colonygame-v11/',id=Math.random().toString(36).slice(2,10),peers=new Map(),rel={};
// same map for everyone
const pl=$('play').onclick;$('play').onclick=()=>{const real=Math.random;let n=1234567;Math.random=()=>(n=n*16807%2147483647)/2147483647;try{pl()}finally{Math.random=real}};
const name=()=>localStorage.colonySession||'player';
let netErr='';const seen=new Map(),links=window.mqtt?['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt','wss://test.mosquitto.org:8081'].map(u=>mqtt.connect(u,{connectTimeout:8000})):[];
links.forEach(l=>l.on('error',e=>netErr=e.message));
const net=links.length?{get connected(){return links.some(l=>l.connected)},publish:(tp,m)=>links.forEach(l=>l.connected&&l.publish(tp,m)),subscribe:tp=>links.forEach(l=>l.subscribe(tp)),
 on:(ev,fn)=>links.forEach(l=>l.on(ev,ev=='connect'?fn:(tp,r)=>{const key=tp+r,now=Date.now();if(now-(seen.get(key)||0)<10000)return;if(seen.size>3000)seen.clear();seen.set(key,now);fn(tp,r)}))}:null;
const send=(to,type,d)=>net&&net.publish(B+'m/'+to,JSON.stringify({type,id,n:name(),d,q:Date.now()+Math.random()}));
const box=css=>{const d=document.createElement('div');d.style.cssText='position:fixed;z-index:15;display:none;background:#10233aee;border:1px solid #6fa8dc;border-radius:10px;padding:8px;font-size:13px;'+css;document.body.appendChild(d);return d};
const list=box('left:50%;top:56px;transform:translateX(-50%);max-height:70vh;overflow:auto;min-width:280px;touch-action:pan-y'),ask=box('left:50%;top:30%;transform:translateX(-50%);text-align:center');
const btn=(txt,fn)=>{const b=document.createElement('button');b.textContent=txt;b.style.margin='3px';b.onclick=fn;return b};
const label=(p,txt)=>{const d=document.createElement('div');d.textContent=txt;p.appendChild(d);return d};
function refresh(){if(list.style.display=='none')return;list.textContent='';label(list,!net||!net.connected?!net?'Online files are missing from this APK. Update build.yml':'Cannot reach the server. '+(netErr||'Try Wi-Fi or mobile data'):peers.size?'Players in the map':'Connected. No other players in the game yet');
 for(const[k,p]of peers){const row=label(list,p.n+(rel[k]?' ('+rel[k]+')':'')+' ');
  if(rel[k]=='ally'){row.append(btn('Break alliance',()=>{delete rel[k];send(k,'break');refresh()}));continue}
  row.append(btn('Be allies',()=>{send(k,'req');say('Ally request sent to '+p.n)}),btn('Declare war',()=>{rel[k]='war';send(k,'war');refresh()}))}}
const dip=btn('Diplomacy',()=>{list.style.display=list.style.display=='none'?'block':'none';refresh()});$('top').prepend(dip);
setInterval(()=>{if(state=='menu')list.style.display=ask.style.display='none'},300);
if(net){net.on('connect',()=>{net.subscribe(B+'p/+');net.subscribe(B+'m/'+id);net.subscribe(B+'k');net.subscribe(B+'b');net.subscribe(B+'g')});
 net.on('message',(topic,raw)=>{if(raw.length>9000)return;let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||m.id==id||!/^[a-z0-9]{4,12}$/.test(m.id))return;
  const n=String(m.n).slice(0,16),k=m.id;
  if(topic==B+'g'){window.bugSync&&bugSync(k,m);return}
  if(topic==B+'b'){for(const k of(m.gone||[])){const i=balls.findIndex(b=>b.k===k);if(i>=0)balls.splice(i,1);had.delete(k);dead.add(k)}
   for(const q of(m.add||[])){const[k,x,y,top]=q;if(typeof k=='string'&&[x,y,top].every(Number.isFinite)&&!dead.has(k)&&!balls.some(b=>b.k===k))balls.push({k,x,y,top})}return}
  if(topic==B+'k'){feed(n+' was killed by '+String(m.by).slice(0,16));return}
  if(topic.startsWith(B+'p/')){if(![m.x,m.y,m.a,m.alt].every(Number.isFinite))return;const p=peers.get(k),isNew=!p;if(p&&m.q<=p.q)return;peers.set(k,Object.assign(p||{},{n,x:m.x,y:m.y,a:m.a,alt:m.alt,s:Math.max(0,Math.min(9,m.s|0)),at:Date.now(),q:+m.q,w:!!m.w,h:Array.isArray(m.h)&&m.h.every(Number.isFinite)?m.h:null},Array.isArray(m.c)?{c:m.c.slice(0,90).filter(a=>Array.isArray(a)&&a.every(Number.isFinite))}:{}));if(isNew)refresh();return}
  if(m.type=='req'){ask.textContent='';label(ask,'You have got an ally request from '+n);ask.append(btn('Accept',()=>{rel[k]='ally';send(k,'yes');ask.style.display='none';refresh()}),btn('Decline',()=>{send(k,'no');ask.style.display='none'}));ask.style.display='block';ask.want=k}
  else if(m.type=='yes'){rel[k]='ally';say(n+' is now your ally')}else if(m.type=='no')say(n+' declined')
  else if(m.type=='war'){rel[k]='war';say(n+' declared war on you!');warn(k,n)}
  else if(m.type=='offer'||m.type=='answer')voice(k,m.type,m.d);
  else if(m.type=='gift'){const q=Math.floor(+m.d);if(n=='spryreb'&&q>0&&q<=1e6){S.coins+=q;save();say('spryreb gave you '+q+' DNA')}}
  else if(m.type=='break'){delete rel[k];say(n+' broke the alliance')}
  else if(m.type=='alert'){if(rel[k]=='ally')feed(String(m.d).slice(0,16)+' is attacking your ally '+n)}
  else if(m.type=='khit'){if(rel[k]=='war'&&m.d)window.kidHit(m.d,n)}
  else if(m.type=='bhit'){window.bugHit&&bugHit(m.d)}
  else if(m.type=='hit'&&rel[k]=='war'&&state=='play'){me.hp-=Math.max(0,Math.min(40,+m.d||0))*(S.sel==9?.3:1);lastHit={n,at:Date.now()};warn(k,n)}refresh()})}
let beat=0;setInterval(()=>{if(net&&net.connected&&state!='menu'&&me){const d={id,n:name(),q:Date.now(),x:me.x|0,y:me.y|0,a:+me.a.toFixed(2),alt:me.alt|0,s:S.sel,w:fly()?1:0,h:nest?[nest.x|0,nest.y|0]:0};
  if(++beat%3==0)d.c=kids.slice(0,90).map(k=>[k.x|0,k.y|0,+k.a.toFixed(1),k.c,k.air|0,k.uid||(k.uid=1+Math.random()*1e9|0)]);net.publish(B+'p/'+id,JSON.stringify(d))}
 let gone=false;for(const[k,p]of peers)if(Date.now()-p.at>5000){peers.delete(k);gone=true}if(gone)refresh()},100);
$('bite').addEventListener('click',()=>{for(const[k,p]of peers)if(rel[k]=='war'){if(D(p,me)<55&&Math.abs((p.alt||0)-me.alt)<30)send(k,'hit',T[S.sel][4]);for(const a of p.c||[])if(Math.hypot(a[0]-me.x,a[1]-me.y)<35&&Math.abs((a[4]||0)-me.alt)<30){send(k,'khit',{u:a[5],d:T[S.sel][4],e:S.sel});break}}});
const tag=(txt,col,through)=>{const v=document.createElement('canvas');v.width=256;v.height=128;const q=v.getContext('2d');q.textAlign='center';q.fillStyle=col;q.strokeStyle='#000';q.lineWidth=5;q.font='bold 34px sans-serif';q.strokeText(txt,128,45);q.fillText(txt,128,45);
 if(through){q.beginPath();q.moveTo(100,62);q.lineTo(156,62);q.lineTo(128,112);q.fill();q.stroke()}
 const sp=new X.Sprite(new X.SpriteMaterial({map:new X.CanvasTexture(v),fog:false,depthTest:!through,sizeAttenuation:false,transparent:true}));sp.scale.set(.2,.1,1);sp.position.y=55;sp.renderOrder=999;return sp};
const prev=X.Scene.prototype.onBeforeRender;X.Scene.prototype.onBeforeRender=function(...a){prev.apply(this,a);if(state=='menu')return;const sc=this,m=sc.userData.net||(sc.userData.net=new Map());
 const clear=o=>{sc.remove(o);o.kids.forEach(q=>sc.remove(q));if(o.home)sc.remove(o.home)};
 for(const[k,o]of m)if(!peers.has(k)){clear(o);m.delete(k)}
 const now=performance.now(),e=1-Math.exp(-Math.min(.1,(now-(sc.userData.t||now))/1000)*12);sc.userData.t=now;
 const glide=(o,x,y,z,a)=>{if(Math.hypot(o.position.x-x,o.position.z-z)>300)o.position.set(x,y,z);const mv=Math.hypot(x-o.position.x,z-o.position.z)>1.5;o.position.x+=(x-o.position.x)*e;o.position.y+=(y-o.position.y)*e;o.position.z+=(z-o.position.z)*e;const r=-a-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*e;return mv};
 const live=(b,mv,wing,flap)=>{b.wings.visible=wing;b.wings.children.forEach((w,i)=>w.rotation.x=flap?Math.sin(now*.06)*.5*(i?1:-1):0);b.legs.forEach(l=>l.rotation.y=mv&&!flap?Math.sin(now*.018+l.ph)*.35:0)};
 for(const[k,p]of peers){let o=m.get(k);const key=p.s+(rel[k]||'');if(o&&o.key!==key){clear(o);o=null}
  if(!o){o=new X.Group();o.key=key;o.kids=[];o.bug=mk3d(p.s,0,true);crown(o.bug);if(rel[k])outline(o.bug,rel[k]=='ally'?0x22ff55:0xff2222);o.add(o.bug,tag(p.n,rel[k]=='ally'?'#3f6':rel[k]=='war'?'#f55':'#fff',!!rel[k]));o.position.set(p.x,hy(p.x,p.y)+p.alt,p.y);m.set(k,o);sc.add(o)}
  const mv=glide(o,p.x,surf(p.x,p.y)+p.alt,p.y,0);o.rotation.y=0;const r=-p.a-o.bug.rotation.y;o.bug.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*e;live(o.bug,mv,p.w,p.w&&p.alt>2);
  const list=p.c||[];while(o.kids.length>list.length)sc.remove(o.kids.pop());
  list.forEach((a,i)=>{let q=o.kids[i];if(!q||q.cs!==a[3]){if(q)sc.remove(q);q=o.kids[i]=mk3d(p.s);q.cs=a[3];q.scale.setScalar(.5+a[3]*.13);q.position.set(a[0],surf(a[0],a[1])+a[4],a[1]);sc.add(q)}
   const mv2=glide(q,a[0],surf(a[0],a[1])+a[4],a[1],a[2]),wing=a[3]==4||p.s>7;live(q,mv2,wing,wing&&a[4]>2)});
  const hk=p.h?p.h+'':'';if(o.hk!==hk){if(o.home)sc.remove(o.home);o.home=null;o.hk=hk;if(p.h){o.home=mkHome(p.s);o.home.position.set(p.h[0],hy(p.h[0],p.h[1]),p.h[1]);sc.add(o.home)}}}};
let mic=null;const calls=new Map();
const hang=k=>{const v=calls.get(k);if(v){v.pc.close();v.au.srcObject=null;calls.delete(k)}};
function start(k){const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),v={pc,au:new Audio(),at:Date.now()};calls.set(k,v);mic.getTracks().forEach(q=>pc.addTrack(q,mic));pc.ontrack=e=>{v.au.srcObject=e.streams[0];v.au.play().catch(()=>{})};return pc}
async function post(k,pc,type){await pc.setLocalDescription(type=='offer'?await pc.createOffer():await pc.createAnswer());await new Promise(r=>{setTimeout(r,2500);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState=='complete')r()}});if(pc.signalingState!='closed')send(k,type,pc.localDescription.sdp)}
async function voice(k,type,sdp){if(!mic||rel[k]!='ally'||typeof sdp!='string')return;try{if(type=='offer'){hang(k);const pc=start(k);await pc.setRemoteDescription({type,sdp});await post(k,pc,'answer')}else if(calls.has(k))await calls.get(k).pc.setRemoteDescription({type,sdp})}catch(e){hang(k)}}
const vb=btn('Voice off',async()=>{if(mic){mic.getTracks().forEach(q=>q.stop());mic=null;[...calls.keys()].forEach(hang);vb.textContent='Voice off';return}
 try{mic=await navigator.mediaDevices.getUserMedia({audio:true});vb.textContent='Voice ON';say('Allies with voice on can hear you')}catch(e){say('Allow the microphone for Colony')}});$('top').prepend(vb);
setInterval(()=>{for(const[k,v]of calls){const p=peers.get(k);if(!p||rel[k]!='ally'||/failed|closed/.test(v.pc.connectionState)||(v.pc.connectionState!='connected'&&Date.now()-v.at>15000))hang(k);else v.au.volume=Math.max(0,Math.min(1,1-(D(p,me)-100)/600))}
 if(mic&&state!='menu')for(const k of peers.keys())if(rel[k]=='ally'&&id<k&&!calls.has(k))post(k,start(k),'offer').catch(()=>hang(k))},3000);
netDeath=by=>{feed(name()+' was killed by '+by);if(net)net.publish(B+'k',JSON.stringify({id,n:name(),by}))};
const had=new Set(),dead=new Set();let serial=0,tick=0;
setInterval(()=>{if(!net||!net.connected||state=='menu')return;const now=new Set(),fresh=[];for(const b of balls){if(!b.k)b.k=id+'-'+(++serial);now.add(b.k);if(!had.has(b.k)&&b.k.startsWith(id))fresh.push(b)}
 const gone=[...had].filter(k=>!now.has(k));gone.forEach(k=>dead.add(k));had.clear();now.forEach(k=>had.add(k));
 const out=++tick%8?fresh:balls.filter(b=>b.k.startsWith(id)),pack=o=>net.publish(B+'b',JSON.stringify(Object.assign({id,n:name()},o)));
 if(gone.length)pack({gone:gone.slice(0,200)});for(let i=0;i<out.length;i+=80)pack({add:out.slice(i,i+80).map(b=>[b.k,b.x|0,b.y|0,b.top|0])})},700);
window.online={peers,send,rel,id,pub:d=>net&&net.publish(B+'g',JSON.stringify(d))};
const crown=b=>{const gm2=new X.MeshStandardMaterial({color:0xffc21a,metalness:.7,roughness:.25}),put=(q,x,y,z)=>{const o=new X.Mesh(q,gm2);o.position.set(x,y,z);b.add(o);return o};for(let i=0;i<6;i++)put(new X.ConeGeometry(1.3,5,5),11+Math.cos(i*1.047)*3.6,19,Math.sin(i*1.047)*3.6);put(new X.TorusGeometry(3.8,1,6,16),11,16.5,0).rotation.x=Math.PI/2};
const outline=(b,col)=>{const mask=new X.MeshBasicMaterial({colorWrite:false,depthTest:false,depthWrite:false,stencilWrite:true,stencilRef:1,stencilZPass:X.ReplaceStencilOp}),edge=new X.MeshBasicMaterial({color:col,fog:false,depthTest:false,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:X.NotEqualStencilFunc}),list=[];b.traverse(o=>{if(o.isMesh&&!o.material.transparent)list.push(o)});
 for(const o of list){const thin=o.geometry.type=='CylinderGeometry',a=new X.Mesh(o.geometry,mask),e2=new X.Mesh(o.geometry,edge);a.renderOrder=997;e2.renderOrder=998;e2.scale.set(thin?2.4:1.3,thin?1.05:1.3,thin?2.4:1.3);o.add(a,e2)}};
const warned={};function warn(a,who){if(Date.now()-(warned[a]||0)<6000)return;warned[a]=Date.now();for(const q in rel)if(rel[q]=='ally'&&q!=a)send(q,'alert',who)}
// food bar and version
const d4=draw;draw=()=>{d4();if(state=='menu'){text('v2.4',30,VH-10,12);return}const f=S.food||0;g.fillStyle='#000';g.fillRect(10,26,150,10);g.fillStyle='#f5a623';g.fillRect(10,26,Math.min(150,f*1.5),10);$('coins').textContent=S.coins+' DNA'};
})();

;(()=>{const X=THREE,M=c=>new X.MeshStandardMaterial({color:c,roughness:.9});
window.surf=(x,z)=>{let y=hy(x,z);for(const k of rockList){const dx=x-k.x,dz=z-k.y;if(Math.abs(dx)<k.r&&Math.abs(dz)<k.r){const q=1-(dx*dx+dz*dz)/(k.r*k.r);if(q>0)y=Math.max(y,hy(k.x,k.y)+k.r*.9*Math.sqrt(q))}}return y};
const pl=$('play').onclick;$('play').onclick=()=>{let n=99;const r=()=>(n=n*16807%2147483647)/2147483647;edits=[];hatch=[];
 mounds=Array.from({length:40},(_,i)=>({x:r()*W,z:r()*W,r:220+r()*320,h:70+r()*150,rocky:i%2}));flowers=Array.from({length:500},()=>({x:r()*W,y:r()*W}));
 pl();for(const m of mounds)if(m.rocky)for(let i=0;i<9;i++)rocks.push({x:m.x+(r()-.5)*m.r,y:m.z+(r()-.5)*m.r,r:22+r()*55});rockList=rocks;rocks=[]};
// terrain: dig it out or pile it up
function dirt(d){if(!aim||!gm)return;const x=aim.x,z=aim.z;if(Math.hypot(x-me.x,z-me.y)>190)return say('Too far. Aim closer');
 if(water.some(o=>Math.hypot(o.x-x,o.y-z)<o.r))return say('Not in water');if(d<0){const over=hy(x,z)-hy(me.x,me.y);if(over>8)d=-Math.min(45,over)}edits.push({x,z,d,r:30+(S.digUp||0)});redig(x,z);digT=3}
$('dig').onclick=()=>dirt(-7);$('sp').onclick=()=>dirt(7);
$('act').insertAdjacentHTML('beforeend','<button id="lk" style="right:132px;bottom:62px">Lock</button>');$('lk').onclick=()=>{lock=!lock;$('lk').textContent=lock?'Locked':'Lock'};
// bite only what the jaws touch
$('bite').onclick=()=>{if(me.cd>0)return;me.cd=.45;const h={x:me.x+Math.cos(me.a)*18,y:me.y+Math.sin(me.a)*18};for(const b of bugs)if(D(h,b)<b.r+9&&me.alt<30){hit(b,T[S.sel][4]);if(S.sel==4)b.stun=1.5;if(S.sel==5)b.burn=4;if(S.sel==8)b.poison=5}};
// eggs sit in the nest, then hatch
$('egg').onclick=()=>{const cost=price(caste),n=[...kids,...hatch].filter(k=>k.c==caste).length;
 if(!nest||D(nest,me)>120)return say('Stand in your colony to lay eggs');if(n>=capX(caste))return say(CN[caste]+' cap reached');if((S.food||0)<cost)return say('You need '+(cost-(S.food||0))+' more food');
 S.food-=cost;save();hatch.push({c:caste,left:10});say(CN[caste]+' egg laid')};
const u=update;update=dt=>{const alt=me.alt||0,moving=joy&&(joy.dx||joy.dy);u(dt);
 const tree=trees.find(o=>D(o,me)<o.r+10);me.climbing=!!tree&&(alt>0||!!moving);me.scurry=!!moving;if(tree){const ux=(tree.x-me.x)/D(tree,me),uy=(tree.y-me.y)/D(tree,me);
  const to=moving?(joy.dx*Math.cos(yaw)+joy.dy*Math.sin(yaw))*ux+(joy.dy*Math.cos(yaw)-joy.dx*Math.sin(yaw))*uy:0;
  if(me.climbing){me.a=Math.atan2(uy,ux);me.x=tree.x-ux*(tree.r+8);me.y=tree.y-uy*(tree.r+8)}
  if(moving&&to>-.4)me.vy=80;else if(moving&&alt>0){me.alt=Math.max(0,alt-90*dt);me.vy=0}else if(alt>0){me.alt=alt;me.vy=0}}
 if(lock)me.a=Math.atan2(-Math.cos(yaw),-Math.sin(yaw));
 hatch=hatch.filter(e=>{e.left-=dt;if(e.left>0||!nest)return true;kids.push({x:nest.x,y:nest.y,a:0,c:e.c});say(CN[e.c]+' hatched');return false});
 kids.forEach((k,i)=>{const air=S.sel>7?(t+i*7)%40<32:k.c==4&&(t+i*7)%40<32;const want=air?38+Math.sin(t*4+i)*4:0;k.air=(k.air||0)+(want-(k.air||0))*Math.min(1,dt*2)})};
rockList=[];
// corn field, flowers and visible eggs
let world,eggs=[];const prev=X.Scene.prototype.onBeforeRender;X.Scene.prototype.onBeforeRender=function(...a){prev.apply(this,a);if(state=='menu')return;
 if(world!==this){world=this;eggs=[];const d=new X.Object3D(),field=(geo,mat,n,f)=>{const m=new X.InstancedMesh(geo,mat,n);for(let i=0;i<n;i++){d.rotation.set(0,0,0);d.scale.set(1,1,1);f(i);d.updateMatrix();m.setMatrixAt(i,d.matrix)}this.add(m)};
  const corn=i=>[W*.6+(i%70)*W*.005,W*.07+(i/70|0)*W*.0055];
  field(new X.CylinderGeometry(3,5,190,5),M(0x6f9a2c),4200,i=>{const[x,z]=corn(i);d.position.set(x,hy(x,z)+95,z)});
  field(new X.SphereGeometry(1,6,4),M(0x5c8a24),8400,i=>{const[x,z]=corn(i>>1);d.position.set(x,hy(x,z)+60+(i&1)*65,z);d.rotation.set(0,i,.5);d.scale.set(34,1.5,6)});
  field(new X.SphereGeometry(1,6,5),M(0xf2c63a),4200,i=>{const[x,z]=corn(i);d.position.set(x+6,hy(x,z)+110,z);d.scale.set(6,17,6)});
  field(new X.CylinderGeometry(1,1,22,4),M(0x3f7a1e),500,i=>{const f=flowers[i];d.position.set(f.x,hy(f.x,f.y)+11,f.y)});
  field(new X.SphereGeometry(1,8,5),M(0xffffff),500,i=>{const f=flowers[i];d.position.set(f.x,hy(f.x,f.y)+23,f.y);d.scale.set(10,3,10)});
  field(new X.SphereGeometry(1,8,5),M(0xffb300),500,i=>{const f=flowers[i];d.position.set(f.x,hy(f.x,f.y)+26,f.y);d.scale.set(4,3,4)})}
 hatch.forEach((e,i)=>{if(!eggs[i]){eggs[i]=new X.Mesh(new X.SphereGeometry(1,10,8),M(0xfff6dc));this.add(eggs[i])}const x=nest.x+(i%6)*9-22,z=nest.y+(i/6|0)*9+20,p=e.left<3?1+Math.sin(t*20)*.15:1;eggs[i].position.set(x,surf(x,z)+5,z);eggs[i].scale.set(4*p,5.5*p,4*p);eggs[i].visible=true});for(let i=hatch.length;i<eggs.length;i++)eggs[i].visible=false}})();

;(()=>{const X=THREE;
window.price=i=>Math.ceil([5,8,12,20,25][i]*(S.sel==6||S.sel==7?.5:1));
const fd=document.createElement('div');fd.style.cssText='position:fixed;left:50%;top:52px;transform:translateX(-50%);z-index:12;pointer-events:none;text-align:center;font-weight:bold;font-size:13px;text-shadow:0 0 4px #000';document.body.appendChild(fd);
window.feed=txt=>{const d=document.createElement('div');d.textContent=txt;fd.appendChild(d);setTimeout(()=>d.remove(),5000)};
// every hit counts; kills give food by size, and the body falls over
const h0=hit;hit=(b,d)=>{const hp=b.hp,dead=b.dead;h0(b,d);if(dead)return;dmg+=Math.max(0,Math.min(hp,d));
 if(b.dead){const f=Math.max(1,Math.round(b.max/20));S.food=(S.food||0)+f;save();say('+'+f+' food and DNA');corpses.push({x:b.x,y:b.y,a:b.a,r:b.r,big:b.big,age:0})}};
$('bite').addEventListener('click',()=>biteT=.5);
// dirt blocks: build in front of you, at your own height, to make bridges
$('sp').onclick=()=>{if(me.alt>40)return say('Land first');const x=me.x+Math.cos(me.a)*34,y=me.y+Math.sin(me.a)*34,old=balls.filter(b=>D(b,{x,y})<14),top=old.length?Math.max(...old.map(b=>b.top||0))+12:surf(me.x,me.y)+me.alt+(balls.some(b=>D(b,me)<19)?0:8);
 balls.push({x,y,top})};
const s0=surf;window.surf=(x,z)=>{let y=s0(x,z);for(const b of balls)if(b.top>y&&Math.hypot(x-b.x,z-b.y)<19)y=b.top;return y};
const u=update;update=dt=>{biteT-=dt;const x=me.x,y=me.y,floor=surf(x,y),hp=me.hp,bug=bugs.find(b=>D(b,me)<b.r+20);u(dt);
 if(me.hp==100&&hp<=40){const by=lastHit&&Date.now()-lastHit.at<2000?lastHit.n:bug?(bug.big?'beetle':'bug'):'a bug';netDeath?netDeath(by):feed('You were killed by '+by);kids.forEach(k=>k.g&&(k.g.visible=false));kids=[];hatch=[];nest=null;S.food=5;me.marked=S.sel>7;save();lastHit=null;return}
 const feet=floor+me.alt;if(balls.some(b=>b.top-feet>20&&D(b,me)<19&&D(b,me)<Math.hypot(b.x-x,b.y-y))){me.x=x;me.y=y;me.vy=90;me.climbing=me.scurry=true}
 const now=surf(me.x,me.y);if(me.alt>0||floor-now>10)me.alt=Math.max(0,feet-now)};
const pl=$('play').onclick;$('play').onclick=()=>{balls=[];corpses=[];dmg=0;pl()};
let world,list=[],last=0;const prev=X.Scene.prototype.onBeforeRender;X.Scene.prototype.onBeforeRender=function(...a){prev.apply(this,a);if(state=='menu')return;
 if(world!==this){world=this;list=[]}const dt=Math.min(.05,t-last);last=t;
 for(const q of corpses){if(!q.m){q.m=mk3d(q.big?10:0,q.big?null:'#3e5a1c');q.m.scale.setScalar(q.r/13);this.add(q.m)}q.age+=dt;const f=Math.min(1,q.age*3);q.m.position.set(q.x,surf(q.x,q.y)+f*q.r-Math.max(0,q.age-1)*q.r*1.5,q.y);q.m.rotation.set(f*3.14,-q.a,0);q.m.legs.forEach((l,i)=>l.rotation.z=Math.sin(q.age*30+i)*Math.max(0,.5-q.age*.4));if(q.age>2)this.remove(q.m)}
 corpses=corpses.filter(q=>q.age<=2)};
// fixed joystick made of twigs and leaves
const leaf=(x,y,r,sz)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${sz})"><path d="M-16 0Q0-13 16 0Q0 13-16 0Z" fill="#4f9a22" stroke="#1c430d"/><path d="M-16 0H14" stroke="#c9e88a"/></g>`;
let art='<circle cx="65" cy="65" r="55" fill="#0004"/>';for(let i=0;i<10;i++)art+=`<path d="M10 65Q22 35 50 14" transform="rotate(${i*36} 65 65)" fill="none" stroke="${i%2?'#6b4224':'#8a5c36'}" stroke-width="5" stroke-linecap="round"/>`;
for(let i=0;i<4;i++){const q=i*1.57;art+=leaf(65+Math.cos(q)*52,65+Math.sin(q)*52,i*90,.8)}
const pad=document.createElement('div'),knob=document.createElement('div');pad.style.cssText='position:fixed;left:24px;bottom:20px;width:130px;height:130px;pointer-events:none;display:none';
pad.innerHTML=`<svg width="130" height="130">${art}</svg>`;knob.innerHTML=`<svg width="56" height="56">${leaf(28,28,-45,1.7)}</svg>`;knob.style.cssText='position:absolute;left:37px;top:37px';pad.appendChild(knob);document.body.appendChild(pad);
const set=(e)=>{const x=e.clientX-joy.x,y=e.clientY-joy.y,l=Math.max(45,Math.hypot(x,y));joy.dx=x/l;joy.dy=y/l};
c.onpointerdown=e=>{const x=89,y=innerHeight-85;if(state!='play'||Math.hypot(e.clientX-x,e.clientY-y)>85)return;joy={id:e.pointerId,x,y,dx:0,dy:0};set(e)};
const d=draw;draw=()=>{d();pad.style.display=state=='menu'?'none':'block';knob.style.transform=joy?`translate(${joy.dx*40}px,${joy.dy*40}px)`:'';if(state!='menu')text('Damage dealt '+Math.round(dmg),VW/2,VH-12,11)}})();

[0,500,2000,6000,12000,15000,30000,60000,90000,250000].forEach((p,i)=>T[i][1]=p);
// every Play press starts with no food and no colony
;(()=>{const pl=$('play').onclick;$('play').onclick=()=>{pl();S.food=5;kids=[];hatch=[];nest=null;held=null;save()}})();

;(()=>{const X=THREE,mats={},bits=[];
const colour=(x,z)=>{const k=ground.width/W,d=ground.getContext('2d').getImageData(x*k|0,z*k|0,1,1).data;return(d[0]&240)<<16|(d[1]&240)<<8|(d[2]&240)};
const mat=h=>mats[h]||(mats[h]=new X.MeshStandardMaterial({color:new X.Color(h).convertSRGBToLinear(),roughness:1,flatShading:true}));
window.tint=b=>mat(b.col===undefined?(b.col=colour(b.x,b.y)):b.col);
// build and drop at the crosshair
const spot=()=>{if(!aim||Math.hypot(aim.x-me.x,aim.z-me.y)>280){say('Aim closer');return null}const x=Math.round(aim.x),y=Math.round(aim.z);return{x,y,top:Math.round(surf(x,y)+10),mine:1,col:colour(x,y)}};
const place=b=>{balls.push(b);window.shareBlocks&&shareBlocks([b])};
$('sp').onclick=()=>{const b=spot();if(b){place(b);burst(b.x,b.top,b.y,b.col,8)}};
const carry=$('carry').onclick;$('carry').onclick=()=>{if(!held)return carry();const b=spot();if(b){place(b);held=null}};
// juicy digging: flying soil, camera shake, crunch, hold to keep digging
const cube=new X.IcosahedronGeometry(1,0);let ac;
function crunch(){try{ac=ac||new AudioContext();const b=ac.createBuffer(1,ac.sampleRate*.15,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2;const q=ac.createBufferSource(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=900;q.buffer=b;q.connect(f).connect(ac.destination);q.start()}catch(e){}}
function burst(x,y,z,col,n){for(let i=0;i<n;i++)bits.push({x,y:y+3,z,vx:(R()-.5)*110,vy:50+R()*120,vz:(R()-.5)*110,s:1.5+R()*4,life:1,col});shake=.25;crunch()}
$('dig').addEventListener('click',()=>{if(aim&&Math.hypot(aim.x-me.x,aim.z-me.y)<=190)burst(aim.x,surf(aim.x,aim.z),aim.z,colour(aim.x,aim.z),26)});
let hold,rep2;const stop=()=>{clearTimeout(hold);clearInterval(rep2)};$('dig').addEventListener('pointerdown',()=>{stop();hold=setTimeout(()=>rep2=setInterval(()=>$('dig').click(),230),350)});for(const n of['pointerup','pointercancel','pointerleave'])$('dig').addEventListener(n,stop);
// first person
$('act').insertAdjacentHTML('beforeend','<button id="fpv" style="right:198px;bottom:0">1st view</button>');$('fpv').onclick=()=>{fp=!fp;tilt=fp?.25:.42;$('fpv').textContent=fp?'3rd view':'1st view'};
// paper wasp: five bites kill a beetle, and takes far less damage
const bite=$('bite').onclick;$('bite').onclick=()=>{if(S.sel!=9)return bite();if(me.cd>0)return;me.cd=.45;const h={x:me.x+Math.cos(me.a)*18,y:me.y+Math.sin(me.a)*18};for(const b of bugs)if(D(h,b)<b.r+12&&me.alt<40)hit(b,b.big?b.max/5+.1:b.max)};
const u=update;update=dt=>{const hp=me.hp;if(fp)me.a=Math.atan2(-Math.cos(yaw),-Math.sin(yaw));u(dt);if(S.sel==9&&me.hp<hp)me.hp=hp-(hp-me.hp)*.3;
 // logs, dead branches and roots
 const p=new X.Vector3(me.x,surf(me.x,me.y)+me.alt+9,me.y);for(const o of window.rods){const len=o.scale.y,r=o.scale.x;if(Math.hypot(o.position.x-me.x,o.position.z-me.y)>len/2+r+20)continue;
  const ax=new X.Vector3(0,1,0).applyQuaternion(o.quaternion),q=Math.max(-len/2,Math.min(len/2,p.clone().sub(o.position).dot(ax))),near=o.position.clone().addScaledVector(ax,q),n=p.clone().sub(near),d=n.length(),m=r*(.85-.15*q/(len/2))+9;
  if(d<m&&d>0){n.multiplyScalar((m-d)/d);me.x+=n.x;me.y+=n.z;p.x+=n.x;p.z+=n.z;if(n.y>0){me.alt+=n.y;p.y+=n.y;me.vy=Math.max(0,me.vy)}}}
 // corn stalks
 const i=Math.round((me.x-W*.6)/(W*.005)),j=Math.round((me.y-W*.07)/(W*.0055));if(i>=0&&i<70&&j>=0&&j<60&&me.alt<190){const x=W*.6+i*W*.005,y=W*.07+j*W*.0055,d=Math.hypot(me.x-x,me.y-y);if(d<13&&d>0){me.x=x+(me.x-x)*13/d;me.y=y+(me.y-y)*13/d}}};
let last=0;const prev=X.Scene.prototype.onBeforeRender;X.Scene.prototype.onBeforeRender=function(...a){prev.apply(this,a);if(state=='menu')return;const dt=Math.max(0,Math.min(.05,t-last));last=t;
 for(const q of bits){if(!q.m){q.m=new X.Mesh(cube,mat(q.col));this.add(q.m)}q.life-=dt;q.vy-=380*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.y=Math.max(surf(q.x,q.z)+1,q.y+q.vy*dt);q.m.position.set(q.x,q.y,q.z);q.m.scale.setScalar(q.s*Math.min(1,q.life*2));q.m.rotation.x+=dt*9;if(q.life<=0)q.m.parent&&q.m.parent.remove(q.m)}
 for(let i=bits.length;i--;)if(bits[i].life<=0)bits.splice(i,1);
 // food and leaves held in the jaws
 for(const k of kids)if(k.g){const sz=.5+k.c*.13;k.g.scale.setScalar(sz);k.g.rotation.y=-k.a;k.g.position.set(k.x,surf(k.x,k.y)+(k.air||0),k.y);const f=k.g.children[0];if(f)f.position.set(23,S.sel==2?16:8,0)}};
// give DNA to another player (spryreb bubble)
setInterval(()=>{if(!$('rst'))return;if(!$('gv')){const p=$('rst').parentElement;p.style.maxHeight='calc(100vh - 80px)';p.style.overflowY='auto';p.style.touchAction='pan-y';
  $('rst').insertAdjacentHTML('afterend','<div id="gv" style="margin-top:8px"><b>Give another player DNA</b><br><select id="gs" style="width:180px;padding:8px"></select><br><input id="ga" type="number" inputmode="numeric" placeholder="DNA amount" style="width:110px;padding:8px"> <button id="gb">Enter</button></div>');
  const give=()=>{const k=$('gs').value,q=window.online&&online.peers.get(k),n=Math.floor(+$('ga').value);if(!q)return say('Pick a player who is in the game');if(!(n>0&&n<=1e6))return say('Enter 1 to 1,000,000');online.send(k,'gift',n);say('Sent '+n+' DNA to '+q.n);$('ga').value=''};$('gb').onclick=give;$('ga').onkeydown=e=>{if(e.key=='Enter')give()}}
 const sel=$('gs'),list=window.online?[...online.peers]:[],key=list.map(([k,q])=>k+q.n).join();if(sel.dataset.k===key&&sel.options.length)return;sel.dataset.k=key;const was=sel.value;sel.textContent='';
 if(!list.length)sel.add(new Option('No players in game',''));for(const[k,q]of list)sel.add(new Option(q.n,k));if(list.some(([k])=>k==was))sel.value=was},700)})();

;(()=>{window.capX=i=>Math.min(100,cap(i)+(S.capUp||0));
const pn=document.createElement('div');pn.style.cssText='position:fixed;left:50%;top:60px;transform:translateX(-50%);z-index:14;display:none;flex-direction:column;gap:6px;background:#10233aee;padding:10px;border-radius:10px';document.body.appendChild(pn);
const mk=fn=>{const b=document.createElement('button');b.onclick=()=>{fn();save();show2()};pn.appendChild(b);return b};
const cost=(l,n)=>Math.round(2000*Math.pow(2500,l/(n-1))/100)*100,buy=(key,n)=>{const l=S[key]||0;if(l>=n)return;const c2=cost(l,n);if(S.coins<c2)return say('You need '+(c2-S.coins).toLocaleString()+' more DNA');S.coins-=c2;S[key]=l+1;say('Upgraded')};
const a=mk(()=>buy('capUp',98)),d=mk(()=>buy('digUp',39));
function show2(){const c1=S.capUp||0,z=1+(S.digUp||0);a.textContent=c1>=98?'Colony cap: MAX 100':'Cap +1 (now +'+c1+') · '+cost(c1,98).toLocaleString()+' DNA';d.textContent=z>=40?'Dig size: MAX 40':'Dig size +1 (now '+z+') · '+cost(z-1,39).toLocaleString()+' DNA'}
$('pause').textContent='Upgrade';$('pause').onclick=()=>{pn.style.display=pn.style.display=='none'?'flex':'none';show2()};
setInterval(()=>{if(state=='menu')pn.style.display='none'},300);
// at war: units hunt enemy queens and units; only flyers can reach targets in the air
let tick=0;const u=update;update=dt=>{const old=kids.map(k=>[k,k.x,k.y]);u(dt);
 for(const k of kids){k.hp??=100;if(k.burn>0){k.burn-=dt;k.hp-=6*dt}}kids=kids.filter(k=>k.hp>0);
 const o=window.online;if(!o||state!='play')return;const targets=[];
 for(const[pid,p]of o.peers)if(o.rel[pid]=='war'){targets.push({pid,x:p.x,y:p.y,h:p.alt||0});for(const a of p.c||[])targets.push({pid,u:a[5],x:a[0],y:a[1],h:a[4]||0})}
 if(!targets.length)return;tick+=dt;const strike=tick>.8,queen={};if(strike)tick=0;
 for(const[k,x,y]of old){if(!kids.includes(k))continue;const flyer=k.c==4||S.sel>7;let q=null,bd=700;for(const v of targets){if(!flyer&&v.h>25)continue;const d=Math.hypot(v.x-x,v.y-y);if(d<bd){bd=d;q=v}}if(!q)continue;
  k.a=Math.atan2(q.y-y,q.x-x);const step=bd>22?Math.min(170*dt,bd-22):0;k.x=x+Math.cos(k.a)*step;k.y=y+Math.sin(k.a)*step;k.load=k.rest=false;if(flyer)k.air=q.h;
  if(strike&&bd<35&&Math.abs((k.air||0)-q.h)<30){if(q.u)o.send(q.pid,'khit',{u:q.u,d:T[S.sel][4],e:S.sel});else queen[q.pid]=(queen[q.pid]||0)+T[S.sel][4]}}
 for(const pid in queen)o.send(pid,'hit',Math.min(40,queen[pid]))};
window.kidHit=(v,who)=>{const k=kids.find(q=>q.uid===v.u);if(!k)return;const d=Math.max(0,Math.min(40,+v.d||0))*(S.sel==9?.3:1);k.hp=(k.hp??100)-d;if(v.e==5)k.burn=4;if(v.e==8)k.burn=5;if(k.hp<=0){kids=kids.filter(q=>q!==k);feed(who+' killed your '+CN[k.c])}}})();

;(()=>{let t0=0;const pl=$('play').onclick;$('play').onclick=()=>{pl();t0=t};
window.daylight=()=>{const q=t%240;return q<100?1:q<120?1-(q-100)/20:q<220?0:(q-220)/20};
// walking up a steep wall is a slow climb unless you can fly
const u=update;update=dt=>{const x=me.x,y=me.y,h=hy(x,y);u(dt);if(fly()||me.alt>2)return;const rise=hy(me.x,me.y)-h,run=Math.hypot(me.x-x,me.y-y);if(run>0&&run<20&&rise>run*.7&&rise>30*dt){const f=30*dt/rise;me.x=x+(me.x-x)*f;me.y=y+(me.y-y)*f;me.climbing=me.scurry=true}};
// close button for the DNA bubble panel
setInterval(()=>{const r=$('rst');if(!r||$('xx'))return;const p=r.parentElement,x=document.createElement('button');x.id='xx';x.textContent='X';x.style.cssText='float:right;margin-left:10px;padding:4px 12px';x.onclick=()=>p.style.display='none';p.prepend(x)},300);
const st=document.createElement('style');st.textContent='.side{width:136px!important}.side button{white-space:nowrap;font-size:9.5px!important}#top button{padding:6px 9px!important;font-size:12px}';document.head.appendChild(st)})();

// health and food numbers written inside their bars
;(()=>{const d=draw;draw=()=>{d();if(state=='menu')return;const bar=(y,fill,col,label)=>{g.fillStyle='#000';g.fillRect(10,y,150,16);g.fillStyle=col;g.fillRect(10,y,150*Math.max(0,Math.min(1,fill)),16);g.font='bold 12px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(label,85,y+12);g.fillStyle='#fff';g.fillText(label,85,y+12)};
 const hp=Math.ceil(Math.max(0,me.hp)),f=S.food||0;bar(8,hp/100,'#3fae3f','Health '+hp+' / 100');bar(28,f/150,'#d9820f','Food '+f.toLocaleString())}})();

// spawn and respawn at a random safe spot
;(()=>{const move2=()=>{for(let i=0;i<60;i++){const p={x:300+Math.random()*(W-600),y:300+Math.random()*(W-600)};if(water.some(o=>D(o,p)<o.r+60)||trees.some(o=>D(o,p)<o.r+60))continue;me.x=p.x;me.y=p.y;me.alt=0;return}};
const pl=$('play').onclick;$('play').onclick=()=>{pl();move2()};const u=update;update=dt=>{const hp=me.hp;u(dt);if(me.hp==100&&hp<=40)move2()}})();

// one clock for everyone, and one shared set of bugs run by a single player's phone
;(()=>{const clock=()=>t=Date.now()/1000%72000,remote=new Map(),gone=new Set(),pending={};let lastQ=0,from='',beat=0;
const host=()=>{const o=window.online;return o?[o.id,...o.peers.keys()].sort()[0]:null},mine=()=>!window.online||host()==online.id,uid=b=>b.id||(b.id=1+Math.random()*1e9|0);
window.bugSync=(k,m)=>{if(k!=host()||!Array.isArray(m.g))return;if(k!=from){from=k;lastQ=0;remote.clear()}if(m.q<=lastQ)return;lastQ=m.q;const seen=new Set();
 for(const a of m.g.slice(0,90)){if(!Array.isArray(a)||!a.every(Number.isFinite))continue;const[i,x,y,hp,max,big,ang]=a;if(gone.has(i))continue;seen.add(i);let b=remote.get(i);
  if(!b)remote.set(i,b={id:i,x,y,hp,max,big:!!big,r:big?24:10,a:ang,burn:0,poison:0,slow:0,stun:0,cd:0});b.tx=x;b.ty=y;b.a=ang;b.hp=Math.min(b.hp,hp)}
 for(const i of remote.keys())if(!seen.has(i))remote.delete(i)};
window.bugHit=list=>{if(!mine()||!Array.isArray(list))return;for(const[i,d]of list.slice(0,60)){const b=bugs.find(q=>q.id===i);if(!b||!(d>0))continue;b.hp-=Math.min(400,d);if(b.hp<=0)b.dead=1}};
const h0=hit;hit=(b,d)=>{h0(b,d);if(!mine()&&b.id){pending[b.id]=(pending[b.id]||0)+d;if(b.dead){gone.add(b.id);remote.delete(b.id);if(gone.size>500)gone.clear()}}};
const u=update;update=dt=>{clock();const own=mine(),old=own?bugs.map(b=>[b,b.x,b.y]):null;u(dt);clock();const o=window.online;if(!o)return;
 if(own){// bugs chase whichever player is closest
  for(const[b,x,y]of old){if(b.dead||b.stun>0)continue;let p=null,bd=Math.min(170,Math.hypot(me.x-x,me.y-y));for(const q of o.peers.values()){const d=Math.hypot(q.x-x,q.y-y);if(d<bd&&(q.alt||0)<30){bd=d;p=q}}
   if(p){b.a=Math.atan2(p.y-y,p.x-x);const sp=(b.big?55:75)*(b.slow>0?.3:1)*(bd>b.r+8?dt:0);b.x=x+Math.cos(b.a)*sp;b.y=y+Math.sin(b.a)*sp}}}
 else if(from==host()){const e=Math.min(1,dt*10);for(const b of remote.values()){b.x+=(b.tx-b.x)*e;b.y+=(b.ty-b.y)*e}bugs=[...remote.values()].filter(b=>!b.dead)}};
setInterval(()=>{const o=window.online;if(!o||state=='menu'||!me)return;
 if(mine()){if(!o.peers.size)return;const who=[me,...o.peers.values()];o.pub({id:o.id,q:Date.now(),g:bugs.filter(b=>!b.dead&&who.some(p=>Math.hypot(p.x-b.x,p.y-b.y)<600)).slice(0,90).map(b=>[uid(b),b.x|0,b.y|0,Math.ceil(b.hp),b.max|0,b.big?1:0,+b.a.toFixed(1)])})}
 else{const list=Object.entries(pending).slice(0,60).map(([i,d])=>[+i,+d.toFixed(1)]);if(list.length){o.send(host(),'bhit',list);for(const[i]of list)delete pending[i]}}},220)})();
