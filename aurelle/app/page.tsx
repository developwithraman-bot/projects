"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import SiteHeader from "./components/site-header";
import StoryExperience from "./components/story-experience";
import WardrobeReel from "./components/wardrobe-reel";
import AurelleMark from "./components/aurelle-mark";
import CinematicHero from "./components/cinematic-hero";
import { useCatalog } from "./lib/use-catalog";
import { useStore } from "./components/store-provider";

export default function HomePage() {
  const { products } = useCatalog();
  const { add } = useStore();
  const featuredProducts = useMemo(() => products.filter((product) => product.trending).sort((a, b) => (a.trendRank ?? 999) - (b.trendRank ?? 999)), [products]);

  return <main className="site-shell">
    <SiteHeader />
    <CinematicHero />
    <section className="section wardrobe-section" id="collection">
      <div className="section-heading">
        <div><span className="kicker">The considered wardrobe · FW26 edit</span><h2>Quietly essential.</h2></div>
        <Link className="text-link" href="/shop">Explore all pieces</Link>
      </div>
      <WardrobeReel products={featuredProducts} onAdd={add} />
    </section>
    <StoryExperience />
    <section className="section editorial" id="journal">
      <Image className="editorial-image" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85" alt="A considered everyday wardrobe in an urban setting" width={1000} height={1250} sizes="(max-width:760px) 100vw, 45vw" />
      <div className="editorial-copy">
        <span className="kicker">Notes on getting dressed · No. 01</span><h2>Wear what<br />moves you.</h2>
        <p>An evolving wardrobe is not about more. It is about finding the pieces that feel unmistakably your own, and giving them room to become something over time.</p>
        <Link className="text-link" href="/shop">Explore the collection</Link>
      </div>
    </section>
    <section className="newsletter" id="newsletter">
      <span className="kicker">A letter from AURELLE</span><h2>A little room for inspiration.</h2>
      <p>New collections, considered stories, and notes from our world.</p>
      <p className="newsletter-coming-soon">Newsletter sign-up is coming soon.</p>
    </section>
    <footer className="footer">
      <div><Link href="/" className="footer-brand"><AurelleMark size={34} /><span>AURELLE</span></Link><small>THE ART OF BECOMING · © {new Date().getFullYear()} AURELLE</small></div>
      <nav className="footer-links" aria-label="Footer navigation"><Link href="/shop">Shop</Link><Link href="/cart">Shopping bag</Link><Link href="/#journal">Journal</Link></nav>
    </footer>
  </main>;
}
