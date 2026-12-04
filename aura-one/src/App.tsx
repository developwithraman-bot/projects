import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    number: "01",
    title: "Portrait bust of a man",
    period: "Mid-1st century CE",
    note: "VERISTIC PORTRAITURE",
    accession: "26.60.3",
    image: "https://collectionapi.metmuseum.org/api/collection/v1/iiif/252470/1362456/main-image",
    alt: "Roman marble portrait bust of a man, mid-first century CE",
    href: "https://www.metmuseum.org/art/collection/search/252470"
  },
  {
    number: "02",
    title: "Portrait bust of a young man",
    period: "Mid-3rd century CE",
    note: "LATE IMPERIAL",
    accession: "08.258.46",
    image: "https://collectionapi.metmuseum.org/api/collection/v1/iiif/248118/1400367/main-image",
    alt: "Roman marble portrait bust of a young man, mid-third century CE",
    href: "https://www.metmuseum.org/art/collection/search/248118"
  },
  {
    number: "03",
    title: "Antoninus Pius",
    period: "2nd century CE",
    note: "IMPERIAL PORTRAIT",
    accession: "03.12.1",
    image: "https://collectionapi.metmuseum.org/api/collection/v1/iiif/246984/1420264/main-image",
    alt: "Marble portrait bust of the Roman emperor Antoninus Pius",
    href: "https://www.metmuseum.org/art/collection/search/246984"
  }
];

function ArrowMark() {
  return <span className="arrow-mark" aria-hidden="true">↗</span>;
}

export default function App() {
  const rootRef = useRef<HTMLElement>(null);
  const heroFigureRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [cursorLabel, setCursorLabel] = useState("");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced) {
        gsap.from(".hero-copy > *", {
          y: 34,
          opacity: 0,
          duration: 1.05,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.12
        });
        gsap.from(".hero-figure", {
          y: 54,
          opacity: 0,
          scale: 0.97,
          duration: 1.35,
          ease: "power3.out",
          delay: 0.2
        });
        gsap.to(".hero-figure-image", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-panel",
            start: "top top",
            end: "bottom top",
            scrub: 0.8
          }
        });
        gsap.to(".hero-arch", {
          scale: 1.055,
          yPercent: -2,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-panel",
            start: "top top",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element,
          { y: reduced ? 0 : 34, opacity: reduced ? 1 : 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        const image = card.querySelector<HTMLElement>(".work-image");
        if (image && !reduced) {
          gsap.fromTo(image,
            { yPercent: 3, scale: 1.035 },
            {
              yPercent: -3,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7
              }
            }
          );
        }
      });

      if (!reduced) {
        gsap.fromTo(".quote-display",
          { xPercent: 3 },
          {
            xPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: ".quote-panel",
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          }
        );
      }

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = "scaleX(" + self.progress + ")";
          }
        }
      });
    }, root);

    const figure = heroFigureRef.current;
    const cursor = cursorRef.current;
    const supportsPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let moveX: ((value: number) => void) | undefined;
    let moveY: ((value: number) => void) | undefined;

    if (figure && supportsPointer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      moveX = gsap.quickTo(figure, "x", { duration: 0.65, ease: "power3.out" });
      moveY = gsap.quickTo(figure, "y", { duration: 0.65, ease: "power3.out" });
      const handleFigureMove = (event: PointerEvent) => {
        const bounds = figure.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        moveX?.(x * 13);
        moveY?.(y * 9);
      };
      const resetFigure = () => { moveX?.(0); moveY?.(0); };
      figure.addEventListener("pointermove", handleFigureMove);
      figure.addEventListener("pointerleave", resetFigure);
      figure.dataset.pointerBound = "true";
      figure.addEventListener("remove-pointer-handlers", () => {
        figure.removeEventListener("pointermove", handleFigureMove);
        figure.removeEventListener("pointerleave", resetFigure);
      }, { once: true });
    }

    const moveCursor = (event: PointerEvent) => {
      if (!cursor || !supportsPointer) return;
      gsap.set(cursor, { x: event.clientX, y: event.clientY });
    };
    const pointerOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a, button, .work-card");
      setCursorLabel(link ? (link.classList.contains("work-card") ? "VIEW" : "OPEN") : "");
    };
    if (supportsPointer) {
      window.addEventListener("pointermove", moveCursor, { passive: true });
      document.addEventListener("pointerover", pointerOver);
    }

    ScrollTrigger.refresh();

    return () => {
      figure?.dispatchEvent(new Event("remove-pointer-handlers"));
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", pointerOver);
      context.revert();
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  };

  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <header className="site-header">
        <a className="brand-lockup" href="#top" onClick={(event) => { event.preventDefault(); scrollTo("top"); }}>
          <span className="brand-seal">B</span>
          <span className="brand-name">BIBLIOTHECA <i>ROMANA</i></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#collection">THE COLLECTION</a>
          <a href="#essay">THE ROMAN EYE</a>
          <a href="#index">INDEX</a>
        </nav>
        <a className="header-edition" href="#collection">VOL. I <span>MMXXVI</span></a>
      </header>

      <main id="top" ref={rootRef}>
        <section className="hero-panel" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker"><span className="kicker-line" /> AN ARCHIVE OF ANCIENT FORM <span>NO. 001</span></p>
              <h1 id="hero-title">BIBLIOTHECA<br /><em>ROMANA</em></h1>
              <p className="hero-deck">A quiet study of the Roman image — its faces, ideals and the hands that gave marble a memory.</p>
              <button className="hero-link" onClick={() => scrollTo("collection")}>ENTER THE COLLECTION <span>↓</span></button>
              <div className="hero-footnote"><span>ROMAN PORTRAITURE</span><span>1ST C. BCE — 3RD C. CE</span></div>
            </div>

            <div className="hero-figure" ref={heroFigureRef}>
              <div className="hero-arch" aria-hidden="true"><i /><b /></div>
              <div className="hero-image-field">
                <img
                  className="hero-figure-image"
                  src="https://collectionapi.metmuseum.org/api/collection/v1/iiif/252470/1362456/main-image"
                  alt="Roman marble portrait bust of a man from the mid-first century CE"
                  fetchPriority="high"
                />
              </div>
              <div className="figure-label"><span>FIG. I</span><span>THE UNNAMED ROMAN</span></div>
              <div className="figure-side-note">MARBLE / IMPERIAL PERIOD</div>
            </div>
          </div>
          <div className="hero-baseline"><span>AN OPEN ARCHIVE OF THE CLASSICAL WORLD</span><span>SCROLL TO READ <b>↓</b></span></div>
          <div className="hero-number" aria-hidden="true">01</div>
        </section>

        <section className="essay-panel" id="essay" aria-labelledby="essay-title">
          <div className="essay-meta reveal">
            <span>01 / THE ROMAN EYE</span>
            <span>ON LIKENESS & MEMORY</span>
          </div>
          <div className="essay-layout">
            <div className="essay-art reveal">
              <div className="essay-art-frame">
                <img
                  src="https://collectionapi.metmuseum.org/api/collection/v1/iiif/253057/540011/main-image"
                  alt="Roman marble head of a woman, first to second century CE"
                  loading="lazy"
                />
                <span className="art-stamp">ROMA<br />AETERNA</span>
              </div>
              <p className="image-caption"><span>30.11.13</span> MARBLE HEAD OF A WOMAN · 1ST–2ND C. CE</p>
            </div>
            <div className="essay-copy reveal">
              <p className="section-kicker">THE FIRST ARCHIVE WAS THE FACE</p>
              <h2 id="essay-title">A likeness<br />made <em>lasting.</em></h2>
              <p className="essay-lead">Roman portraiture did not simply preserve beauty. It preserved presence.</p>
              <p className="essay-body">A furrow, a weathered cheek, a deliberate gaze: the sculptor made character visible in stone. These portraits were more than images. They were a public language of ancestry, authority, devotion and remembrance.</p>
              <a className="text-link" href="https://www.metmuseum.org/art/collection/search/253057" target="_blank" rel="noreferrer">READ THE OBJECT RECORD <ArrowMark /></a>
              <div className="essay-annotation"><span>01—03</span><span>IMAGO / MEMORY / MARBLE</span></div>
            </div>
          </div>
        </section>

        <section className="collection-panel" id="collection" aria-labelledby="collection-title">
          <div className="collection-head reveal">
            <div>
              <p className="section-kicker">THE READING ROOM / OBJECTS IN STONE</p>
              <h2 id="collection-title">The <em>collection.</em></h2>
            </div>
            <p className="collection-intro">Three fragments of an empire, read not as monuments, but as human expressions preserved in marble.</p>
          </div>

          <div className="collection-grid">
            {works.map((work) => (
              <a className="work-card" href={work.href} key={work.number} target="_blank" rel="noreferrer">
                <div className="work-image-frame">
                  <img className="work-image" src={work.image} alt={work.alt} loading="lazy" />
                  <span className="work-number">{work.number}</span>
                  <span className="work-open"><ArrowMark /></span>
                </div>
                <div className="work-meta">
                  <span>{work.note}</span>
                  <span>MET / {work.accession}</span>
                </div>
                <h3>{work.title}</h3>
                <p>{work.period}</p>
              </a>
            ))}
          </div>
          <div className="collection-bottom"><span>THE METROPOLITAN MUSEUM OF ART / OPEN ACCESS</span><span>03 OBJECTS SELECTED</span></div>
        </section>

        <section className="quote-panel" aria-label="The sculptor's art">
          <div className="quote-ornament" aria-hidden="true">❧</div>
          <p className="quote-kicker reveal">ARS / MEMORIA / MATERIA</p>
          <h2 className="quote-display">MARBLE<br /><em>REMEMBERS.</em></h2>
          <div className="quote-bottom"><span>THE SCULPTOR'S ART IS THE ART OF LEAVING A TRACE.</span><span>ROMA · MMXXVI</span></div>
        </section>

        <section className="index-panel" id="index" aria-labelledby="index-title">
          <div className="index-heading reveal">
            <p className="section-kicker">A SMALL INDEX OF A VAST WORLD</p>
            <h2 id="index-title">Enter the <em>archive.</em></h2>
            <p>Follow a thread through likeness, power and the afterlife of the image.</p>
          </div>
          <div className="index-list">
            <a className="index-row reveal" href="#collection">
              <span className="index-no">I.</span><span className="index-name">THE PORTRAIT</span><span className="index-note">THE FACE AS RECORD</span><ArrowMark />
            </a>
            <a className="index-row reveal" href="#essay">
              <span className="index-no">II.</span><span className="index-name">THE IDEAL</span><span className="index-note">GREEK FORM, ROMAN MEANING</span><ArrowMark />
            </a>
            <a className="index-row reveal" href="#collection">
              <span className="index-no">III.</span><span className="index-name">THE EMPEROR</span><span className="index-note">POWER MADE VISIBLE</span><ArrowMark />
            </a>
          </div>
          <div className="index-colophon"><span>BIBLIOTHECA ROMANA</span><span>AN INDEPENDENT DIGITAL ANTIQUARIUM</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top" onClick={(event) => { event.preventDefault(); scrollTo("top"); }}>BIBLIOTHECA <i>ROMANA</i></a>
        <p>A STUDY IN STONE, TIME & MEMORY.</p>
        <a href="https://www.metmuseum.org/art/collection/search?department=Greek%20and%20Roman%20Art" target="_blank" rel="noreferrer">EXPLORE THE MET COLLECTION <ArrowMark /></a>
        <span className="footer-copyright">MMXXVI</span>
      </footer>

      <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <div className={"custom-cursor" + (cursorLabel ? " is-active" : "")} ref={cursorRef} aria-hidden="true">
        <span>{cursorLabel}</span>
      </div>
    </>
  );
}
