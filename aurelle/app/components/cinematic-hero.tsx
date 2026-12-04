"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./cinematic-hero.module.css";

type Chapter = {
  number: string;
  label: string;
  title: string;
  copy: string;
  align: "left" | "right";
};

const chapters: Chapter[] = [
  {
    number: "01",
    label: "THE REVEAL",
    title: "The moment before the touch.",
    copy: "A single gesture holds an entire world in suspension.",
    align: "left"
  },
  {
    number: "02",
    label: "THE APPROACH",
    title: "Closer to the impossible.",
    copy: "The frame draws inward. Everything gathers around the space between two hands.",
    align: "right"
  },
  {
    number: "03",
    label: "THE DETAIL",
    title: "A distance measured in millimetres.",
    copy: "A small opening becomes the centre of the universe.",
    align: "left"
  },
  {
    number: "04",
    label: "THE TRANSFORMATION",
    title: "One gesture. Infinite stories.",
    copy: "The image loosens, dissolves, and finds itself again.",
    align: "right"
  },
  {
    number: "05",
    label: "THE ENVIRONMENT",
    title: "A world painted overhead.",
    copy: "The view expands beyond one scene to the monumental space that holds it.",
    align: "left"
  },
  {
    number: "06",
    label: "THE REVEAL",
    title: "The art of becoming.",
    copy: "A considered world, revealed one layer at a time.",
    align: "right"
  }
];

const creationImage =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Creaci%C3%B3n_de_Ad%C3%A1n.jpg/3840px-Creaci%C3%B3n_de_Ad%C3%A1n.jpg";
const handsImage =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Creation_of_Adam_%28Michelangelo%29_Detail.jpg/1200px-Creation_of_Adam_%28Michelangelo%29_Detail.jpg";
const ceilingImage =
  "https://upload.wikimedia.org/wikipedia/commons/0/07/CAPPELLA_SISTINA_Ceiling.jpg";

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export default function CinematicHero() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const track = trackRef.current;
        const stage = stageRef.current;
        if (!track || !stage) return;

        const travel = Math.max(1, track.offsetHeight - window.innerHeight);
        const progress = clamp(-track.getBoundingClientRect().top / travel);
        const chapterIndex = Math.min(
          chapters.length - 1,
          Math.floor(progress * chapters.length)
        );

        const detailIn = clamp((progress - 0.25) / 0.17);
        const detailOut = 1 - clamp((progress - 0.53) / 0.16);
        const detailReveal = Math.min(detailIn, detailOut);
        const ceilingReveal = clamp((progress - 0.65) / 0.22);

        stage.style.setProperty("--progress", String(progress));
        stage.style.setProperty("--base-scale", String(1.055 + progress * 0.32));
        stage.style.setProperty("--base-x", (progress * -2.1).toFixed(2) + "%");
        stage.style.setProperty("--base-y", (progress * -1.1).toFixed(2) + "%");
        stage.style.setProperty("--detail-inset", (100 - detailReveal * 100).toFixed(2) + "%");
        stage.style.setProperty("--detail-opacity", String(detailReveal));
        stage.style.setProperty("--detail-scale", String(1.08 + progress * 0.15));
        stage.style.setProperty("--ceiling-inset", (100 - ceilingReveal * 100).toFixed(2) + "%");
        stage.style.setProperty("--ceiling-opacity", String(ceilingReveal));
        stage.style.setProperty("--ceiling-scale", String(1.12 - ceilingReveal * 0.08));

        if (chapterIndex !== activeIndexRef.current) {
          activeIndexRef.current = chapterIndex;
          setActiveIndex(chapterIndex);
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const moveToChapter = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = Math.min(
      chapters.length - 1,
      Math.max(0, activeIndexRef.current + direction)
    );
    if (nextIndex === activeIndexRef.current) return;

    const travel = track.offsetHeight - window.innerHeight;
    const target = window.scrollY - track.getBoundingClientRect().top +
      (nextIndex / (chapters.length - 1)) * travel;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      ((event.clientX - rect.left) / rect.width) * 100 + "%"
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      ((event.clientY - rect.top) / rect.height) * 100 + "%"
    );
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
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
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      moveToChapter(dx < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      moveToChapter(1);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      moveToChapter(-1);
    }
  };

  const chapter = chapters[activeIndex];

  return (
    <section
      ref={trackRef}
      className={styles.track}
      aria-label="AURELLE cinematic story"
    >
      <div
        ref={stageRef}
        className={styles.stage}
        tabIndex={0}
        aria-label="Cinematic artwork. Scroll or swipe to move through the story."
        onPointerMove={onPointerMove}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={onKeyDown}
      >
        <div className={styles.baseLayer} aria-hidden="true">
          <Image
            src={creationImage}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className={styles.artwork}
          />
        </div>

        <div className={styles.detailLayer} aria-hidden="true">
          <Image
            src={handsImage}
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className={styles.artwork}
          />
        </div>

        <div className={styles.ceilingLayer} aria-hidden="true">
          <Image
            src={ceilingImage}
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className={styles.artwork}
          />
        </div>

        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.lightField} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />

        <div
          className={
            styles.copy +
            (chapter.align === "right" ? " " + styles.copyRight : "")
          }
          aria-live="polite"
        >
          <span className={styles.eyebrow}>
            AURELLE <span>—</span> {chapter.number} / 06
          </span>
          <span className={styles.chapterLabel}>{chapter.label}</span>
          <div className={styles.copyBody} key={chapter.number}>
            {activeIndex === 0 ? (
              <h1>{chapter.title}</h1>
            ) : (
              <h2>{chapter.title}</h2>
            )}
            <p>{chapter.copy}</p>
            {activeIndex === 5 && (
              <Link href="/shop" className={styles.collectionLink}>
                Explore the collection <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </div>

        <div className={styles.bottomRail} aria-hidden="true">
          <span className={styles.scrollHint}>
            {activeIndex === 0 ? "SCROLL TO ENTER" : "AURELLE · THE ART OF BECOMING"}
          </span>
          <div className={styles.progressTrack}>
            <span className={styles.progressFill} />
          </div>
          <span className={styles.chapterCounter}>
            0{activeIndex + 1} <i>/</i> 06
          </span>
        </div>

        <p className={styles.credit}>
          <a href="https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg" target="_blank" rel="noreferrer">
            Michelangelo · The Creation of Adam
          </a>
          <span> · </span>
          <a href="https://commons.wikimedia.org/wiki/File:CAPPELLA_SISTINA_Ceiling.jpg" target="_blank" rel="noreferrer">
            Ceiling photograph: Qypchak · CC BY-SA 3.0
          </a>
        </p>
      </div>
    </section>
  );
}
