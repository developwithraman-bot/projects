"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const products = [
  {
    name: "The Sculpted Blazer",
    category: "Tailoring · Sand",
    price: "₹12,800",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "The Form Knit",
    category: "Knitwear · Oat",
    price: "₹6,400",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "The Column Trouser",
    category: "Essentials · Espresso",
    price: "₹7,200",
    image: "https://images.unsplash.com/photo-1506629905607-d9d8e8f8f6a2?auto=format&fit=crop&w=1000&q=85"
  }
];

export default function HomePage() {
  const [bagCount, setBagCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  }

  return (
    <main className="site-shell">
      <div className="announcement">Complimentary shipping on orders over ₹10,000</div>
      <header className="header">
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#collection">Shop</a>
          <a href="#story">Our story</a>
          <a href="#journal">Journal</a>
        </nav>
        <button className="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <a className="wordmark" href="#" aria-label="AURELLE home">AURELLE</a>
        <div className="header-actions">
          <a className="account-link" href="#newsletter">Account</a>
          <button type="button" aria-label={`Shopping bag with ${bagCount} items`} onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}>
            Bag <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>
      {menuOpen && (
        <nav className="mobile-menu-panel" aria-label="Mobile navigation">
          <a href="#collection" onClick={() => setMenuOpen(false)}>Shop collection</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
        </nav>
      )}

      <section className="hero" aria-labelledby="hero-title">
        <Image
          className="hero-image"
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90"
          alt="Editorial fashion portrait in warm natural light"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-content">
          <span className="eyebrow">A study in quiet confidence · Collection 01</span>
          <h1 id="hero-title">The art of<br />becoming.</h1>
          <p className="hero-copy">Considered forms. Tactile details. Pieces that move with you, and stay with you.</p>
          <a className="button-light" href="#collection">Discover the collection <ArrowRight size={14} /></a>
        </div>
      </section>

      <section className="section" id="collection">
        <div className="section-heading">
          <div>
            <span className="kicker">The considered wardrobe</span>
            <h2>Quietly essential.</h2>
          </div>
          <a className="text-link" href="#story">Explore the edit</a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image-wrap">
                <Image className="product-image" src={product.image} alt={product.name} fill sizes="(max-width: 760px) 50vw, 30vw" />
              </div>
              <div className="product-meta">
                <span className="product-name">{product.name}</span>
                <span className="product-price">{product.price}</span>
              </div>
              <div className="product-note">{product.category}</div>
              <button className="add-button" onClick={() => setBagCount((count) => count + 1)}>Add to bag +</button>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto" id="story">
        <Image
          className="manifesto-image"
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85"
          alt="Minimalist fashion editorial with natural textures"
          width={1200}
          height={1500}
          sizes="(max-width: 760px) 100vw, 50vw"
        />
        <div className="manifesto-copy">
          <span className="kicker">AURELLE point of view</span>
          <h2>Less, but<br />with feeling.</h2>
          <p>We believe getting dressed can be a quieter kind of ritual. A thoughtful edit of silhouettes, textures, and details designed to become part of your everyday language.</p>
          <a className="button-dark" href="#journal">Read our story <ArrowRight size={14} /></a>
        </div>
      </section>

      <section className="section editorial" id="journal">
        <Image
          className="editorial-image"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
          alt="A considered everyday wardrobe in an urban setting"
          width={1000}
          height={1250}
          sizes="(max-width: 760px) 100vw, 45vw"
        />
        <div className="editorial-copy">
          <span className="kicker">Notes on getting dressed · No. 01</span>
          <h2>Wear what<br />moves you.</h2>
          <p>An evolving wardrobe is not about more. It is about finding the pieces that feel unmistakably your own, and giving them room to become something over time.</p>
          <a className="text-link" href="#newsletter">Read the journal</a>
        </div>
      </section>

      <section className="newsletter" id="newsletter">
        <span className="kicker">A letter from AURELLE</span>
        <h2>A little room for inspiration.</h2>
        <p>New collections, considered stories, and notes from our world.</p>
        {subscribed ? (
          <p role="status">Thank you. You’re on the list.</p>
        ) : (
          <form className="newsletter-form" onSubmit={subscribe}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <button type="submit">Subscribe ↗</button>
          </form>
        )}
      </section>

      <footer className="footer">
        <div>
          <div className="footer-brand">AURELLE</div>
          <small>THE ART OF BECOMING · © {new Date().getFullYear()} AURELLE</small>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#story">About</a>
          <a href="#collection">Shop</a>
          <a href="#newsletter">Contact</a>
          <a href="#newsletter">Instagram ↗</a>
        </nav>
      </footer>
    </main>
  );
}