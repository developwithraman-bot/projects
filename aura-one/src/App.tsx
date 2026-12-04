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
  const rootRef = useRef<HTMLElement>(null);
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

    if (reduced) {
      scenes.forEach((scene) => scene.querySelector(".scene-visual")?.classList.add("motion-ready"));
      return;
    }

    const ctx = gsap.context(() => {
      const profiles = [
        { from: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", x: 0, y: 8, rotate: 0, zoom: 1.08 },
        { from: "polygon(0 0, 100% 0, 100% 0, 0 100%)", x: 4, y: 5, rotate: -.35, zoom: 1.1 },
        { from: "polygon(0 0, 0 0, 100% 100%, 0 100%)", x: -4, y: 4, rotate: .28, zoom: 1.075 },
        { from: "polygon(100% 0, 100% 100%, 100% 100%, 0 100%)", x: 3, y: 7, rotate: -.2, zoom: 1.09 }
      ];
      scenes.forEach((scene, index) => {
        const visual = scene.querySelector<HTMLElement>(".scene-visual");
        const image = scene.querySelector<HTMLElement>(".scene-image");
        const copy = scene.querySelector<HTMLElement>(".chapter-copy");
        const profile = profiles[index];
        if (!visual || !image || !copy) return;
        gsap.set(visual, { clipPath: profile.from, yPercent: profile.y, xPercent: profile.x, rotation: profile.rotate, scale: profile.zoom, filter: "blur(13px) brightness(.7)" });
        gsap.set(image, { scale: 1.08, yPercent: 2 });
        gsap.set(copy, { autoAlpha: 0, y: 32, filter: "blur(8px)" });
        gsap.timeline({
          scrollTrigger: {
            trigger: scene, start: "top 88%", end: "top 12%", scrub: 1.1,
            onUpdate: (self) => {
              if (self.progress > .52) setActive(index, (index + self.progress) / gallery.length);
              else if (index === 0) setActive(0, self.progress / gallery.length);
            }
          }
        })
          .to(visual, { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", yPercent: 0, xPercent: 0, rotation: 0, scale: 1, filter: "blur(0px) brightness(1)", ease: "power2.out", duration: .72 }, 0)
          .to(image, { scale: 1, yPercent: 0, ease: "none", duration: 1 }, 0)
          .to(copy, { autoAlpha: 1, y: 0, filter: "blur(0px)", ease: "power2.out", duration: .34 }, .48);
        gsap.to(image, {
          yPercent: -5, scale: 1.06, ease: "none",
          scrollTrigger: { trigger: scene, start: "top top", end: "bottom top", scrub: true }
        });
      });
      ScrollTrigger.create({
        trigger: root, start: "top top", end: "bottom bottom",
        onUpdate: (self) => {
          const index = Math.min(gallery.length - 1, Math.floor(self.progress * gallery.length));
          setActive(index, self.progress);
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
