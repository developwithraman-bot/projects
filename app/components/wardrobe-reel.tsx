"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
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
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dragRef = useRef<{ pointerId: number; lastX: number; startX: number; startY: number; dragging: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [sizeError, setSizeError] = useState(false);

  // The runway remains in motion during hover, focus, and quick-view interactions.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || products.length === 0) return;

    let halfWidth = 0;
    let frame = 0;
    let previousTime = 0;
    let isVisible = false;

    const measure = () => {
      const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0") || 0;
      halfWidth = (track.scrollWidth - gap) / 2 + gap;
      if (halfWidth > 0 && viewport.scrollLeft >= halfWidth) viewport.scrollLeft %= halfWidth;
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animate = (time: number) => {
      if (previousTime && isVisible && halfWidth > 1 && !document.hidden && !reducedMotion.matches) {
        const elapsed = Math.min(time - previousTime, 40);
        viewport.scrollLeft += elapsed * 0.027;
        if (viewport.scrollLeft >= halfWidth) viewport.scrollLeft -= halfWidth;
      }
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };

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

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    suppressClickRef.current = false;
    dragRef.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag || !viewport || drag.pointerId !== event.pointerId) return;
    const totalX = event.clientX - drag.startX;
    const totalY = event.clientY - drag.startY;

    if (!drag.dragging) {
      if (Math.abs(totalY) > 9 && Math.abs(totalY) > Math.abs(totalX)) {
        dragRef.current = null;
        return;
      }
      if (Math.abs(totalX) < 7 || Math.abs(totalX) < Math.abs(totalY)) return;
      drag.dragging = true;
      suppressClickRef.current = true;
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(event.pointerId);
    }

    event.preventDefault();
    viewport.scrollLeft -= event.clientX - drag.lastX;
    drag.lastX = event.clientX;
  };

  const finishPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (drag.dragging) {
      const viewport = viewportRef.current;
      viewport?.classList.remove("is-dragging");
      if (viewport?.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
  };

  const handleRailClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const moveRail = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollBy({ left: direction * Math.max(220, viewport.clientWidth * 0.8), behavior: "smooth" });
  };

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
        onPointerDown={handlePointerDown} onPointerMove={handlePointerMove}
        onPointerUp={finishPointer} onPointerCancel={finishPointer}
        onClickCapture={handleRailClick}>
        <div className="wardrobe-track" ref={trackRef}>
          {products.map(product => <WardrobeCard key={product.slug} product={product} onQuickView={openQuickView}/>)}
          {products.map(product => <WardrobeCard key={product.slug + "-loop"} product={product} onQuickView={openQuickView} duplicate/>)}
        </div>
      </div>
      <div className="wardrobe-caption">
        <span className="wardrobe-instruction">Swipe to explore · always in motion</span>
        <span className="wardrobe-count">{String(products.length).padStart(2, "0")} PIECES</span>
        <div className="wardrobe-controls" aria-label="Carousel controls">
          <button type="button" aria-label="Previous pieces" onClick={() => moveRail(-1)}><ChevronLeft size={15}/></button>
          <button type="button" aria-label="Next pieces" onClick={() => moveRail(1)}><ChevronRight size={15}/></button>
        </div>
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
