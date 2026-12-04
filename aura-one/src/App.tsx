import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 360;
const MEDIA_ROOT = import.meta.env.VITE_MEDIA_BASE_URL || "/media";
const FRAME_ROOT = MEDIA_ROOT + "/frames";
const VIDEO_SOURCE = MEDIA_ROOT + "/sequence-all-i.mp4";
const CONTACT_EMAIL = "hello@example.com";

type AssetMode = "poster" | "frames" | "video";

const projects = [
  {
    number: "01",
    type: "DIGITAL COMMERCE",
    title: "AURELLE",
    description: "A considered world for contemporary fashion.",
    year: "2026",
    className: "project-card--aurelle",
    href: "https://aurelle.ramans.workers.dev/"
  },
  {
    number: "02",
    type: "INTERACTIVE WORLD",
    title: "EMBERFALL",
    description: "A tactile game universe built around motion.",
    year: "2026",
    className: "project-card--emberfall",
    href: "#contact"
  },
  {
    number: "03",
    type: "CONCEPT STUDY",
    title: "FORM / MEMORY",
    description: "An editorial experiment in material, type and motion.",
    year: "2026",
    className: "project-card--form",
    href: "#contact"
  }
];

function roman(progress: number) {
  if (progress < 0.25) return "I";
  if (progress < 0.55) return "II";
  if (progress < 0.8) return "III";
  return "IV";
}

function coverImage(
  context: CanvasRenderingContext2D,
  source: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  width: number,
  height: number
) {
  if (!sourceWidth || !sourceHeight) return;
  const scale = Math.max(width / sourceWidth, height / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;
  context.fillStyle = "#0D0C0B";
  context.fillRect(0, 0, width, height);
  context.drawImage(source, x, y, drawWidth, drawHeight);
}

export default function App() {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const actRef = useRef<HTMLSpanElement>(null);
  const loaderFillRef = useRef<HTMLSpanElement>(null);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [assetMode, setAssetMode] = useState<AssetMode>("poster");
  const [sceneAct, setSceneAct] = useState("I");
  const assetModeRef = useRef<AssetMode>("poster");

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas?.getContext("2d", { alpha: false, desynchronized: true });
    if (!track || !canvas || !context) return;

    let disposed = false;
    let frameBlobs: Array<Blob | undefined> = [];
    const bitmapCache = new Map<number, ImageBitmap>();
    let requestedFrame = -1;
    let renderVersion = 0;
    let renderRaf = 0;
    let resizeRaf = 0;
    let scrollProgress = 0;
    let activeAct = "I";
    let lastLoaderPercent = 0;
    const bitmapLimit = window.innerWidth <= 760 ? 6 : 12;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 760 ? 1.25 : 1.5);

    const setMode = (mode: AssetMode) => {
      assetModeRef.current = mode;
      if (!disposed) setAssetMode(mode);
    };

    const finishLoader = () => {
      if (disposed) return;
      lastLoaderPercent = 100;
      setLoaderProgress(100);
      if (loaderFillRef.current) loaderFillRef.current.style.transform = "scaleX(1)";
      window.setTimeout(() => {
        if (!disposed) setLoaderVisible(false);
      }, 280);
    };

    const drawSource = (
      source: CanvasImageSource,
      sourceWidth: number,
      sourceHeight: number
    ) => {
      coverImage(context, source, sourceWidth, sourceHeight, width, height);
    };

    const resizeCanvas = () => {
      if (disposed) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 760 ? 1.25 : 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = "#0D0C0B";
      context.fillRect(0, 0, width, height);
      if (assetModeRef.current === "video" && video?.readyState && video.readyState >= 2) {
        drawSource(video, video.videoWidth, video.videoHeight);
      } else if (assetModeRef.current === "frames" && requestedFrame >= 0) {
        requestFrame(requestedFrame);
      }
    };

    const cacheBitmap = (index: number, bitmap: ImageBitmap) => {
      const previous = bitmapCache.get(index);
      previous?.close();
      bitmapCache.delete(index);
      bitmapCache.set(index, bitmap);
      while (bitmapCache.size > bitmapLimit) {
        const oldestKey = bitmapCache.keys().next().value as number | undefined;
        if (oldestKey === undefined) break;
        bitmapCache.get(oldestKey)?.close();
        bitmapCache.delete(oldestKey);
      }
    };

    const requestFrame = (index: number) => {
      const frameIndex = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      requestedFrame = frameIndex;
      const version = ++renderVersion;
      const cached = bitmapCache.get(frameIndex);
      if (cached) {
        bitmapCache.delete(frameIndex);
        bitmapCache.set(frameIndex, cached);
        drawSource(cached, cached.width, cached.height);
        return;
      }
      const blob = frameBlobs[frameIndex];
      if (!blob) return;
      if (typeof createImageBitmap === "function") {
        createImageBitmap(blob).then((bitmap) => {
          if (disposed) {
            bitmap.close();
            return;
          }
          cacheBitmap(frameIndex, bitmap);
          if (version === renderVersion) drawSource(bitmap, bitmap.width, bitmap.height);
        }).catch(() => undefined);
      } else {
        const image = new Image();
        const url = URL.createObjectURL(blob);
        image.onload = () => {
          if (disposed) {
            URL.revokeObjectURL(url);
            return;
          }
          if (version === renderVersion) drawSource(image, image.naturalWidth, image.naturalHeight);
          URL.revokeObjectURL(url);
        };
        image.src = url;
      }
    };

    const paintCurrent = () => {
      renderRaf = 0;
      if (assetModeRef.current === "frames") {
        requestFrame(Math.round(scrollProgress * (FRAME_COUNT - 1)));
      } else if (assetModeRef.current === "video" && video && video.readyState >= 2) {
        drawSource(video, video.videoWidth, video.videoHeight);
      }
    };

    const queuePaint = () => {
      if (!renderRaf) renderRaf = window.requestAnimationFrame(paintCurrent);
    };

    const updateProgress = (progress: number) => {
      scrollProgress = Math.max(0, Math.min(1, progress));
      const current = roman(scrollProgress);
      if (progressRef.current) progressRef.current.style.transform = "scaleX(" + scrollProgress + ")";
      if (progressTextRef.current) progressTextRef.current.textContent = String(Math.round(scrollProgress * 100)).padStart(2, "0") + "%";
      if (actRef.current) actRef.current.textContent = current;
      if (current !== activeAct) {
        activeAct = current;
        setSceneAct(current);
      }
      if (assetModeRef.current === "video" && video && video.duration) {
        const nextTime = scrollProgress * video.duration;
        if (!video.seeking && Math.abs(video.currentTime - nextTime) > 0.035) {
          try { video.currentTime = nextTime; } catch { /* Wait for metadata or a seekable range. */ }
        }
      }
      queuePaint();
    };

    const loadFrames = async () => {
      if (reducedMotion) { finishLoader(); return; }
      try {
        const response = await fetch(FRAME_ROOT + "/manifest.json", { cache: "no-store" });
        if (!response.ok) throw new Error("Frame manifest is not available");
        const manifest = await response.json() as { ready?: boolean; count?: number; pattern?: string };
        if (!manifest.ready || manifest.count !== FRAME_COUNT) throw new Error("Frame sequence is not installed");
        const pattern = manifest.pattern || "frame_%04d.webp";
        const frameUrl = (index: number) =>
          FRAME_ROOT + "/" + pattern.replace("%04d", String(index + 1).padStart(4, "0"));
        frameBlobs = new Array(FRAME_COUNT);
        const concurrency = window.innerWidth <= 760 ? 4 : 8;
        let nextIndex = 0;
        let completed = 0;
        const workers = Array.from({ length: concurrency }, async () => {
          while (!disposed) {
            const index = nextIndex++;
            if (index >= FRAME_COUNT) return;
            const frameResponse = await fetch(frameUrl(index), { cache: "force-cache" });
            if (!frameResponse.ok) throw new Error("A frame could not be loaded");
            frameBlobs[index] = await frameResponse.blob();
            completed += 1;
            if (completed === 1) {
              setMode("frames");
              queuePaint();
            }
            const percent = Math.round((completed / FRAME_COUNT) * 100);
            if (percent !== lastLoaderPercent) {
              lastLoaderPercent = percent;
              setLoaderProgress(percent);
              if (loaderFillRef.current) loaderFillRef.current.style.transform = "scaleX(" + (completed / FRAME_COUNT) + ")";
            }
          }
        });
        await Promise.all(workers);
        if (disposed) return;
        setMode("frames");
        finishLoader();
        queuePaint();
      } catch {
        if (!disposed && assetModeRef.current !== "video") setMode("poster");
        finishLoader();
      }
    };

    const onVideoReady = () => {
      if (disposed || assetModeRef.current === "frames") return;
      if (reducedMotion) { setMode("poster"); finishLoader(); return; }
      setMode("video");
      finishLoader();
      queuePaint();
    };
    const onVideoSeeked = () => queuePaint();
    const onVideoError = () => {
      if (!disposed && assetModeRef.current !== "frames") setMode("poster");
      finishLoader();
    };

    resizeCanvas();
    const onResize = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resizeCanvas);
    };
    window.addEventListener("resize", onResize, { passive: true });

    if (video) {
      video.addEventListener("loadedmetadata", onVideoReady);
      video.addEventListener("loadeddata", onVideoReady);
      video.addEventListener("seeked", onVideoSeeked);
      video.addEventListener("error", onVideoError);
      video.load();
    }

    void loadFrames();

    const mediaContext = gsap.context(() => {
      const labels = [".act-one", ".act-two", ".act-three", ".act-four"];
      gsap.set(".act-one", { autoAlpha: 1, y: 0, scale: 1 });
      if (!reducedMotion) {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateProgress(self.progress)
          }
        });
        timeline.to(".act-one", { autoAlpha: 0, y: -18, duration: 0.025, ease: "none" }, 0.22);
        timeline.fromTo(".act-two", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.035, ease: "none" }, 0.235);
        timeline.fromTo(".project-card", { z: -180, autoAlpha: 0, rotationX: 7 }, { z: 0, autoAlpha: 1, rotationX: 0, duration: 0.12, stagger: 0.012, ease: "power2.out" }, 0.265);
        timeline.to(".act-two", { autoAlpha: 0, y: -20, duration: 0.025, ease: "none" }, 0.525);
        timeline.fromTo(".act-three", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.035, ease: "none" }, 0.54);
        timeline.to(".act-three", { autoAlpha: 0, y: -18, duration: 0.025, ease: "none" }, 0.765);
        timeline.fromTo(".act-four", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.035, ease: "none" }, 0.79);
        timeline.to({}, { duration: 0.175 }, 0.825);
      } else {
        gsap.set(labels, { autoAlpha: 0, clearProps: "transform" });
        gsap.set(".act-one", { autoAlpha: 1, clearProps: "transform" });
        ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            updateProgress(self.progress);
            const panel = self.progress < 0.25 ? 0 : self.progress < 0.55 ? 1 : self.progress < 0.8 ? 2 : 3;
            labels.forEach((selector, index) => {
              gsap.set(selector, { autoAlpha: panel === index ? 1 : 0, y: 0 });
            });
          }
        });
      }

      if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
          const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3.out" });
          const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3.out" });
          const handleMove = (event: PointerEvent) => {
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            rotateX(-y * 5);
            rotateY(x * 6);
          };
          const reset = () => { rotateX(0); rotateY(0); };
          card.addEventListener("pointermove", handleMove);
          card.addEventListener("pointerleave", reset);
          card.addEventListener("remove-tilt", () => {
            card.removeEventListener("pointermove", handleMove);
            card.removeEventListener("pointerleave", reset);
          }, { once: true });
        });

        gsap.utils.toArray<HTMLElement>(".magnetic").forEach((element) => {
          const xTo = gsap.quickTo(element, "x", { duration: 0.45, ease: "power3.out" });
          const yTo = gsap.quickTo(element, "y", { duration: 0.45, ease: "power3.out" });
          const move = (event: PointerEvent) => {
            const bounds = element.getBoundingClientRect();
            xTo(((event.clientX - bounds.left) / bounds.width - 0.5) * 9);
            yTo(((event.clientY - bounds.top) / bounds.height - 0.5) * 7);
          };
          const reset = () => { xTo(0); yTo(0); };
          element.addEventListener("pointermove", move);
          element.addEventListener("pointerleave", reset);
          element.addEventListener("remove-magnetic", () => {
            element.removeEventListener("pointermove", move);
            element.removeEventListener("pointerleave", reset);
          }, { once: true });
        });
      }
    }, track);

    ScrollTrigger.refresh();

    return () => {
      disposed = true;
      if (renderRaf) window.cancelAnimationFrame(renderRaf);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", onResize);
      video?.removeEventListener("loadedmetadata", onVideoReady);
      video?.removeEventListener("loadeddata", onVideoReady);
      video?.removeEventListener("seeked", onVideoSeeked);
      video?.removeEventListener("error", onVideoError);
      document.querySelectorAll(".project-card").forEach((card) => card.dispatchEvent(new Event("remove-tilt")));
      document.querySelectorAll(".magnetic").forEach((element) => element.dispatchEvent(new Event("remove-magnetic")));
      bitmapCache.forEach((bitmap) => bitmap.close());
      bitmapCache.clear();
      mediaContext.revert();
    };
  }, []);

  const jumpTo = (progress: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: start + travel * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  };

  return (
    <>
      <div className={"preloader" + (loaderVisible ? " is-visible" : " is-done")} aria-live="polite" aria-label="Loading the visual journey">
        <span className="preloader-mark">S / C</span>
        <div className="preloader-center">
          <p>AN EXPERIENCE IN FORM & LIGHT</p>
          <strong>THE SPARK<br /><em>OF CREATION</em></strong>
          <span className="preloader-track"><i ref={loaderFillRef} /></span>
          <span className="preloader-count">{String(loaderProgress).padStart(2, "0")} / 100</span>
        </div>
        <span className="preloader-year">MMXXVI</span>
      </div>

      <header className="topbar">
        <button className="wordmark" onClick={() => jumpTo(0)} aria-label="Return to the beginning">
          <span className="wordmark-seal">S</span>
          <span>STUDIO <i> / FORM & FUTURE</i></span>
        </button>
        <nav className="top-nav" aria-label="Journey navigation">
          <button onClick={() => jumpTo(0.04)}>THE SPARK</button>
          <button onClick={() => jumpTo(0.38)}>SELECTED WORK</button>
          <button onClick={() => jumpTo(0.66)}>PHILOSOPHY</button>
          <button onClick={() => jumpTo(0.91)}>CONTACT</button>
        </nav>
        <div className="nav-progress">
          <span className="nav-act" ref={actRef}>I</span>
          <span className="nav-progress-track"><i ref={progressRef} /></span>
          <span className="nav-percent" ref={progressTextRef}>00%</span>
        </div>
      </header>

      <main>
        <section className="journey-track" id="top" ref={trackRef} aria-label="The Spark of Creation">
          <div className="sticky-world" data-act={sceneAct} data-mode={assetMode}>
            <div className="fallback-world" aria-hidden="true">
              <div className="fallback-scene fallback-hands" />
              <div className="fallback-scene fallback-colonnade"><div className="columns" /></div>
              <div className="fallback-scene fallback-oculus"><div className="dome-rings" /></div>
              <div className="fallback-scene fallback-forum"><div className="forum-arches" /></div>
            </div>
            <canvas className="sequence-canvas" ref={canvasRef} aria-label="Scroll-controlled cinematic sequence" />
            <video className="source-video" ref={videoRef} src={VIDEO_SOURCE} preload="metadata" muted playsInline crossOrigin="anonymous" aria-hidden="true" />
            <div className="world-vignette" />
            <div className="world-grain" />
            <div className="world-frame" />
            <div className="world-coordinates" aria-hidden="true"><span>41° 54′ 10″ N</span><span>12° 27′ 15″ E</span></div>
            <div className="world-caption" aria-hidden="true"><span>AN EXERCISE IN CONTINUITY</span><span>NO CAMERA SHAKE / NO CUTS</span></div>

            <div className="act-layer act-one" aria-labelledby="hero-title">
              <div className="act-one-copy">
                <p className="eyebrow"><i /> A STUDY IN LIGHT, SPACE & MOTION <span>01 / 04</span></p>
                <h1 id="hero-title">THE SPARK<br /><em>OF CREATION.</em></h1>
                <p className="act-lead">Where the human hand meets the infinite — a digital journey through art, architecture and imagination.</p>
                <button className="outline-link magnetic" onClick={() => jumpTo(0.28)}>
                  <span>ENTER THE WORLD</span><b>↓</b>
                </button>
              </div>
              <div className="hand-caption"><span>ADAM / THE HUMAN</span><i>01 — THE INTERVAL</i><span>THE CREATOR / DIVINE</span></div>
              <div className="act-side-note">THE MOMENT BEFORE CONTACT</div>
            </div>

            <div className="act-layer act-two" id="projects" aria-labelledby="works-title">
              <div className="works-heading">
                <p className="eyebrow"><i /> THE PORTFOLIO / SELECTED WORKS <span>02 / 04</span></p>
                <h2 id="works-title">MADE TO<br /><em>MOVE.</em></h2>
                <p>Digital worlds with a sense of place, purpose and presence.</p>
              </div>
              <div className="project-orbit">
                {projects.map((project) => (
                  <a className={"project-card " + project.className} href={project.href} key={project.number} onClick={(event) => { if (project.href === "#contact") { event.preventDefault(); jumpTo(0.92); } }}>
                    <span className="project-index">{project.number} <i> / {project.year}</i></span>
                    <span className="project-type">{project.type}</span>
                    <strong>{project.title}</strong>
                    <span className="project-description">{project.description}</span>
                    <span className="project-link">EXPLORE <b>↗</b></span>
                  </a>
                ))}
              </div>
              <div className="architecture-note"><span>02</span><span>THE COLONNADE / A STUDY OF RHYTHM</span></div>
            </div>

            <div className="act-layer act-three" aria-labelledby="philosophy-title">
              <div className="oculus-copy">
                <p className="eyebrow"><i /> THE OCULUS / PRINCIPLES <span>03 / 04</span></p>
                <p className="oculus-overline">DESIGN IS NOT DECORATION.</p>
                <h2 id="philosophy-title">FORM FOLLOWS<br /><em>FEELING.</em></h2>
                <div className="principles">
                  <p><span>01</span> CLARITY BEFORE COMPLEXITY</p>
                  <p><span>02</span> MOTION WITH MEANING</p>
                  <p><span>03</span> DETAILS THAT REWARD ATTENTION</p>
                </div>
              </div>
              <div className="light-beam-label">LIGHT / MATERIAL / INTENTION</div>
            </div>

            <div className="act-layer act-four" id="contact" aria-labelledby="contact-title">
              <div className="contact-copy">
                <p className="eyebrow"><i /> THE CELESTIAL FORUM / NEXT CHAPTER <span>04 / 04</span></p>
                <p className="contact-overline">THE NEXT GREAT WORK BEGINS</p>
                <h2 id="contact-title">LET'S MAKE<br /><em>IT MATTER.</em></h2>
                <p className="contact-lead">For ambitious ideas, meaningful digital experiences and work that deserves to be remembered.</p>
                <a className="outline-link magnetic" href={"mailto:" + CONTACT_EMAIL}>
                  <span>START A CONVERSATION</span><b>↗</b>
                </a>
              </div>
              <div className="horizon-caption"><span>ROMA AETERNA</span><span>THE JOURNEY CONTINUES</span></div>
            </div>
          </div>
        </section>

        <section className="afterword" aria-label="Credits and studio information">
          <div className="afterword-title">
            <span>STUDIO / MMXXVI</span>
            <span>ART DIRECTION · CREATIVE TECHNOLOGY · DIGITAL CRAFT</span>
          </div>
          <p>Inspired by Michelangelo's <em>The Creation of Adam</em> and the spatial language of Roman monumental architecture. The cinematic sequence is designed as a modular, replaceable media system.</p>
          <div className="afterword-bottom">
            <span>VISUAL STUDY — NOT AN ARCHITECTURAL RECONSTRUCTION</span>
            <a href="https://commons.wikimedia.org/wiki/File:Creation_of_Adam_Michelangelo.jpg" target="_blank" rel="noreferrer">FRESCO REFERENCE / WIKIMEDIA COMMONS ↗</a>
            <span>© 2026</span>
          </div>
        </section>
      </main>
    </>
  );
}
