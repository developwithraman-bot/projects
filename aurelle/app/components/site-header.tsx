"use client";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "./store-provider";
import AurelleMark from "./aurelle-mark";

export default function SiteHeader(){
 const {count}=useStore();const [open,setOpen]=useState(false);const [hidden,setHidden]=useState(false);const lastY=useRef(0);
 useEffect(()=>{const onScroll=()=>{const y=window.scrollY;const delta=y-lastY.current;if(open){setHidden(false)}else if(y<40){setHidden(false)}else if(delta>3){setHidden(true)}else if(delta< -3){setHidden(false)}lastY.current=y;};lastY.current=window.scrollY;window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll);},[open]);
 return <>
  <div className="announcement">Complimentary shipping on orders over ₹10,000</div>
  <header className={`header${hidden&&!open?" header-hidden":""}`}>
   <nav className="nav-links" aria-label="Main navigation"><Link href="/shop">Shop</Link><Link href="/#story">Our story</Link><Link href="/#journal">Journal</Link></nav>
   <button className="mobile-menu" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
   <Link className="brand-lockup" href="/" aria-label="AURELLE home"><AurelleMark size={38}/><span>AURELLE</span></Link>
   <div className="header-actions"><Link className="account-link" href="/account">Account</Link><Link className="bag-link" href="/cart" aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={15}/> Bag <span className="bag-count">{count}</span></Link></div>
  </header>
  {open&&<nav className="mobile-menu-panel" aria-label="Mobile navigation"><Link href="/shop" onClick={()=>setOpen(false)}>Shop collection</Link><Link href="/#story" onClick={()=>setOpen(false)}>Our story</Link><Link href="/#journal" onClick={()=>setOpen(false)}>Journal</Link><Link href="/account" onClick={()=>setOpen(false)}>Account</Link></nav>}
 </>
}
