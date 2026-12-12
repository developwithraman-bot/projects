/* Optional depth layer for the existing Ayesha page. Invoke after its GSAP/ScrollTrigger setup. */
export function initAyeshaDepth({gsap,ScrollTrigger,root=document}={}){
 if(!gsap||!ScrollTrigger||matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};
 const ctx=gsap.context(()=>{
  [[".hero-image-wrap",26],[".hero-glass",-16],[".depth-backdrop",34],[".depth-orbit",-22],[".warp-frame img",22],[".warp-heading",-12]].forEach(([selector,amount])=>{
   root.querySelectorAll(selector).forEach(el=>gsap.to(el,{yPercent:amount/3,ease:"none",scrollTrigger:{trigger:el.closest("section")||el,start:"top bottom",end:"bottom top",scrub:1.1}}));
  });
  root.querySelectorAll(".cap-card").forEach((card,i)=>gsap.to(card,{y:i%2?-18:18,ease:"none",scrollTrigger:{trigger:".cap-grid",start:"top bottom",end:"bottom top",scrub:1.4}}));
  root.querySelectorAll(".industry").forEach((item,i)=>gsap.fromTo(item,{x:i%2?18:-18},{x:0,ease:"none",scrollTrigger:{trigger:item,start:"top bottom",end:"center center",scrub:1}}));
  const contact=root.querySelector("#contact h2");if(contact)gsap.fromTo(contact,{y:44},{y:-28,ease:"none",scrollTrigger:{trigger:"#contact",start:"top bottom",end:"bottom top",scrub:1.2}});
 },root);
 ScrollTrigger.refresh();return()=>ctx.revert();
}