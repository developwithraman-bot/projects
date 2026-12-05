"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { formatPrice } from "../lib/catalog";
import { useCatalog } from "../lib/use-catalog";
import SiteHeader from "../components/site-header";
import { useStore } from "../components/store-provider";

const categories = ["All pieces", "Tailoring", "Knitwear", "Essentials", "Dresses"];

export default function ShopPage() {
  const [category, setCategory] = useState("All pieces");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const { notify } = useStore();
  const { products } = useCatalog();
  const visible = useMemo(() => {
    let list = products.filter(p => p.trending).sort((a, b) => (a.trendRank ?? 999) - (b.trendRank ?? 999)).filter(p =>
      (category === "All pieces" || p.category === category) &&
      (`${p.name} ${p.category} ${p.color}`.toLowerCase().includes(query.toLowerCase()))
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, query, sort]);

  function selectCategory(value: string) {
    setCategory(value);
    notify(value === "All pieces" ? "Showing the trending edit" : `Showing ${value}`);
    if (typeof navigator !== "undefined") navigator.vibrate?.(8);
  }

  return <main className="site-shell">
    <SiteHeader />
    <section className="shop-intro">
      <span className="kicker">The AURELLE collection · FW26</span>
      <h1>The trending edit.<br /><em>Chosen for now.</em></h1>
      <p>A considered edit, selected for shape, texture and staying power.</p>
    </section>
    <section className="shop-content">
      <div className="shop-toolbar">
        <div className="category-tabs">
          {categories.map(c => <button key={c} className={category === c ? "active" : ""} aria-pressed={category === c} onClick={() => selectCategory(c)}>{c}</button>)}
        </div>
        <div className="shop-tools">
          <input aria-label="Search products" placeholder="Search the collection" value={query} onChange={e => setQuery(e.target.value)} />
          <label><SlidersHorizontal size={14} /><select aria-label="Sort products" value={sort} onChange={e => { setSort(e.target.value); notify("Collection sorted"); }}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        </div>
      </div>
      <p className="result-count" aria-live="polite">{visible.length} {visible.length === 1 ? "piece" : "pieces"} in the AURELLE edit</p>
      <div className="product-grid shop-grid">
        {visible.map(p => <article className="product-card" key={p.slug}>
          <Link href={`/products/${p.slug}`} className="product-image-wrap">
            <Image src={p.image} alt={p.name} fill className="product-image" sizes="(max-width:760px) 50vw, 25vw" />
            {p.tag && <span className="product-tag">{p.tag}</span>}
          </Link>
          <div className="product-meta">
            <Link href={`/products/${p.slug}`} className="product-name">{p.name}</Link>
            <span className="product-price">{formatPrice(p.price)}</span>
          </div>
          <div className="product-note">{p.category} · {p.color}</div>
          <div className="product-actions">
            <Link href={`/products/${p.slug}`}>View piece <ArrowRight size={13} /></Link>
            <Link href={`/products/${p.slug}`}>Choose size +</Link>
          </div>
        </article>)}
      </div>
      {visible.length === 0 && <div className="empty-state"><h2>No pieces found.</h2><p>Try another search or category.</p><button className="button-dark" onClick={() => { setQuery(""); selectCategory("All pieces"); }}>Clear filters</button></div>}
    </section>
  </main>;
}
