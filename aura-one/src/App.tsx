import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ARTWORK =
  "https://upload.wikimedia.org/wikipedia/commons/a/a1/Michelangelo%2C_Creation_of_Adam_01.jpg";
const HERO_VIDEO =
  "https://videos.pexels.com/video-files/6719225/6719225-hd_1920_1080_25fps.mp4";

const moments = [
  {
    eyebrow: "A STUDY IN HUMAN CONNECTION",
    index: "01 / 04",
    title: <>THE SPARK<br />OF <em>CREATION.</em></>,
    body: "A single gesture. A universe suspended between two fingertips."
  },
  {
    eyebrow: "THE INTERVAL",
    index: "02 / 04",
    title: <>BETWEEN TWO<br /><em>WORLDS.</em></>,
    body: "A hand reaches. Another answers. The space between them holds the tension of everything not yet made."
  },
  {
    eyebrow: "LIGHT / FORM / MATTER",
    index: "03 / 04",
    title: <>A MOMENT<br />MADE <em>ETERNAL.</em></>,
    body: "Fresco, shadow and human form turn a fleeting gesture into a memory that outlives its maker."
  },
  {
    eyebrow: "THE AFTERIMAGE",
    index: "04 / 04",
    title: <>WHAT WE MAKE<br /><em>REMAINS.</em></>,
    body: "Every meaningful work begins with a reach toward something that does not yet exist."
  }
];

export default function App() {
  const storyRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const percentageRef = useRef<HTMLSpanElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const story = storyRef.current;
    const image = imageRef.current;
    if (!story || !image) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const updateReadout = (progress: number) => {
        const safeProgress = Math.max(0, Math.min(1, progress));
        const percent = Math.round(safeProgress * 100);
        if (progressRef.current) {
          progressRef.current.style.transform = "scaleX(" + safeProgress + ")";
        }
        if (percentageRef.current) {
          percentageRef.current.textContent = String(percent).padStart(2, "0");
        }
        if (chapterRef.current) {
          chapterRef.current.textContent =
            safeProgress < 0.24 ? "I" :
            safeProgress < 0.50 ? "II" :
            safeProgress < 0.76 ? "III" : "IV";
        }
      };

      if (reducedMotion) {
        const panels = gsap.utils.toArray<HTMLElement>(".story-moment");
        gsap.set(panels, { autoAlpha: 0, y: 0 });
        gsap.set(".story-moment--one", { autoAlpha: 1 });
        ScrollTrigger.create({
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            updateReadout(self.progress);
            const active =
              self.progress < 0.24 ? 0 :
              self.progress < 0.50 ? 1 :
              self.progress < 0.76 ? 2 : 3;
            panels.forEach((panel, index) => {
              gsap.set(panel, { autoAlpha: index === active ? 1 : 0, y: 0 });
            });
          }
        });
      } else {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateReadout(self.progress)
          }
        });

        timeline.fromTo(
          image,
          { scale: 1.04 },
          { scale: 2.55, duration: 1, ease: "none", transformOrigin: "42% 43%" },
          0
        );

        timeline.to(".story-moment--one", {
          autoAlpha: 0,
          y: -22,
          duration: 0.045,
          ease: "none"
        }, 0.19);

        timeline.fromTo(".story-moment--two", {
          autoAlpha: 0,
          y: 28
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.055,
          ease: "none"
        }, 0.225);

        timeline.to(".story-moment--two", {
          autoAlpha: 0,
          y: -20,
          duration: 0.045,
          ease: "none"
        }, 0.465);

        timeline.fromTo(".story-moment--three", {
          autoAlpha: 0,
          y: 28
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.055,
          ease: "none"
        }, 0.51);

        timeline.to(".story-moment--three", {
          autoAlpha: 0,
          y: -20,
          duration: 0.045,
          ease: "none"
        }, 0.715);

        timeline.fromTo(".story-moment--four", {
          autoAlpha: 0,
          y: 28
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.065,
          ease: "none"
        }, 0.76);

        timeline.to({}, { duration: 0.175 }, 0.825);
      }
    }, story);

    const onVideoReady = () => ScrollTrigger.refresh();
    if (image.readyState >= 1) {
      ScrollTrigger.refresh();
    } else {
      image.addEventListener("loadedmetadata", onVideoReady, { once: true });
    }

    return () => {
      image.removeEventListener("loadedmetadata", onVideoReady);
      context.revert();
    };
  }, []);

  return (
    <>
      <header className="masthead">
        <div className="studio-mark" aria-label="Studio, Form and Future">
          <span className="studio-monogram">S</span>
          <span className="studio-name">STUDIO <i>/ FORM & FUTURE</i></span>
        </div>
        <div className="reading-progress" aria-label="Story progress">
          <span className="reading-chapter" ref={chapterRef}>I</span>
          <span className="reading-track"><i ref={progressRef} /></span>
          <span className="reading-number" ref={percentageRef}>00</span>
          <span className="reading-unit">%</span>
        </div>
      </header>

      <main>
        <section className="scroll-story" id="top" ref={storyRef} aria-label="The Spark of Creation">
          <div className="cinema">
            <div className="artwork">
              <video
                ref={imageRef}
                className="creation-image"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={ARTWORK}
                aria-label="Cinematic close-up of a classical marble sculpture in natural light"
              >
                <source src={HERO_VIDEO} type="video/mp4" />
              </video>
            </div>
            <div className="cinema-shade" aria-hidden="true" />
            <div className="cinema-grain" aria-hidden="true" />
            <div className="frame-lines" aria-hidden="true" />

            <div className="location-note" aria-hidden="true">
              <span>CAPPELLA SISTINA</span>
              <span>ROMA · CIRCA 1511</span>
            </div>

            <article className="story-moment story-moment--one">
              <p className="moment-eyebrow"><i />{moments[0].eyebrow}<span>{moments[0].index}</span></p>
              <h1>{moments[0].title}</h1>
              <p className="moment-copy">{moments[0].body}</p>
            </article>

            <article className="story-moment story-moment--two">
              <p className="moment-eyebrow"><i />{moments[1].eyebrow}<span>{moments[1].index}</span></p>
              <h2>{moments[1].title}</h2>
              <p className="moment-copy">{moments[1].body}</p>
            </article>

            <article className="story-moment story-moment--three">
              <p className="moment-eyebrow"><i />{moments[2].eyebrow}<span>{moments[2].index}</span></p>
              <h2>{moments[2].title}</h2>
              <p className="moment-copy">{moments[2].body}</p>
            </article>

            <article className="story-moment story-moment--four">
              <p className="moment-eyebrow"><i />{moments[3].eyebrow}<span>{moments[3].index}</span></p>
              <h2>{moments[3].title}</h2>
              <p className="moment-copy">{moments[3].body}</p>
              <p className="final-signoff">ART DIRECTION <b>·</b> DESIGN <b>·</b> CREATIVE TECHNOLOGY</p>
            </article>

            <div className="scroll-invitation" aria-hidden="true">
              <span>SCROLL TO MOVE THROUGH THE STORY</span>
              <i />
            </div>
          </div>
        </section>

        <footer className="colophon">
          <span>MICHELANGELO · THE CREATION OF ADAM · C. 1511</span>
          <a href="https://commons.wikimedia.org/wiki/File:Michelangelo,_Creation_of_Adam_01.jpg" target="_blank" rel="noreferrer">
            ARTWORK / WIKIMEDIA COMMONS
          </a>
          <a href="https://www.pexels.com/video/close-up-footage-of-a-sculpture-6719225/" target="_blank" rel="noreferrer">
            MOTION FOOTAGE / PEXELS
          </a>
          <span>STUDIO / FORM & FUTURE</span>
        </footer>
      </main>
    </>
  );
}
