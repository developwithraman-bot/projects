import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  {
    id: "creation", nav: "Creation", title: <>THE FIRST<br /><em>BREATH.</em></>,
    artworkTitle: "The Creation of Adam",
    story: "At the beginning, there was only silence. Then a hand reached across the infinite, and the world became possible.",
    artist: "Michelangelo", date: "c. 1511", medium: "Fresco",
    location: "Sistine Chapel · Vatican City",
    context: "Michelangelo turns the instant of creation into a held breath: two hands, almost touching, carrying all the tension of a beginning.",
    lookFor: "Notice the small interval between the fingertips. The space itself becomes the centre of the composition.",
    source: "https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Creaci%C3%B3n_de_Ad%C3%A1n.jpg/1280px-Creaci%C3%B3n_de_Ad%C3%A1n.jpg",
    position: "center 44%", copy: "scene-copy-left scene-copy-low", motion: "wipe-up"
  },
  {
    id: "galatea", nav: "Galatea", title: <>THE SEA<br /><em>REMEMBERS.</em></>,
    artworkTitle: "The Triumph of Galatea",
    story: "A goddess rides the pulse of the ocean. Around her, the sea gathers its creatures and carries a story older than memory.",
    artist: "Raphael", date: "1511–12", medium: "Fresco",
    location: "Villa Farnesina · Rome",
    context: "Raphael transforms a classical sea myth into a composition of movement and balance, holding a sense of impossible calm inside the surrounding motion.",
    lookFor: "Follow the rhythm of the surrounding figures. Their movement directs the eye back toward Galatea.",
    source: "https://commons.wikimedia.org/wiki/File:Raphael%27s_Triumph_of_Galatea_01.jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=1600",
    position: "center 44%", copy: "scene-copy-right scene-copy-high", motion: "wipe-diagonal"
  },
  {
    id: "daphne", nav: "Daphne", title: <>BECOMING<br /><em>WILD.</em></>,
    artworkTitle: "Apollo and Daphne",
    story: "When escape becomes transformation, a mortal body turns to laurel. Even the gods must learn that beauty cannot be possessed.",
    artist: "Nicolas Poussin", date: "c. 1627", medium: "Oil on canvas",
    location: "A story from Ovid's Metamorphoses",
    context: "Ovid's story catches a moment of change: pursuit gives way to transformation, and a human form becomes a laurel tree.",
    lookFor: "Look closely at Daphne's hands and hair as they become branches and leaves.",
    source: "https://commons.wikimedia.org/wiki/File:Poussin_Apollo_and_Daphne.jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Poussin_Apollo_and_Daphne.jpg?width=1600",
    position: "center 46%", copy: "scene-copy-left scene-copy-high", motion: "wipe-side"
  },
  {
    id: "venus", nav: "Venus", title: <>BORN<br /><em>OF FOAM.</em></>,
    artworkTitle: "The Birth of Venus",
    story: "From the living water, Venus rises into the light. A myth of beauty, renewal and the strange power of beginnings.",
    artist: "Sandro Botticelli", date: "c. 1485", medium: "Tempera on canvas",
    location: "Uffizi Gallery · Florence",
    context: "Venus arrives on shore as Zephyrus and Aura carry her across the water — an image of arrival, renewal and ideal beauty.",
    lookFor: "Follow the wind across the water toward Venus, then trace the shoreline that welcomes her.",
    source: "https://commons.wikimedia.org/wiki/File:Botticelli_Venus.jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=1600",
    position: "center 42%", copy: "scene-copy-right scene-copy-low", motion: "wipe-diagonal-reverse"
  }
];

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<(HTMLElement | null)[]>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const activeArtwork = gallery[activeIndex];
  const nextArtwork = gallery[(activeIndex + 1) % gallery.length];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scenes = sceneRefs.current.filter(Boolean) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setActive = (index: number, progress: number) => {
      const safe = Math.max(0, Math.min(gallery.length - 1, index));
      if (safe !== activeIndexRef.current) {
        activeIndexRef.current = safe;
        setActiveIndex(safe);
      }
      if (indexRef.current) indexRef.current.textContent = String(safe + 1).padStart(2, "0");
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };

    const filterHost = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    filterHost.setAttribute("aria-hidden", "true");
    filterHost.setAttribute("width", "0");
    filterHost.setAttribute("height", "0");
    filterHost.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    const displacements: SVGElement[] = [];
    scenes.forEach((scene, index) => {
      const id = `mythos-reelflux-${index}`;
      const filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");
      filter.setAttribute("id", id);
      filter.setAttribute("x", "-22%");
      filter.setAttribute("y", "-22%");
      filter.setAttribute("width", "144%");
      filter.setAttribute("height", "144%");
      filter.setAttribute("color-interpolation-filters", "sRGB");
      const turbulence = document.createElementNS("http://www.w3.org/2000/svg", "feTurbulence");
      turbulence.setAttribute("type", "fractalNoise");
      turbulence.setAttribute("baseFrequency", index % 2 ? ".009 .026" : ".012 .021");
      turbulence.setAttribute("numOctaves", "2");
      turbulence.setAttribute("seed", String(17 + index * 13));
      turbulence.setAttribute("result", "reelNoise");
      const displacement = document.createElementNS("http://www.w3.org/2000/svg", "feDisplacementMap");
      displacement.setAttribute("in", "SourceGraphic");
      displacement.setAttribute("in2", "reelNoise");
      displacement.setAttribute("scale", "5");
      displacement.setAttribute("xChannelSelector", "R");
      displacement.setAttribute("yChannelSelector", "G");
      filter.append(turbulence, displacement);
      filterHost.appendChild(filter);
      const edgeImage = scene.querySelector<HTMLElement>(".scene-edge-warp");
      if (edgeImage) edgeImage.style.filter = `url(#${id})`;
      displacements.push(displacement);
    });
    root.appendChild(filterHost);

    if (reduced) {
      scenes.forEach((scene) => {
        const edge = scene.querySelector<HTMLElement>(".scene-edge-warp");
        if (edge) edge.style.display = "none";
      });
      return () => filterHost.remove();
    }

    const ctx = gsap.context(() => {
      scenes.forEach((scene, index) => {
        const visual = scene.querySelector<HTMLElement>(".scene-visual");
        const image = scene.querySelector<HTMLElement>(".scene-image");
        const copy = scene.querySelector<HTMLElement>(".chapter-copy");
        const displacement = displacements[index];
        if (!visual || !image || !copy || !displacement) return;

        const direction = index % 2 === 0 ? 1 : -1;
        gsap.fromTo(visual,
          { yPercent: 15 * direction, scale: .92, rotation: .65 * direction },
          {
            yPercent: -15 * direction, scale: 1.055, rotation: -.45 * direction,
            ease: "none",
            scrollTrigger: {
              trigger: scene, start: "top bottom", end: "bottom top", scrub: 1.15,
              onEnter: () => setActive(index, index / gallery.length),
              onEnterBack: () => setActive(index, index / gallery.length),
              onUpdate: (self) => {
                const velocity = Math.abs(self.getVelocity());
                const wave = Math.min(46, 6 + velocity * .014 + Math.sin(self.progress * Math.PI) * 9);
                gsap.to(displacement, { attr: { scale: wave }, duration: .24, ease: "power2.out", overwrite: true });
              },
              onLeave: () => gsap.to(displacement, { attr: { scale: 5 }, duration: .55, ease: "power2.out" }),
              onLeaveBack: () => gsap.to(displacement, { attr: { scale: 5 }, duration: .55, ease: "power2.out" })
            }
          }
        );
        // Four distinct handoffs: a radial hero lens, horizontal film strips,
        // vertical shutters, then a staggered 3x3 mosaic.
        const presets = [
          { start: "circle(0% at 51% 46%)", open: "circle(100% at 51% 46%)", exit: null },
          { start: "inset(0% 0% 100% 0%)", open: "inset(0% 0% 0% 0%)", exit: "inset(100% 0% 0% 0%)" },
          { start: "inset(0% 100% 0% 0%)", open: "inset(0% 0% 0% 0%)", exit: "inset(0% 0% 0% 100%)" },
          { start: "inset(50% 50% 50% 50%)", open: "inset(0% 0% 0% 0%)", exit: "inset(50% 50% 50% 50%)" }
        ];
        const preset = presets[index % presets.length];
        const transition = gsap.timeline({
          scrollTrigger: {
            trigger: scene, start: "top bottom", end: "bottom top", scrub: 1.05
          }
        });

        transition.fromTo(visual,
          { clipPath: preset.start },
          { clipPath: preset.open, duration: .43, ease: "none" }, 0
        );
        transition.fromTo(image,
          {
            scale: index === 0 ? 1.38 : 1.2,
            xPercent: -direction * 2.5,
            yPercent: 3,
            filter: "blur(15px) saturate(.76) contrast(1.04) brightness(.68)"
          },
          {
            scale: 1,
            xPercent: direction * 1.5,
            yPercent: -2,
            filter: "blur(0px) saturate(.9) contrast(1.05) brightness(.84)",
            duration: .52,
            ease: "power2.out"
          }, 0
        );

        const segmentLayer = scene.querySelector<HTMLElement>(".scene-segments");
        const segments = segmentLayer
          ? Array.from(segmentLayer.querySelectorAll<HTMLElement>(".scene-segment"))
          : [];
        if (segments.length) {
          transition.fromTo(segments, {
            x: (segmentIndex) => {
              if (index === 1) return (segmentIndex % 2 ? 1 : -1) * window.innerWidth * .12;
              if (index === 3) return ((segmentIndex % 3) - 1) * window.innerWidth * .1;
              return 0;
            },
            y: (segmentIndex) => {
              if (index === 2) return (segmentIndex % 2 ? 1 : -1) * window.innerHeight * .13;
              if (index === 3) return (Math.floor(segmentIndex / 3) - 1) * window.innerHeight * .1;
              return 0;
            },
            scale: index === 3 ? .88 : 1.06,
            opacity: .94,
            filter: "blur(15px)"
          }, {
            x: 0, y: 0, scale: 1, opacity: 0, filter: "blur(0px)",
            duration: .48,
            stagger: index === 3 ? { each: .025, from: "center" } : { each: .035, from: "start" },
            ease: "power3.out"
          }, .035);
        }

        // The outgoing artwork drifts forward, softens, then exits on a different axis.
        transition.to(image, {
          scale: 1.22,
          xPercent: direction * -2,
          yPercent: -5,
          filter: "blur(16px) saturate(.68) contrast(1.02) brightness(.58)",
          duration: .24,
          ease: "none"
        }, .76);
        if (preset.exit) {
          transition.to(visual, {
            clipPath: preset.exit,
            duration: .22,
            ease: "none"
          }, .82);
        }
        gsap.fromTo(copy,
          { autoAlpha: 0, y: 54, filter: "blur(9px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", ease: "power2.out",
            scrollTrigger: { trigger: scene, start: "top 72%", end: "top 30%", scrub: .8 } }
        );
        gsap.to(copy, {
          autoAlpha: 0, y: -32, filter: "blur(5px)", ease: "power1.in",
          scrollTrigger: { trigger: scene, start: "bottom 58%", end: "bottom 12%", scrub: .8 }
        });
      });

      ScrollTrigger.create({
        trigger: root, start: "top top", end: "bottom bottom",
        onUpdate: (self) => {
          const progress = self.progress;
          const index = Math.min(gallery.length - 1, Math.floor(progress * gallery.length));
          setActive(index, progress);
        }
      });
    }, root);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth - .5;
      const y = event.clientY / window.innerHeight - .5;
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
      root.style.setProperty("--pointer-shift-x", `${x * 12}px`);
      root.style.setProperty("--pointer-shift-y", `${y * 9}px`);
    };
    const onEscape = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") setNotesOpen(false); };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("keydown", onEscape);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    requestAnimationFrame(refresh);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onEscape);
      window.removeEventListener("load", refresh);
      ctx.revert();
      filterHost.remove();
    };
  }, []);

  const goToChapterIndex = (index: number) => {
    const next = Math.max(0, Math.min(gallery.length - 1, index));
    const target = sceneRefs.current[next];
    if (target) window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top, behavior: "smooth" });
  };
  const goToChapter = (direction: -1 | 1) => goToChapterIndex(activeIndexRef.current + direction);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    if (event.key === "ArrowDown") { event.preventDefault(); goToChapter(1); }
    if (event.key === "ArrowUp") { event.preventDefault(); goToChapter(-1); }
  };

  return (
    <main id="top" className="mythos">
      <header className="museum-header">
        <a className="museum-brand" href="#top" aria-label="MYTHOS — back to the beginning">
          <svg className="brand-symbol" viewBox="0 0 42 42" aria-hidden="true"><path d="M5 34V8l16 18L37 8v26M5 8h7l9 11L30 8h7" /><path d="M3 38h36" /></svg>
          <span className="brand-word">MYTHOS</span>
        </a>
        <div className="museum-progress" aria-label={`Chapter ${activeIndex + 1} of ${gallery.length}`}>
          <span ref={indexRef}>01</span><i><b ref={progressRef} /></i><span>04</span>
        </div>
        <button type="button" className="notes-toggle" aria-expanded={notesOpen} aria-controls="artwork-notes" onClick={() => setNotesOpen((open) => !open)}>
          <span className="notes-toggle-icon" aria-hidden="true">i</span><span>ARTWORK NOTES</span>
        </button>
      </header>

      <div className="gallery-scroll" ref={rootRef} onKeyDown={onKeyDown} aria-label="Vertical cinematic journey through classical mythology">
        {gallery.map((scene, index) => (
          <section className={`chapter-scene ${scene.motion}`} key={scene.id} ref={(el) => { sceneRefs.current[index] = el; }} aria-label={scene.artworkTitle}>
            <div className="scene-visual">
              <img className="scene-image" src={scene.image} alt="" loading={index === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: scene.position }} draggable="false" />
              <img className="scene-edge-warp" src={scene.image} alt="" aria-hidden="true" loading={index === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: scene.position }} draggable="false" />
              <div className="scene-segments" aria-hidden="true">
                {(index === 1
                  ? Array.from({ length: 5 }, (_, n) => ({ clipPath: `inset(${n * 20}% 0 ${(4 - n) * 20}% 0)` }))
                  : index === 2
                    ? Array.from({ length: 6 }, (_, n) => ({ clipPath: `inset(0 ${(5 - n) * (100 / 6)}% 0 ${n * (100 / 6)}%)` }))
                    : index === 3
                      ? Array.from({ length: 9 }, (_, n) => {
                          const row = Math.floor(n / 3);
                          const col = n % 3;
                          return { clipPath: `inset(${row * (100 / 3)}% ${(2 - col) * (100 / 3)}% ${(2 - row) * (100 / 3)}% ${col * (100 / 3)}%)` };
                        })
                      : []
                ).map((segment, segmentIndex) => (
                  <img
                    key={segmentIndex}
                    className="scene-segment"
                    src={scene.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ clipPath: segment.clipPath, objectPosition: scene.position }}
                    draggable="false"
                  />
                ))}
              </div>
              <div className="scene-atmosphere" />
              <div className="scene-grain" />
              <div className="scene-light" />
              <article className={`chapter-copy ${scene.copy}`}>
                <span className="chapter-index">MYTHOS <i>—</i> 0{index + 1} / 04</span>
                <span className="chapter-kicker">{scene.artist} <i>{scene.date}</i></span>
                <h1>{scene.title}</h1>
                <p>{scene.story}</p>
              </article>
              <span className="scene-edge-mark" aria-hidden="true">0{index + 1} <i>—</i> {scene.nav.toUpperCase()}</span>
              <span className="scene-scroll-cue" aria-hidden="true">SCROLL TO DESCEND <i>↓</i></span>
            </div>
          </section>
        ))}
      </div>

      <div className="journey-dock" aria-label="Collection navigation and artwork details">
        <div className="journey-dock-progress"><span className="journey-dock-progress-fill" /></div>
        <div className="dock-current">
          <span className="dock-eyebrow">CURRENT FOLIO <i>·</i> 0{activeIndex + 1} / 04</span>
          <strong key={activeArtwork.id} className="dock-current-title">{activeArtwork.artworkTitle}</strong>
          <span className="dock-current-meta">{activeArtwork.artist} <i>·</i> {activeArtwork.date} <i>·</i> {activeArtwork.medium}</span>
        </div>
        <nav className="chapter-nav" aria-label="Jump to a myth">
          {gallery.map((scene, index) => (
            <button key={scene.id} type="button" className={`chapter-nav-item${activeIndex === index ? " is-active" : activeIndex > index ? " is-complete" : ""}`} aria-current={activeIndex === index ? "step" : undefined} aria-label={`Go to ${scene.artworkTitle}`} onClick={() => goToChapterIndex(index)}>
              <span className="chapter-nav-number">0{index + 1}</span><span className="chapter-nav-copy"><strong className="chapter-nav-name">{scene.nav}</strong><small>{scene.artist}</small></span><span className="chapter-nav-rule"><i /></span>
            </button>
          ))}
        </nav>
        <button type="button" className="dock-next" onClick={() => goToChapterIndex(activeIndex === gallery.length - 1 ? 0 : activeIndex + 1)} aria-label={activeIndex === gallery.length - 1 ? "Return to the first artwork" : `Continue to ${nextArtwork.artworkTitle}`}>
          <span className="dock-next-label">{activeIndex === gallery.length - 1 ? "REPLAY JOURNEY" : "NEXT WORK"}</span><strong>{nextArtwork.artworkTitle}</strong><small>{nextArtwork.artist}</small><i aria-hidden="true">{activeIndex === gallery.length - 1 ? "↻" : "↗"}</i>
        </button>
      </div>

      <button type="button" className={notesOpen ? "notes-scrim is-visible" : "notes-scrim"} aria-label="Close artwork notes" aria-hidden={!notesOpen} tabIndex={notesOpen ? 0 : -1} disabled={!notesOpen} onClick={() => setNotesOpen(false)} />
      <aside id="artwork-notes" className={notesOpen ? "artwork-notes is-open" : "artwork-notes"} aria-hidden={!notesOpen} inert={!notesOpen}>
        <div className="notes-panel-top"><span className="notes-overline">THE MYTHOS ARCHIVE <i>·</i> 0{activeIndex + 1}</span><button type="button" className="notes-close" aria-label="Close artwork notes" onClick={() => setNotesOpen(false)}>×</button></div>
        <span className="notes-category">ARTWORK NOTES</span><h2>{activeArtwork.artworkTitle}</h2>
        <dl className="artwork-meta">
          <div><dt>ARTIST</dt><dd>{activeArtwork.artist}</dd></div><div><dt>DATE</dt><dd>{activeArtwork.date}</dd></div><div><dt>MEDIUM</dt><dd>{activeArtwork.medium}</dd></div><div><dt>SETTING</dt><dd>{activeArtwork.location}</dd></div>
        </dl>
        <p className="notes-context">{activeArtwork.context}</p>
        <div className="look-closer"><span>LOOK CLOSER</span><p>{activeArtwork.lookFor}</p></div>
        <a className="artwork-source" href={activeArtwork.source} target="_blank" rel="noreferrer">VIEW ARTWORK RECORD <span aria-hidden="true">↗</span></a>
        <p className="notes-footnote">The artwork remains in view. Close these notes to return to the uninterrupted canvas.</p>
      </aside>

      <footer className="museum-outro">
        <div className="outro-kicker">THE MYTHOS COLLECTION</div><h2>THE STORIES<br /><em>NEVER END.</em></h2>
        <p>Four visions. Four worlds. One continuous journey through the imagination.</p><a className="revisit-link" href="#top">REVISIT THE JOURNEY <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  );
}
