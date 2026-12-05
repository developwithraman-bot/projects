(() => {
"use strict";
const canvas=document.querySelector("#artwork");
const loading=document.querySelector("#loading");
const fallback=document.querySelector("#fallback");
const shapeName=document.querySelector("#shape-name");
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const $=id=>document.getElementById(id);
let THREE,renderer,scene,camera,points,geometry,material;
let positions=[],targets=[],colors=[],targetColors=[],shapes=[];
let current=0,dragging=false,lastX=0,lastY=0,rotX=0,rotY=0,zoom=1,auto=!reduce.matches,frame=0,morphing=0;
const count=innerWidth<700?18000:36000;
const names=["ORIGIN","HELIX","ORBIT","BLOOM"];
const palette=[new Float32Array([.88,.86,.79]),new Float32Array([.69,.64,.53]),new Float32Array([.78,.81,.74]),new Float32Array([.88,.76,.59])];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function random(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function buildForms(){
 const sphere=[],helix=[],torus=[],bloom=[];
 for(let i=0;i<count;i++){
  const u=(i+.5)/count,phi=Math.acos(1-2*u),theta=Math.PI*(1+Math.sqrt(5))*i;
  const x=Math.sin(phi)*Math.cos(theta),y=Math.cos(phi),z=Math.sin(phi)*Math.sin(theta);
  sphere.push(x*1.18,y*1.18,z*1.18);
  const a=i/count*Math.PI*18,r=.48+.52*u;
  helix.push(Math.cos(a)*r, (u-.5)*2.35, Math.sin(a)*r);
  const t=i/count*Math.PI*2*9,rad=.72+.28*Math.cos(5*t);
  torus.push(rad*Math.cos(t),.42*Math.sin(5*t),rad*Math.sin(t));
  const petal=Math.cos(6*theta),rr=.42+.72*Math.abs(petal)*Math.sin(phi);
  bloom.push(rr*Math.cos(theta),rr*Math.sin(theta),.48*Math.cos(phi*3));
 }
 return [sphere,helix,torus,bloom].map(a=>new Float32Array(a));
}
function setup(TH){
 THREE=TH;scene=new THREE.Scene();scene.background=null;
 camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,100);camera.position.set(0,0,6.3);
 renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:innerWidth>700,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(innerWidth,innerHeight,false);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 geometry=new THREE.BufferGeometry();
 shapes=buildForms();positions=shapes[0].slice();targets=shapes[0].slice();
 const c=new Float32Array(count*3),sizes=new Float32Array(count);
 for(let i=0;i<count;i++){const v=palette[0],j=i*3;c[j]=v[0];c[j+1]=v[1];c[j+2]=v[2];sizes[i]=.7+random(i)*1.4;}
 colors=c;targetColors=c.slice();
 geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
 geometry.setAttribute("color",new THREE.BufferAttribute(colors,3));
 geometry.setAttribute("aSize",new THREE.BufferAttribute(sizes,1));
 material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexColors:true,uniforms:{uPixelRatio:{value:renderer.getPixelRatio()},uTime:{value:0}},vertexShader:`
 attribute float aSize; attribute vec3 color; varying vec3 vColor; uniform float uPixelRatio; uniform float uTime;
 void main(){vColor=color;vec4 mv=modelViewMatrix*vec4(position,1.0);float pulse=0.92+0.08*sin(uTime*1.2+position.y*3.0);gl_PointSize=aSize*uPixelRatio*pulse*(24.0/-mv.z);gl_Position=projectionMatrix*mv;}
 `,fragmentShader:`
 varying vec3 vColor;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;float a=1.0-smoothstep(.18,.5,d);gl_FragColor=vec4(vColor,a*.82);}
 `});
 points=new THREE.Points(geometry,material);scene.add(points);
 const glow=new THREE.PointLight(0xc5b79b,2.1,9);glow.position.set(1.8,1.5,3);scene.add(glow);
 const fill=new THREE.PointLight(0x8d9a8a,1.1,8);fill.position.set(-2,-1,1);scene.add(fill);
 bind();resize();loading.classList.add("is-hidden");animate();
}
function bind(){
 canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.classList.add("dragging");canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;rotY+=dx*.004;rotX=clamp(rotX+dy*.004,-1.2,1.2);lastX=e.clientX;lastY=e.clientY;});
 const end=()=>{dragging=false;canvas.classList.remove("dragging")};canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",end);
 canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.001,0.62,1.65);},{passive:false});
 $("previous").addEventListener("click",()=>morph(-1));$("next").addEventListener("click",()=>morph(1));$("morph").addEventListener("click",()=>morph(1));
 $("motion-toggle").addEventListener("click",()=>{auto=!auto;$("motion-toggle").setAttribute("aria-pressed",String(auto));});
 $("about-toggle").addEventListener("click",toggleAbout);$("about-close").addEventListener("click",toggleAbout);
 addEventListener("keydown",e=>{if(e.key==="Escape"){$("about-panel").classList.remove("is-open");$("about-panel").setAttribute("aria-hidden","true");$("about-toggle").setAttribute("aria-expanded","false");}if(e.key==="ArrowRight")morph(1);if(e.key==="ArrowLeft")morph(-1);});
 $("image-input").addEventListener("change",e=>{const file=e.target.files&&e.target.files[0];if(file)imageToForm(file);e.target.value="";});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)frame=0;});
 reduce.addEventListener?.("change",e=>{if(e.matches){auto=false;$("motion-toggle").setAttribute("aria-pressed","false");}});
}
function toggleAbout(){const open=!$("about-panel").classList.contains("is-open");$("about-panel").classList.toggle("is-open",open);$("about-panel").setAttribute("aria-hidden",String(!open));$("about-toggle").setAttribute("aria-expanded",String(open));}
function morph(dir){current=(current+dir+shapes.length)%shapes.length;targets=shapes[current].slice();const p=palette[current];for(let i=0;i<count;i++){const j=i*3;targetColors[j]=p[0];targetColors[j+1]=p[1];targetColors[j+2]=p[2];}morphing=1;shapeName.textContent=String(current+1).padStart(2,"0")+" — "+names[current];}
function imageToForm(file){
 const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const c=document.createElement("canvas"),ctx=c.getContext("2d",{willReadFrequently:true}),w=220,h=Math.max(1,Math.round(220*img.height/img.width));c.width=w;c.height=h;ctx.drawImage(img,0,0,w,h);const data=ctx.getImageData(0,0,w,h).data,pts=new Float32Array(count*3),cols=new Float32Array(count*3);
 for(let i=0;i<count;i++){const x=i%w,y=Math.floor(i/w)%h,j=(y*w+x)*4,k=i*3;const lum=(data[j]*.2126+data[j+1]*.7152+data[j+2]*.0722)/255;const nx=(x/w-.5)*2.35,ny=(.5-y/h)*2.35,nz=(lum-.5)*.65+Math.sin(nx*5+ny*3)*.05;pts[k]=nx;pts[k+1]=ny;pts[k+2]=nz;cols[k]=data[j]/255*.82+.12;cols[k+1]=data[j+1]/255*.82+.12;cols[k+2]=data[j+2]/255*.82+.12;}
 shapes=[pts,...shapes.slice(1)];current=0;targets=pts.slice();targetColors=cols;shapeName.textContent="01 — "+file.name.replace(/\.[^.]+$/,"").slice(0,22).toUpperCase();morphing=1;URL.revokeObjectURL(url);};img.onerror=()=>URL.revokeObjectURL(url);img.src=url;
}
function resize(){if(!renderer)return;camera.aspect=innerWidth/innerHeight;camera.position.z=6.3/zoom;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));material.uniforms.uPixelRatio.value=renderer.getPixelRatio();}
function animate(){requestAnimationFrame(animate);if(!renderer)return;const t=performance.now()*.001;if(!dragging&&auto){rotY+=.0018;rotX+=Math.sin(t*.17)*.00035;}points.rotation.set(rotX,rotY,Math.sin(t*.13)*.035);points.scale.setScalar(1+.018*Math.sin(t*.55));material.uniforms.uTime.value=t;
 let changed=false;for(let i=0;i<positions.length;i++){const d=targets[i]-positions[i];if(Math.abs(d)>.00012){positions[i]+=d*.045;changed=true;}else positions[i]=targets[i];const cd=targetColors[i]-colors[i];if(Math.abs(cd)>.001){colors[i]+=cd*.035;changed=true;}else colors[i]=targetColors[i];}
 if(changed){geometry.attributes.position.needsUpdate=true;geometry.attributes.color.needsUpdate=true;}
 renderer.render(scene,camera);
}
addEventListener("resize",resize,{passive:true});
import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js").then(({default:unused,...TH})=>setup(TH)).catch(()=>{loading.classList.add("is-hidden");fallback.hidden=false;});
})();