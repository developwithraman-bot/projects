"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { formatPrice, type Product } from "../lib/catalog";

type WardrobeReelProps = { products: Product[]; onAdd: (slug: string, size?: string) => void };

function WardrobeCard({ product, onQuickView, duplicate = false }: {
  product: Product;
  onQuickView: (product: Product, trigger: HTMLButtonElement) => void;
  duplicate?: boolean;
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
        <button type="button" tabIndex={tabIndex}
          onClick={event => onQuickView(product, event.currentTarget)}>Quick view +</button>
      </div>
    </article>
  );
}

export default function WardrobeReel({ products, onAdd }: WardrobeReelProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchActiveRef = useRef(false);
  const resumeAtRef = useRef(0);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [sizeError, setSizeError] = useState(false);

  // Native horizontal scrolling is used for reliable iOS and Android touch gestures.
  // Autoplay yields only while a finger is on the rail, then resumes by itself.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || products.length === 0) return;

    let halfWidth = 0;
    let frame = 0;
    let previousTime = 0;
    let isVisible = false;

    const syncPosition = () => {
      if (halfWidth > 1 && viewport.scrollLeft >= halfWidth) {
        viewport.scrollLeft %= halfWidth;
      }
      const progress = halfWidth > 1 ? (viewport.scrollLeft % halfWidth) / halfWidth : 0;
      progressRef.current?.style.setProperty("transform", `scaleX(${Math.min(1, Math.max(0, progress))})`);
    };

    const measure = () => {
      const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0") || 0;
      halfWidth = (track.scrollWidth - gap) / 2 + gap;
      if (halfWidth > 0 && viewport.scrollLeft >= halfWidth) viewport.scrollLeft %= halfWidth;
      syncPosition();
    };

    const handleTouchStart = () => {
      touchActiveRef.current = true;
      resumeAtRef.current = Number.POSITIVE_INFINITY;
    };
    const handleTouchEnd = () => {
      touchActiveRef.current = false;
      resumeAtRef.current = performance.now() + 850;
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animate = (time: number) => {
      const touchSettled = !touchActiveRef.current && time >= resumeAtRef.current;
      if (previousTime && isVisible && halfWidth > 1 && !document.hidden && !reducedMotion.matches && touchSettled) {
        const elapsed = Math.min(time - previousTime, 40);
        viewport.scrollLeft += elapsed * 0.032;
        if (viewport.scrollLeft >= halfWidth) viewport.scrollLeft -= halfWidth;
        syncPosition();
      }
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };

    viewport.addEventListener("scroll", syncPosition, { passive: true });
    viewport.addEventListener("touchstart", handleTouchStart, { passive: true });
    viewport.addEventListener("touchend", handleTouchEnd, { passive: true });
    viewport.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    const visibilityObserver = new IntersectionObserver(entries => {
      isVisible = entries.some(entry => entry.isIntersecting);
      previousTime = 0;
    }, { threshold: 0.12 });
    visibilityObserver.observe(viewport);

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    measure();
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      viewport.removeEventListener("scroll", syncPosition);
      viewport.removeEventListener("touchstart", handleTouchStart);
      viewport.removeEventListener("touchend", handleTouchEnd);
      viewport.removeEventListener("touchcancel", handleTouchEnd);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [products]);

  useEffect(() => {
    if (!activeProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveProduct(null);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [activeProduct]);

  const openQuickView = (product: Product, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedSize("");
    setSizeError(false);
    setActiveProduct(product);
  };

  const closeQuickView = () => {
    setActiveProduct(null);
    setSizeError(false);
  };

  const addSelectedProduct = () => {
    if (!activeProduct) return;
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    onAdd(activeProduct.slug, selectedSize);
    closeQuickView();
  };

  return (
    <>
      <div className="wardrobe-viewport" ref={viewportRef} role="region"
        aria-roledescription="carousel"
        aria-label="Featured AURELLE pieces. The collection moves continuously."
      >
        <div className="wardrobe-track" ref={trackRef}>
          {products.map(product => <WardrobeCard key={product.slug} product={product} onQuickView={openQuickView}/>)}
          {products.map(product => <WardrobeCard key={product.slug + "-loop"} product={product} onQuickView={openQuickView} duplicate/>)}
        </div>
      </div>
      <div className="wardrobe-caption">
        <div className="wardrobe-caption-top">
          <span>AN EDIT IN MOTION</span>
          <span>{String(products.length).padStart(2, "0")} PIECES</span>
        </div>
        <div className="wardrobe-progress-track" aria-hidden="true">
          <span className="wardrobe-progress-fill" ref={progressRef}/>
        </div>
        <span className="wardrobe-caption-hint">Swipe or drag to discover</span>
      </div>

      {activeProduct && typeof document !== "undefined" && createPortal((<div className="quick-view-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) closeQuickView();
        }}>
          <section className="quick-view-panel" role="dialog" aria-modal="true"
            aria-labelledby="quick-view-title" aria-describedby="quick-view-description"
            ref={dialogRef} tabIndex={-1}>
            <div className="quick-view-visual">
              <Image src={activeProduct.image} alt={activeProduct.name} fill sizes="(max-width:760px) 100vw, 45vw"/>
              <span className="quick-view-image-note">AURELLE · THE CONSIDERED WARDROBE</span>
            </div>
            <div className="quick-view-copy">
              <button className="quick-view-close" type="button" onClick={closeQuickView}
                aria-label="Close quick view" ref={closeButtonRef}><X size={19}/></button>
              <span className="kicker">{activeProduct.category} · {activeProduct.color}</span>
              <h2 id="quick-view-title">{activeProduct.name}</h2>
              <p className="quick-view-price">{formatPrice(activeProduct.price)}</p>
              <p className="quick-view-description" id="quick-view-description">{activeProduct.description}</p>
              {activeProduct.details.length > 0 && (
                <ul className="quick-view-details">
                  {activeProduct.details.slice(0, 3).map(detail => <li key={detail}>{detail}</li>)}
                </ul>
              )}
              <div className="quick-view-size-heading"><span>Select size</span><span>Choose your usual fit</span></div>
              <div className="quick-view-sizes" role="group" aria-label="Select a size">
                {["XS", "S", "M", "L", "XL"].map(size => (
                  <button type="button" key={size}
                    className={selectedSize === size ? "selected" : ""}
                    aria-pressed={selectedSize === size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}>{size}</button>
                ))}
              </div>
              {sizeError && <p className="quick-view-error" role="alert">Please choose a size to continue.</p>}
              <button type="button" className="quick-view-add" onClick={addSelectedProduct}>
                {selectedSize ? "Add to bag" : "Choose a size"} <ArrowRight size={15}/>
              </button>
              <Link className="quick-view-full-link" href={`/products/${activeProduct.slug}`} onClick={closeQuickView}>
                View full details <ArrowRight size={13}/>
              </Link>
              <p className="quick-view-footnote"><Check size={13}/> Complimentary shipping on orders over ₹10,000</p>
            </div>
          </section>
        </div>), document.body)}
    </>
  );
}
