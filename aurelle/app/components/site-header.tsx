"use client";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "./store-provider";
import AurelleMark from "./aurelle-mark";

export default function SiteHeader() {
  const { count } = useStore();
  const [open, setOpen] = useState(false);
  return <>
    <div className="announcement">A considered wardrobe, thoughtfully edited</div>
    <header className="header">
      <nav className="nav-links" aria-label="Main navigation">
        <Link href="/shop">Shop</Link>
        <Link href="/#story">Our story</Link>
        <Link href="/#journal">Journal</Link>
      </nav>
      <button className="mobile-menu" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>
      <Link className="brand-lockup" href="/" aria-label="AURELLE home"><AurelleMark size={38} /><span>AURELLE</span></Link>
      <div className="header-actions">
        <Link className="bag-link" href="/cart" aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={15} /> Bag <span className="bag-count">{count}</span></Link>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-menu-panel" aria-label="Mobile navigation">
        <Link href="/shop" onClick={() => setOpen(false)}>Shop collection</Link>
        <Link href="/#story" onClick={() => setOpen(false)}>Our story</Link>
        <Link href="/#journal" onClick={() => setOpen(false)}>Journal</Link>
        <Link href="/cart" onClick={() => setOpen(false)}>Shopping bag ({count})</Link>
      </nav>}
    </header>
  </>;
}
