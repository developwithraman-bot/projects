"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useParams } from "next/navigation";
import { formatPrice } from "../../lib/catalog";
import { useCatalog } from "../../lib/use-catalog";
import SiteHeader from "../../components/site-header";
import { useStore } from "../../components/store-provider";

const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductPage() {
  const { products } = useCatalog();
  const params = useParams<{ slug: string }>();
  const product = products.find(item => item.slug === params.slug);
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { add } = useStore();

  if (!product) return <main className="site-shell">
    <SiteHeader />
    <section className="empty-state">
      <h1>Piece not found.</h1>
      <Link className="text-link" href="/shop">Return to the collection</Link>
    </section>
  </main>;

  const addToBag = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    add(product.slug, size);
    setAdded(true);
    setSizeError(false);
  };

  return <main className="site-shell">
    <SiteHeader />
    <div className="breadcrumbs">
      <Link href="/shop"><ArrowLeft size={13} /> The collection</Link>
      <span>/</span><span>{product.name}</span>
    </div>
    <section className="product-detail">
      <div className="detail-image">
        <Image src={product.image} alt={product.name} fill priority sizes="(max-width:760px) 100vw, 55vw" />
      </div>
      <div className="detail-info">
        <span className="kicker">{product.category} · {product.color}</span>
        <h1>{product.name}</h1>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <p className="product-preview-note">Collection preview · Final product details and size availability will be confirmed before orders open.</p>
        <p className="detail-description">{product.description}</p>
        <div className="detail-rule" />
        <div className="size-heading">
          <span id="size-options-label">Select size</span>
          <button type="button" onClick={() => (document.getElementById("size-guide") as HTMLDialogElement | null)?.showModal()}>Size guide</button>
        </div>
        <div className="size-options" role="group" aria-labelledby="size-options-label">
          {sizes.map(value => <button
            type="button"
            key={value}
            className={size === value ? "selected" : ""}
            aria-pressed={size === value}
            onClick={() => { setSize(value); setAdded(false); setSizeError(false); }}
          >{value}</button>)}
        </div>
        {sizeError && <p className="quick-view-error" role="alert">Choose a size to add this piece to your bag.</p>}
        <button className="detail-add" type="button" onClick={addToBag}>
          {added ? <><Check size={15} /> Added to your bag</> : <>Add to bag · {formatPrice(product.price)} <ArrowRight size={15} /></>}
        </button>
        {added && <p className="inline-success" role="status">Your piece is in the bag. <Link href="/cart">View bag</Link></p>}
        <div className="detail-rule" />
        <details open>
          <summary>Details & care</summary>
          <ul>{product.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </details>
        <details>
          <summary>Delivery & returns</summary>
          <p>Delivery timelines, shipping charges and return terms are being finalized. They will be published here before live orders open.</p>
        </details>
        <dialog id="size-guide" className="size-dialog">
          <form method="dialog"><button className="dialog-close" aria-label="Close">×</button></form>
          <span className="kicker">AURELLE fit notes</span>
          <h2>Find your fit.</h2>
          <p>A detailed size guide with product-specific measurements will be published before orders open.</p>
        </dialog>
      </div>
    </section>
    <section className="section related-section">
      <div className="section-heading">
        <div><span className="kicker">Continue the edit</span><h2>Consider these, too.</h2></div>
        <Link className="text-link" href="/shop">View all pieces</Link>
      </div>
      <div className="product-grid">
        {products.filter(item => item.trending && item.slug !== product.slug)
          .sort((a, b) => (a.trendRank ?? 999) - (b.trendRank ?? 999))
          .slice(0, 3)
          .map(item => <Link className="product-card" href={`/products/${item.slug}`} key={item.slug}>
            <div className="product-image-wrap"><Image src={item.image} alt={item.name} fill sizes="30vw" /></div>
            <div className="product-meta"><span>{item.name}</span><span>{formatPrice(item.price)}</span></div>
          </Link>)}
      </div>
    </section>
  </main>;
}
