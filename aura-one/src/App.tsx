import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  {
    id: "creation",
    title: <>THE FIRST<br /><em>BREATH.</em></>,
    story: "At the beginning, there was only silence. Then a hand reached across the infinite, and the world became possible.",
    artist: "Michelangelo · The Creation of Adam",
    date: "c. 1511",
    copy: "copy-high",
    paintings: [
      { role: "main", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Creation_of_Adam_Michelangelo.jpg?width=1800", alt: "The Creation of Adam by Michelangelo" },
      { role: "float-a", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=1000", alt: "The Triumph of Galatea by Raphael" },
      { role: "float-b", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=1000", alt: "The Birth of Venus by Sandro Botticelli" }
    ]
  },
  {
    id: "galatea",
    title: <>THE SEA<br /><em>REMEMBERS.</em></>,
    story: "A goddess rides the pulse of the ocean. Around her, the sea gathers its creatures and carries a story older than memory.",
    artist: "Raphael · The Triumph of Galatea",
    date: "1511",
    copy: "copy-low",
    paintings: [
      { role: "main", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=1800", alt: "The Triumph of Galatea by Raphael" },
      { role: "float-a", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tizian_085.jpg?width=1000", alt: "The Rape of Europa by Titian" },
      { role: "float-b", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=1000", alt: "The Birth of Venus by Sandro Botticelli" }
    ]
  },
  {
    id: "daphne",
    title: <>BECOMING<br /><em>WILD.</em></>,
    story: "When escape becomes transformation, a mortal body turns to laurel. Even the gods must learn that beauty cannot be possessed.",
    artist: "Nicolas Poussin · Apollo and Daphne",
    date: "c. 1627",
    copy: "copy-middle",
    paintings: [
      { role: "main", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Poussin_Apollo_and_Daphne.jpg?width=1800", alt: "Apollo and Daphne by Nicolas Poussin" },
      { role: "float-a", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=1000", alt: "The Triumph of Galatea by Raphael" },
      { role: "float-b", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tizian_085.jpg?width=1000", alt: "The Rape of Europa by Titian" }
    ]
  },
  {
    id: "venus",
    title: <>BORN<br /><em>OF FOAM.</em></>,
    story: "From the living water, Venus rises into the light. A myth of beauty, renewal and the strange power of beginnings.",
    artist: "Sandro Botticelli · The Birth of Venus",
    date: "c. 1485",
    copy: "copy-low",
    paintings: [
      { role: "main", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=1800", alt: "The Birth of Venus by Sandro Botticelli" },
      { role: "float-a", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Creation_of_Adam_Michelangelo.jpg?width=1000", alt: "The Creation of Adam by Michelangelo" },
      { role: "float-b", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tizian_085.jpg?width=1000", alt: "The Rape of Europa by Titian" }
    ]
  }
];

export default function App() {
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const scenes = gsap.utils.toArray<HTMLElement>(".gallery-scene", root);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      scenes.forEach((scene) => {
        scene.style.position = "relative";
        scene.style.visibility = "visible";
        scene.style.opacity = "1";
      });
      return;
    }

    const context = gsap.context(() => {
      const mainArt = gsap.utils.toArray<HTMLElement>(".painting-main", root);
      const floatA = gsap.utils.toArray<HTMLElement>(".painting-float-a", root);
      const floatB = gsap.utils.toArray<HTMLElement>(".painting-float-b", root);
      const copy = gsap.utils.toArray<HTMLElement>(".scene-copy", root);

      gsap.set(scenes, { autoAlpha: 0 });
      gsap.set(scenes[0], { autoAlpha: 1 });

      const setProgress = (progress: number) => {
        const active = Math.min(gallery.length - 1, Math.floor(progress * gallery.length));
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
        if (indexRef.current) indexRef.current.textContent = String(active + 1).padStart(2, "0");
        scenes.forEach((scene, i) => scene.classList.toggle("is-active", i === active));
      };

      gsap.set(copy[0], { autoAlpha: 1, y: 0 });
      gsap.set(copy.slice(1), { autoAlpha: 0, y: 34 });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.15,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress)
        }
      });

      gallery.forEach((_, i) => {
        const start = i;
        timeline.fromTo(mainArt[i],
          { x: 105, y: 72, rotation: 5, scale: 1.13 },
          { x: -78, y: -54, rotation: -4.5, scale: 0.94, duration: 1 },
          start
        );
        timeline.fromTo(floatA[i],
          { x: -76, y: 86, rotation: -13, scale: 0.76, autoAlpha: 0.72 },
          { x: 84, y: -72, rotation: 9, scale: 1.02, autoAlpha: 1, duration: 1 },
          start
        );
        timeline.fromTo(floatB[i],
          { x: 72, y: -82, rotation: 12, scale: 1.06, autoAlpha: 0.92 },
          { x: -90, y: 88, rotation: -9, scale: 0.78, autoAlpha: 0.68, duration: 1 },
          start
        );

        if (i > 0) {
          timeline.to(scenes[i - 1], { autoAlpha: 0, duration: 0.2 }, start - 0.12);
          timeline.to(scenes[i], { autoAlpha: 1, duration: 0.2 }, start - 0.12);
          timeline.fromTo(copy[i],
            { autoAlpha: 0, y: 42 },
            { autoAlpha: 1, y: 0, duration: 0.26, ease: "power2.out" },
            start - 0.1
          );
        }
      });

      setProgress(0);
    }, root);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      gsap.to(".museum-glow", {
        x: x * 28, y: y * 22, duration: 1.4, ease: "power3.out", overwrite: true
      });
      gsap.to(".is-active .painting img", {
        x: x * 9, y: y * 8, rotationY: x * 2.4, rotationX: y * -2,
        duration: 1.2, ease: "power3.out", overwrite: true
      });
    };

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    requestAnimationFrame(refresh);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  return (
    <main id="top" className="mythos">
      <header className="museum-header">
        <div className="museum-brand" aria-label="Mythos Museum">
          <svg className="brand-symbol" viewBox="0 0 42 42" aria-hidden="true">
            <path d="M5 34V8l16 18L37 8v26M5 8h7l9 11L30 8h7" />
            <path d="M3 38h36" />
          </svg>
          <span className="brand-word">MYTHOS</span>
        </div>
        <div className="museum-progress"><span ref={indexRef}>01</span><i><b ref={progressRef} /></i><span>04</span></div>
      </header>

      <section className="gallery-scroll" ref={rootRef} aria-label="An immersive gallery of classical mythology">
        <div className="gallery-stage">
          <div className="museum-glow" aria-hidden="true" />
          <div className="gallery-grain" aria-hidden="true" />
          <div className="gallery-scenes">
            {gallery.map((scene, i) => (
              <article className={`gallery-scene ${scene.id} ${scene.copy} ${i === 0 ? "is-active" : ""}`} key={scene.id}>
                <div className="painting-field" aria-hidden="true">
                  {scene.paintings.map((painting) => (
                    <div className={`painting painting-${painting.role} ${painting.role === "main" ? "painting-card" : ""}`} key={painting.role}>
                      <img
                        src={painting.src}
                        alt={painting.alt}
                        loading={i === 0 ? "eager" : "lazy"}
                        fetchPriority={i === 0 && painting.role === "main" ? "high" : "auto"}
                        decoding="async"
                        draggable="false"
                      />
                    </div>
                  ))}
                </div>
                <div className="scene-copy">
                  <h1>{scene.title}</h1>
                  <p>{scene.story}</p>
                  <div className="art-credit">{scene.artist}<span>{scene.date}</span></div>
                </div>
              </article>
            ))}
          </div>
          <div className="light-orbit orbit-one" aria-hidden="true" />
          <div className="light-orbit orbit-two" aria-hidden="true" />
        </div>
      </section>

      <footer className="museum-outro">
        <div>MYTHOS</div>
        <h2>THE STORIES<br /><em>NEVER END.</em></h2>
      </footer>
    </main>
  );
}
