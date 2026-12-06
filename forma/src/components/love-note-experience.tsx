"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const hugs = [
  "sending you the biggest, squishiest hug ♡",
  "tiny reminder: you are someone's favourite person. mine.",
  "if i could, i'd deliver a thousand forehead kisses right now",
  "you deserve soft days, warm cookies and all the love",
];

function TeddySticker({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 190" role="img" aria-label="A little illustrated teddy bear">
      <ellipse cx="90" cy="176" rx="53" ry="8" fill="#d88e9c" opacity=".2" />
      <circle cx="43" cy="42" r="25" fill="#b9795c" />
      <circle cx="137" cy="42" r="25" fill="#b9795c" />
      <circle cx="43" cy="42" r="13" fill="#e8b5a3" />
      <circle cx="137" cy="42" r="13" fill="#e8b5a3" />
      <ellipse cx="90" cy="107" rx="59" ry="62" fill="#c88b6c" />
      <ellipse cx="90" cy="119" rx="38" ry="32" fill="#f2d6c4" />
      <ellipse cx="90" cy="60" rx="48" ry="43" fill="#d49a7c" />
      <ellipse cx="72" cy="62" rx="5" ry="7" fill="#49352f" />
      <ellipse cx="108" cy="62" rx="5" ry="7" fill="#49352f" />
      <ellipse cx="90" cy="78" rx="12" ry="9" fill="#f4c5c0" />
      <path d="M86 76 Q90 70 94 76 Q94 84 90 85 Q86 84 86 76" fill="#63433a" />
      <path d="M90 85 Q84 92 79 86 M90 85 Q96 92 101 86" fill="none" stroke="#63433a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="78" r="8" fill="#ed9eaa" opacity=".6" />
      <circle cx="120" cy="78" r="8" fill="#ed9eaa" opacity=".6" />
      <path d="M70 116 Q90 101 110 116 Q113 144 90 148 Q67 144 70 116" fill="#f8e5d8" />
      <path d="M90 116 C82 105 68 116 90 134 C112 116 98 105 90 116Z" fill="#e88b9e" />
      <path d="M126 28 Q142 10 153 25 Q162 39 140 48 L126 28Z" fill="#ed91a7" />
      <path d="M126 28 Q111 9 101 24 Q94 39 117 48 L126 28Z" fill="#f4a6b7" />
      <circle cx="126" cy="29" r="7" fill="#d96f8c" />
    </svg>
  );
}

function DoodleHeart({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 90" fill="none" aria-hidden="true">
      <path d="M50 78 C38 65 9 47 13 26 C17 6 40 8 50 27 C60 8 83 6 87 26 C91 47 62 65 50 78Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 53 L1 57 M92 52 L99 55 M49 4 L49 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function LoveNoteExperience() {
  const [heartCount, setHeartCount] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [hugIndex, setHugIndex] = useState(-1);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        gsap.set(".reveal", { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.to(".floaty", { y: -13, rotation: 3, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to(".floaty-slow", { y: 10, rotation: -3, duration: 3.8, ease: "sine.inOut", repeat: -1, yoyo: true });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="love-page">
      <div className="top-sparkle" aria-hidden="true">✦ &nbsp; made with a little extra love &nbsp; ✦</div>

      <header className="love-nav">
        <a className="love-mark" href="#top" aria-label="Back to the top">dear you<span>♡</span></a>
        <a className="nav-pill" href="#little-note">a tiny surprise <Heart size={13} fill="currentColor" /></a>
      </header>

      <section className="love-hero" id="top">
        <div className="hero-scribble scribble-one"><DoodleHeart /></div>
        <div className="hero-scribble scribble-two">✿</div>
        <div className="hero-copy reveal">
          <p className="eyebrow-love"><span /> a little website for my favourite human <span /></p>
          <h1>you make<br /><em>life feel</em> like<br />a soft pink day.</h1>
          <p className="hero-subtitle">a tiny corner of the internet, made just to remind you how very loved you are.</p>
          <a className="scroll-love" href="#our-little-world">scroll a little <ArrowDown size={15} /></a>
        </div>
        <div className="hero-teddy floaty" aria-hidden="true">
          <TeddySticker />
          <span className="sticker-caption">hi, cutie!</span>
        </div>
        <span className="hero-star star-a" aria-hidden="true">✧</span>
        <span className="hero-star star-b" aria-hidden="true">♡</span>
      </section>

      <section className="intro-section" id="our-little-world">
        <div className="section-kicker reveal"><span>01</span> / a very important announcement</div>
        <div className="intro-grid">
          <div className="intro-heading reveal">
            <h2>just in case<br />you <em>forgot...</em></h2>
            <DoodleHeart className="intro-heart floaty-slow" />
          </div>
          <div className="intro-copy reveal">
            <p className="handwritten">you are, in fact, the cutest.</p>
            <p>Not to be dramatic, but the world got a little prettier when you became part of mine. So I made you this tiny place full of soft things, warm feelings and reminders that you're appreciated.</p>
            <span className="tiny-signoff">— someone who thinks you're magic ♡</span>
          </div>
        </div>
        <div className="photo-story">
          <figure className="photo-card photo-main reveal">
            <img
              src="https://images.unsplash.com/photo-1624534881842-3d46b79c318e?auto=format&fit=crop&fm=jpg&q=82&w=1400"
              alt="A sweet pink and white plush teddy bear"
              loading="lazy"
            />
            <figcaption>soft things for a soft soul ♡</figcaption>
          </figure>
          <div className="photo-aside">
            <div className="mini-note reveal"><span className="mini-sun">☼</span><p>officially prescribing you one million cuddles.</p></div>
            <figure className="photo-card photo-small reveal">
              <img
                src="https://images.unsplash.com/photo-1772374998418-3c029939ef6b?auto=format&fit=crop&fm=jpg&q=82&w=1100"
                alt="A colourful collection of adorable plush toys"
                loading="lazy"
              />
              <figcaption>the tiny happiness department</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="reasons-section">
        <div className="section-kicker reveal"><span>02</span> / little things i adore</div>
        <div className="reasons-title reveal">
          <h2>three tiny reasons<br /><em>(out of infinity)</em></h2>
          <span className="reason-doodle">♡</span>
        </div>
        <div className="reason-cards">
          <article className="reason-card card-pink reveal">
            <span className="card-number">01</span><span className="card-icon">☁</span>
            <h3>your soft heart</h3><p>The way you care, even about the tiniest things. Please never lose that.</p>
          </article>
          <article className="reason-card card-cream reveal">
            <span className="card-number">02</span><span className="card-icon">✿</span>
            <h3>your little laugh</h3><p>One laugh from you and suddenly my whole day is having a good day.</p>
          </article>
          <article className="reason-card card-lilac reveal">
            <span className="card-number">03</span><span className="card-icon">☆</span>
            <h3>simply being you</h3><p>No grand reason needed. You, exactly as you are, are more than enough.</p>
          </article>
        </div>
      </section>

      <section className="heart-section">
        <div className="heart-copy reveal">
          <div className="section-kicker"><span>03</span> / a very serious button</div>
          <h2>tap for a<br /><em>little love.</em></h2>
          <p>Every tap sends a tiny heart your way. There is no limit. Obviously.</p>
        </div>
        <div className="heart-action reveal">
          <button className="big-heart-button" type="button" onClick={() => setHeartCount((count) => count + 1)} aria-label="Send a heart">
            <Heart size={58} strokeWidth={1.35} fill="#ef91a8" />
            <span>tap me!</span>
          </button>
          <p className="heart-counter" aria-live="polite">{heartCount === 0 ? "waiting for your first heart..." : heartCount.toLocaleString() + " little " + (heartCount === 1 ? "heart" : "hearts") + " sent to you ♡"}</p>
          <span className="heart-spark spark-left">✧</span><span className="heart-spark spark-right">♡</span>
        </div>
      </section>

      <section className="letter-section" id="little-note">
        <div className="letter-decoration floaty-slow" aria-hidden="true"><TeddySticker /></div>
        <div className="letter-card reveal">
          <span className="letter-stamp">sealed with ♡</span>
          <p className="section-kicker"><span>04</span> / something just for you</p>
          <h2>a tiny<br /><em>love note.</em></h2>
          <p className="letter-hint">there's a little message tucked inside. go on, open it.</p>
          <button className="open-letter" type="button" onClick={() => setNoteOpen((open) => !open)} aria-expanded={noteOpen}>
            {noteOpen ? "fold it back up" : "open your letter"} <span>{noteOpen ? "↗" : "♡"}</span>
          </button>
          {noteOpen && (
            <div className="hidden-letter">
              <p>Hey you,</p>
              <p>I hope you remember to be gentle with yourself. I hope your days are full of little wins, your favourite songs, cozy hugs and reasons to smile.</p>
              <p>And whenever the day feels a little too much, I hope you remember there's someone cheering for you, always.</p>
              <p className="letter-love">so, so much love. ♡</p>
            </div>
          )}
        </div>
      </section>

      <section className="hug-section">
        <div className="hug-inner reveal">
          <Sparkles className="hug-sparkle" size={24} />
          <p className="section-kicker">one last thing before you go</p>
          <h2>need a hug?</h2>
          <p className="hug-message" aria-live="polite">{hugIndex < 0 ? "press the button. it's a very good hug, promise." : hugs[hugIndex % hugs.length]}</p>
          <button className="hug-button" type="button" onClick={() => setHugIndex((index) => index + 1)}>send me a hug <Heart size={15} fill="currentColor" /></button>
        </div>
        <span className="hug-cloud cloud-one">☁</span><span className="hug-cloud cloud-two">☁</span>
      </section>

      <footer className="love-footer">
        <div className="footer-teddy"><TeddySticker /></div>
        <p>that's all, my love.</p>
        <h2>you're my favourite. <span>♡</span></h2>
        <span className="footer-small">made with lots of love & a little bit of pink · 2026</span>
        <div className="photo-credits">
          photos: <a href="https://unsplash.com/photos/pink-and-white-bear-plush-toy-QXqBcIsbgiw" target="_blank" rel="noreferrer">Minha Baek</a> · <a href="https://unsplash.com/photos/a-colorful-assortment-of-cute-stuffed-toys-gGaupc9rcZ4" target="_blank" rel="noreferrer">Jason Leung</a> · Unsplash
        </div>
      </footer>
    </main>
  );
}
