"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { FormEvent, useCallback, useLayoutEffect, useRef, useState } from "react";
import type * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ProductScene = dynamic(() => import("@/components/product-scene"), { ssr: false });

const chapters = [
  { number: "01 / FORM", title: "Made to\nbe noticed.", copy: "A considered silhouette. Balanced proportions. A quiet object with a presence that does not need to shout.", side: "left" },
  { number: "02 / MATERIAL", title: "The beauty\nis in the detail.", copy: "Soft reflections, tactile surfaces and a finish designed to reward a closer look.", side: "right" },
  { number: "03 / CHARACTER", title: "A signature\nof its own.", copy: "A distinctive shape and a warm, understated palette make the everyday feel intentional.", side: "left" },
  { number: "04 / FINISH", title: "Nothing\nleft to add.", copy: "Every element earns its place. The result is simple, complete and unmistakably considered.", side: "right" },
];

export default function ProductExperience() {
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<THREE.Group | null>(null);
  const [tone, setTone] = useState("#c7b59b");
  const [modelReady, setModelReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const onModelReady = useCallback((object: THREE.Group) => {
    productRef.current = object;
    setModelReady(true);
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const story = storyRef.current;
    const stage = stageRef.current;
    const model = productRef.current;
    if (!story || !stage || !model) return;

    const baseScale = model.scale.x;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.set(".story-copy", { autoAlpha: 0, y: 18 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.85,
            pin: stage,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(".stage-hero", { autoAlpha: 0, y: -18, duration: 0.22 }, 0.48);
        tl.to(model.rotation, { y: Math.PI * 2.05, x: 0.08, ease: "none", duration: 4 }, 0);
        tl.to(model.position, { y: 0.12, ease: "none", duration: 1 }, 0);
        tl.to(model.position, { y: -0.08, ease: "none", duration: 1 }, 1);
        tl.to(model.scale, { x: baseScale * 1.08, y: baseScale * 1.08, z: baseScale * 1.08, ease: "none", duration: 1 }, 2);
        tl.to(model.scale, { x: baseScale * 0.94, y: baseScale * 0.94, z: baseScale * 0.94, ease: "none", duration: 1 }, 3);

        chapters.forEach((_, index) => {
          const start = 0.72 + index * 0.78;
          tl.to(`.story-copy[data-index="${index}"]`, { autoAlpha: 1, y: 0, duration: 0.2 }, start);
          tl.to(`.story-copy[data-index="${index}"]`, { autoAlpha: 0, y: -14, duration: 0.16 }, start + 0.62);
        });
      }, story);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [modelReady]);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus("");
    const formElement = event.currentTarget;
    const payload = Object.fromEntries(new FormData(formElement).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry.");
      setStatus("Thank you. Your enquiry has been received.");
      formElement.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Forma home">FORMA<span style={{ color: "#a28d70" }}>.</span></a>
        <span className="header-note">Independent objects / 2026 collection</span>
        <a className="header-link" href="#enquire">Enquire <ArrowUpRight size={13} /></a>
      </header>

      <section className="story" ref={storyRef} aria-label="Product story">
        <div className="story-stage" ref={stageRef}>
          <div className="stage-topline"><span>FORMA / OBJECT 001</span><span>01 — 04 / THE DETAILS</span></div>
          <ProductScene onReady={onModelReady} tone={tone} />
          <div className="hero-copy stage-hero">
            <div className="eyebrow">A study in considered design</div>
            <h1>Less, but <span>better.</span></h1>
            <div className="hero-bottom">
              <p>An everyday essential, reimagined through proportion, material and the details you notice over time.</p>
              <div className="scroll-cue"><i /> Scroll to discover <ArrowDownRight size={14} /></div>
            </div>
          </div>
          {chapters.map((chapter, index) => (
            <article className={`story-copy ${chapter.side}`} data-index={index} key={chapter.number}>
              <div className="story-index">{chapter.number}</div>
              <h2>{chapter.title.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h2>
              <p>{chapter.copy}</p>
            </article>
          ))}
          <div className="stage-bottomline"><span>Designed for the everyday</span><span>Scroll / rotate / discover</span></div>
        </div>
      </section>

      <section className="interlude">
        <div>
          <div className="eyebrow">The object, up close</div>
          <h2>Thoughtful by design. Timeless by nature.</h2>
        </div>
        <p>Good design is not about adding more. It is about knowing what to leave out. A clear form, honest materials and details that feel right in the hand.</p>
      </section>

      <section className="details" aria-label="Product details">
        <div className="eyebrow" style={{ marginBottom: 30 }}>Object specifications</div>
        <div className="detail-row"><span>01 / Silhouette</span><strong>Balanced, sculptural form</strong><span>Designed to feel familiar, never ordinary.</span></div>
        <div className="detail-row"><span>02 / Finish</span><strong>Soft-touch satin</strong><span>Subtle reflections with a tactile finish.</span></div>
        <div className="detail-row"><span>03 / Palette</span><strong>Quiet, considered tones</strong><span>Choose the finish that feels like yours.</span></div>
        <div className="detail-row">
          <span>04 / Select finish</span>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {[[ "#c7b59b", "Sand" ], [ "#8c9691", "Sage" ], [ "#b4b2ad", "Stone" ]].map(([color, label]) => (
              <button key={color} type="button" onClick={() => setTone(color)} aria-label={`Select ${label} finish`} aria-pressed={tone === color}
                style={{ width: 24, height: 24, borderRadius: "50%", border: tone === color ? "2px solid #171715" : "1px solid #c9c9c1", background: color, cursor: "pointer", boxShadow: tone === color ? "0 0 0 3px #f7f7f4, 0 0 0 4px #171715" : "none" }} />
            ))}
          </div>
          <span>Live colour selection</span>
        </div>
      </section>

      <section className="enquiry" id="enquire">
        <div>
          <div className="eyebrow">Start a conversation</div>
          <h2>Make it yours.</h2>
          <p className="enquiry-intro">For product questions, custom orders or a closer look at the collection, leave a note and we’ll be in touch.</p>
        </div>
        <form className="enquiry-form" onSubmit={submitEnquiry}>
          <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required minLength={2} placeholder="Name" /></div>
          <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div>
          <div className="field"><label htmlFor="message">What are you looking for?</label><textarea id="message" name="message" required minLength={10} placeholder="Tell us a little about it..." /></div>
          <button className="submit-button" type="submit" disabled={sending}>{sending ? "Sending..." : "Send enquiry"} <ArrowUpRight size={14} /></button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </section>

      <footer className="site-footer"><span>FORMA® / OBJECT 001</span><span>Considered in every detail</span><span>© 2026</span></footer>
    </main>
  );
}
