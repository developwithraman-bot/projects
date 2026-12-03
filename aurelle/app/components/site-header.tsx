"use client";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "./store-provider";
import AurelleMark from "./aurelle-mark";

export default function SiteHeader(){
 const {count}=useStore();const [open,setOpen]=useState(false);
 const openTopDrawer=()=>{
  setOpen(true);
  window.scrollTo({top:0,behavior:"smooth"});
 };
 useEffect(()=>{
  if(!open)return;
  const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};
  window.addEventListener("keydown",closeOnEscape);
  return()=>window.removeEventListener("keydown",closeOnEscape);
 },[open]);
 return <>
  <div className="announcement">Complimentary shipping on orders over ₹10,000</div>
  <header className="header">
   <nav className="nav-links" aria-label="Main navigation"><Link href="/shop">Shop</Link><Link href="/#story">Our story</Link><Link href="/#journal">Journal</Link></nav>
   <button className="mobile-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>open?setOpen(false):openTopDrawer()}>{open?<X size={19}/>:<Menu size={19}/>}</button>
   <Link className="brand-lockup" href="/" aria-label="AURELLE home"><AurelleMark size={38}/><span>AURELLE</span></Link>
   <div className="header-actions"><Link className="account-link" href="/account">Account</Link><Link className="bag-link" href="/cart" aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={15}/> Bag <span className="bag-count">{count}</span></Link></div>
  </header>
  <nav id="mobile-navigation" className={`mobile-menu-panel${open?" is-open":""}`} aria-label="Mobile navigation" aria-hidden={!open}>
   <span className="mobile-menu-kicker">Explore AURELLE</span>
   <Link href="/shop" onClick={()=>setOpen(false)}>Shop collection <span>01</span></Link>
   <Link href="/#story" onClick={()=>setOpen(false)}>Our story <span>02</span></Link>
   <Link href="/#journal" onClick={()=>setOpen(false)}>Journal <span>03</span></Link>
   <Link href="/account" onClick={()=>setOpen(false)}>Account <span>04</span></Link>
  </nav>
  {open&&<button className="mobile-menu-scrim" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}
 </>
}
