"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatPrice, type Product } from "../lib/catalog";

type WardrobeReelProps = { products: Product[]; onAdd: (slug: string) => void };

function WardrobeCard({ product, onAdd, duplicate = false }: {
  product: Product; onAdd: (slug: string) => void; duplicate?: boolean;
}) {
  const tabIndex = duplicate ? -1 : undefined;
  return (
    <article className="product-card" aria-hidden={duplicate || undefined}>
      <Link href={`/products/${product.slug}`} className="product-image-wrap" tabIndex={tabIndex}>
        <Image className="product-image" src={product.image} alt={duplicate ? "" : product.name} fill sizes="(max-width:760px) 78vw, 30vw"/>
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </Link>
      <div className="product-meta">
        <Link href={`/products/${product.slug}`} className="product-name" tabIndex={tabIndex}>{product.name}</Link>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
      <div className="product-note">{product.category} · {product.color}</div>
      <div className="product-actions">
        <Link href={`/products/${product.slug}`} tabIndex={tabIndex}>Discover <ArrowRight size={13}/></Link>
        <button type="button" onClick={() => onAdd(product.slug)} tabIndex={tabIndex}>Quick add +</button>
      </div>
    </article>
  );
}

export default function WardrobeReel({ products, onAdd }: WardrobeReelProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || products.length === 0) return;

    let halfWidth = 0;
    let frame = 0;
    let previousTime = 0;
    const pause = () => {
      if (pausedRef.current) return;
      pausedRef.current = true;
      setPaused(true);
    };
    const measure = () => {
      halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0 && viewport.scrollLeft >= halfWidth) viewport.scrollLeft %= halfWidth;
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) pause();

    const animate = (time: number) => {
      if (previousTime && !pausedRef.current && halfWidth > 1 && !document.hidden) {
        const elapsed = Math.min(time - previousTime, 40);
        viewport.scrollLeft += elapsed * 0.027;
        if (viewport.scrollLeft >= halfWidth) viewport.scrollLeft -= halfWidth;
      }
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };

    const events = ["pointerenter", "pointerdown", "touchstart", "wheel", "focusin", "keydown"] as const;
    events.forEach(event => viewport.addEventListener(event, pause, { passive: true }));
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    measure();
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      events.forEach(event => viewport.removeEventListener(event, pause));
    };
  }, [products]);

  return (
    <>
      <div className="wardrobe-viewport" ref={viewportRef} tabIndex={0} role="region"
        aria-roledescription="carousel"
        aria-label="Featured AURELLE pieces. Automatic movement pauses when you interact.">
        <div className="wardrobe-track" ref={trackRef}>
          {products.map(product => <WardrobeCard key={product.slug} product={product} onAdd={onAdd}/>)}
          {products.map(product => <WardrobeCard key={product.slug + "-loop"} product={product} onAdd={onAdd} duplicate/>)}
        </div>
      </div>
      <div className="wardrobe-caption">
        <span>{paused ? "Movement paused · explore at your pace" : "A continuous study · move to explore"}</span>
        <span>{String(products.length).padStart(2, "0")} PIECES</span>
      </div>
    </>
  );
}
