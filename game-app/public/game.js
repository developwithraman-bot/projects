(() => {
'use strict';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const $ = id => document.getElementById(id);
const TILE = 32, WORLD = 6400, GROUND = 470, SAVE_KEY = 'emberfall-save-v2';
const keys = new Set();
let width = innerWidth, height = innerHeight, dpr = 1, camera = 0;
let started = false, paused = false, dialogueOpen = false, muted = true, audio = null;
let gameTime = 8 * 60, day = 1, saveClock = 0, toastClock = 0, toastTimer = 0;
let shards = 0, defeated = 0, selectedSlot = 0, blocksMined = 0;
const blocks = new Set(), collected = new Set(), particles = [], drops = [];
const player = { x: 150, y: 0, vx: 0, vy: 0, w: 22, h: 34, grounded: false, face: 1, hp: 5, maxHp: 5, attack: 0, attackCooldown: 0, invuln: 0, herbs: 0, wood: 0, stone: 0 };
const shrines = [{x:1740,found:false},{x:3820,found:false},{x:5580,found:false}];
const enemies = [];
const rand = n => { const x = Math.sin(n * 127.1 + 7319 * 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
function terrain(x) { return GROUND + Math.sin(x*.0024)*48 + Math.sin(x*.008)*17 + Math.sin(x*.0008)*32; }
function resize() {
  width = innerWidth; height = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width*dpr); canvas.height = Math.floor(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
addEventListener('resize',resize); resize();
function toast(message) {
  const el=$('toast'); el.textContent=message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2200);
}
function updateHud() {
  $('hearts').textContent = '♥ '.repeat(player.hp) + '♡ '.repeat(player.maxHp-player.hp);
  $('shard-count').textContent = shards;
  $('quest-title').textContent = shards >= 3 ? 'The Heartstar stirs' : 'A light in the dark';
  $('quest-copy').textContent = shards >= 3 ? 'The three fragments are reunited. The wilds remember.' : 'Find the three forgotten shrines and gather their light.';
  const slots = [...document.querySelectorAll('.slot')];
  slots.forEach((slot,i)=>slot.classList.toggle('selected',i===selectedSlot));
  const names = ['Blade','Pick','Shard','Stone','Herb'];
  const counts = ['', '', String(shards), String(player.stone), String(player.herbs)];
  slots.forEach((slot,i)=>{ const small=slot.querySelector('small'); if(small) small.innerHTML = names[i] + (counts[i] ? ' <em>'+counts[i]+'</em>' : ''); });
}
function save() {
  try {
    localStorage.setItem(SAVE_KEY,JSON.stringify({
      version:2,x:player.x,hp:player.hp,shards,defeated,day,gameTime,
      blocks:[...blocks],collected:[...collected],herbs:player.herbs,wood:player.wood,stone:player.stone,
      shrines:shrines.map(s=>s.found)
    }));
  } catch { toast('This browser could not save your journey.'); }
}
function load() {
  try {
    const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); if(!s)return false;
    player.x=clamp(Number(s.x)||150,100,WORLD-100); player.hp=clamp(Number(s.hp)||5,1,5);
    shards=Number(s.shards)||0; defeated=Number(s.defeated)||0; day=Number(s.day)||1; gameTime=Number(s.gameTime)||480;
    (s.blocks||[]).forEach(v=>blocks.add(v)); (s.collected||[]).forEach(v=>collected.add(v));
    player.herbs=Number(s.herbs)||0; player.wood=Number(s.wood)||0; player.stone=Number(s.stone)||0;
    (s.shrines||[]).forEach((v,i)=>{if(shrines[i])shrines[i].found=!!v;});
    return true;
  } catch { return false; }
}
function keyBlock(x,y){return Math.floor(x/TILE)+','+Math.floor(y/TILE);}
function groundY(x){return terrain(clamp(x,0,WORLD));}
function screenX(x){return x-camera;}
function worldFloor(){return height*.57;}
function drawSky() {
  const night=(gameTime<360||gameTime>1120)?1:gameTime<480?(480-gameTime)/120:gameTime>1000?(gameTime-1000)/120:0;
  const g=ctx.createLinearGradient(0,0,0,height);
  g.addColorStop(0,night?'#142538':'#6d9aa1');g.addColorStop(.58,night?'#34495a':'#b4a98a');g.addColorStop(1,'#d49c70');
  ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
  ctx.globalAlpha=.8;ctx.fillStyle=night?'#d6d6ca':'#f5d89b';ctx.beginPath();ctx.arc(width*.73,height*.2,night?18:27,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  if(night){ctx.fillStyle='#e3e7df';for(let i=0;i<75;i++){ctx.globalAlpha=.25+rand(i+7)*.55;ctx.fillRect(rand(i+4)*width,rand(i+87)*height*.48,2,2);}ctx.globalAlpha=1;}
  for(let layer=0;layer<3;layer++){
    ctx.beginPath();ctx.moveTo(0,height);
    for(let x=0;x<=width+20;x+=20){const wx=x+camera*(.08+layer*.09);const y=height*(.46+layer*.09)+Math.sin(wx*.003+layer*2)*25+Math.sin(wx*.009)*11;ctx.lineTo(x,y);}
    ctx.lineTo(width,height);ctx.closePath();ctx.fillStyle=['#516b70','#38565b','#29454b'][layer];ctx.fill();
  }
}
function drawPlant(x,y,v){ctx.fillStyle=v>.6?'#9ba36c':'#718b68';ctx.fillRect(x,y-8,3,8);ctx.fillRect(x-4,y-7,5,3);ctx.fillRect(x+2,y-5,5,3);}
function drawWorld() {
  const base=worldFloor(), left=Math.floor(camera/TILE)*TILE-32, right=camera+width+64;
  for(let wx=left;wx<right;wx+=TILE){
    const worldX=clamp(wx,0,WORLD), top=groundY(worldX), sx=wx-camera, sy=base+(top-player.y);
    if(sy>height+100)continue;
    ctx.fillStyle='#46634c';ctx.fillRect(sx,sy,TILE+1,9);
    ctx.fillStyle='#725d43';ctx.fillRect(sx,sy+9,TILE+1,Math.max(0,height-sy+80));
    ctx.fillStyle='rgba(33,46,37,.22)';ctx.fillRect(sx,sy+12,4,4);ctx.fillRect(sx+17,sy+28,5,5);
    const first=Math.ceil((top+TILE)/TILE)*TILE;
    for(let py=first;py<height+player.y-base+100;py+=TILE){
      const id=keyBlock(worldX,py);if(blocks.has(id))continue;
      const yy=base+(py-player.y);ctx.fillStyle='#6b5842';ctx.fillRect(sx,yy,TILE-1,TILE-1);
      ctx.fillStyle='#867052';ctx.fillRect(sx+3,yy+3,5,4);
      if(rand(worldX+py)>.7){ctx.fillStyle='#3d4e40';ctx.fillRect(sx+22,yy+18,4,4);}
    }
    if(rand(Math.floor(worldX/64)+12)>.48)drawPlant(sx+rand(worldX+3)*20,sy-8,rand(worldX+9));
  }
  shrines.forEach((s,i)=>{
    const sx=screenX(s.x),sy=base+(groundY(s.x)-player.y);if(sx<-100||sx>width+100)return;
    ctx.fillStyle='#4c4e58';ctx.fillRect(sx-23,sy-62,46,62);ctx.fillStyle='#7d7c77';ctx.fillRect(sx-18,sy-67,36,8);
    ctx.fillStyle=s.found?'#a9c9ad':'#e9bf77';ctx.fillRect(sx-3,sy-45,6,20);
    ctx.globalAlpha=.28+Math.sin(gameTime*.05+i)*.12;ctx.fillStyle='#f3c87c';ctx.beginPath();ctx.arc(sx,sy-38,22,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  });
}
function drawPlayer() {
  const floor=worldFloor()+(groundY(player.x)-player.y), bodyY=floor-player.h, x=screenX(player.x);
  ctx.save();ctx.translate(Math.round(x),Math.round(bodyY));if(player.face<0){ctx.scale(-1,1);ctx.translate(-player.w,0);}
  ctx.globalAlpha=.24;ctx.fillStyle='#09121a';ctx.fillRect(-5,player.h-1,32,5);ctx.globalAlpha=1;
  ctx.fillStyle='#d58b65';ctx.fillRect(5,9,17,5);ctx.fillRect(1,12,8,4);
  ctx.fillStyle='#332b32';ctx.fillRect(4,0,16,8);ctx.fillRect(2,4,5,8);ctx.fillStyle='#e5b995';ctx.fillRect(5,7,14,11);ctx.fillStyle='#302c35';ctx.fillRect(15,11,2,2);
  ctx.fillStyle='#405c66';ctx.fillRect(3,17,18,12);ctx.fillStyle='#e1b36f';ctx.fillRect(10,18,3,10);ctx.fillStyle='#293a42';ctx.fillRect(4,28,7,5);ctx.fillRect(14,28,7,5);
  ctx.fillStyle='#7d5544';ctx.fillRect(2,32,9,3);ctx.fillRect(14,32,9,3);
  if(player.attack>0){ctx.strokeStyle='#f3d18b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(18,19,24,-1.1,.9);ctx.stroke();}
  if(player.invuln>0&&Math.floor(player.invuln*12)%2===0)ctx.globalAlpha=.35;
  ctx.restore();
}
function drawEnemy(e) {
  if(!e.alive)return;const x=screenX(e.x),y=worldFloor()+(groundY(e.x)-player.y);if(x<-60||x>width+60)return;
  ctx.globalAlpha=.22;ctx.fillStyle='#172b31';ctx.fillRect(x-12,y-3,28,5);ctx.globalAlpha=1;
  ctx.fillStyle=e.flash>0?'#f5d3a0':'#82a17c';ctx.fillRect(x-10,y-18,23,14);ctx.fillRect(x-7,y-23,17,8);
  ctx.fillStyle='#273d3c';ctx.fillRect(x-5,y-14,3,3);ctx.fillRect(x+6,y-14,3,3);
  ctx.fillStyle='#d8c28c';ctx.fillRect(x-8,y-4,5,4);ctx.fillRect(x+8,y-4,5,4);
}
function drawDrops(){
  drops.forEach(d=>{if(d.taken)return;const x=screenX(d.x),y=worldFloor()+(groundY(d.x)-player.y)-d.bob;
    ctx.fillStyle=d.type==='herb'?'#a7c77e':d.type==='stone'?'#b2aaa0':'#e4bd79';ctx.fillRect(x-5,y-5,10,10);
  });
}
function burst(x,y,color,count=7){for(let i=0;i<count;i++)particles.push({x,y,vx:(Math.random()-.5)*110,vy:-Math.random()*100,life:.55,color,size:2+Math.random()*3});}
function drawParticles(){particles.forEach(p=>{ctx.globalAlpha=clamp(p.life/.55,0,1);ctx.fillStyle=p.color;ctx.fillRect(screenX(p.x),worldFloor()+p.y-player.y,p.size,p.size);});ctx.globalAlpha=1;}
function spawnEnemy(x){enemies.push({x,home:x,dir:Math.random()>.5?1:-1,speed:35+Math.random()*18,alive:true,flash:0,hp:1});}
for(let x=620;x<WORLD-300;x+=520)spawnEnemy(x);
function playTone(freq=440,duration=.08){
  if(muted)return;try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;o.type='sine';g.gain.setValueAtTime(.045,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration);}catch{}
}
function useSelected(){
  if(selectedSlot===1){mine();return;}
  if(selectedSlot===4){if(player.herbs>0&&player.hp<player.maxHp){player.herbs--;player.hp++;updateHud();toast('A wild herb restored one heart');playTone(520,.12);save();}else toast(player.herbs?'Your hearts are already full':'You have no herbs');return;}
  if(selectedSlot===2||selectedSlot===3){toast('That resource is stored in your pack');return;}
  attack();
}
function attack(){
  if(!started||paused||dialogueOpen||player.attackCooldown>0)return;
  player.attack=.22;player.attackCooldown=.34;playTone(210,.07);
  let hit=false;
  enemies.forEach(e=>{if(e.alive&&Math.abs(e.x-player.x)<65&&Math.abs(groundY(e.x)-groundY(player.x))<48&&Math.sign(e.x-player.x||player.face)===player.face){
    e.hp--;e.flash=.18;hit=true;if(e.hp<=0){e.alive=false;defeated++;burst(e.x,groundY(e.x)-20,'#a8c69a',10);drops.push({x:e.x,type:Math.random()>.55?'herb':'stone',taken:false,bob:25});toast('Wildling defeated · gathered supplies');}
  }});
  if(!hit)toast('Your blade cuts through the air');save();
}
function mine(){
  if(!started||paused||dialogueOpen)return;
  const tx=clamp(player.x+player.face*48,0,WORLD),ty=groundY(tx)+TILE;
  const bx=Math.floor(tx/TILE),by=Math.floor(ty/TILE),id=bx+','+by;
  if(blocks.has(id)){toast('That block is already mined');return;}
  blocks.add(id);blocksMined++;player.stone++;burst(bx*TILE+16,by*TILE+10,'#c49a66',8);playTone(130,.1);toast('Stone collected · '+player.stone+' in your pack');updateHud();save();
}
function interact(){
  if(!started||paused||dialogueOpen)return;
  const index=shrines.findIndex(s=>Math.abs(s.x-player.x)<100&&!s.found);
  if(index>=0){
    shrines[index].found=true;shards++;playTone(620,.2);
    const messages=[
      'A voice stirs beneath the stone. “The Heartstar broke into three lights. You have found the first. Follow the old road; the wilds are waking.”',
      'The second fragment warms your palm. “The roots remember what the sky has forgotten. One light remains, beyond the far ridge.”',
      'The final fragment rises into the air. “You brought the Heartstar home. The dark will not vanish in a day, but the world can begin again.”'
    ];
    showDialogue('The Old Keeper',messages[index]);updateHud();save();return;
  }
  const drop=drops.find(d=>!d.taken&&Math.abs(d.x-player.x)<48);
  if(drop){drop.taken=true;if(drop.type==='herb'){player.herbs++;toast('Wild herb collected');}else{player.stone++;toast('Stone collected');}updateHud();save();return;}
  if(player.herbs>0&&player.hp<player.maxHp){player.herbs--;player.hp++;updateHud();toast('A wild herb restored one heart');playTone(520,.12);save();return;}
  toast('Nothing nearby to interact with');
}
function showDialogue(name,message){dialogueOpen=true;$('dialogue').classList.remove('hidden');$('dialogue').querySelector('.dialogue-name').textContent=name.toUpperCase();$('dialogue-text').textContent=message;}
function closeDialogue(){dialogueOpen=false;$('dialogue').classList.add('hidden');}
function setPaused(value){paused=value;$('pause-screen').classList.toggle('hidden',!paused);$('pause-btn').textContent=paused?'▶':'Ⅱ';if(paused)save();}
function update(dt){
  if(!started||paused||dialogueOpen)return;
  const horizontal=(keys.has('a')||keys.has('arrowleft')?-1:0)+(keys.has('d')||keys.has('arrowright')?1:0);
  player.vx=horizontal*220;if(horizontal)player.face=Math.sign(horizontal);
  player.x=clamp(player.x+player.vx*dt,10,WORLD-20);
  if(keys.has(' ')&&player.grounded){player.vy=-440;player.grounded=false;keys.delete(' ');playTone(330,.06);}
  player.vy+=1000*dt;player.y+=player.vy*dt;
  const floor=groundY(player.x)-player.h;if(player.y>=floor){player.y=floor;player.vy=0;player.grounded=true;}else player.grounded=false;
  player.attack=Math.max(0,player.attack-dt);player.attackCooldown=Math.max(0,player.attackCooldown-dt);player.invuln=Math.max(0,player.invuln-dt);
  enemies.forEach(e=>{
    if(!e.alive)return;e.x+=e.dir*e.speed*dt;if(Math.abs(e.x-e.home)>180)e.dir*=-1;e.flash=Math.max(0,e.flash-dt);
    if(Math.abs(e.x-player.x)<25&&Math.abs(groundY(e.x)-groundY(player.x))<38&&player.invuln<=0){
      player.hp--;player.invuln=1.15;updateHud();playTone(95,.12);toast('You were hit · use a herb with E to heal');
      if(player.hp<=0){player.hp=5;player.x=Math.max(120,player.x-260);toast('You woke at the last safe clearing');}
      save();
    }
  });
  drops.forEach(d=>{d.bob=22+Math.sin(performance.now()*.004+d.x)*4;if(!d.taken&&Math.abs(d.x-player.x)<24){d.taken=true;if(d.type==='herb')player.herbs++;else player.stone++;updateHud();}});
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=130*dt;p.life-=dt;if(p.life<=0)particles.splice(i,1);}
  gameTime+=dt*2.3;if(gameTime>=1440){gameTime=0;day++;}
  camera=clamp(player.x-width*.42,0,Math.max(0,WORLD-width));
  $('clock').textContent='DAY '+String(day).padStart(2,'0')+' · '+String(Math.floor(gameTime/60)).padStart(2,'0')+':'+String(Math.floor(gameTime%60)).padStart(2,'0');
  $('hint').textContent=shrines.some(s=>Math.abs(s.x-player.x)<115&&!s.found)?'Press E to listen to the old shrine':'✦ Explore the wilds · gather herbs · follow the old road';
  saveClock+=dt;if(saveClock>8){saveClock=0;save();}
}
let previous=0;
function frame(now){
  const dt=Math.min((now-previous)/1000||0,0.033);previous=now;
  update(dt);ctx.clearRect(0,0,width,height);drawSky();drawWorld();drawDrops();enemies.forEach(drawEnemy);drawPlayer();drawParticles();
  requestAnimationFrame(frame);
}
function begin(){
  if(!started){const restored=load();player.y=groundY(player.x)-player.h;started=true;$('start-screen').classList.add('hidden');updateHud();toast(restored?'Your last journey has been restored':'The wilds are yours to wander');}
  setPaused(false);save();
}
$('start-btn').addEventListener('click',begin);
$('pause-btn').addEventListener('click',()=>{if(started)setPaused(!paused);});
$('resume-btn').addEventListener('click',()=>setPaused(false));
$('reset-btn').addEventListener('click',()=>{if(confirm('Start a new journey? Your saved progress in this browser will be erased.')){localStorage.removeItem(SAVE_KEY);location.reload();}});
$('dialogue-next').addEventListener('click',closeDialogue);
$('sound-btn').addEventListener('click',()=>{muted=!muted;$('sound-btn').textContent=muted?'♫':'♪';if(!muted)playTone(520,.1);toast(muted?'Sound muted':'Sound on');});
document.querySelectorAll('.slot').forEach((slot,i)=>slot.addEventListener('click',()=>{selectedSlot=i;updateHud();}));
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();if([' ','arrowleft','arrowright','arrowup'].includes(k))e.preventDefault();
  if(k==='escape'){if(dialogueOpen)closeDialogue();else if(started)setPaused(!paused);return;}
  if(k==='enter'&&dialogueOpen){closeDialogue();return;}
  keys.add(k);if(k==='j')attack();if(k==='e')interact();if(k==='x')mine();if(k==='f')useSelected();
  if(k>='1'&&k<='5'){selectedSlot=Number(k)-1;updateHud();}
});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
canvas.addEventListener('pointerdown',e=>{if(!started||paused||dialogueOpen)return;if(e.button===2||selectedSlot===1)mine();else if(selectedSlot===4)useSelected();else attack();});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
document.querySelectorAll('.mobile-controls button').forEach(button=>{
  const k=button.dataset.key;
  button.addEventListener('pointerdown',e=>{e.preventDefault();if(k==='j')attack();else keys.add(k);});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>button.addEventListener(ev,()=>keys.delete(k)));
});
updateHud();requestAnimationFrame(frame);
})();