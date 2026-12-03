"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import SiteHeader from "../components/site-header";
import { useStore } from "../components/store-provider";
import { formatPrice } from "../lib/catalog";

export default function CartPage() {
  const { lines, subtotal, remove, setQuantity, productFor } = useStore();
  return <main className="site-shell">
    <SiteHeader />
    <section className="cart-page">
      <div className="cart-heading">
        <span className="kicker">Your selection</span>
        <h1>The bag<span> ({lines.reduce((n, line) => n + line.quantity, 0)})</span></h1>
        <Link href="/shop" className="back-shop">Continue exploring <ArrowRight size={14} /></Link>
      </div>
      {lines.length === 0 ? <div className="empty-state">
        <h2>A little room for something lovely.</h2>
        <p>Your bag is waiting for the pieces that feel like you.</p>
        <Link className="button-dark" href="/shop">Explore the collection <ArrowRight size={14} /></Link>
      </div> : <div className="cart-layout">
        <div className="cart-lines">
          {lines.map(line => {
            const product = productFor(line.slug);
            if (!product) return null;
            return <article className="cart-line" key={line.slug + line.size}>
              <Link href={`/products/${product.slug}`} className="cart-thumb"><Image src={product.image} alt={product.name} fill sizes="120px" /></Link>
              <div className="cart-line-info">
                <Link href={`/products/${product.slug}`} className="cart-product-name">{product.name}</Link>
                <span>{product.color} · Size {line.size}</span>
                <span>{formatPrice(product.price)}</span>
                <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(line.slug, line.size, line.quantity - 1)}><Minus size={12} /></button>
                  <span aria-live="polite">{line.quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(line.slug, line.size, line.quantity + 1)}><Plus size={12} /></button>
                </div>
              </div>
              <div className="cart-line-end">
                <strong>{formatPrice(product.price * line.quantity)}</strong>
                <button type="button" className="remove-line" aria-label={`Remove ${product.name}`} onClick={() => remove(line.slug, line.size)}><Trash2 size={15} /></button>
              </div>
            </article>;
          })}
        </div>
        <aside className="order-summary">
          <span className="kicker">Your selection</span>
          <h2>Bag summary</h2>
          <div><span>Items subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <div><span>Delivery</span><strong>Confirmed before launch</strong></div>
          <div className="summary-total"><span>Items subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <Link className="checkout-button" href="/checkout">Review your selection <ArrowRight size={15} /></Link>
          <p className="secure-note">Orders are not open yet. Your bag is saved in this browser only; no order or payment is created.</p>
        </aside>
      </div>}
    </section>
  </main>;
}
