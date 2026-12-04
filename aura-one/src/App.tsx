import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ARTWORK =
  "https://upload.wikimedia.org/wikipedia/commons/a/a1/Michelangelo%2C_Creation_of_Adam_01.jpg";
const CHAPEL_FILM =
  "https://www.youtube-nocookie.com/embed/PI0meIFA69M?autoplay=1&mute=1&controls=0&loop=1&playlist=PI0meIFA69M&playsinline=1&rel=0&modestbranding=1";

const chapters = [
  {
    roman: "I",
    eyebrow: "THE FIRST BREATH · GENESIS I",
    title: <>THE WORLD<br />BEFORE <em>WONDER.</em></>,
    copy: "Enter a world suspended between stone, sky and the first light of creation.",
    place: "THE SISTINE VAULT",
    year: "ROMA · 1508—1512"
  },
  {
    roman: "II",
    eyebrow: "THE DIVINE INTERVAL · THE REACH",
    title: <>A TOUCH<br />AWAY FROM <em>ETERNITY.</em></>,
    copy: "Two hands. One impossible distance. The smallest space becomes the grandest story ever painted.",
    place: "THE HUMAN HORIZON",
    year: "THE MOMENT OF CREATION"
  },
  {
    roman: "III",
    eyebrow: "THE FORM · MARBLE AND FLESH",
    title: <>GIVING<br />SHAPE TO <em>SPIRIT.</em></>,
    copy: "The painted body becomes a monument: sculptural, imperfect, alive with tension and grace.",
    place: "THE MARBLE GARDEN",
    year: "FORM · LIGHT · MATTER"
  },
  {
    roman: "IV",
    eyebrow: "THE ETERNAL · BEYOND THE FRAME",
    title: <>A LEGACY<br />WRITTEN IN <em>LIGHT.</em></>,
    copy: "A ceiling becomes a universe. A gesture crosses five centuries and still asks us to look closer.",
    place: "ABOVE THE CITY",
    year: "ROMA · SENZA FINE"
  }
];

export default function App() {
  const storyRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const percentageRef = useRef<HTMLSpanElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".story-moment");
      const landscapes = gsap.utils.toArray<HTMLElement>(".landscape");
      const updateReadout = (progress: number) => {
        const p = Math.max(0, Math.min(1, progress));
        if (progressRef.current) progressRef.current.style.transform = "scaleX(" + p + ")";
        if (percentageRef.current) percentageRef.current.textContent = String(Math.round(p * 100)).padStart(2, "0");
        if (chapterRef.current) chapterRef.current.textContent = p < .24 ? "I" : p < .50 ? "II" : p < .76 ? "III" : "IV";
      };

      if (reducedMotion) {
        ScrollTrigger.create({
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            updateReadout(self.progress);
            const active = self.progress < .24 ? 0 : self.progress < .50 ? 1 : self.progress < .76 ? 2 : 3;
            panels.forEach((panel, i) => gsap.set(panel, { autoAlpha: i === active ? 1 : 0, y: 0 }));
            landscapes.forEach((layer, i) => gsap.set(layer, { autoAlpha: i === active ? 1 : 0 }));
          }
        });
      } else {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "bottom bottom",
            scrub: .7,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateReadout(self.progress)
          }
        });

        // The film itself travels through the frame as the reader scrolls.
        timeline.fromTo(".fresco-film", { scale: 1.04, xPercent: 0, yPercent: 0 }, { scale: 1.28, xPercent: -2, yPercent: -3, duration: 1, ease: "none" }, 0);
        timeline.fromTo(".fresco-film iframe", { scale: 1.08, xPercent: -4, yPercent: 2 }, { scale: 1.22, xPercent: 5, yPercent: -5, duration: 1, ease: "none" }, 0);
        timeline.fromTo(".relief-stage", { xPercent: 0, y: 70, rotate: -2 }, { xPercent: -12, y: -65, rotate: 1.5, duration: 1, ease: "none" }, 0);
        timeline.fromTo(".relief-frame", { scale: .88, rotateY: -12, rotateX: 5 }, { scale: 1.14, rotateY: 8, rotateX: -3, duration: 1, ease: "none" }, 0);
        timeline.fromTo(".landscape--vault", { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 1.12, duration: .22 }, .12);
        timeline.fromTo(".landscape--forum", { autoAlpha: 0, scale: .92 }, { autoAlpha: 1, scale: 1, duration: .18 }, .22);
        timeline.to(".landscape--forum", { autoAlpha: 0, scale: 1.1, duration: .18 }, .43);
        timeline.fromTo(".landscape--garden", { autoAlpha: 0, scale: .92 }, { autoAlpha: 1, scale: 1, duration: .18 }, .51);
        timeline.to(".landscape--garden", { autoAlpha: 0, scale: 1.1, duration: .18 }, .69);
        timeline.fromTo(".landscape--heavens", { autoAlpha: 0, scale: .92 }, { autoAlpha: 1, scale: 1, duration: .2 }, .77);

        panels.forEach((panel, index) => {
          const start = [.02, .26, .52, .77][index];
          const end = [.23, .49, .74, .99][index];
          const entrances = [
            { x: -46, y: 70, scale: .96 },
            { x: 86, y: -48, scale: .96 },
            { x: -34, y: 62, scale: .94 },
            { x: 0, y: 70, xPercent: -50, scale: .96 }
          ];
          timeline.fromTo(panel, { autoAlpha: 0, ...entrances[index] }, { autoAlpha: 1, x: 0, y: 0, xPercent: index === 3 ? -50 : 0, scale: 1, duration: .11, ease: "power2.out" }, start);
          if (index < 3) timeline.to(panel, { autoAlpha: 0, y: index === 1 ? -65 : -42, x: index === 1 ? 48 : -24, scale: .98, duration: .07, ease: "none" }, end - .07);
        });
      }
    }, story);

    const reliefStage = story.querySelector<HTMLElement>(".relief-stage");
    const onPointerMove = (event: PointerEvent) => {
      if (!reliefStage || event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      gsap.to(reliefStage, { x: x * 18, y: y * 12, duration: .8, ease: "power3.out", overwrite: true });
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  return (
    <>
      <header className="masthead">
        <div className="studio-mark" aria-label="Aura One">
          <span className="studio-monogram">A</span>
          <span className="studio-name">AURA ONE <i>/ THE ART OF BECOMING</i></span>
        </div>
        <div className="reading-progress" aria-label="Story progress">
          <span className="reading-chapter" ref={chapterRef}>I</span>
          <span className="reading-track"><i ref={progressRef} /></span>
          <span className="reading-number" ref={percentageRef}>00</span>
          <span className="reading-unit">%</span>
        </div>
      </header>

      <main>
        <section className="scroll-story" id="top" ref={storyRef} aria-label="A scroll journey through the Creation of Adam">
          <div className="cinema">
            <div className="landscapes" aria-hidden="true">
              <div className="landscape landscape--vault" />
              <div className="landscape landscape--forum" />
              <div className="landscape landscape--garden" />
              <div className="landscape landscape--heavens" />
            </div>
            <div className="fresco-film">
              <iframe
                src={CHAPEL_FILM}
                title="Sistine Chapel ceiling — cinematic 3D tour by ItalyGuides"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                loading="eager"
              />
            </div>
            <div className="cinema-shade" aria-hidden="true" />
            <div className="relief-stage" aria-hidden="true">
              <div className="relief-frame">
                <div className="relief-edge" />
                <img src={ARTWORK} alt="" />
                <span className="relief-caption">MICHELANGELO · FRESCO STUDY · 1511</span>
              </div>
            </div>
            <div className="cinema-grain" aria-hidden="true" />
            <div className="frame-lines" aria-hidden="true" />
            <div className="location-note">
              <span>CAPPELLA SISTINA · CITTÀ DEL VATICANO</span>
              <span>AN IMMERSIVE STUDY IN FOUR ACTS</span>
            </div>

            {chapters.map((chapter, index) => (
              <article className={"story-moment story-moment--" + ["one", "two", "three", "four"][index]} key={chapter.roman}>
                <p className="moment-eyebrow"><i />{chapter.eyebrow}<span>{chapter.roman} / IV</span></p>
                <h1>{chapter.title}</h1>
                <p className="moment-copy">{chapter.copy}</p>
                <div className="scene-note"><span>{chapter.place}</span><i />{chapter.year}</div>
              </article>
            ))}

            <div className="scroll-invitation" aria-hidden="true">
              <span>SCROLL TO TRAVEL THROUGH THE FRESCO</span><i />
            </div>
            <div className="side-index" aria-hidden="true"><span>01</span><i /><span>04</span></div>
          </div>
        </section>

        <footer className="colophon">
          <span>MICHELANGELO · THE CREATION OF ADAM · C. 1511</span>
          <span>FRESCO / WIKIMEDIA COMMONS</span>
          <span>CHAPEL FILM / ITALYGUIDES</span>
          <span>AURA ONE · ROMA</span>
        </footer>
      </main>
    </>
  );
}
