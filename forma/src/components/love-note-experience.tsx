"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Heart, Sparkles, Mail, Gift } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const surprises = [
  "If distance had a shape, I'd fold it into a paper plane and send it straight to you.",
  "Somewhere, someone is smiling at their phone because they thought of you. (It's me.)",
  "I wish this screen had a hug button. So I made the next best thing.",
  "You are my favourite plot twist, and I'd reread our story forever.",
  "If I could teleport one thing to you, it would be me. Hug included. ♡",
];
const reasons = [
  ["your mind", "I love the way you see the world. I could listen to you talk about the tiniest things for hours."],
  ["your bookish heart", "I hope every chapter you read gives you a little more magic. I wish I could be there for the quiet reading moments too."],
  ["your laugh", "Even from miles away, it has a way of making my day feel lighter."],
  ["all of you", "Not just the easy days. Every version of you is worth showing up for."],
];

function Teddy({ hugging = false }: { hugging?: boolean }) {
  return <svg className={hugging ? "teddy-svg teddy-hugging" : "teddy-svg"} viewBox="0 0 220 220" role="img" aria-label="A little honey-coloured teddy bear">
    <ellipse cx="110" cy="204" rx="63" ry="9" fill="#9c7542" opacity=".14"/>
    <g className="teddy-arms"><ellipse cx="48" cy="133" rx="23" ry="39" fill="#bd8950" transform="rotate(25 48 133)"/><ellipse cx="172" cy="133" rx="23" ry="39" fill="#bd8950" transform="rotate(-25 172 133)"/><ellipse cx="45" cy="153" rx="14" ry="19" fill="#e9c28a"/><ellipse cx="175" cy="153" rx="14" ry="19" fill="#e9c28a"/></g>
    <circle cx="62" cy="49" r="29" fill="#a97842"/><circle cx="158" cy="49" r="29" fill="#a97842"/><circle cx="62" cy="49" r="15" fill="#e7bd82"/><circle cx="158" cy="49" r="15" fill="#e7bd82"/>
    <ellipse cx="110" cy="133" rx="67" ry="66" fill="#bd8950"/><ellipse cx="110" cy="150" rx="39" ry="34" fill="#f3d9ac"/><ellipse cx="110" cy="75" rx="53" ry="48" fill="#ca985d"/>
    <ellipse cx="91" cy="75" rx="5" ry="7" fill="#49372b"/><ellipse cx="129" cy="75" rx="5" ry="7" fill="#49372b"/><ellipse cx="110" cy="94" rx="15" ry="11" fill="#f1d6ad"/>
    <path d="M105 91 Q110 84 115 91 Q115 99 110 100 Q105 99 105 91" fill="#63452e"/><path d="M110 100 Q101 110 94 101 M110 100 Q119 110 126 101" fill="none" stroke="#63452e" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="79" cy="97" r="9" fill="#e99c91" opacity=".55"/><circle cx="141" cy="97" r="9" fill="#e99c91" opacity=".55"/><path d="M89 146 Q110 131 131 146 Q132 176 110 179 Q88 176 89 146" fill="#f8e8c9"/><path d="M110 151 C99 138 84 151 110 169 C136 151 121 138 110 151Z" fill="#e78b7d"/>
    <path d="M152 36 Q169 16 183 33 Q190 48 164 58 L152 36Z" fill="#e7a14e"/><path d="M152 36 Q135 17 123 33 Q117 48 140 58 L152 36Z" fill="#f0bd62"/><circle cx="152" cy="37" r="7" fill="#d18a3d"/>
  </svg>;
}
function Butterfly() {
  return <svg className="butterfly" viewBox="0 0 120 100" aria-hidden="true"><g className="butterfly-wings"><path d="M58 47 C28 0 2 9 13 42 C20 64 43 62 58 53Z" fill="#f6c94e" stroke="#b9862c" strokeWidth="2"/><path d="M62 47 C92 0 118 9 107 42 C100 64 77 62 62 53Z" fill="#ffe38a" stroke="#b9862c" strokeWidth="2"/><path d="M58 53 C28 48 25 77 45 82 C55 84 60 67 60 56Z" fill="#e9a95c" stroke="#b9862c" strokeWidth="2"/><path d="M62 53 C92 48 95 77 75 82 C65 84 60 67 60 56Z" fill="#f6ca71" stroke="#b9862c" strokeWidth="2"/></g><path d="M60 35 L60 73 M60 39 Q47 22 42 26 M60 39 Q73 22 78 26" fill="none" stroke="#76532d" strokeWidth="3" strokeLinecap="round"/><circle cx="60" cy="35" r="5" fill="#76532d"/></svg>;
}

export default function LoveNoteExperience() {
  const [heartCount, setHeartCount] = useState(0);
  const [hugCount, setHugCount] = useState(0);
  const [surprise, setSurprise] = useState("");
  const [letterOpen, setLetterOpen] = useState(false);
  const [reasonIndex, setReasonIndex] = useState(-1);
  const bookSection = useRef<HTMLElement>(null);
  const bookCover = useRef<HTMLDivElement>(null);
  const butterflyRef = useRef<HTMLDivElement>(null);
  const hugRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".reveal", { autoAlpha: 1, y: 0 });
        gsap.set(bookCover.current, { rotateY: -158 });
        gsap.set(butterflyRef.current, { y: -145, x: 100, rotate: 12, autoAlpha: 1 });
        return;
      }
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => gsap.fromTo(el, { autoAlpha: 0, y: 34 }, {
        autoAlpha: 1, y: 0, duration: .85, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }));
      gsap.to(".drift", { y: -14, rotate: 3, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });
      if (bookSection.current && bookCover.current && butterflyRef.current) {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: bookSection.current, start: "top top", end: "bottom bottom", scrub: 1.1 } });
        timeline.to(bookCover.current, { rotateY: -158, ease: "none" }, 0);
        timeline.to(butterflyRef.current, { y: -155, x: 120, rotate: 13, autoAlpha: 1, scale: 1.12, ease: "none" }, .52);
        timeline.to(".book-glow", { opacity: .9, scale: 1.3, ease: "none" }, .45);
      }
    });
    return () => ctx.revert();
  }, []);

  const sendHug = () => {
    setHugCount((n) => n + 1);
    if (hugRef.current) gsap.fromTo(hugRef.current, { scale: .88, rotate: -5 }, { scale: 1.08, rotate: 3, duration: .28, yoyo: true, repeat: 1, ease: "back.out(2)" });
    gsap.fromTo(".hug-burst", { scale: .2, autoAlpha: 0 }, { scale: 1.5, autoAlpha: 1, duration: .65, ease: "back.out(2)", stagger: .06 });
  };

  return <main className="love-page">
    <div className="top-sparkle">✦ &nbsp; a little sunshine, sent across the miles &nbsp; ✦</div>
    <header className="love-nav"><a className="love-mark" href="#top">dear you<span>♡</span></a><a className="nav-pill" href="#surprise">your tiny surprise <Gift size={13}/></a></header>
    <section className="love-hero" id="top">
      <span className="hero-scribble hero-sun">☼</span><span className="hero-scribble hero-star">✧</span>
      <div className="hero-copy reveal"><p className="eyebrow-love"><span/> a little story for my favourite person <span/></p><h1>miles apart,<br/><em>close at</em><br/>heart.</h1><p className="hero-subtitle">If I could close this distance with one step, I'd already be there. Until then, here's a little piece of my heart for you.</p><a className="scroll-love" href="#missing-you">come a little closer <ArrowDown size={15}/></a></div>
      <div className="hero-teddy drift"><Teddy/><span className="sticker-caption">a hug, for now ♡</span></div><div className="hero-note">same sky<br/>different places<br/><b>one us.</b></div>
    </section>
    <section className="missing-section" id="missing-you">
      <div className="section-kicker reveal"><span>01</span> / the part i wish was different</div>
      <div className="missing-grid"><div className="reveal"><h2>i miss you<br/><em>in the little things.</em></h2></div><div className="missing-copy reveal"><p className="handwritten">more than these words can hold.</p><p>I miss the hugs that last a little too long. The random conversations. Sitting next to you doing absolutely nothing. The tiny everyday moments that become my favourite memories just because you're in them.</p><p>Some days the miles feel loud. But even on those days, you're still my favourite thought.</p><span className="tiny-signoff">until i can hold your hand again, ♡</span></div></div>
      <div className="distance-line reveal"><span>me</span><i>♡ · · · · · · · · · · · · ♡</i><span>you</span><small>too far for a hug. never too far from my heart.</small></div>
    </section>
    <section className="book-section" ref={bookSection}>
      <div className="book-sticky"><div className="book-intro reveal"><p className="section-kicker"><span>02</span> / a story with my favourite person</p><h2>if i could, i'd<br/><em>write us into</em><br/>every chapter.</h2><p>Keep scrolling to open a little book. I tucked something inside for you.</p></div>
        <div className="book-stage"><div className="book-glow"/><div className="book" aria-label="A golden storybook opening to reveal a butterfly and love notes">
          <div className="book-pages"><div className="book-page page-left"><span className="page-number">♡ 07</span><p className="page-script">the best part<br/>of every story<br/>is you.</p><span className="page-flower">✿</span></div><div className="book-page page-right"><span className="page-number">08 ♡</span><div className="butterfly-wrap" ref={butterflyRef}><Butterfly/></div><p className="page-message">somewhere between<br/>hello and forever,<br/><b>you became home.</b></p></div></div>
          <div className="book-cover" ref={bookCover}><span className="cover-corner">✦</span><span className="cover-title">our little<br/><em>infinite</em><br/>story</span><span className="cover-rule">──────── ♡ ────────</span><span className="cover-author">written with love, by me</span><span className="cover-corner cover-bottom">✿</span></div><div className="book-spine"/>
        </div><p className="book-caption">keep scrolling to turn the page <span>↓</span></p></div>
      </div>
    </section>
    <section className="reasons-section"><div className="section-kicker reveal"><span>03</span> / things i keep falling for</div><div className="reasons-title reveal"><h2>my favourite<br/><em>little details.</em></h2><span>tap a page ♡</span></div>
      <div className="reason-grid">{reasons.map(([title, copy], i) => <button className={"reason-card " + (reasonIndex === i ? "reason-active" : "")} key={title} onClick={() => setReasonIndex(reasonIndex === i ? -1 : i)} aria-expanded={reasonIndex === i}><span className="card-number">0{i+1}</span><span className="card-icon">{["☁","✿","☼","♡"][i]}</span><strong>{title}</strong><span className="reason-copy">{reasonIndex === i ? copy : "there's a little note here. tap to read it."}</span><span className="reason-more">{reasonIndex === i ? "close note ↑" : "read my note ↗"}</span></button>)}</div>
    </section>
    <section className="heart-section"><div className="heart-copy reveal"><div className="section-kicker"><span>04</span> / a little something you can keep</div><h2>one tap,<br/><em>one heart.</em></h2><p>Every time you tap, imagine me sending you a tiny reminder that I love you. As many as you need.</p></div><div className="heart-action reveal"><button className="big-heart-button" type="button" onClick={() => setHeartCount((n) => n+1)} aria-label="Send a heart"><Heart size={58} strokeWidth={1.35} fill="#eaa0a0"/><span>send love</span></button><p className="heart-counter" aria-live="polite">{heartCount === 0 ? "your heart button is waiting ♡" : heartCount.toLocaleString() + " little hearts, all for you ♡"}</p><span className="heart-spark spark-left">✧</span><span className="heart-spark spark-right">♡</span></div></section>
    <section className="surprise-section" id="surprise"><div className="surprise-card reveal"><span className="surprise-icon"><Sparkles size={25}/></span><p className="section-kicker">05 / a pocket-sized surprise</p><h2>a little note<br/><em>from my heart.</em></h2><p className="surprise-copy">{surprise || "There's a tiny surprise waiting. Press the button whenever you need a smile."}</p><button className="sun-button" onClick={() => setSurprise(surprises[Math.floor(Math.random()*surprises.length)])}>open a surprise <Sparkles size={15}/></button><span className="surprise-sun">☼</span></div></section>
    <section className="letter-section"><div className="letter-card reveal"><span className="letter-stamp">sealed with sunshine</span><p className="section-kicker"><span>06</span> / read whenever you miss me</p><h2>one more<br/><em>thing, love.</em></h2><p className="letter-hint">A little letter for the days when the distance feels extra long.</p><button className="open-letter" onClick={() => setLetterOpen((open) => !open)} aria-expanded={letterOpen}>{letterOpen ? "fold my letter" : "open my letter"} <Mail size={15}/></button>
      {letterOpen && <div className="hidden-letter"><p>Hey, my favourite human,</p><p>I know I can't be right there beside you right now. I can't steal a hug, hold your hand, or sit with you while you read your favourite book. And I miss all of that more than I can explain.</p><p>But distance doesn't make you any less present in my day. You're in the songs I hear, the things I wish I could show you, and every little moment I save to tell you later.</p><p>Until the next hello, please remember: you are loved, you are missed, and you are worth every mile between us.</p><p className="letter-love">all my love, always. ♡</p></div>}
    </div></section>
    <section className="hug-section"><div className="hug-inner reveal"><Sparkles className="hug-sparkle" size={24}/><p className="section-kicker">07 / the hug i've been saving for you</p><h2>come here, you.</h2><p className="hug-message" aria-live="polite">{hugCount === 0 ? "I can't reach through the screen, but I can send the biggest virtual squeeze." : hugCount === 1 ? "squeeze! imagine my arms around you. stay here a little longer. ♡" : hugCount + " hugs sent. none of them are as good as the real one I'm saving for you."}</p><div className="hug-bear-wrap" ref={hugRef}><Teddy hugging/><span className="hug-burst burst-one">♡</span><span className="hug-burst burst-two">✦</span><span className="hug-burst burst-three">♡</span></div><button className="hug-button" onClick={sendHug}>squeeze for a hug <Heart size={15} fill="currentColor"/></button></div></section>
    <footer className="love-footer"><div className="footer-teddy drift"><Teddy/></div><p>until i see you again...</p><h2>you're my favourite place. <span>♡</span></h2><span className="footer-small">same moon · same stars · one very loved girl</span><div className="made-by">made with love by <b>raman</b> <span>♡</span></div></footer>
  </main>;
}
