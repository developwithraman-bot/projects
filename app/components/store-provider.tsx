"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "../lib/catalog";
export type BagLine = { slug:string; quantity:number; size:string };
type StoreContextValue = { lines:BagLine[]; count:number; subtotal:number; add:(slug:string,size?:string)=>void; remove:(slug:string,size:string)=>void; setQuantity:(slug:string,size:string,quantity:number)=>void; clear:()=>void; productFor:(slug:string)=>Product|undefined };
const StoreContext = createContext<StoreContextValue|null>(null);
export function StoreProvider({children}:{children:ReactNode}) {
 const [lines,setLines]=useState<BagLine[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("aurelle-bag");if(saved)setLines(JSON.parse(saved) as BagLine[])}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)localStorage.setItem("aurelle-bag",JSON.stringify(lines))},[lines,ready]);
 const value=useMemo<StoreContextValue>(()=>({
  lines,count:lines.reduce((n,l)=>n+l.quantity,0),
  subtotal:lines.reduce((n,l)=>n+(products.find(p=>p.slug===l.slug)?.price??0)*l.quantity,0),
  add:(slug,size="M")=>setLines(old=>{const found=old.find(l=>l.slug===slug&&l.size===size);return found?old.map(l=>l.slug===slug&&l.size===size?{...l,quantity:l.quantity+1}:l):[...old,{slug,size,quantity:1}]}),
  remove:(slug,size)=>setLines(old=>old.filter(l=>!(l.slug===slug&&l.size===size))),
  setQuantity:(slug,size,quantity)=>setLines(old=>quantity<1?old.filter(l=>!(l.slug===slug&&l.size===size)):old.map(l=>l.slug===slug&&l.size===size?{...l,quantity}:l)),
  clear:()=>setLines([]),productFor:(slug)=>products.find(p=>p.slug===slug)
 }),[lines]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore(){const value=useContext(StoreContext);if(!value)throw new Error("useStore must be used inside StoreProvider");return value}
