// MYTHOS — cinematic vertical archive with layered folio artwork.
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ModelViewer = "model-viewer" as any;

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
    artworkTitle: "Venus and Mars",
    story: "Love keeps watch while war sleeps. Venus remains composed beside the sleeping Mars, turning a classical myth into a meditation on restraint and peace.",
    artist: "Sandro Botticelli", date: "c. 1485", medium: "Tempera and oil on poplar",
    location: "National Gallery · London",
    context: "Botticelli presents Venus fully clothed and alert beside the sleeping god of war. The contrast makes the scene feel less like a triumph of force than a quiet victory of composure.",
    lookFor: "Notice Venus's steady gaze and the contrast between her alert stillness and Mars's deep sleep.",
    source: "https://commons.wikimedia.org/wiki/File:Botticelli-Venus_and_Mars_(cropped2).jpg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli-Venus_and_Mars_(cropped2).jpg?width=1400",
    position: "center 44%", copy: "scene-copy-right scene-copy-low", motion: "wipe-diagonal-reverse"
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
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);
  const [sculptureAutoRotate, setSculptureAutoRotate] = useState(true);
  const [sculptureDetailsOpen, setSculptureDetailsOpen] = useState(false);
  const [sculptureLoadError, setSculptureLoadError] = useState(false);
  const sculptureRef = useRef<HTMLElement | null>(null);
  const activeArtwork = gallery[activeIndex];
  const noteArtwork = gallery.find((artwork) => artwork.id === selectedArtworkId) ?? activeArtwork;
  const nextArtwork = gallery[(activeIndex + 1) % gallery.length];

  const toggleFolio = (index: number) => {
    const artwork = gallery[index];
    setSelectedArtworkId((current) => current === artwork.id ? null : artwork.id);
  };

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
        const fullFrame = "inset(0% 0% 0% 0%)";
        const radialOrigins = ["50% 50%", "72% 46%", "50% 50%", "32% 48%"];
        const radialOrigin = radialOrigins[index];
        const revealFrom = index === 0 ? fullFrame : `circle(7% at ${radialOrigin})`;
        const revealTo = index === 0 ? fullFrame : `circle(155% at ${radialOrigin})`;
        const revealStart = "top 96%";
        gsap.fromTo(visual,
          {
            yPercent: index % 2 === 0 ? 4 : -4,
            xPercent: index % 2 === 0 ? -3 : 3,
            scale: 1.12,
            rotation: index % 2 === 0 ? -1.25 : 1.25,
            skewX: index % 2 === 0 ? .5 : -.5,
            clipPath: revealFrom,
            filter: index === 0 ? "blur(0px)" : "blur(10px) saturate(.72) contrast(1.06)"
          },
          {
            yPercent: 0, xPercent: 0, scale: 1, rotation: 0, skewX: 0,
            clipPath: revealTo, filter: "blur(0px) saturate(1) contrast(1)",
            ease: "none",
            scrollTrigger: {
              trigger: scene, start: revealStart, end: "top 8%", scrub: 1.6, invalidateOnRefresh: true
            }
          }
        );
        gsap.fromTo(image,
          {
            scale: 1.2,
            xPercent: -direction * 7,
            yPercent: index % 2 === 0 ? 8 : -7,
            rotation: direction * -2
          },
          {
            scale: 1, xPercent: direction * 5,
            yPercent: index % 2 === 0 ? -6 : 6, rotation: 0, ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 1.25, invalidateOnRefresh: true }
          }
        );
        const paperLayers = [1, 2, 3].map((layer) => scene.querySelector<HTMLElement>(`.scene-paper-sheet-${layer}`)).filter(Boolean) as HTMLElement[];
        paperLayers.forEach((paper, layer) => {
          const spread = (layer + 1) * (index % 2 === 0 ? 1 : -1);
          gsap.fromTo(paper,
            { xPercent: spread * -2.4, yPercent: 10 + layer * 3, rotation: spread * -1.4, scale: .94 - layer * .025 },
            { xPercent: 0, yPercent: 0, rotation: layer === 0 ? 0 : spread * .55, scale: 1 - layer * .012, ease: "none",
              scrollTrigger: { trigger: scene, start: "top 96%", end: "top 8%", scrub: 1.25, invalidateOnRefresh: true } }
          );
        });
        gsap.fromTo(copy,
          { autoAlpha: 0, y: 54, filter: "blur(9px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", ease: "power2.out",
            scrollTrigger: { trigger: scene, start: "top 76%", end: "top 22%", scrub: 1.25, invalidateOnRefresh: true } }
        );
        const radialLayer = scene.querySelector<HTMLElement>(".radial-engraving-layer");
        const radialSvg = radialLayer?.querySelector<SVGElement>(".radial-sunburst");
        const radialRays = radialLayer?.querySelector<SVGGElement>(".radial-rays");
        const radialCore = radialLayer?.querySelector<HTMLElement>(".radial-sun-core");
        const radialWash = radialLayer?.querySelector<HTMLElement>(".radial-light-well");
        if (radialLayer && radialSvg && radialRays && radialCore && radialWash) {
          const radialTl = gsap.timeline({
            scrollTrigger: { trigger: scene, start: "top 98%", end: "top 4%", scrub: 1.6, invalidateOnRefresh: true }
          });
          radialTl.fromTo(radialLayer, { autoAlpha: 0 }, { autoAlpha: 1, duration: .16, ease: "none" }, 0);
          radialTl.fromTo(radialSvg, { scale: .62, rotation: -24 }, { scale: 1.08, rotation: 22, duration: 1, ease: "none" }, 0);
          radialTl.fromTo(radialRays, { autoAlpha: .08, strokeDashoffset: 44 }, { autoAlpha: .62, strokeDashoffset: 0, duration: .9, ease: "none" }, .04);
          radialTl.fromTo(radialWash, { scale: .55, autoAlpha: .08 }, { scale: 1.28, autoAlpha: .56, duration: .62, ease: "none" }, .08);
          radialTl.fromTo(radialCore, { scale: .35, rotation: -40, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: .84, duration: .52, ease: "none" }, .2);
          radialTl.to(radialLayer, { autoAlpha: .34, duration: .2, ease: "none" }, .82);
        }
        if (index === 1) {
          const bloom = scene.querySelector<HTMLElement>(".ink-bloom-layer");
          const wash = bloom?.querySelector<HTMLElement>(".ink-wash");
          const rings = bloom?.querySelector<SVGElement>(".ink-rings");
          const spark = bloom?.querySelector<HTMLElement>(".ink-spark");
          if (bloom && wash && rings && spark) {
            const bloomTl = gsap.timeline({
              scrollTrigger: { trigger: scene, start: "top 96%", end: "top 8%", scrub: 1.25, invalidateOnRefresh: true }
            });
            bloomTl.fromTo(wash, { autoAlpha: 0, scale: .72 }, { autoAlpha: .56, scale: 1.15, duration: .34, ease: "none" }, 0);
            bloomTl.to(wash, { autoAlpha: 0, scale: 1.55, duration: .58, ease: "none" }, .34);
            bloomTl.fromTo(rings, { autoAlpha: 0, scale: .42, rotation: -18 }, { autoAlpha: .82, scale: 1.8, rotation: 22, duration: .92, ease: "none" }, .06);
            bloomTl.to(rings, { autoAlpha: 0, duration: .2, ease: "power1.out" }, .82);
            bloomTl.fromTo(spark, { autoAlpha: 0, scale: .35, rotation: -45 }, { autoAlpha: .9, scale: 1, rotation: 0, duration: .52, ease: "none" }, .22);
            bloomTl.to(spark, { autoAlpha: 0, scale: .8, duration: .3 }, .68);
          }
        }
        gsap.to(copy, {
          autoAlpha: 0, y: -32, filter: "blur(5px)", ease: "power1.in",
          scrollTrigger: { trigger: scene, start: "bottom 72%", end: "bottom 18%", scrub: 1.25, invalidateOnRefresh: true }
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

    const pointerCleanups: Array<() => void> = [];
    scenes.forEach((scene) => {
      const visual = scene.querySelector<HTMLElement>(".scene-visual");
      if (!visual) return;
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = visual.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - .5;
        const ny = (event.clientY - rect.top) / rect.height - .5;
        visual.style.setProperty("--pointer-x", `${(nx + .5) * 100}%`);
        visual.style.setProperty("--pointer-y", `${(ny + .5) * 100}%`);
        visual.style.setProperty("--image-pointer-x", `${nx * -15}px`);
        visual.style.setProperty("--image-pointer-y", `${ny * -11}px`);
        visual.style.setProperty("--edge-pointer-x", `${nx * -21}px`);
        visual.style.setProperty("--edge-pointer-y", `${ny * -16}px`);
        visual.style.setProperty("--tilt-x", `${nx * 3.2}deg`);
        visual.style.setProperty("--tilt-y", `${ny * -2.4}deg`);
        visual.classList.add("is-hovering");
      };
      const leave = () => {
        visual.classList.remove("is-hovering");
        visual.style.setProperty("--pointer-x", "68%");
        visual.style.setProperty("--pointer-y", "48%");
        visual.style.setProperty("--image-pointer-x", "0px");
        visual.style.setProperty("--image-pointer-y", "0px");
        visual.style.setProperty("--edge-pointer-x", "0px");
        visual.style.setProperty("--edge-pointer-y", "0px");
        visual.style.setProperty("--tilt-x", "0deg");
        visual.style.setProperty("--tilt-y", "0deg");
      };
      visual.addEventListener("pointermove", move, { passive: true });
      visual.addEventListener("pointerleave", leave);
      pointerCleanups.push(() => {
        visual.removeEventListener("pointermove", move);
        visual.removeEventListener("pointerleave", leave);
      });
    });
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setNotesOpen(false);
        setSelectedArtworkId(null);
      }
    };
    window.addEventListener("keydown", onEscape);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    requestAnimationFrame(refresh);
    return () => {
      pointerCleanups.forEach((cleanup) => cleanup());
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
          <span className="brand-symbol" aria-hidden="true">✳</span>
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
            <div className={`scene-visual${selectedArtworkId === scene.id ? " is-selected" : ""}`}>
              <div className="scene-flip-card">
                <div className="folio-face folio-front" aria-hidden={selectedArtworkId === scene.id} inert={selectedArtworkId === scene.id}>
              <div className="scene-paper-stack" aria-hidden="true">
                {[1, 2, 3].map((offset) => {
                  const artwork = gallery[(index + offset) % gallery.length];
                  return (
                    <div className={`scene-paper-sheet scene-paper-sheet-${offset}`} key={artwork.id}>
                      <img src={artwork.image} alt="" loading="lazy" decoding="async" draggable="false" />
                      <span>{artwork.artworkTitle} · {artwork.artist}</span>
                    </div>
                  );
                })}
              </div>
              <div className="scene-art-window">
                <img className="scene-image" src={scene.image} alt="" loading={index === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: scene.position }} draggable="false" />
                <img className="scene-edge-warp" src={scene.image} alt="" aria-hidden="true" loading={index === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: scene.position }} draggable="false" />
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
              <span className="scene-scroll-cue" aria-hidden="true">CLICK THE FOLIO TO TURN <i>↻</i></span>
              <button type="button" className="artwork-interaction" aria-label={`Turn page to read about ${scene.artworkTitle}`} aria-pressed={selectedArtworkId === scene.id} onClick={() => toggleFolio(index)} />
                </div>
                <div className="folio-face folio-back" aria-hidden={selectedArtworkId !== scene.id} inert={selectedArtworkId !== scene.id}>
                  <div className="folio-back-inner">
                    <div className="folio-back-heading"><span>MYTHOS ARCHIVE <i>·</i> 0{index + 1}</span><span>FIELD NOTES / {scene.date}</span></div>
                    <div className="folio-back-main">
                      <span className="folio-back-kicker">THE WORK BEHIND THE MYTH</span>
                      <h2>{scene.artworkTitle}</h2>
                      <p className="folio-back-byline">{scene.artist} <i>·</i> {scene.date}</p>
                      <div className="folio-back-rule" />
                      <p className="folio-back-context">{scene.context}</p>
                      <div className="folio-back-meta">
                        <div><span>MEDIUM</span><strong>{scene.medium}</strong></div>
                        <div><span>SETTING</span><strong>{scene.location}</strong></div>
                      </div>
                      <div className="folio-back-look"><span>LOOK CLOSER</span><p>{scene.lookFor}</p></div>
                    </div>
                    <div className="folio-back-footer">
                      <a href={scene.source} target="_blank" rel="noreferrer">VIEW ARTWORK RECORD <i>↗</i></a>
                      <button type="button" onClick={() => toggleFolio(index)}>RETURN TO THE CANVAS <i>↶</i></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="radial-engraving-layer" aria-hidden="true">
              <div className="radial-light-well" />
              <svg className="radial-sunburst" viewBox="0 0 900 900" focusable="false">
                <g className="radial-rays">
                  {Array.from({ length: 48 }, (_, ray) => (
                    <line key={ray} x1="450" y1="450" x2="450" y2="54" transform={`rotate(${ray * 7.5} 450 450)`} />
                  ))}
                </g>
                <g className="radial-orbits">
                  <circle cx="450" cy="450" r="138" />
                  <circle cx="450" cy="450" r="188" />
                  <circle cx="450" cy="450" r="266" />
                  <circle cx="450" cy="450" r="342" />
                  <circle cx="450" cy="450" r="366" />
                </g>
                <g className="radial-crossings">
                  <path d="M450 36V864M36 450H864M157 157L743 743M743 157L157 743" />
                  <circle cx="450" cy="450" r="18" />
                </g>
              </svg>
              <span className="radial-sun-core">✳</span>
            </div>
            {index === 1 && (
              <div className="ink-bloom-layer" aria-hidden="true">
                <div className="ink-wash" />
                <svg className="ink-rings" viewBox="0 0 900 900" focusable="false">
                  <circle cx="450" cy="450" r="165" />
                  <circle cx="450" cy="450" r="235" />
                  <circle cx="450" cy="450" r="315" />
                  <path d="M450 58V842M58 450H842M173 173L727 727M727 173L173 727" />
                </svg>
                <span className="ink-spark">✳</span>
              </div>
            )}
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
        <div className="notes-panel-top"><span className="notes-overline">THE MYTHOS ARCHIVE <i>·</i> 0{gallery.findIndex((artwork) => artwork.id === noteArtwork.id) + 1}</span><button type="button" className="notes-close" aria-label="Close artwork notes" onClick={() => setNotesOpen(false)}>×</button></div>
        <span className="notes-category">ARTWORK NOTES</span><h2>{noteArtwork.artworkTitle}</h2>
        <dl className="artwork-meta">
          <div><dt>ARTIST</dt><dd>{noteArtwork.artist}</dd></div><div><dt>DATE</dt><dd>{noteArtwork.date}</dd></div><div><dt>MEDIUM</dt><dd>{noteArtwork.medium}</dd></div><div><dt>SETTING</dt><dd>{noteArtwork.location}</dd></div>
        </dl>
        <p className="notes-context">{noteArtwork.context}</p>
        <div className="look-closer"><span>LOOK CLOSER</span><p>{noteArtwork.lookFor}</p></div>
        <a className="artwork-source" href={noteArtwork.source} target="_blank" rel="noreferrer">VIEW ARTWORK RECORD <span aria-hidden="true">↗</span></a>
        <p className="notes-footnote">The artwork remains in view. Close these notes to return to the uninterrupted canvas.</p>
      </aside>

      <footer className="museum-outro">
        <div className="outro-copy">
          <div className="outro-kicker"><span>THE MYTHOS COLLECTION</span><i>✳</i><span>END OF VOLUME I</span></div><h2><span>THE STORIES</span><em>OUTLIVE</em><strong>TIME.</strong></h2>
          <p>Four visions. Countless lifetimes. The myths remain — waiting to be seen again.</p><a className="revisit-link" href="#top"><span>TURN BACK TO THE BEGINNING</span><b aria-hidden="true">↗</b></a>
        </div>
        <section className="sculpture-experience" aria-label="Interactive marble sculpture">
          <div className="sculpture-heading"><span>THE IMMORTAL FORM</span><i>·</i><span>INTERACTIVE STUDY 01</span></div>
          <div className="sculpture-stage" onPointerMove={(event) => {
            if (event.pointerType === "touch") return;
            const rect = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - .5;
            const y = (event.clientY - rect.top) / rect.height - .5;
            event.currentTarget.style.setProperty("--sculpture-tilt-x", String(-y * 3.5) + "deg");
            event.currentTarget.style.setProperty("--sculpture-tilt-y", String(x * 4.5) + "deg");
          }} onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--sculpture-tilt-x", "0deg");
            event.currentTarget.style.setProperty("--sculpture-tilt-y", "0deg");
          }}>
            <div className="sculpture-halo" />
            <ModelViewer ref={sculptureRef} className="roman-sculpture-model"
              src="https://www.innerscene.com/api/library/marble-bust-f5604fc9/download"
              alt="Interactive photorealistic classical marble portrait bust"
              camera-controls auto-rotate={sculptureAutoRotate} auto-rotate-delay="900"
              rotation-per-second="10deg" interaction-prompt="auto" touch-action="pan-y"
              shadow-intensity="1.25" shadow-softness="0.85" exposure="1.15"
              environment-image="neutral" camera-orbit="0deg 75deg 135%"
              field-of-view="30deg" min-field-of-view="18deg" max-field-of-view="48deg"
              loading="eager" reveal="auto" crossorigin="anonymous"
              onLoad={() => setSculptureLoadError(false)}
              onError={() => setSculptureLoadError(true)} />
            {sculptureLoadError && (
              <div className="sculpture-fallback">
                <iframe title="Interactive marble sculpture viewer" src="https://www.innerscene.com/v/4BV9JnUP71CjaxQnRfT0E3" loading="lazy" allow="fullscreen; xr-spatial-tracking" />
                <a href="https://www.innerscene.com/v/4BV9JnUP71CjaxQnRfT0E3" target="_blank" rel="noreferrer">OPEN FULL 3D VIEWER <i>↗</i></a>
              </div>
            )}
            <div className="sculpture-crosshair" aria-hidden="true"><i /><b /></div>
            <div className="sculpture-caption"><span>MARBLE / CARRARA STUDY</span><span>DRAG TO ORBIT · SCROLL TO APPROACH</span></div>
          </div>
          <div className="sculpture-controls">
            <button type="button" onClick={() => setSculptureAutoRotate((value) => !value)}>{sculptureAutoRotate ? "PAUSE ROTATION" : "RESUME ROTATION"} <i>{sculptureAutoRotate ? "Ⅱ" : "▶"}</i></button>
            <button type="button" onClick={() => {
              const viewer = sculptureRef.current as (HTMLElement & { cameraOrbit?: string; cameraTarget?: string; fieldOfView?: string; jumpCameraToGoal?: () => void }) | null;
              if (viewer) {
                viewer.cameraOrbit = "0deg 75deg 135%";
                viewer.fieldOfView = "30deg";
                viewer.jumpCameraToGoal?.();
              }
              setSculptureAutoRotate(true);
            }}>RESET VIEW <i>↺</i></button>
            <button type="button" aria-expanded={sculptureDetailsOpen} onClick={() => setSculptureDetailsOpen((value) => !value)}>{sculptureDetailsOpen ? "CLOSE STUDY" : "ABOUT THE SCULPTURE"} <i>＋</i></button>
          </div>
          {sculptureDetailsOpen && <p className="sculpture-details">A photoreal marble portrait study by Rico Cilliers, sourced from Poly Haven and released under CC0. Its camera controls provide inertial orbit, zoom and touch interaction.</p>}
          <a className="sculpture-credit" href="https://polyhaven.com/a/marble_bust_01" target="_blank" rel="noreferrer">MODEL SOURCE · POLY HAVEN / CC0 <i>↗</i></a>
        </section>
      </footer>
    </main>
  );
}
