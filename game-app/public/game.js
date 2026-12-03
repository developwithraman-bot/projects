(() => {
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
const TILE=32,WORLD=6400,GROUND=470,keys=new Set();
let width=innerWidth,height=innerHeight,dpr=1,camera=0,started=false,paused=false,dialogueOpen=false,toastTimer=0,gameTime=8*60,muted=true,audio=null;
let worldSeed=7319,blocks=new Set(),collected=new Set(),defeated=0,shards=0,day=1;
const player={x:150,y:0,vx:0,vy:0,w:22,h:34,grounded:false,face:1,hp:5,attack:0,invuln:0,herbs:0};
const enemies=[],particles=[],shrines=[{x:1740,y:0,found:false},{x:3820,y:0,found:false},{x:5580,y:0,found:false}];
const rand=(n)=>{let x=Math.sin(n*127.1+worldSeed*311.7)*43758.5453;return x-Math.floor(x)};
function terrain(x){return GROUND+Math.sin(x*.0024)*48+Math.sin(x*.008)*17+Math.sin(x*.0008)*32}
function resize(){width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',resize);resize();
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)}
function save(){try{localStorage.setItem('emberfall-save',JSON.stringify({x:player.x,hp:player.hp,shards,defeated,blocks:[...blocks],collected:[...collected],day,gameTime}))}catch{}}
function load(){try{const s=JSON.parse(localStorage.getItem('emberfall-save')||'null');if(s){player.x=Math.max(100,Math.min(WORLD-100,s.x||150));player.hp=s.hp||5;shards=s.shards||0;defeated=s.defeated||0;blocks=new Set(s.blocks||[]);collected=new Set(s.collected||[]);day=s.day||1;gameTime=s.gameTime||480;toast('Your last journey has been restored')}}catch{}}
function groundAt(x){return terrain(Math.max(0,Math.min(WORLD,x)))}
function keyBlock(x,y){return Math.floor(x/TILE)+','+Math.floor(y/TILE)}
function isBroken(x,y){return blocks.has(keyBlock(x,y))}
function drawSky(){const night=(gameTime<360||gameTime>1120)?1:gameTime<480?(480-gameTime)/120:gameTime>1000?(gameTime-1000)/120:0;let g=ctx.createLinearGradient(0,0,0,height);g.addColorStop(0,night?'#152638':'#6d9aa1');g.addColorStop(.58,night?'#34495a':'#b4a98a');g.addColorStop(1,'#d49c70');ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
const sunX=width*.72,sunY=height*.2;ctx.globalAlpha=.75;ctx.fillStyle=night?'#d6d6ca':'#f5d89b';ctx.beginPath();ctx.arc(sunX,sunY,night?19:27,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
ctx.fillStyle=night?'#e3e7df':'#fff1c9';for(let i=0;i<65;i++){const sx=(rand(i+4)*width),sy=rand(i+87)*height*.42;if(night){ctx.globalAlpha=.35+rand(i+7)*.5;ctx.fillRect(sx,sy,2,2)}}ctx.globalAlpha=1;
for(let layer=0;layer<3;layer++){ctx.beginPath();ctx.moveTo(0,height);for(let x=0;x<=width+20;x+=20){const wx=x+camera*(.08+layer*.09);const y=height*(.46+layer*.09)+Math.sin(wx*.003+layer*2)*25+Math.sin(wx*.009)*11;ctx.lineTo(x,y)}ctx.lineTo(width,height);ctx.closePath();ctx.fillStyle=layer===0?'#516b70':layer===1?'#38565b':'#29454b';ctx.fill()}
}
function screenY(worldY){return height*.52+(worldY-player.y)*1}
function drawWorld(){const base=height*.52;const left=Math.floor(camera/TILE)*TILE-32,right=camera+width+64;
for(let x=left;x<right;x+=TILE){const wx=Math.max(0,x),top=groundAt(wx);const sx=x-camera;const sy=base+(top-player.y);
if(sy<height+100){ctx.fillStyle='#46634c';ctx.fillRect(sx,sy,width?TILE+1:TILE,9);ctx.fillStyle='#725d43';ctx.fillRect(sx,sy+9,TILE+1,Math.max(0,height-sy+80));ctx.fillStyle='rgba(33,46,37,.22)';ctx.fillRect(sx,sy+12,4,4);ctx.fillRect(sx+17,sy+28,5,5);
for(let k=0;k<4;k++){const bx=sx+rand(x+k*11)*28,by=sy+18+rand(x+k*19)*Math.max(10,height-sy-30);ctx.fillStyle=k%2?'#8a7150':'#5b503e';ctx.fillRect(bx,by,3,3)}
for(let py=Math.ceil((top+TILE)/TILE)*TILE;py<height+player.y-base+100;py+=TILE){if(isBroken(wx,py))continue;const yy=base+(py-player.y);ctx.fillStyle='#6b5842';ctx.fillRect(sx,yy,TILE-1,TILE-1);ctx.fillStyle='#867052';ctx.fillRect(sx+3,yy+3,5,4);if(rand(wx+py)>.7){ctx.fillStyle='#3d4e40';ctx.fillRect(sx+22,yy+18,4,4)}}}
if(rand(Math.floor(wx/64)+12)>.48){const tx=sx+rand(wx+3)*20;const ty=sy-8;drawPlant(tx,ty,rand(wx+9))}}
for(const b of blocks){const [tx,ty]=b.split(',').map(Number),x=tx*TILE-camera,y=base+(ty*TILE-player.y);if(x>-TILE&&x<width&&y<height){ctx.fillStyle='#98754d';ctx.fillRect(x,y,TILE-1,TILE-1);ctx.fillStyle='#c39a63';ctx.fillRect(x+4,y+5,7,5);ctx.fillStyle='#5b4b3c';ctx.fillRect(x+20,y+19,5,4)}}
for(let i=0;i<shrines.length;i++){const s=shrines[i],sx=s.x-camera,sy=base+(groundAt(s.x)-player.y);if(sx>-100&&sx<width+100){ctx.fillStyle='#4c4e58';ctx.fillRect(sx-23,sy-62,46,62);ctx.fillStyle='#7d7c77';ctx.fillRect(sx-18,sy-67,36,8);ctx.fillStyle='#e9bf77';ctx.fillRect(sx-3,sy-45,6,20);ctx.globalAlpha=.35+Math.sin(gameTime*.05)*.12;ctx.fillStyle='#f3c87c';ctx.beginPath();ctx.arc(sx,sy-38,22,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;if(s.found){ctx.fillStyle='#a9c9ad';ctx.fillRect(sx-5,sy-48,10,25)}}}
}
function drawPlant(x,y,v){ctx.fillStyle=v>.6?'#9ba36c':'#718b68';ctx.fillRect(x,y-8,3,8);ctx.fillRect(x-4,y-7,5,3);ctx.fillRect(x+2,y-5,5,3)}
function drawPlayer(){const x=player.x-camera,y=height*.52+(player.y-player.y)+height*.0;const floor=height*.52+(groundAt(player.x)-player.y);const py=height*.52+(player.y-player.y);const bodyY=floor-player.h;
ctx.save();ctx.translate(Math.round(x),Math.round(bodyY));if(player.face<0){ctx.scale(-1,1);ctx.translate(-player.w,0)}
// shadow
ctx.globalAlpha=.24;ctx.fillStyle='#09121a';ctx.fillRect(-5,player.h-1,32,5);ctx.globalAlpha=1;
// scarf
ctx.fillStyle='#d58b65';ctx.fillRect(5,9,17,5);ctx.fillRect(1,12,8,4);
// hair and face
ctx.fillStyle='#332b32';ctx.fillRect(4,0,16,8);ctx.fillRect(2,4,5,8);ctx.fillStyle='#e5b995';ctx.fillRect(5,7,14,11);ctx.fillStyle='#302c35';ctx.fillRect(15,11,2,2);
// tunic
ctx.fillStyle='#405c66';ctx.fillRect(3,17,18,12);ctx.fillStyle='#e1b36f';ctx.fillRect(10,18,3,10);ctx.fillStyle='#293a42';ctx.fillRect(4,28,7,5);ctx.fillRect(14,28,7,5);
// boots
ctx.fillStyle='#7d5544';ctx.fillRect(2,32,9,3);ctx.fillRect(14,32,9,3);
if(player.attack>0){ctx.strokeStyle='#f3d18b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(18,19,24,-1.1,.9);ctx.stroke();ctx.fillStyle='#fff1c4';ctx.fillRect(32,15,3,3)}
ctx.restore()}
function drawEnemy(e){const x=e.x-camera,y=height*.52+(groundAt(e.x)-player.y);if(x<-60||x>width+60)return;ctx.fillStyle='#172b31';ctx.globalAlpha=.22;ctx.fillRect(x-12,y-3,28,5);ctx.globalAlpha=1;ctx.fillStyle=e.flash?'#f5d3a0':'#82a17c';ctx.fillRect(x-10,y-18,23,14);ctx.fillRect(x-7,y-23,17,8);ctx.fillStyle='#273d3c';ctx.fillRect(x-5,y-14,3,3);ctx.fillRect(x+6,y-14,3,3);ctx.fillStyle='#d8c28c';ctx.fillRect(x-8,y-4,5,4);ctx.fillRect(x+8,y-4,5,4)}
function drawCollectibles(){for(let i=0;i<3;i++){const x=shrines[i].x+50-camera,y=height*.52+(groundAt(shrines[i].x+50)-player.y)-30;if(!collected.has('shard'+i)&&x>-20&&x<width+20){ctx.fillStyle='#f3d28e';ctx.globalAlpha=.2+Math.sin(gameTime*.1+i)*.1;ctx.beginPath();ctx.arc(x,y,18,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#f8df9b';ctx.beginPath();ctx.moveTo(x,y-10);ctx.lineTo(x+7,y);ctx.lineTo(x,y+10);ctx.lineTo(x-7,y);ctx.closePath();ctx.fill()}}}
function drawParticles(){for(const p of particles){ctx.globalAlpha=Math.max(0,p.life/30);ctx.fillStyle=p.color;ctx.fillRect(p.x-camera,p.y+height*.52-player.y,p.size,p.size)}ctx.globalAlpha=1}
function update(dt){if(!started||paused||dialogueOpen)return;const speed=220;player.vx=(keys.has('a')||keys.has('arrowleft')?-1:0)+(keys.has('d')||keys.has('arrowright')?1:0);if(player.vx)player.face=Math.sign(player.vx);player.x=Math.max(10,Math.min(WORLD-20,player.x+player.vx*speed*dt));player.vy+=1000*dt;player.y+=player.vy*dt;const floor=groundAt(player.x)-player.h;if(player.y>=floor){player.y=floor;player.vy=0;player.grounded=true}else player.grounded=false;
if(keys.has(' ')&&player.grounded){player.vy=-440;player.grounded=false;keys.delete(' ')}
if(player.attack>0)player.attack-=dt;if(player.invuln>0)player.invuln-=dt;
for(const e of enemies){if(!e.alive)continue;e.x+=e.dir*e.speed*dt;if(Math.abs(e.x-e.home)>180)e.dir*=-1;if(Math.abs(e.x-player.x)<27&&Math.abs((groundAt(e.x)-groundAt(player.x)))<40){if(player.invuln<=0){player.hp--;player.invuln=1.2;updateHearts();toast('Ouch! Find a heart herb to recover');if(player.hp<=0){player.hp=5;player.x=Math.max(120,player.x-250);toast('You found your way back to a quiet clearing')}save()}}e.flash=Math.max(0,e.flash-dt)}
for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=80*dt;p.life-=dt*30;if(p.life<=0)particles.splice(i,1)}
gameTime+=dt*2.3;if(gameTime>=1440){gameTime=0;day++}camera=Math.max(0,Math.min(WORLD-width,player.x-width*.42));$('clock').textContent='DAY '+String(day).padStart(2,'0')+' · '+String(Math.floor(gameTime/60)).padStart(2,'0')+':'+String(Math.floor(gameTime%60)).padStart(2,'0');
if(Math.random()<.002)save();
}
function updateHearts(){$('hearts').textContent='♥ '.repeat(player.hp)+'♡ '.repeat(5-player.hp);$('shard-count').textContent=shards}
function spawnEnemy(x){enemies.push({x,home:x,dir:Math.random()>.5?1:-1,speed:35+Math.random()*18,alive:true,flash:0})}
for(let x=620;x<WORLD-300;x+=520)spawnEnemy(x);
function attack(){if(!started||paused||dialogueOpen)return;player.attack=.22;let hit=false;for(const e of enemies){if(e.alive&&Math.abs(e.x-player.x)<62&&Math.abs(groundAt(e.x)-groundAt(player.x))<48){e.alive=false;defeated++;hit=true;for(let i=0;i<8;i++)particles.push({x:e.x,y:groundAt(e.x)-20,vx:(Math.random()-.5)*100,vy:-Math.random()*90,life:30,color:'#a8c69a',size:3});toast('Wildling defeated · +1 memory')} }if(!hit){}save()}
function mine(){if(!started||paused||dialogueOpen)return;const bx=Math.floor((player.x+player.face*45)/TILE),by=Math.floor((groundAt(player.x)-45)/TILE);const id=bx+','+by;blocks.add(id);for(let i=0;i<5;i++)particles.push({x:bx*TILE+16,y:by*TILE+10,vx:(Math.random()-.5)*90,vy:-Math.random()*80,life:24,color:'#c49a66',size:4});toast('Gathered a little earth');save()}
function interact(){if(!started||paused)return;let near=shrines.findIndex(s=>Math.abs(s.x-player.x)<85&&!s.found);if(near>=0){const s=shrines[near];s.found=true;shards++;updateHearts();showDialogue(near===0?'A voice beneath the stone':'The Heartstar remembers',near===0?'The first light has found you. Three pieces were scattered when the sky broke. Find them, little wanderer. The old paths are waking.':'A fragment hums in your hand. Somewhere beyond the hills, another piece is calling. Keep following the light.');$('quest-copy').textContent=shards===3?'Return to the first shrine.':'Find the remaining Heartstar fragments.';if(shards===3)$('quest-title').textContent='The Heartstar stirs';save();return}
const herbX=Math.round(player.x/320)*320;if(Math.abs(player.x-herbX)<25){player.hp=Math.min(5,player.hp+1);updateHearts();toast('A little wild herb restored your heart');return}toast('Nothing to interact with here')}
function showDialogue(name,msg){dialogueOpen=true;$('dialogue').classList.remove('hidden');$('dialogue').querySelector('.dialogue-name').textContent=name.toUpperCase();$('dialogue-text').textContent=msg}
function closeDialogue(){dialogueOpen=false;$('dialogue').classList.add('hidden')}
function frame(){ctx.clearRect(0,0,width,height);drawSky();drawWorld();drawCollectibles();enemies.forEach(drawEnemy);drawPlayer();drawParticles();if(started&&!paused){const nearest=shrines.some(s=>Math.abs(s.x-player.x)<110&&!s.found);$('hint').textContent=nearest?'Press E to listen to the old shrine':'✦ The wind carries a song from somewhere beyond the hills'}requestAnimationFrame(frame)}
function begin(){load();started=true;$('start-screen').classList.add('hidden');toast('The wilds are yours to wander');save()}
$('start-btn').addEventListener('click',begin);$('pause-btn').addEventListener('click',()=>{if(!started)return;paused=!paused;$('pause-screen').classList.toggle('hidden',!paused);$('pause-btn').textContent=paused?'▶':'Ⅱ';save()});$('resume-btn').addEventListener('click',()=>{paused=false;$('pause-screen').classList.add('hidden');$('pause-btn').textContent='Ⅱ'});$('reset-btn').addEventListener('click',()=>{localStorage.removeItem('emberfall-save');location.reload()});$('dialogue-next').addEventListener('click',closeDialogue);
$('sound-btn').addEventListener('click',()=>{muted=!muted;$('sound-btn').textContent=muted?'♫':'♪';toast(muted?'Sound muted':'Sound enabled (ambient audio coming soon)')});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if([' ','arrowleft','arrowright','arrowup'].includes(k))e.preventDefault();if(k==='escape'){if(dialogueOpen)closeDialogue();else if(started){paused=!paused;$('pause-screen').classList.toggle('hidden',!paused)}return}keys.add(k);if(k==='j')attack();if(k==='e')interact();if(k==='x')mine();if(k>='1'&&k<='5'){$$('.slot').forEach((s,i)=>s.classList.toggle('selected',i===Number(k)-1))}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));function $$(s){return [...document.querySelectorAll(s)]}
canvas.addEventListener('pointerdown',e=>{if(!started||paused)return;if(e.button===2||e.pointerType==='touch')mine();else attack()});canvas.addEventListener('contextmenu',e=>e.preventDefault());
document.querySelectorAll('.mobile-controls button').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k)});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>keys.delete(k)))});
updateHearts();frame();
})();