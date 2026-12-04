import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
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
    copy: "copy-left",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Creaci%C3%B3n_de_Ad%C3%A1n.jpg/1280px-Creaci%C3%B3n_de_Ad%C3%A1n.jpg"
  },
  {
    id: "galatea",
    title: <>THE SEA<br /><em>REMEMBERS.</em></>,
    story: "A goddess rides the pulse of the ocean. Around her, the sea gathers its creatures and carries a story older than memory.",
    artist: "Raphael · The Triumph of Galatea",
    date: "1511",
    copy: "copy-right",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=1600"
  },
  {
    id: "daphne",
    title: <>BECOMING<br /><em>WILD.</em></>,
    story: "When escape becomes transformation, a mortal body turns to laurel. Even the gods must learn that beauty cannot be possessed.",
    artist: "Nicolas Poussin · Apollo and Daphne",
    date: "c. 1627",
    copy: "copy-left",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Poussin_Apollo_and_Daphne.jpg?width=1600"
  },
  {
    id: "venus",
    title: <>BORN<br /><em>OF FOAM.</em></>,
    story: "From the living water, Venus rises into the light. A myth of beauty, renewal and the strange power of beginnings.",
    artist: "Sandro Botticelli · The Birth of Venus",
    date: "c. 1485",
    copy: "copy-right",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=1600"
  }
];

const floatingArt = {
  left: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%27s_Triumph_of_Galatea_01.jpg?width=900",
    alt: "A floating detail from Raphael's Triumph of Galatea"
  },
  right: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli_Venus.jpg?width=900",
    alt: "A floating detail from Botticelli's Birth of Venus"
  }
};

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export default function App() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const layers = gsap.utils.toArray<HTMLElement>(".art-layer", stage);
    const copies = gsap.utils.toArray<HTMLElement>(".chapter-copy", stage);
    const floatLeft = stage.querySelector<HTMLElement>(".floating-art-left");
    const floatRight = stage.querySelector<HTMLElement>(".floating-art-right");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      layers.forEach((layer, index) => {
        layer.style.opacity = index === 0 ? "1" : "0";
        layer.style.clipPath = "inset(0 0 0 0)";
      });
      copies.forEach((copy, index) => {
        copy.style.opacity = index === 0 ? "1" : "0";
      });
      return;
    }

    const context = gsap.context(() => {
      gsap.set(layers, { autoAlpha: 1, scale: 1.08, xPercent: 0 });
      gsap.set(layers.slice(1), {
        clipPath: "inset(0 100% 0 0)",
        scale: 1.13,
        xPercent: 2
      });
      gsap.set(copies, { autoAlpha: 0, y: 22 });
      gsap.set(copies[0], { autoAlpha: 1, y: 0 });

      const setProgress = (progress: number) => {
        const active = Math.min(gallery.length - 1, Math.max(0, Math.min(gallery.length - 1, Math.floor(progress * gallery.length - 0.5))));
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
        if (indexRef.current) {
          indexRef.current.textContent = String(active + 1).padStart(2, "0");
        }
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
        scale: 1.17,
        xPercent: -2.5,
        yPercent: -1.2,
        duration: 1
      }, 0);

      gallery.slice(1).forEach((_, index) => {
        const chapter = index + 1;
        const at = chapter;

        timeline.to(layers[chapter], {
          clipPath: "inset(0 0% 0 0)",
          scale: 1.035,
          xPercent: 0,
          duration: 1
        }, at);

        timeline.to(layers[chapter - 1], {
          scale: 1.16,
          xPercent: -2.2,
          yPercent: -1,
          duration: 1
        }, at);

        timeline.to(copies[chapter - 1], {
          autoAlpha: 0,
          y: -16,
          duration: 0.28,
          ease: "power2.in"
        }, at + 0.55);

        timeline.fromTo(copies[chapter],
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.32, ease: "power2.out" },
          at + 0.62
        );
      });

      if (floatLeft) {
        timeline.to(floatLeft, {
          x: "10vw",
          y: "-9vh",
          rotation: 8,
          scale: 0.92,
          duration: gallery.length
        }, 0);
      }

      if (floatRight) {
        timeline.to(floatRight, {
          x: "-11vw",
          y: "10vh",
          rotation: -9,
          scale: 1.08,
          duration: gallery.length - 1
        }, 0);
      }

      setProgress(0);
    }, stage);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      stage.style.setProperty("--pointer-x", `${event.clientX}px`);
      stage.style.setProperty("--pointer-y", `${event.clientY}px`);
      gsap.to(".museum-glow", {
        x: x * 34,
        y: y * 25,
        duration: 1.2,
        ease: "power3.out",
        overwrite: true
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

  const goToChapter = (direction: -1 | 1) => {
    const root = rootRef.current;
    if (!root) return;
    const next = Math.max(0, Math.min(gallery.length - 1, activeIndexRef.current + direction));
    if (next === activeIndexRef.current) return;
    const range = root.offsetHeight - window.innerHeight;
    const target = window.scrollY + root.getBoundingClientRect().top + ((next + 0.5) / gallery.length) * range;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      goToChapter(dx < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goToChapter(1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goToChapter(-1);
    }
  };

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
        <div className="museum-progress" aria-label={`Chapter ${activeIndex + 1} of ${gallery.length}`}>
          <span ref={indexRef}>01</span>
          <i><b ref={progressRef} /></i>
          <span>0{gallery.length}</span>
        </div>
      </header>

      <section
        className="gallery-scroll"
        ref={rootRef}
        aria-label="An immersive gallery of classical mythology"
      >
        <div
          className="gallery-stage"
          ref={stageRef}
          tabIndex={0}
          aria-label="Full-screen artwork. Scroll vertically or swipe horizontally to move through the paintings."
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onKeyDown={onKeyDown}
        >
          <div className="artwork-stack" aria-hidden="true">
            {gallery.map((scene, index) => (
              <div className={`art-layer art-layer-${scene.id}`} key={scene.id}>
                <img
                  src={scene.image}
                  alt=""
                  loading={index === 0 ? "eager" : "eager"}
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding="async"
                  draggable="false"
                />
              </div>
            ))}
          </div>

          <div className="museum-glow" aria-hidden="true" />
          <div className="gallery-grain" aria-hidden="true" />
          <div className="gallery-vignette" aria-hidden="true" />

          <div className="floating-art floating-art-left" aria-hidden="true">
            <img src={floatingArt.left.src} alt="" loading="eager" decoding="async" draggable="false" />
          </div>
          <div className="floating-art floating-art-right" aria-hidden="true">
            <img src={floatingArt.right.src} alt="" loading="eager" decoding="async" draggable="false" />
          </div>

          <div className="chapter-copy-stack">
            {gallery.map((scene, index) => (
              <article className={`chapter-copy ${scene.copy}`} key={scene.id} aria-hidden={activeIndex !== index}>
                <span className="chapter-index">MYTHOS <i>—</i> 0{index + 1} / 0{gallery.length}</span>
                <span className="chapter-kicker">{scene.artist} <i>{scene.date}</i></span>
                <h1>{scene.title}</h1>
                <p>{scene.story}</p>
              </article>
            ))}
          </div>

          <div className="stage-footer">
            <span className="scroll-cue">{activeIndex === 0 ? "SCROLL TO ENTER" : "THE STORIES NEVER END"}</span>
            <span className="stage-caption">A CONTINUOUS STUDY OF MYTH & FORM</span>
          </div>
        </div>
      </section>

      <footer className="museum-outro">
        <div>MYTHOS</div>
        <h2>THE STORIES<br /><em>NEVER END.</em></h2>
      </footer>
    </main>
  );
}
