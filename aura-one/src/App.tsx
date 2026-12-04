import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  {
    id: "creation",
    nav: "Creation",
    title: <>THE FIRST<br /><em>BREATH.</em></>,
    artworkTitle: "The Creation of Adam",
    story: "At the beginning, there was only silence. Then a hand reached across the infinite, and the world became possible.",
    artist: "Michelangelo",
    date: "c. 1511",
    medium: "Fresco",
    location: "Sistine Chapel · Vatican City",
    context: "Michelangelo turns the instant of creation into a held breath: two hands, almost touching, carrying all the tension of a beginning.",
    lookFor: "Notice the small interval between the fingertips. The space itself becomes the centre of the composition.",
    source: "https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Creaci%C3%B3n_de_Ad%C3%A1n.jpg/1280px-Creaci%C3%B3n_de_Ad%C3%A1n.jpg",
    copy: "copy-left"
  },
  {
    id: "galatea",
    nav: "Galatea",
    title: <>THE SEA<br /><em>REMEMBERS.</em></>,
    artworkTitle: "The Triumph of Galatea",
    story: "A goddess rides the pulse of the ocean. Around her, the sea gathers its creatures and carries a story older than memory.",
    artist: "Raphael",
    date: "1511–12",
    medium: "Fresco",
    location: "Villa Farnesina · Rome",
    context: "Raphael transforms a classical sea myth into a composition of movement and balance, holding a sense of impossible calm inside the surrounding motion.",
    lookFor: "Follow the rhythm of the surrounding figures. Their movement directs the eye back toward Galatea.",
    source: "https://commons.wikimedia.org/wiki/File:Raphael%27s_Triumph_of_Galatea_01.jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=1600",
    copy: "copy-right"
  },
  {
    id: "daphne",
    nav: "Daphne",
    title: <>BECOMING<br /><em>WILD.</em></>,
    artworkTitle: "Apollo and Daphne",
    story: "When escape becomes transformation, a mortal body turns to laurel. Even the gods must learn that beauty cannot be possessed.",
    artist: "Nicolas Poussin",
    date: "c. 1627",
    medium: "Oil on canvas",
    location: "A story from Ovid's Metamorphoses",
    context: "Ovid's story catches a moment of change: pursuit gives way to transformation, and a human form becomes a laurel tree.",
    lookFor: "Look closely at Daphne's hands and hair as they become branches and leaves.",
    source: "https://commons.wikimedia.org/wiki/File:Poussin_Apollo_and_Daphne.jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Poussin_Apollo_and_Daphne.jpg?width=1600",
    copy: "copy-left"
  },
  {
    id: "venus",
    nav: "Venus",
    title: <>BORN<br /><em>OF FOAM.</em></>,
    artworkTitle: "The Birth of Venus",
    story: "From the living water, Venus rises into the light. A myth of beauty, renewal and the strange power of beginnings.",
    artist: "Sandro Botticelli",
    date: "c. 1485",
    medium: "Tempera on canvas",
    location: "Uffizi Gallery · Florence",
    context: "Venus arrives on shore as Zephyrus and Aura carry her across the water — an image of arrival, renewal and ideal beauty.",
    lookFor: "Follow the wind across the water toward Venus, then trace the shoreline that welcomes her.",
    source: "https://commons.wikimedia.org/wiki/File:Botticelli_Venus.jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=1600",
    copy: "copy-right"
  }
];

export default function App() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const activeArtwork = gallery[activeIndex];
  const nextArtwork = gallery[(activeIndex + 1) % gallery.length];

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const layers = gsap.utils.toArray<HTMLElement>(".art-layer", stage);
    const copies = gsap.utils.toArray<HTMLElement>(".chapter-copy", stage);
    const liquidLens = stage.querySelector<HTMLElement>(".liquid-lens");
    const liquidRefraction = stage.querySelector<HTMLElement>(".liquid-refraction");
    const liquidDisplacement = stage.querySelector<SVGFEDisplacementMapElement>("#liquid-displacement");
    const grain = stage.querySelector<HTMLElement>(".gallery-grain");
    const glow = stage.querySelector<HTMLElement>(".museum-glow");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      layers.forEach((layer, index) => {
        layer.style.opacity = index === 0 ? "1" : "0";
        layer.style.transform = "translate3d(0,0,0)";
      });
      copies.forEach((copy, index) => {
        copy.style.opacity = index === 0 ? "1" : "0";
      });
      return;
    }

    const context = gsap.context(() => {
      gsap.set(layers, {
        autoAlpha: 0,
        scale: 1.045,
        yPercent: 13,
        xPercent: 0,
        filter: "blur(0px) brightness(1) saturate(1)"
      });
      gsap.set(layers[0], {
        autoAlpha: 1,
        scale: 1.08,
        yPercent: 0
      });
      if (liquidLens) gsap.set(liquidLens, { autoAlpha: 0, scale: .55, rotation: 0 });
      if (liquidRefraction) gsap.set(liquidRefraction, { autoAlpha: 0 });
      if (liquidDisplacement) liquidDisplacement.setAttribute("scale", "0");
      if (grain) gsap.set(grain, { opacity: .115 });
      gsap.set(copies, { autoAlpha: 0, y: 22 });
      gsap.set(copies[0], { autoAlpha: 1, y: 0 });

      const setProgress = (progress: number) => {
        const active = Math.max(
          0,
          Math.min(gallery.length - 1, Math.floor(progress * gallery.length - 0.5))
        );
        stage.style.setProperty("--journey-progress", String(progress));
        stage.style.setProperty("--active-chapter", String(active));
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
        if (indexRef.current) indexRef.current.textContent = String(active + 1).padStart(2, "0");
        if (active !== activeIndexRef.current) {
          activeIndexRef.current = active;
          setActiveIndex(active);
        }
      };

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight * gallery.length}`,
          scrub: 1.05,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress)
        }
      });

      timeline.to(layers[0], {
        scale: 1.13,
        yPercent: -1.5,
        duration: 1
      }, 0);

      const liquidPaths = [
        { originX: 17, originY: 76, driftX: 43, driftY: -28, strength: 24, rotation: -18 },
        { originX: 84, originY: 22, driftX: -38, driftY: 44, strength: 28, rotation: 16 },
        { originX: 54, originY: 91, driftX: 18, driftY: -50, strength: 22, rotation: -9 }
      ];
      const isMobile = window.matchMedia("(max-width: 760px)").matches;

      gallery.slice(1).forEach((_, index) => {
        const chapter = index + 1;
        const at = chapter;
        const path = liquidPaths[index];

        timeline.fromTo(layers[chapter],
          {
            autoAlpha: 1,
            yPercent: 16,
            scale: 1.055,
            filter: "url(#liquid-fresco) blur(12px) brightness(.74) saturate(.78)"
          },
          {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1.012,
            filter: "url(#liquid-fresco) blur(0px) brightness(1) saturate(1)",
            duration: 1,
            ease: "power2.inOut",
            immediateRender: false
          },
          at
        );

        timeline.to(layers[chapter - 1], {
          autoAlpha: 0,
          yPercent: -13,
          scale: 1.075,
          filter: "blur(7px) brightness(.62) saturate(.72)",
          duration: .92,
          ease: "power2.in",
          immediateRender: false
        }, at + .04);

        if (liquidLens) {
          timeline.fromTo(liquidLens,
            {
              autoAlpha: 0,
              left: path.originX + "%",
              top: path.originY + "%",
              xPercent: -50,
              yPercent: -50,
              scale: .52,
              rotation: path.rotation
            },
            {
              autoAlpha: .72,
              left: (path.originX + path.driftX) + "%",
              top: (path.originY + path.driftY) + "%",
              scale: 2.15,
              rotation: path.rotation + 24,
              duration: .92,
              ease: "power2.out",
              immediateRender: false
            },
            at + .08
          );
          timeline.to(liquidLens, {
            autoAlpha: 0,
            scale: 2.42,
            duration: .24,
            ease: "power1.out"
          }, at + .82);
        }

        if (liquidDisplacement) {
          timeline.fromTo(liquidDisplacement,
            { attr: { scale: path.strength * (isMobile ? .45 : 1) } },
            { attr: { scale: 0 }, duration: .92, ease: "power2.out", immediateRender: false },
            at + .02
          );
        }

        if (liquidRefraction) {
          timeline.fromTo(liquidRefraction,
            { autoAlpha: 0, opacity: 0 },
            { autoAlpha: .36, opacity: .36, duration: .36, ease: "power1.in", immediateRender: false },
            at + .2
          );
          timeline.to(liquidRefraction, {
            autoAlpha: 0,
            opacity: 0,
            duration: .5,
            ease: "power2.out"
          }, at + .56);
        }

        if (grain) {
          timeline.fromTo(grain,
            { opacity: .115 },
            { opacity: .22, duration: .32, ease: "power1.in", immediateRender: false },
            at + .14
          );
          timeline.to(grain, { opacity: .115, duration: .5 }, at + .5);
        }

        timeline.to(copies[chapter - 1], {
          autoAlpha: 0,
          y: -16,
          duration: 0.28,
          ease: "power2.in"
        }, at + 0.52);

        timeline.fromTo(copies[chapter],
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
          at + 0.62
        );

        const nextCopyParts = copies[chapter].querySelectorAll<HTMLElement>(
          ".chapter-index, .chapter-kicker, h1, p"
        );
        timeline.fromTo(nextCopyParts,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: .26, stagger: .065, ease: "power2.out" },
          at + .66
        );
      });

      setProgress(0);
    }, stage);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      stage.style.setProperty("--pointer-x", `${event.clientX}px`);
      stage.style.setProperty("--pointer-y", `${event.clientY}px`);
      if (glow) {
        gsap.to(glow, {
          x: x * 34,
          y: y * 25,
          duration: 1.2,
          ease: "power3.out",
          overwrite: true
        });
      }
    };

    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setNotesOpen(false);
    };
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("keydown", onEscape);
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    requestAnimationFrame(refresh);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onEscape);
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  const goToChapterIndex = (index: number) => {
    const root = rootRef.current;
    if (!root) return;
    const next = Math.max(0, Math.min(gallery.length - 1, index));
    const range = root.offsetHeight - window.innerHeight;
    const target = window.scrollY + root.getBoundingClientRect().top +
      ((next + 0.5) / gallery.length) * range;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const goToChapter = (direction: -1 | 1) => {
    goToChapterIndex(activeIndexRef.current + direction);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    if (event.key === "ArrowDown" || event.key === "PageDown") {
      event.preventDefault();
      goToChapter(1);
    }
    if (event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      goToChapter(-1);
    }
  };

  return (
    <main id="top" className="mythos">
      <header className="museum-header">
        <a className="museum-brand" href="#top" aria-label="MYTHOS — back to the beginning">
          <svg className="brand-symbol" viewBox="0 0 42 42" aria-hidden="true">
            <path d="M5 34V8l16 18L37 8v26M5 8h7l9 11L30 8h7" />
            <path d="M3 38h36" />
          </svg>
          <span className="brand-word">MYTHOS</span>
        </a>
        <div className="museum-progress" aria-label={`Chapter ${activeIndex + 1} of ${gallery.length}`}>
          <span ref={indexRef}>01</span>
          <i><b ref={progressRef} /></i>
          <span>0{gallery.length}</span>
        </div>
        <button
          type="button"
          className="notes-toggle"
          aria-expanded={notesOpen}
          aria-controls="artwork-notes"
          onClick={() => setNotesOpen((open) => !open)}
        >
          <span className="notes-toggle-icon" aria-hidden="true">i</span>
          <span>ARTWORK NOTES</span>
        </button>
      </header>

      <section
        className="gallery-scroll"
        ref={rootRef}
        aria-label="An immersive journey through classical mythology"
      >
        <div
          className="gallery-stage"
          ref={stageRef}
          tabIndex={0}
          aria-label="Full-screen artwork. Scroll vertically to descend through the paintings."
          onKeyDown={onKeyDown}
        >
          <div className="artwork-stack" aria-hidden="true">
            {gallery.map((scene, index) => (
              <div className={`art-layer art-layer-${scene.id}`} key={scene.id}>
                <img
                  src={scene.image}
                  alt=""
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding="async"
                  draggable="false"
                />
              </div>
            ))}
          </div>

          <svg className="liquid-filter-defs" aria-hidden="true" focusable="false">
            <defs>
              <filter id="liquid-fresco" x="-8%" y="-8%" width="116%" height="116%">
                <feTurbulence type="fractalNoise" baseFrequency="0.009 0.016" numOctaves="2" seed="8" result="frescoNoise" />
                <feDisplacementMap
                  id="liquid-displacement"
                  in="SourceGraphic"
                  in2="frescoNoise"
                  scale="0"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>
          <div className="liquid-transition" aria-hidden="true">
            <div className="liquid-refraction" />
            <div className="liquid-lens" />
          </div>
          <div className="museum-glow" aria-hidden="true" />
          <div className="gallery-vignette" aria-hidden="true" />
          <div className="gallery-grain" aria-hidden="true" />
          <div className="celestial-geometry" aria-hidden="true">
            <span className="geometry-orbit geometry-orbit-one" />
            <span className="geometry-orbit geometry-orbit-two" />
            <span className="geometry-crosshair" />
            <span className="geometry-tick geometry-tick-one" />
            <span className="geometry-tick geometry-tick-two" />
          </div>
          <div className="frame-etching" aria-hidden="true">
            <span /><span /><span /><span />
          </div>

          <div className="chapter-copy-stack" aria-live="polite">
            {gallery.map((scene, index) => (
              <article
                className={`chapter-copy ${scene.copy}`}
                key={scene.id}
                aria-hidden={activeIndex !== index}
              >
                <span className="chapter-index">MYTHOS <i>—</i> 0{index + 1} / 0{gallery.length}</span>
                <span className="chapter-kicker">{scene.artist} <i>{scene.date}</i></span>
                <h1>{scene.title}</h1>
                <p>{scene.story}</p>
              </article>
            ))}
          </div>

          <div className="journey-dock" aria-label="Collection navigation and artwork details">
            <div className="journey-dock-progress" aria-hidden="true">
              <span className="journey-dock-progress-fill" />
              <i className="journey-dock-progress-marker" />
            </div>

            <div className="dock-current">
              <span className="dock-eyebrow">CURRENT FOLIO <i>·</i> 0{activeIndex + 1} / 0{gallery.length}</span>
              <strong key={activeArtwork.id} className="dock-current-title">{activeArtwork.artworkTitle}</strong>
              <span className="dock-current-meta">{activeArtwork.artist} <i>·</i> {activeArtwork.date} <i>·</i> {activeArtwork.medium}</span>
            </div>

            <nav className="chapter-nav" aria-label="Jump to a myth">
              {gallery.map((scene, index) => (
                <button
                  key={scene.id}
                  type="button"
                  className={`chapter-nav-item${activeIndex === index ? " is-active" : activeIndex > index ? " is-complete" : ""}`}
                  aria-current={activeIndex === index ? "step" : undefined}
                  aria-label={`Go to ${scene.artworkTitle}`}
                  onClick={() => goToChapterIndex(index)}
                >
                  <span className="chapter-nav-number">0{index + 1}</span>
                  <span className="chapter-nav-copy">
                    <strong className="chapter-nav-name">{scene.nav}</strong>
                    <small>{scene.artist}</small>
                  </span>
                  <span className="chapter-nav-rule"><i /></span>
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="dock-next"
              onClick={() => goToChapterIndex(activeIndex === gallery.length - 1 ? 0 : activeIndex + 1)}
              aria-label={activeIndex === gallery.length - 1 ? "Return to the first artwork" : `Continue to ${nextArtwork.artworkTitle}`}
            >
              <span className="dock-next-label">{activeIndex === gallery.length - 1 ? "REPLAY JOURNEY" : "NEXT WORK"}</span>
              <strong>{nextArtwork.artworkTitle}</strong>
              <small>{nextArtwork.artist}</small>
              <i aria-hidden="true">{activeIndex === gallery.length - 1 ? "↻" : "↗"}</i>
            </button>
          </div>

          <button
            type="button"
            className={notesOpen ? "notes-scrim is-visible" : "notes-scrim"}
            aria-label="Close artwork notes"
            aria-hidden={!notesOpen}
            tabIndex={notesOpen ? 0 : -1}
            disabled={!notesOpen}
            onClick={() => setNotesOpen(false)}
          />

          <aside
            id="artwork-notes"
            className={notesOpen ? "artwork-notes is-open" : "artwork-notes"}
            aria-hidden={!notesOpen}
            inert={!notesOpen}
          >
            <div className="notes-panel-top">
              <span className="notes-overline">THE MYTHOS ARCHIVE <i>·</i> 0{activeIndex + 1}</span>
              <button type="button" className="notes-close" aria-label="Close artwork notes" onClick={() => setNotesOpen(false)}>×</button>
            </div>
            <span className="notes-category">ARTWORK NOTES</span>
            <h2>{activeArtwork.artworkTitle}</h2>
            <dl className="artwork-meta">
              <div><dt>ARTIST</dt><dd>{activeArtwork.artist}</dd></div>
              <div><dt>DATE</dt><dd>{activeArtwork.date}</dd></div>
              <div><dt>MEDIUM</dt><dd>{activeArtwork.medium}</dd></div>
              <div><dt>SETTING</dt><dd>{activeArtwork.location}</dd></div>
            </dl>
            <p className="notes-context">{activeArtwork.context}</p>
            <div className="look-closer">
              <span>LOOK CLOSER</span>
              <p>{activeArtwork.lookFor}</p>
            </div>
            <a className="artwork-source" href={activeArtwork.source} target="_blank" rel="noreferrer">
              VIEW ARTWORK RECORD <span aria-hidden="true">↗</span>
            </a>
            <p className="notes-footnote">The artwork remains in view. Close these notes to return to the uninterrupted canvas.</p>
          </aside>
        </div>
      </section>

      <footer className="museum-outro">
        <div className="outro-kicker">THE MYTHOS COLLECTION</div>
        <h2>THE STORIES<br /><em>NEVER END.</em></h2>
        <p>Four visions. Four worlds. One continuous journey through the imagination.</p>
        <a className="revisit-link" href="#top">REVISIT THE JOURNEY <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  );
}
