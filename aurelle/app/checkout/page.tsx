"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "../components/site-header";
import { useStore } from "../components/store-provider";
import { formatPrice } from "../lib/catalog";

export default function CheckoutPage() {
  const { lines, subtotal, productFor } = useStore();
  if (!lines.length) return <main className="site-shell">
    <SiteHeader />
    <section className="empty-state"><h1>Your bag is empty.</h1><Link className="button-dark" href="/shop">Explore the collection</Link></section>
  </main>;

  return <main className="site-shell">
    <SiteHeader />
    <div className="checkout-top"><Link href="/cart"><ArrowLeft size={14} /> Back to bag</Link><span className="kicker">AURELLE · Order preview</span></div>
    <section className="checkout-layout prelaunch-checkout">
      <div className="checkout-form">
        <span className="kicker">A little longer</span>
        <h1>Orders are<br /><em>opening soon.</em></h1>
        <p className="prelaunch-copy">We’re preparing the final details for a smooth AURELLE experience. Checkout is not active yet, so no personal or delivery details are collected and no payment can be made here.</p>
        <div className="prelaunch-note">
          <strong>Before orders open</strong>
          <p>Product photography, size availability, delivery charges, returns information and secure payment will be confirmed first.</p>
        </div>
        <div className="prelaunch-actions">
          <Link className="button-dark" href="/cart">Return to your bag <ArrowRight size={14} /></Link>
          <Link className="text-link" href="/shop">Continue exploring</Link>
        </div>
      </div>
      <aside className="checkout-summary">
        <span className="kicker">Your selection</span><h2>Bag summary</h2>
        {lines.map(line => {
          const product = productFor(line.slug);
          if (!product) return null;
          return <div className="checkout-item" key={line.slug + line.size}>
            <div className="checkout-item-image"><Image src={product.image} alt={product.name} fill sizes="72px" /></div>
            <div><strong>{product.name}</strong><small>Size {line.size} · Qty {line.quantity}</small></div>
            <b>{formatPrice(product.price * line.quantity)}</b>
          </div>;
        })}
        <div className="summary-total grand-total"><span>Items subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <p className="secure-note">Delivery and final order total will be shown once shipping terms are confirmed.</p>
      </aside>
    </section>
  </main>;
}
