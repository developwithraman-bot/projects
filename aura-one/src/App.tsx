import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import HeadphoneScene from "./HeadphoneScene";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { id: "reveal", label: "Reveal" },
  { id: "craft", label: "Craft" },
  { id: "technology", label: "Technology" },
  { id: "motion", label: "In motion" },
  { id: "gallery", label: "Details" },
  { id: "specs", label: "Specs" },
  { id: "finale", label: "Finale" }
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [videoAvailable, setVideoAvailable] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 620);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded || !mainRef.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    let lenis: Lenis | undefined;
    let lenisTick: ((time: number) => void) | undefined;

    if (!reducedMotion && !mobile) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.86,
        easing: (value: number) => 1 - Math.pow(1 - value, 5)
      });
      lenis.on("scroll", ScrollTrigger.update);
      lenisTick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(lenisTick);
      gsap.ticker.lagSmoothing(0);
    }

    const panels = gsap.utils.toArray<HTMLElement>(".chapter");
    const media = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)").matches;

    panels.forEach((panel, index) => {
      const copy = panel.querySelector<HTMLElement>(".chapter-copy");
      if (copy && !reducedMotion) {
        gsap.fromTo(copy, { y: 48, opacity: 0.25 }, {
          y: 0,
          opacity: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 78%",
            end: "top 28%",
            scrub: 0.75
          }
        });
      }

      if (media) {
        ScrollTrigger.create({
          trigger: panel,
          start: "top top",
          end: "+=105%",
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          onEnter: () => setChapter(index),
          onEnterBack: () => setChapter(index),
          onUpdate: (self) => {
            window.dispatchEvent(new CustomEvent("aura:scroll", {
              detail: {
                progress: Math.min(1, Math.max(0, self.progress * 0.14 + index / 7)),
                chapter: index,
                local: self.progress
              }
            }));
          }
        });
      } else {
        ScrollTrigger.create({
          trigger: panel,
          start: "top center",
          end: "bottom center",
          onEnter: () => setChapter(index),
          onEnterBack: () => setChapter(index),
          onUpdate: (self) => {
            window.dispatchEvent(new CustomEvent("aura:scroll", {
              detail: {
                progress: (index + self.progress) / 7,
                chapter: index,
                local: self.progress
              }
            }));
          }
        });
      }
    });

    const gallery = document.querySelector<HTMLElement>(".gallery-track");
    const galleryPanel = document.querySelector<HTMLElement>("#gallery");
    if (gallery && galleryPanel && !reducedMotion) {
      gsap.to(gallery, {
        x: () => Math.min(0, window.innerWidth * 0.72 - gallery.scrollWidth),
        ease: "expo.out",
        scrollTrigger: {
          trigger: galleryPanel,
          start: "top top",
          end: "+=105%",
          scrub: 1,
          invalidateOnRefresh: true
        }
      });
    }

    const motionPanel = document.querySelector<HTMLElement>("#motion");
    const video = videoRef.current;
    if (motionPanel && video && !reducedMotion) {
      ScrollTrigger.create({
        trigger: motionPanel,
        start: "top top",
        end: "+=105%",
        onUpdate: (self) => {
          if (Number.isFinite(video.duration) && video.duration > 0) {
            const nextTime = self.progress * Math.max(0, video.duration - 0.05);
            if (Math.abs(video.currentTime - nextTime) > 0.08) {
              video.currentTime = nextTime;
            }
          }
        }
      });
    }

    const stats = gsap.utils.toArray<HTMLElement>("[data-count]");
    stats.forEach((stat) => {
      const target = Number(stat.dataset.count || 0);
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target,
        ease: "expo.out",
        duration: 1.3,
        scrollTrigger: { trigger: stat, start: "top 82%" },
        onUpdate: () => { stat.textContent = Math.round(counter.value).toString(); }
      });
    });

    const progressTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (progressRef.current) {
          progressRef.current.style.transform = "scaleX(" + self.progress + ")";
        }
      }
    });

    const cursor = cursorRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const moveCursor = (event: PointerEvent) => {
      if (!cursor || !canHover) return;
      gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.42, ease: "expo.out" });
    };
    const pointerOver = (event: Event) => {
      const target = event.target as HTMLElement;
      cursor?.classList.toggle("is-link", !!target.closest("a, button, .gallery-card"));
    };
    if (canHover) {
      window.addEventListener("pointermove", moveCursor);
      document.addEventListener("pointerover", pointerOver);
    }

    ScrollTrigger.refresh();

    return () => {
      progressTrigger.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      if (lenisTick) gsap.ticker.remove(lenisTick);
      lenis?.destroy();
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", pointerOver);
    };
  }, [loaded]);

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <>
      <div className={"preloader" + (loaded ? " is-done" : "")} aria-hidden={loaded}>
        <div className="preloader-word">AURA<span>®</span></div>
        <div className="preloader-bottom"><span>MADE FOR THE MOMENT</span><span>001 — 007</span></div>
      </div>

      <div className="grain-overlay" aria-hidden="true" />
      <HeadphoneScene />

      <header className="site-header">
        <a className="wordmark" href="#reveal" onClick={(event) => { event.preventDefault(); jumpTo("reveal"); }}>AURA<span>®</span></a>
        <span className="header-center">OBJECTS FOR THE SENSES <i>•</i> 001</span>
        <button className="menu-link magnetic" onClick={() => jumpTo("gallery")}>EXPLORE <ArrowIcon /></button>
      </header>

      <aside className="chapter-rail" aria-label="Story chapters">
        <span className="rail-label">THE EXPERIENCE</span>
        {chapters.map((item, index) => (
          <button
            key={item.id}
            className={"rail-item" + (chapter === index ? " is-active" : "")}
            onClick={() => jumpTo(item.id)}
            aria-label={"Go to chapter " + (index + 1) + ": " + item.label}
            aria-current={chapter === index ? "step" : undefined}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <i />
          </button>
        ))}
      </aside>

      <main id="main" ref={mainRef}>
        <section className="chapter chapter-hero" id="reveal" aria-labelledby="hero-title">
          <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="chapter-copy hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A NEW FREQUENCY OF FOCUS <span>01 / 07</span></p>
            <h1 id="hero-title"><span>HEAR</span><span className="outline-word">BEYOND</span><span>THE NOISE<span className="lime-dot">.</span></span></h1>
            <p className="hero-description">A quieter kind of power. Precision sound, considered form, and space to find your own frequency.</p>
            <button className="round-link magnetic" onClick={() => jumpTo("craft")}>
              <span>DISCOVER AURA ONE</span><b>↓</b>
            </button>
          </div>
          <div className="hero-foot"><span>WIRELESS / OVER-EAR / ADAPTIVE</span><span>SCROLL TO EXPERIENCE <b>↓</b></span></div>
          <div className="hero-index" aria-hidden="true">A—01</div>
        </section>

        <section className="chapter chapter-craft" id="craft" aria-labelledby="craft-title">
          <div className="chapter-copy craft-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THE ART OF LESS <span>02 / 07</span></p>
            <h2 id="craft-title">FORM<br /><em>follows</em><br />feeling.</h2>
            <p className="body-copy">Every curve has a reason. Every surface earns its place. A balanced silhouette, sculpted from light, metal, and memory foam.</p>
            <div className="micro-spec"><span>01 — ANODISED ALUMINIUM</span><span>02 — MEMORY FOAM SEAL</span><span>03 — PRECISION HINGE</span></div>
          </div>
          <div className="craft-orbit" aria-hidden="true"><div className="orbit-ring" /><div className="orbit-cross" /><span>ENGINEERED TO DISAPPEAR</span></div>
          <div className="chapter-foot"><span>CRAFT / MATERIAL / DETAIL</span><span>COMPONENTS IN THEIR ELEMENT</span></div>
        </section>

        <section className="chapter chapter-tech" id="technology" aria-labelledby="tech-title">
          <div className="chapter-copy tech-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> INTELLIGENCE, IN AUDIBLE FORM <span>03 / 07</span></p>
            <h2 id="tech-title">Silence<br />is a <em>science.</em></h2>
            <p className="body-copy">Adaptive noise control reads your surroundings and responds in real time. So the world can wait until you're ready.</p>
            <div className="tech-readout"><span>ACTIVE NOISE CONTROL</span><b>— 42 dB</b><i>REAL-TIME ADAPTIVE RESPONSE</i></div>
          </div>
          <div className="sound-wave" aria-hidden="true">
            {Array.from({ length: 42 }, (_, index) => <i key={index} style={{ "--bar": (0.18 + Math.abs(Math.sin(index * 0.68)) * 0.82).toString() } as CSSProperties} />)}
          </div>
          <div className="chapter-foot"><span>SPATIAL AUDIO / ADAPTIVE ANC</span><span>LISTEN CLOSER</span></div>
        </section>

        <section className="chapter chapter-motion" id="motion" aria-labelledby="motion-title">
          <div className="motion-film" data-unavailable={!videoAvailable}>
            <video
              ref={videoRef}
              muted
              playsInline
              preload="metadata"
              poster="/media/aura-motion-poster.jpg"
              src="/media/aura-motion.mp4"
              onError={() => setVideoAvailable(false)}
              aria-label="AURA One lifestyle film, scrubbed by scrolling"
            />
            <div className="motion-fallback" aria-hidden="true">
              <div className="motion-horizon" />
              <div className="motion-light" />
              <span>MOVE THROUGH YOUR OWN WORLD</span>
            </div>
          </div>
          <div className="chapter-copy motion-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> YOUR WORLD, YOUR VOLUME <span>04 / 07</span></p>
            <h2 id="motion-title">Stay in<br /><em>your</em> flow.</h2>
            <p className="body-copy">From first light to last train. A considered fit and a soundstage that moves with you.</p>
          </div>
          <div className="chapter-foot"><span>BUILT FOR THE IN-BETWEEN</span><span>SCROLL TO MOVE THE FILM</span></div>
        </section>

        <section className="chapter chapter-gallery" id="gallery" aria-labelledby="gallery-title">
          <div className="gallery-heading">
            <p className="eyebrow"><span className="eyebrow-dot" /> EVERY ANGLE, CONSIDERED <span>05 / 07</span></p>
            <h2 id="gallery-title">Details make<br /><em>the difference.</em></h2>
            <p className="gallery-nudge">DRAG YOUR ATTENTION <span>→</span></p>
          </div>
          <div className="gallery-window">
            <div className="gallery-track">
              <article className="gallery-card card-one">
                <div className="card-visual"><div className="mini-cup"><span /></div><i className="card-glint" /></div>
                <div className="card-caption"><span>01 / THE SHELL</span><b>Light, held in form.</b><small>Brushed alloy / matte graphite</small></div>
              </article>
              <article className="gallery-card card-two">
                <div className="card-visual"><div className="mini-cushion"><span /></div><i className="card-glint" /></div>
                <div className="card-caption"><span>02 / THE SEAL</span><b>Comfort without compromise.</b><small>Slow-rebound memory foam</small></div>
              </article>
              <article className="gallery-card card-three">
                <div className="card-visual"><div className="mini-hinge"><span /></div><i className="card-glint" /></div>
                <div className="card-caption"><span>03 / THE HINGE</span><b>Movement, made seamless.</b><small>Precision-machined joint</small></div>
              </article>
              <article className="gallery-card card-four">
                <div className="card-visual"><div className="mini-control"><span /></div><i className="card-glint" /></div>
                <div className="card-caption"><span>04 / THE CONTROL</span><b>Intuitive by instinct.</b><small>Haptic dial / tactile response</small></div>
              </article>
            </div>
          </div>
          <div className="chapter-foot"><span>THE AURA ONE / DETAIL STUDY</span><span>04 DETAILS / 01 OBJECT</span></div>
        </section>

        <section className="chapter chapter-specs" id="specs" aria-labelledby="specs-title">
          <div className="chapter-copy specs-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THE NUMBERS, WITHOUT THE NOISE <span>06 / 07</span></p>
            <h2 id="specs-title">Quietly<br /><em>capable.</em></h2>
            <p className="body-copy">Designed around the details you feel, with the performance to make them matter.</p>
          </div>
          <div className="spec-grid">
            <div className="spec-item"><strong><span data-count="48">0</span><sup>h</sup></strong><span>BATTERY LIFE</span><small>Up to / ANC off</small></div>
            <div className="spec-item"><strong><span data-count="42">0</span><sup>dB</sup></strong><span>NOISE REDUCTION</span><small>Adaptive maximum</small></div>
            <div className="spec-item"><strong><span data-count="5">0</span><sup>min</sup></strong><span>QUICK CHARGE</span><small>4 hours playback</small></div>
            <div className="spec-item"><strong><span data-count="280">0</span><sup>g</sup></strong><span>CONSIDERED WEIGHT</span><small>Lightweight construction</small></div>
          </div>
          <div className="chapter-foot"><span>PERFORMANCE / 01</span><span>ENGINEERED FOR EVERY DAY</span></div>
        </section>

        <section className="chapter chapter-finale" id="finale" aria-labelledby="finale-title">
          <div className="finale-glow" aria-hidden="true" />
          <div className="chapter-copy finale-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> FIND YOUR FREQUENCY <span>07 / 07</span></p>
            <h2 id="finale-title">The world<br />can <em>wait.</em></h2>
            <p className="finale-description">AURA One. Made for the moments that matter — and the space between them.</p>
            <a className="final-cta magnetic" href="mailto:hello@auraone.example?subject=AURA%20One%20early%20access">
              <span>REQUEST EARLY ACCESS</span><ArrowIcon />
            </a>
          </div>
          <div className="finale-signoff"><span>AURA® / ONE</span><span>HEAR BEYOND THE NOISE</span><span>© 2026 AURA AUDIO CONCEPT</span></div>
        </section>
      </main>

      <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true"><span /></div>
    </>
  );
}