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
    copy: "copy-left copy-low"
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
    copy: "copy-right copy-high"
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
    copy: "copy-left copy-high"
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
    copy: "copy-right copy-low"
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
    const inkWash = stage.querySelector<HTMLElement>(".ink-wash");
    const glow = stage.querySelector<HTMLElement>(".museum-glow");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      layers.forEach((layer, index) => {
        layer.style.opacity = index === 0 ? "1" : "0";
        layer.style.clipPath = "inset(0 0 0 0)";
        layer.style.transform = "none";
        layer.style.filter = "none";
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
        xPercent: 0,
        yPercent: 8,
        clipPath: "circle(0% at 50% 50%)",
        filter: "blur(0px) brightness(1) saturate(1)"
      });
      gsap.set(layers[0], {
        autoAlpha: 1,
        scale: 1.055,
        yPercent: 0,
        clipPath: "circle(165% at 50% 50%)"
      });
      if (inkWash) gsap.set(inkWash, { autoAlpha: 0 });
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
        scale: 1.075,
        yPercent: -3.5,
        duration: 1
      }, 0);

      // Composition-led reveal choreography. The positions and vectors are authored per
      // painting, not randomized at runtime, so the scroll animation is perfectly reversible.
      const revealProfiles = [
        { origin: "18% 24%", driftX: -1.2, driftY: 9, radius: "172%", wash: "18% 24%" },
        { origin: "82% 28%", driftX: 1.4, driftY: 11, radius: "178%", wash: "82% 28%" },
        { origin: "34% 78%", driftX: -0.8, driftY: 8, radius: "170%", wash: "34% 78%" }
      ];

      gallery.slice(1).forEach((_, index) => {
        const chapter = index + 1;
        const at = chapter;
        const profile = revealProfiles[index % revealProfiles.length];
        const origin = profile.origin;
        const radius = profile.radius;

        // The incoming painting rises from below through a composition-specific expanding iris.
        timeline.fromTo(layers[chapter],
          {
            autoAlpha: 1,
            yPercent: profile.driftY,
            xPercent: profile.driftX,
            clipPath: `circle(0% at ${origin})`,
            scale: 1.065,
            filter: "blur(12px) brightness(.78) saturate(.82)"
          },
          {
            autoAlpha: 1,
            yPercent: 0,
            xPercent: 0,
            clipPath: `circle(${radius} at ${origin})`,
            scale: 1.015,
            filter: "blur(0px) brightness(1) saturate(1)",
            duration: 1,
            ease: "power2.inOut",
            immediateRender: false
          },
          at
        );

        // The outgoing artwork drifts upward and loses focus as the new one takes over.
        timeline.to(layers[chapter - 1], {
          autoAlpha: .34,
          yPercent: -8,
          scale: 1.095,
          filter: "blur(8px) brightness(.68) saturate(.72)",
          duration: .92,
          ease: "power2.in",
          immediateRender: false
        }, at + .04);

        if (inkWash) {
          timeline.set(inkWash, { "--wash-origin": profile.wash }, at + .14);
          timeline.fromTo(inkWash,
            { autoAlpha: 0 },
            { autoAlpha: .34, duration: .3, ease: "power2.in", immediateRender: false },
            at + .14
          );
          timeline.to(inkWash,
            { autoAlpha: 0, duration: .52, ease: "power2.out" },
            at + .48
          );
        }

        timeline.to(copies[chapter - 1], {
          autoAlpha: 0,
          y: -18,
          duration: 0.28,
          ease: "power2.in"
        }, at + 0.52);

        timeline.fromTo(copies[chapter],
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.36, ease: "power2.out" },
          at + 0.62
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
    if (event.key === "ArrowDown") {
      event.preventDefault();
      goToChapter(1);
    }
    if (event.key === "ArrowUp") {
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
          aria-label="Full-screen artwork. Scroll vertically to move through the paintings."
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

          <div className="ink-transition" aria-hidden="true">
            <div className="ink-wash" />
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
