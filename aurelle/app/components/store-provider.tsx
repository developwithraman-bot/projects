"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Product } from "../lib/catalog";
import { useCatalog } from "../lib/use-catalog";

export type BagLine = { slug: string; quantity: number; size: string };

type StoreContextValue = {
  lines: BagLine[];
  count: number;
  subtotal: number;
  add: (slug: string, size?: string) => void;
  remove: (slug: string, size: string) => void;
  setQuantity: (slug: string, size: string, quantity: number) => void;
  clear: () => void;
  notify: (message: string) => void;
  productFor: (slug: string) => Product | undefined;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const validSizes = new Set(["XS", "S", "M", "L", "XL"]);

function isBagLine(value: unknown): value is BagLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Partial<BagLine>;
  return typeof line.slug === "string"
    && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(line.slug)
    && typeof line.size === "string"
    && validSizes.has(line.size)
    && Number.isInteger(line.quantity)
    && Number(line.quantity) > 0
    && Number(line.quantity) <= 99;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const { products } = useCatalog();
  const [lines, setLines] = useState<BagLine[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aurelle-bag");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setLines(parsed.filter(isBagLine));
      }
    } catch (error) {
      console.warn("Could not restore the saved AURELLE bag.", error);
      try { localStorage.removeItem("aurelle-bag"); } catch { /* Storage may be unavailable in private browsing. */ }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("aurelle-bag", JSON.stringify(lines));
    } catch (error) {
      console.warn("Could not save the AURELLE bag in this browser.", error);
    }
  }, [lines, ready]);

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
  }, []);

  const announce = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 2600);
  }, []);

  const value = useMemo<StoreContextValue>(() => {
    const productFor = (slug: string) => products.find(product => product.slug === slug);

    return {
      lines,
      count: lines.reduce((total, line) => total + line.quantity, 0),
      subtotal: lines.reduce((total, line) => total + (productFor(line.slug)?.price ?? 0) * line.quantity, 0),
      add: (slug, size = "M") => {
        const item = productFor(slug);
        if (!item) {
          announce("This piece is currently unavailable");
          return;
        }
        setLines(previous => {
          const found = previous.find(line => line.slug === slug && line.size === size);
          if (found) {
            return previous.map(line => line.slug === slug && line.size === size
              ? { ...line, quantity: Math.min(99, line.quantity + 1) }
              : line);
          }
          return [...previous, { slug, size, quantity: 1 }];
        });
        announce(`${item.name} added to your bag`);
        if (typeof navigator !== "undefined") navigator.vibrate?.(18);
      },
      remove: (slug, size) => setLines(previous => previous.filter(line => !(line.slug === slug && line.size === size))),
      setQuantity: (slug, size, quantity) => setLines(previous => {
        const safeQuantity = Math.max(0, Math.min(99, Math.floor(quantity)));
        return safeQuantity === 0
          ? previous.filter(line => !(line.slug === slug && line.size === size))
          : previous.map(line => line.slug === slug && line.size === size ? { ...line, quantity: safeQuantity } : line);
      }),
      clear: () => setLines([]),
      notify: announce,
      productFor
    };
  }, [lines, products, announce]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className={notice ? "store-toast is-visible" : "store-toast"} role="status" aria-live="polite" aria-atomic="true">
        <span className="store-toast-mark">✓</span>
        <span>{notice}</span>
        <span className="store-toast-caption">AURELLE</span>
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
