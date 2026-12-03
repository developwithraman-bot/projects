(() => {
'use strict';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });
const $ = id => document.getElementById(id);
const COURSE_LENGTH = 16000;
const WHEELBASE = 72;
const WHEEL_RADIUS = 22;
const keys = new Set();
let width = innerWidth, height = innerHeight, dpr = 1, cameraX = 0, cameraY = 0;
let mode = 'menu', muted = true, audio = null, engineOsc = null, engineGain = null, engineFilter = null, previousTime = 0, raceTime = 0, hudClock = 0, toastTimer = 0;
let coins = 0, score = 0, flips = 0, checkpoint = 0, bestDistance = 0, bestScore = 0, lastCheckpointX = 120;
let particles = [], coinItems = [], hazards = [];
const bike = { x:130, y:0, vx:0, vy:0, angle:0, angularVelocity:0, grounded:true, airStartAngle:0, airTime:0, throttle:0 };
const rival = { x:360, vx:405 };
const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
const lerp = (a,b,t) => a+(b-a)*t;
function groundY(x) {
  const roll = 478
    + Math.sin(x*.00115)*43
    + Math.sin(x*.00315+1.3)*21
    + Math.sin(x*.00038+.7)*36
    + Math.sin(x*.0082+2.1)*7
    - Math.max(0,Math.sin(x*.00062-1.1))*10;
  const ramp = (start,length,peak) => {
    const t=(x-start)/length;
    return t>0&&t<1 ? Math.sin(Math.PI*t)*peak : 0;
  };
  return roll - ramp(1850,520,62) - ramp(5350,650,82) - ramp(9350,540,70) - ramp(12800,620,92);
}
function slopeAt(x) { return Math.atan2(groundY(x+WHEELBASE/2)-groundY(x-WHEELBASE/2),WHEELBASE); }
function offsetY() { return height*.57-478; }
function resize() {
  width=innerWidth;height=innerHeight;dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener('resize',resize);resize();
function showToast(message) {
  const el=$('toast');el.textContent=message;el.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1900);
}
function formatTime(seconds) {
  const m=Math.floor(seconds/60),s=Math.floor(seconds%60),cs=Math.floor((seconds%1)*100);
  return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(cs).padStart(2,'0');
}
function currentDistance() { return bike.x/10; }
function currentScore() { return Math.floor(currentDistance()*18)+coins*100+flips*250; }
function readRecords() {
  try { const r=JSON.parse(localStorage.getItem('emberfall-moto-records')||'{}');bestDistance=Number(r.distance)||0;bestScore=Number(r.score)||0; }
  catch { bestDistance=0;bestScore=0; }
}
function storeRecords() {
  try { localStorage.setItem('emberfall-moto-records',JSON.stringify({distance:bestDistance,score:bestScore})); } catch {}
}
function updateHud() {
  const speed=Math.round(bike.vx*.34);
  $('speed').textContent=String(speed);
  $('speed-fill').style.width=(clamp(speed/170,0,1)*100)+'%';
  $('distance').innerHTML=(currentDistance()/1000).toFixed(2)+' <small>KM</small>';
  $('score').textContent=String(score).padStart(6,'0');
  $('coins').textContent=coins;
  $('position').textContent=bike.x>=rival.x?'1ST':'2ND';
  $('time').textContent=formatTime(raceTime);
  $('best').textContent=(bestDistance/1000).toFixed(2)+' KM';
  $('progress-fill').style.width=(clamp(bike.x/COURSE_LENGTH,0,1)*100)+'%';
  $('progress-marker').style.left=(clamp(bike.x/COURSE_LENGTH,0,1)*100)+'%';
}
function ensureAudio() {
  try {
    audio=audio||new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==='suspended')audio.resume();
    if(!engineOsc) {
      engineOsc=audio.createOscillator();engineGain=audio.createGain();engineFilter=audio.createBiquadFilter();
      engineOsc.type='sawtooth';engineFilter.type='lowpass';engineFilter.frequency.value=260;
      engineGain.gain.value=0;engineOsc.connect(engineFilter);engineFilter.connect(engineGain);engineGain.connect(audio.destination);engineOsc.start();
    }
  } catch {}
}
function updateEngineAudio() {
  if(!audio||!engineOsc||!engineGain)return;
  const active=mode==='racing'&&!muted;
  const speed=bike.vx/510;
  engineOsc.frequency.setTargetAtTime(48+speed*105,audio.currentTime,.08);
  engineFilter.frequency.setTargetAtTime(170+speed*520,audio.currentTime,.1);
  engineGain.gain.setTargetAtTime(active ? (bike.throttle ? .025 : .009) : 0,audio.currentTime,.12);
}
function playTone(freq,duration,type) {
  if(muted)return;
  try {
    ensureAudio();
    const osc=audio.createOscillator(),gain=audio.createGain();
    osc.type=type||'sine';osc.frequency.setValueAtTime(freq,audio.currentTime);
    gain.gain.setValueAtTime(.035,audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);
    osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+duration);
  } catch {}
}
function makeCoins() {
  coinItems=[];
  for(let x=520;x<COURSE_LENGTH-200;x+=390) {
    const wave=Math.sin(x*.014)*16;
    coinItems.push({x,y:groundY(x)-92-wave,taken:false,phase:(x%97)*.07});
    if((Math.floor(x/390)%3)===1)coinItems.push({x:x+42,y:groundY(x+42)-132-wave,taken:false,phase:(x%73)*.09});
  }
  hazards=[];
  for(let x=2750,i=0;x<COURSE_LENGTH-500;x+=1850,i++) {
    hazards.push({x:x+(i%2)*210,width:i%3===0?68:48,type:i%3===0?'log':'rock',hit:false});
  }
}
function resetBike(x) {
  bike.x=x;bike.y=groundY(x)-WHEEL_RADIUS-12;bike.vx=0;bike.vy=0;bike.angle=slopeAt(x);bike.angularVelocity=0;bike.grounded=true;bike.airTime=0;bike.throttle=0;
}
function resetRun() {
  coins=0;score=0;flips=0;checkpoint=0;lastCheckpointX=120;raceTime=0;particles=[];rival.x=360;rival.vx=405;makeCoins();resetBike(130);
  cameraX=0;cameraY=0;mode='racing';updateEngineAudio();$('start-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');$('finish-screen').classList.add('hidden');
  $('pause-btn').textContent='Ⅱ';updateHud();showToast('GO RIDE');playTone(520,.13,'triangle');
}
function setPause(pause) {
  if(mode!=='racing'&&mode!=='paused')return;
  mode=pause?'paused':'racing';
  updateEngineAudio();
  $('pause-screen').classList.toggle('hidden',!pause);
  $('pause-btn').textContent=pause?'▶':'Ⅱ';
  if(pause)keys.clear();
}
function crash(reason) {
  if(mode!=='racing')return;
  mode='crashed';keys.clear();updateEngineAudio();showToast(reason||'WIPEOUT');
  playTone(95,.28,'sawtooth');
  setTimeout(()=>{
    if(mode!=='crashed')return;
    resetBike(lastCheckpointX);
    cameraX=clamp(bike.x-width*.31,0,Math.max(0,COURSE_LENGTH-width*.75));
    cameraY=0;
    mode='racing';
    showToast('BACK ON THE BIKE · CHECKPOINT');
  },1450);
}
function finishRace() {
  mode='finished';keys.clear();updateEngineAudio();
  score=currentScore();
  const distance=currentDistance(),newRecord=distance>bestDistance;
  bestDistance=Math.max(bestDistance,distance);bestScore=Math.max(bestScore,score);storeRecords();updateHud();
  const won=bike.x>=rival.x;
  $('finish-kicker').textContent=won?'RIVAL BEATEN':'RACE COMPLETE';
  $('finish-title').textContent=won?'You took 1st.':'You finished 2nd.';
  $('finish-copy').textContent=won?'A clean ride. The Wildside Circuit is yours.':'The rival got there first. Tune your line and take the win next run.';
  $('finish-score').textContent=String(score).padStart(6,'0');
  $('finish-coins').textContent=coins;
  $('finish-time').textContent=formatTime(raceTime);
  $('finish-screen').classList.remove('hidden');
  playTone(720,.22,'triangle');
}
function addDust(x,y,count,color) {
  for(let i=0;i<count;i++)particles.push({x:x+(Math.random()-.5)*18,y:y-Math.random()*7,vx:-Math.random()*90-20,vy:-Math.random()*65-15,life:.35+Math.random()*.45,size:2+Math.random()*4,color:color||'#d0b58b'});
}
function wheelPosition(localX,localY) {
  const c=Math.cos(bike.angle),s=Math.sin(bike.angle);
  return {x:bike.x+localX*c-localY*s,y:bike.y+localX*s+localY*c};
}
function readControls() {
  return {
    throttle:keys.has('w')||keys.has('arrowup')||keys.has('throttle'),
    brake:keys.has('s')||keys.has('arrowdown')||keys.has('brake'),
    leanBack:keys.has('a')||keys.has('arrowleft')||keys.has('leanBack'),
    leanForward:keys.has('d')||keys.has('arrowright')||keys.has('leanForward'),
    hop:keys.has(' ')||keys.has('hop')
  };
}
function updateBike(dt) {
  const input=readControls(),wasGrounded=bike.grounded;
  const lean=(input.leanForward?1:0)-(input.leanBack?1:0);
  bike.throttle=input.throttle?1:0;
  if(input.throttle)bike.vx+=510*dt;
  else bike.vx-=28*dt;
  if(input.brake)bike.vx-=650*dt;
  bike.vx=clamp(bike.vx,0,510);
  if(!bike.grounded)bike.vx*=1-.055*dt;
  if(input.hop&&bike.grounded){bike.vy=-500;bike.grounded=false;bike.airStartAngle=bike.angle;bike.airTime=0;keys.delete(' ');keys.delete('hop');playTone(370,.08,'triangle');}
  bike.x=clamp(bike.x+bike.vx*dt,0,COURSE_LENGTH+120);
  // Air control is deliberately stronger than ground steering so a held lean can complete a backflip.
  bike.angularVelocity+=lean*(bike.grounded?2.2:15)*dt;
  bike.angularVelocity*=Math.pow(bike.grounded?.15:.992,dt*60);
  bike.angle+=bike.angularVelocity*dt;
  bike.vy+=920*dt;
  bike.y+=bike.vy*dt;
  bike.grounded=false;
  const rear=wheelPosition(-WHEELBASE/2,11),front=wheelPosition(WHEELBASE/2,11);
  const rearGround=groundY(rear.x),frontGround=groundY(front.x);
  const rearTouch=rear.y+WHEEL_RADIUS>=rearGround,frontTouch=front.y+WHEEL_RADIUS>=frontGround;
  if((rearTouch||frontTouch)&&bike.vy>=0) {
    const targetAngle=Math.atan2(frontGround-rearGround,WHEELBASE);
    const contactPoints=[];
    if(rearTouch)contactPoints.push(rearGround-WHEEL_RADIUS-((-WHEELBASE/2)*Math.sin(bike.angle)+11*Math.cos(bike.angle)));
    if(frontTouch)contactPoints.push(frontGround-WHEEL_RADIUS-((WHEELBASE/2)*Math.sin(bike.angle)+11*Math.cos(bike.angle)));
    if(contactPoints.length) {
      const targetY=contactPoints.reduce((a,b)=>a+b,0)/contactPoints.length;
      bike.y=Math.min(bike.y,targetY);bike.vy=0;bike.grounded=true;
      if(rearTouch&&frontTouch) {
        const completedRotation=Math.abs(bike.angle-bike.airStartAngle);
        const angleError=Math.atan2(Math.sin(bike.angle-targetAngle),Math.cos(bike.angle-targetAngle));
        if(!wasGrounded&&bike.vx>175&&Math.abs(angleError)>1.02){crash('BAD LANDING · WATCH YOUR ANGLE');return;}
        bike.angle=lerp(bike.angle,targetAngle+lean*.12,Math.min(1,dt*13));
        bike.angularVelocity*=.35;
      } else bike.angle=lerp(bike.angle,targetAngle,Math.min(1,dt*4));
      if(!wasGrounded) {
        if(bike.airTime>.32&&completedRotation>Math.PI*1.8) {
          flips++;score+=250;showToast('360° BACKFLIP · +250');playTone(820,.16,'triangle');
        } else if(bike.airTime>.28)showToast('CLEAN LANDING');
        addDust(bike.x,groundY(bike.x),7);
      }
    }
  }
  if(!bike.grounded) {
    if(wasGrounded){bike.airStartAngle=bike.angle;bike.airTime=0;}
    bike.airTime+=dt;
    if(Math.abs(bike.angle)>Math.PI*2.5){crash('LOST CONTROL');return;}
  }
  if(bike.grounded&&Math.abs(bike.angle)>1.38&&bike.vx>80){crash('BIKE TOO FAR OVER');return;}
  if(bike.grounded&&bike.vx>30&&Math.random()<.24)addDust(bike.x-27,groundY(bike.x),1);
  if(bike.x>lastCheckpointX+3200&&bike.x<COURSE_LENGTH) {
    lastCheckpointX=Math.floor(bike.x/3200)*3200;checkpoint++;
    showToast('CHECKPOINT '+String(checkpoint).padStart(2,'0')+' · SAVED');
    playTone(640,.15,'triangle');
  }
  for(const h of hazards) {
    if(h.hit)continue;
    const close=Math.abs(h.x-bike.x)<h.width/2+28;
    if(close&&bike.grounded) {
      h.hit=true;
      if(bike.vx>155){crash('TRACK HAZARD · TRY A HOP');return;}
      bike.vx*=.62;showToast('ROUGH PATCH · SPEED LOST');addDust(bike.x,groundY(bike.x),10,'#b58a5b');
    }
  }
  coinItems.forEach(c=>{
    if(c.taken)return;
    const dx=c.x-bike.x,dy=c.y-(bike.y+5);
    if(dx*dx+dy*dy<48*48){c.taken=true;coins++;score+=100;playTone(980,.055,'sine');}
  });
  if(bike.x>=COURSE_LENGTH)finishRace();
}
function update(dt) {
  if(mode!=='racing')return;
  raceTime+=dt;
  rival.vx=405+Math.sin(raceTime*.34)*18;
  rival.x=Math.min(COURSE_LENGTH+120,rival.x+rival.vx*dt);
  updateBike(dt);
  if(mode!=='racing')return;
  const targetCamera=bike.x-width*.31;
  cameraX=lerp(cameraX,clamp(targetCamera,0,COURSE_LENGTH-width*.75),Math.min(1,dt*5));
  const targetY=clamp((bike.y+offsetY())-height*.53,-100,100);
  cameraY=lerp(cameraY,targetY,Math.min(1,dt*2.8));
  score=currentScore();
  hudClock+=dt;if(hudClock>.08){hudClock=0;updateHud();}
  updateEngineAudio();
}
function worldToScreenX(x){return x-cameraX;}
function worldToScreenY(y){return y+offsetY()-cameraY;}
function drawBackground(time) {
  const sky=ctx.createLinearGradient(0,0,0,height);
  sky.addColorStop(0,'#83aeb0');sky.addColorStop(.48,'#c5c9ae');sky.addColorStop(1,'#e5b58b');
  ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
  const sunX=width*.77,sunY=height*.22;
  const glow=ctx.createRadialGradient(sunX,sunY,3,sunX,sunY,105);
  glow.addColorStop(0,'rgba(255,239,183,.78)');glow.addColorStop(1,'rgba(255,239,183,0)');
  ctx.fillStyle=glow;ctx.fillRect(sunX-110,sunY-110,220,220);
  ctx.fillStyle='#fff0c5';ctx.beginPath();ctx.arc(sunX,sunY,25,0,Math.PI*2);ctx.fill();
  for(let layer=0;layer<3;layer++) {
    const parallax=.12+layer*.13,base=height*(.49+layer*.105),amp=36+layer*18;
    ctx.beginPath();ctx.moveTo(0,height);
    for(let x=-20;x<=width+30;x+=18) {
      const wx=x+cameraX*parallax;
      const y=base+Math.sin(wx*.0017+layer*2)*amp+Math.sin(wx*.004+layer)*amp*.28;
      ctx.lineTo(x,y);
    }
    ctx.lineTo(width,height);ctx.closePath();
    ctx.fillStyle=['#819d91','#5e796e','#3f5e53'][layer];ctx.fill();
  }
  ctx.globalAlpha=.18;
  for(let i=0;i<24;i++) {
    const x=((i*173-cameraX*.24)%(width+180)+width+180)%(width+180)-70;
    const y=height*.32+(i%5)*17;
    ctx.fillStyle='#f6f0d6';ctx.beginPath();ctx.ellipse(x,y,18+(i%4)*6,2,0,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
}
function drawTerrain() {
  const start=Math.floor(cameraX/18)*18-24,end=cameraX+width+30,off=offsetY()-cameraY;
  ctx.beginPath();ctx.moveTo(worldToScreenX(start),height+80);
  for(let x=start;x<=end;x+=12)ctx.lineTo(worldToScreenX(x),groundY(x)+off);
  ctx.lineTo(worldToScreenX(end),height+80);ctx.closePath();
  const earth=ctx.createLinearGradient(0,height*.57,0,height);
  earth.addColorStop(0,'#94704b');earth.addColorStop(.16,'#674d38');earth.addColorStop(1,'#302e29');
  ctx.fillStyle=earth;ctx.fill();
  ctx.beginPath();
  for(let x=start;x<=end;x+=10) {
    const sx=worldToScreenX(x),sy=groundY(x)+off;
    if(x===start)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);
  }
  ctx.strokeStyle='#5a7850';ctx.lineWidth=13;ctx.lineCap='round';ctx.stroke();
  ctx.beginPath();
  for(let x=start;x<=end;x+=10){const sx=worldToScreenX(x),sy=groundY(x)+off-4;if(x===start)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);}
  ctx.strokeStyle='#b5a16c';ctx.lineWidth=3;ctx.stroke();
  for(let x=Math.floor(start/75)*75;x<end;x+=75) {
    const sx=worldToScreenX(x),sy=groundY(x)+off+20;
    ctx.fillStyle='rgba(32,34,27,.22)';ctx.fillRect(sx,sy,2+((x/75)%3),3);
    ctx.fillStyle='rgba(216,188,139,.22)';ctx.fillRect(sx+22,sy+37,4,2);
  }
}
function drawPines() {
  for(let i=0;i<24;i++) {
    const wx=Math.floor((cameraX*.45+i*190)/190)*190+((i*83)%120);
    const x=worldToScreenX(wx),ground=worldToScreenY(groundY(wx));
    if(x<-60||x>width+60)continue;
    const size=22+(i%4)*8;
    ctx.fillStyle='#536d55';ctx.fillRect(x-3,ground-size*.55,6,size*.55);
    ctx.fillStyle=i%2?'#36594b':'#42684f';
    ctx.beginPath();ctx.moveTo(x,ground-size*1.55);ctx.lineTo(x-size*.55,ground-size*.35);ctx.lineTo(x+size*.55,ground-size*.35);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(x,ground-size*1.18);ctx.lineTo(x-size*.7,ground-size*.08);ctx.lineTo(x+size*.7,ground-size*.08);ctx.closePath();ctx.fill();
  }
}
function drawHazards() {
  hazards.forEach(h=>{
    if(h.hit)return;
    const x=worldToScreenX(h.x),y=worldToScreenY(groundY(h.x));
    if(x<-100||x>width+100)return;
    if(h.type==='log') {
      ctx.save();ctx.translate(x,y-9);ctx.rotate(-.08);
      ctx.fillStyle='#6d4930';ctx.fillRect(-h.width/2,-9,h.width,18);
      ctx.strokeStyle='#b88956';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-h.width/2+8,-3);ctx.lineTo(h.width/2-8,-3);ctx.moveTo(-h.width/2+12,5);ctx.lineTo(h.width/2-5,5);ctx.stroke();
      ctx.fillStyle='#c49a67';ctx.beginPath();ctx.ellipse(h.width/2-2,0,5,8,0,0,Math.PI*2);ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle='#5b5f50';ctx.beginPath();ctx.moveTo(x-h.width/2,y);ctx.lineTo(x-h.width/3,y-20);ctx.lineTo(x+5,y-26);ctx.lineTo(x+h.width/2,y-4);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(228,220,189,.4)';ctx.fillRect(x-4,y-18,8,3);
    }
    ctx.fillStyle='rgba(12,20,17,.58)';ctx.font='8px "DM Mono",monospace';ctx.textAlign='center';ctx.fillText('HOP',x,y-35);
  });
}
function drawRival(time) {
  const angle=slopeAt(rival.x),c=Math.cos(angle),s=Math.sin(angle);
  const sx=worldToScreenX(rival.x),sy=worldToScreenY(groundY(rival.x)-34);
  if(sx<-140||sx>width+140)return;
  const wheel=(lx,ly)=>({x:rival.x+lx*c-ly*s,y:groundY(rival.x)-34+lx*s+ly*c+11});
  const rear=wheel(-WHEELBASE/2,0),front=wheel(WHEELBASE/2,0);
  const rotation=time*.012*(rival.vx/120);
  drawWheel(worldToScreenX(rear.x),worldToScreenY(rear.y),rotation);
  drawWheel(worldToScreenX(front.x),worldToScreenY(front.y),rotation);
  ctx.save();ctx.translate(sx,sy);ctx.rotate(angle);ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle='#80b7d5';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-35,10);ctx.lineTo(-7,-10);ctx.lineTo(35,10);ctx.lineTo(7,12);ctx.closePath();ctx.stroke();
  ctx.strokeStyle='#e5e8dd';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,-10);ctx.lineTo(8,-24);ctx.lineTo(35,10);ctx.moveTo(-35,10);ctx.lineTo(-15,-20);ctx.lineTo(8,-24);ctx.stroke();
  ctx.fillStyle='#80b7d5';ctx.beginPath();ctx.moveTo(-11,-25);ctx.lineTo(15,-25);ctx.lineTo(23,-13);ctx.lineTo(2,-10);ctx.lineTo(-15,-15);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#25343a';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-7,-29);ctx.lineTo(7,-44);ctx.lineTo(23,-34);ctx.stroke();
  ctx.fillStyle='#ead7b9';ctx.beginPath();ctx.arc(10,-55,10,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#263b48';ctx.beginPath();ctx.arc(9,-58,12,Math.PI,Math.PI*2);ctx.lineTo(22,-53);ctx.lineTo(8,-49);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f2f0e8';ctx.font='8px "DM Mono",monospace';ctx.textAlign='center';ctx.fillText('07',0,-73);
  ctx.restore();
}
function drawCoins(time) {
  coinItems.forEach(c=>{
    if(c.taken)return;
    const x=worldToScreenX(c.x),y=worldToScreenY(c.y)+Math.sin(time*.004+c.phase)*5;
    if(x<-30||x>width+30)return;
    ctx.globalAlpha=.2;ctx.fillStyle='#ffdf74';ctx.beginPath();ctx.arc(x,y,17,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle='#f5c95f';ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#fff0a6';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.stroke();
  });
}
function drawFlags() {
  for(let x=lastCheckpointX+3200;x<COURSE_LENGTH;x+=3200) {
    const sx=worldToScreenX(x),sy=worldToScreenY(groundY(x));
    if(sx<-30||sx>width+30)continue;
    ctx.strokeStyle='rgba(30,48,38,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx,sy-85);ctx.stroke();
    ctx.fillStyle='#d7f36a';ctx.beginPath();ctx.moveTo(sx,sy-85);ctx.lineTo(sx+32,sy-76);ctx.lineTo(sx,sy-66);ctx.closePath();ctx.fill();
  }
  const finishX=worldToScreenX(COURSE_LENGTH),fy=worldToScreenY(groundY(COURSE_LENGTH));
  if(finishX>-20&&finishX<width+100) {
    ctx.fillStyle='#263c30';ctx.fillRect(finishX,fy-118,5,118);
    for(let row=0;row<6;row++)for(let col=0;col<5;col++){ctx.fillStyle=(row+col)%2?'#f0f0dc':'#27372f';ctx.fillRect(finishX+5+col*10,fy-118+row*10,10,10);}
  }
}
function drawWheel(x,y,rotation) {
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle='#182222';ctx.beginPath();ctx.arc(0,0,WHEEL_RADIUS,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#d6d6c6';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,WHEEL_RADIUS-5,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='rgba(219,225,205,.7)';ctx.lineWidth=1;
  for(let i=0;i<10;i++){const a=rotation+i*Math.PI/5;ctx.beginPath();ctx.moveTo(Math.cos(a)*4,Math.sin(a)*4);ctx.lineTo(Math.cos(a)*(WHEEL_RADIUS-6),Math.sin(a)*(WHEEL_RADIUS-6));ctx.stroke();}
  ctx.fillStyle='#d7f36a';ctx.beginPath();ctx.arc(0,0,4,0,Math.PI*2);ctx.fill();ctx.restore();
}
function drawBike(time) {
  const sx=worldToScreenX(bike.x),sy=worldToScreenY(bike.y);
  const rear=wheelPosition(-WHEELBASE/2,11),front=wheelPosition(WHEELBASE/2,11);
  if(bike.grounded) {
    ctx.globalAlpha=.2;ctx.fillStyle='#1a271f';ctx.beginPath();ctx.ellipse(sx,worldToScreenY(groundY(bike.x))+4,48,7,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  }
  const rotation=time*.012*(bike.vx/120);
  drawWheel(worldToScreenX(rear.x),worldToScreenY(rear.y),rotation);
  drawWheel(worldToScreenX(front.x),worldToScreenY(front.y),rotation);
  ctx.save();ctx.translate(sx,sy);ctx.rotate(bike.angle);ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle='#d7f36a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-35,10);ctx.lineTo(-7,-10);ctx.lineTo(35,10);ctx.lineTo(7,12);ctx.closePath();ctx.stroke();
  ctx.strokeStyle='#e6e4d6';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,-10);ctx.lineTo(8,-24);ctx.lineTo(35,10);ctx.moveTo(-35,10);ctx.lineTo(-15,-20);ctx.lineTo(8,-24);ctx.stroke();
  ctx.strokeStyle='#ff925e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-18,-22);ctx.lineTo(8,-24);ctx.lineTo(19,-20);ctx.stroke();
  ctx.strokeStyle='#c6cec1';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(26,-1);ctx.lineTo(40,9);ctx.lineTo(44,-15);ctx.moveTo(31,-14);ctx.lineTo(48,-14);ctx.moveTo(-26,2);ctx.lineTo(-42,-8);ctx.stroke();
  ctx.strokeStyle='#5b6260';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-23,-15);ctx.lineTo(-36,-4);ctx.stroke();
  ctx.fillStyle='#d7f36a';ctx.beginPath();ctx.moveTo(-11,-25);ctx.lineTo(15,-25);ctx.lineTo(23,-13);ctx.lineTo(2,-10);ctx.lineTo(-15,-15);ctx.closePath();ctx.fill();
  ctx.fillStyle='#202b27';ctx.beginPath();ctx.moveTo(-29,-26);ctx.lineTo(-9,-30);ctx.lineTo(5,-26);ctx.lineTo(-8,-21);ctx.lineTo(-27,-21);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#26322d';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-13,-28);ctx.lineTo(-3,-11);ctx.lineTo(12,-8);ctx.stroke();
  ctx.strokeStyle='#ff925e';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-5,-31);ctx.lineTo(11,-48);ctx.lineTo(26,-35);ctx.stroke();
  ctx.strokeStyle='#212b29';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-1,-29);ctx.lineTo(-16,-15);ctx.lineTo(-28,-8);ctx.stroke();
  ctx.strokeStyle='#f0d2ac';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(10,-45);ctx.lineTo(27,-28);ctx.lineTo(42,-15);ctx.stroke();
  ctx.fillStyle='#d7f36a';ctx.beginPath();ctx.arc(42,-15,4,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f0d2ac';ctx.beginPath();ctx.arc(12,-57,10,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#293b34';ctx.beginPath();ctx.arc(10,-60,12,Math.PI,Math.PI*2);ctx.lineTo(22,-55);ctx.lineTo(8,-51);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d7f36a';ctx.fillRect(15,-61,8,3);
  ctx.restore();
}
function drawParticles(dt) {
  for(let i=particles.length-1;i>=0;i--) {
    const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=80*dt;p.life-=dt;
    if(p.life<=0){particles.splice(i,1);continue;}
    ctx.globalAlpha=clamp(p.life/.75,0,1);ctx.fillStyle=p.color;ctx.fillRect(worldToScreenX(p.x),worldToScreenY(p.y),p.size,p.size);
  }
  ctx.globalAlpha=1;
}
function render(time,dt) {
  ctx.clearRect(0,0,width,height);
  drawBackground(time);drawPines();drawTerrain();drawFlags();drawHazards();drawCoins(time);drawRival(time);drawBike(time);drawParticles(dt);
  if(mode==='crashed') {
    ctx.fillStyle='rgba(13,20,17,.45)';ctx.fillRect(0,0,width,height);
    ctx.textAlign='center';ctx.fillStyle='#fff0df';ctx.font='900 54px "Barlow Condensed",sans-serif';ctx.fillText('WIPEOUT',width/2,height*.44);
    ctx.fillStyle='#d7f36a';ctx.font='10px "DM Mono",monospace';ctx.fillText('GETTING YOU BACK TO THE CHECKPOINT',width/2,height*.44+25);
  }
}
function frame(time) {
  const dt=Math.min((time-previousTime)/1000||0,.033);previousTime=time;
  update(dt);render(time,dt);requestAnimationFrame(frame);
}
function start() { readRecords();ensureAudio();resetRun(); }
$('start-btn').addEventListener('click',start);
$('again-btn').addEventListener('click',start);
$('restart-btn').addEventListener('click',start);
$('resume-btn').addEventListener('click',()=>setPause(false));
$('pause-btn').addEventListener('click',()=>setPause(mode==='racing'));
$('sound-btn').addEventListener('click',()=>{muted=!muted;$('sound-btn').textContent=muted?'♫':'♪';if(!muted){ensureAudio();playTone(560,.1);}updateEngineAudio();showToast(muted?'SOUND OFF':'SOUND ON');});
window.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
  if(k==='escape'||k==='p'){if(mode==='racing')setPause(true);else if(mode==='paused')setPause(false);return;}
  if(k==='r'&&(mode==='crashed'||mode==='finished'||mode==='paused')){start();return;}
  if(k==='enter'&&mode==='menu'){start();return;}
  if(mode!=='racing')return;
  keys.add(k);
});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('keydown',e=>{
  if(e.key===' '&&mode==='racing')e.preventDefault();
},{passive:false});
window.addEventListener('blur',()=>{keys.clear();if(mode==='racing')setPause(true);});
document.querySelectorAll('[data-control]').forEach(button=>{
  const control=button.dataset.control;
  const down=e=>{e.preventDefault();if(mode!=='racing')return;button.classList.add('is-pressed');keys.add(control);try{button.setPointerCapture(e.pointerId);}catch{}};
  const up=e=>{if(e)e.preventDefault();button.classList.remove('is-pressed');keys.delete(control);};
  button.addEventListener('pointerdown',down);button.addEventListener('pointerup',up);
  button.addEventListener('pointercancel',up);button.addEventListener('lostpointercapture',up);
  button.addEventListener('contextmenu',e=>e.preventDefault());
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();if(mode==='racing')setPause(true);}});
readRecords();
resetBike(130);
// Frame the rider in the open space beside the title on the start screen.
cameraX=-Math.min(390,width*.32);
$('start-best').textContent=bestDistance?(bestDistance/1000).toFixed(2)+' KM':'—';
updateHud();
requestAnimationFrame(frame);
})();