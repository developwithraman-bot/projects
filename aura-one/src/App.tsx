import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SculptureScene from "./SculptureScene";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { id: "disturbance", label: "Disturbance", number: "01" },
  { id: "pressure", label: "Pressure", number: "02" },
  { id: "crossing", label: "The crossing", number: "03" },
  { id: "new-world", label: "New world", number: "04" },
  { id: "return", label: "Return", number: "05" }
];

function Arrow() {
  return <span className="arrow-mark" aria-hidden="true">↗</span>;
}

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [cursorActive, setCursorActive] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 760);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded || !mainRef.current) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 761px)").matches;
    let lenis: Lenis | undefined;
    let lenisTicker: ((time: number) => void) | undefined;

    if (desktop && !reducedMotion) {
      lenis = new Lenis({
        duration: 1.12,
        smoothWheel: true,
        wheelMultiplier: 0.88,
        easing: (value: number) => 1 - Math.pow(1 - value, 4)
      });
      lenis.on("scroll", ScrollTrigger.update);
      lenisTicker = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".chapter");
      panels.forEach((panel, index) => {
        const copy = panel.querySelector<HTMLElement>(".chapter-copy");
        const triggerOptions = {
          trigger: panel,
          start: desktop && !reducedMotion ? "top top" : "top bottom",
          end: desktop && !reducedMotion ? "+=105%" : "bottom center",
          pin: desktop && !reducedMotion,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => setActiveChapter(index),
          onEnterBack: () => setActiveChapter(index),
          onUpdate: (self: { progress: number }) => {
            window.dispatchEvent(new CustomEvent("elsewhere:scroll", {
              detail: {
                progress: (index + self.progress) / panels.length,
                chapter: index,
                local: self.progress
              }
            }));
            if (progressRef.current) {
              const amount = (index + self.progress) / panels.length;
              progressRef.current.style.transform = "scaleX(" + amount + ")";
            }
          }
        };

        const timeline = gsap.timeline({ scrollTrigger: triggerOptions });
        if (copy && !reducedMotion) {
          timeline.fromTo(copy,
            { y: 48, opacity: 0.25 },
            { y: 0, opacity: 1, ease: "none", duration: 0.42 }
          );
        }
        timeline.to({}, { duration: 0.58 });
      });

      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = "scaleX(" + self.progress + ")";
          }
        }
      });
    }, mainRef);

    const moveCursor = (event: PointerEvent) => {
      if (!cursorRef.current || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const hoverChange = (event: Event) => {
      const detail = (event as CustomEvent<{ active: boolean }>).detail;
      setCursorActive(Boolean(detail?.active));
    };
    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("elsewhere:hover", hoverChange);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
      if (lenisTicker) gsap.ticker.remove(lenisTicker);
      lenis?.destroy();
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("elsewhere:hover", hoverChange);
    };
  }, [loaded]);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <>
      <div className={"preloader" + (loaded ? " is-done" : "")} aria-hidden={loaded}>
        <div className="preloader-mark">ELSE<span>WHERE</span></div>
        <div className="preloader-bottom"><span>A STUDY IN CHANGE</span><span>01 — 05</span></div>
        <div className="preloader-line"><span /></div>
      </div>

      <SculptureScene />
      <div className="film-grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <header className="site-header">
        <a className="wordmark" href="#disturbance" onClick={(event) => { event.preventDefault(); jumpTo("disturbance"); }}>
          ELSEWHERE<span>®</span>
        </a>
        <span className="header-note">AN EXPERIMENT IN FORM <i>·</i> 2026</span>
        <button className="header-action" onClick={() => jumpTo("return")}>FOLLOW THE FORM <Arrow /></button>
      </header>

      <aside className="chapter-rail" aria-label="Story chapters">
        <span className="rail-caption">THE JOURNEY</span>
        {chapters.map((item, index) => (
          <button
            key={item.id}
            className={"rail-item" + (activeChapter === index ? " is-active" : "")}
            onClick={() => jumpTo(item.id)}
            aria-label={`Go to chapter ${item.number}: ${item.label}`}
            aria-current={activeChapter === index ? "step" : undefined}
          >
            <span>{item.number}</span><i />
          </button>
        ))}
      </aside>

      <main id="main" ref={mainRef}>
        <section className="chapter chapter-one" id="disturbance" data-tone="light" aria-labelledby="chapter-one-title">
          <div className="chapter-copy copy-one">
            <p className="eyebrow"><span className="eyebrow-index">01</span> THE FIRST DISTURBANCE <span className="eyebrow-rule" /></p>
            <h1 id="chapter-one-title">EVERYTHING<br />BEGINS WITH<br /><em>A DISTURBANCE.</em></h1>
            <p className="chapter-description">A form appears in the quiet. It waits for the smallest change — the pressure of a fingertip, the beginning of a new direction.</p>
            <button className="text-action" onClick={() => jumpTo("pressure")}>TOUCH THE SURFACE <span>↓</span></button>
          </div>
          <div className="scene-caption scene-caption-one"><span>FIG. 01</span><span>AN OBJECT, BEFORE IT CHANGES</span></div>
          <div className="interaction-note"><i /> MOVE YOUR CURSOR OVER THE FORM</div>
          <span className="chapter-coordinate">18° 32' 04.8"N / 73° 51' 24.0"E</span>
        </section>

        <section className="chapter chapter-two" id="pressure" data-tone="warm" aria-labelledby="chapter-two-title">
          <div className="chapter-copy copy-two">
            <p className="eyebrow"><span className="eyebrow-index">02</span> PRESSURE</p>
            <h2 id="chapter-two-title">PRESSURE<br />DOESN'T ALWAYS<br /><em>DESTROY.</em></h2>
            <p className="chapter-description">Sometimes it reveals what was hidden. The surface gives way, the edges soften, and the familiar begins to stretch into something else.</p>
            <div className="chapter-micro">FORM / TENSION / RELEASE</div>
          </div>
          <div className="scene-caption"><span>FIG. 02</span><span>THE MOMENT BEFORE TRANSFORMATION</span></div>
        </section>

        <section className="chapter chapter-three" id="crossing" data-tone="blue" aria-labelledby="chapter-three-title">
          <div className="chapter-copy copy-three">
            <p className="eyebrow"><span className="eyebrow-index">03</span> THE CROSSING</p>
            <h2 id="chapter-three-title">EVERY ENDING<br />IS A DOOR TO<br /><em>SOMETHING UNSEEN.</em></h2>
            <p className="chapter-description">A passage opens inside the shape. The camera moves through its centre — leaving one world behind without ever cutting away.</p>
          </div>
          <div className="scene-caption"><span>FIG. 03</span><span>PASSAGE THROUGH THE UNKNOWN</span></div>
          <span className="edge-word">ELSEWHERE</span>
        </section>

        <section className="chapter chapter-four" id="new-world" data-tone="green" aria-labelledby="chapter-four-title">
          <div className="chapter-copy copy-four">
            <p className="eyebrow"><span className="eyebrow-index">04</span> THE NEW WORLD</p>
            <h2 id="chapter-four-title">WHAT WE BECOME<br />IS NEVER EXACTLY<br /><em>WHAT WE WERE.</em></h2>
            <p className="chapter-description">The original form is no longer singular. Its fragments find new paths, new gravity, new ways to belong to the world around them.</p>
            <div className="chapter-micro">FRAGMENT / MOVEMENT / POSSIBILITY</div>
          </div>
          <div className="scene-caption"><span>FIG. 04</span><span>A WORLD MADE FROM WHAT REMAINS</span></div>
        </section>

        <section className="chapter chapter-five" id="return" data-tone="light" aria-labelledby="chapter-five-title">
          <div className="chapter-copy copy-five">
            <p className="eyebrow"><span className="eyebrow-index">05</span> RETURN</p>
            <h2 id="chapter-five-title">CHANGE LEAVES<br /><em>A SHAPE BEHIND.</em></h2>
            <p className="chapter-description">What returns is not what began. The surface remembers every touch. Start again, and discover what else it can become.</p>
            <button className="restart-action" onClick={() => jumpTo("disturbance")}>BEGIN AGAIN <Arrow /></button>
          </div>
          <div className="final-signoff"><span>THE SHAPE OF ELSEWHERE</span><span>A STUDY IN CHANGE / 2026</span><span>END — BEGIN</span></div>
        </section>
      </main>

      <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <div className={"custom-cursor" + (cursorActive ? " is-active" : "")} ref={cursorRef} aria-hidden="true">
        <span>{cursorActive ? "TOUCH" : ""}</span>
      </div>
      <div className="page-marker" aria-hidden="true"><span>{String(activeChapter + 1).padStart(2, "0")}</span> / 05</div>
    </>
  );
}
