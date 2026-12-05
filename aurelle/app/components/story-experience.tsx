"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const chapters = {
  form: {
    index: "01",
    label: "Form",
    title: "A quieter kind of confidence.",
    copy: "We are drawn to clean lines, thoughtful proportions and silhouettes that feel natural the moment you put them on.",
    note: "A good piece does not need to ask for attention. It earns a place in your everyday life."
  },
  texture: {
    index: "02",
    label: "Texture",
    title: "Feeling is part of the design.",
    copy: "A soft knit, a fluid drape, the weight of a beautifully considered layer. The details you notice by wearing, not just by looking.",
    note: "We look for the small things that make getting dressed feel a little more special."
  },
  movement: {
    index: "03",
    label: "Movement",
    title: "Made for the life around it.",
    copy: "The pieces we reach for most are the ones that move between moments with ease: familiar, versatile and distinctly our own.",
    note: "A wardrobe should make room for you, not the other way around."
  }
} as const;

type ChapterKey = keyof typeof chapters;

export default function StoryExperience() {
  const [active, setActive] = useState<ChapterKey>("form");
  const chapter = chapters[active];

  return <>
    <section className={`manifesto story-experience story-experience--${active}`} id="story">
      <div className="story-visual">
        <Image
          className="manifesto-image story-image"
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85"
          alt="Fashion editorial exploring considered silhouettes and natural textures"
          width={1200}
          height={1500}
          sizes="(max-width:760px) 100vw, 50vw"
        />
        <span className="story-image-caption">AURELLE · THE POINT OF VIEW</span>
        <div className="story-image-index" aria-hidden="true">{chapter.index}</div>
      </div>
      <div className="manifesto-copy story-copy">
        <span className="kicker">Our story · The AURELLE point of view</span>
        <span className="story-instruction">Choose a thought to explore</span>
        <div className="story-tabs" role="group" aria-label="Explore the AURELLE story">
          {(Object.keys(chapters) as ChapterKey[]).map(key => (
            <button
              type="button"
              key={key}
              className={active === key ? "is-active" : ""}
              aria-pressed={active === key}
              onClick={() => setActive(key)}
            >{chapters[key].label}</button>
          ))}
        </div>
        <span className="story-chapter-number">{chapter.index} / 03</span>
        <h2 key={active} className="story-heading">{chapter.title}</h2>
        <p className="story-lead" aria-live="polite">{chapter.copy}</p>
        <p className="story-note">{chapter.note}</p>
        <Link className="button-dark" href="/shop">Explore the collection <ArrowRight size={14} /></Link>
      </div>
    </section>
    <section className="story-principles" aria-label="What guides AURELLE">
      <article>
        <span>01 / EDIT</span>
        <h3>Considered, not crowded.</h3>
        <p>A focused collection makes it easier to find the pieces that feel right.</p>
      </article>
      <article>
        <span>02 / FEEL</span>
        <h3>Details worth noticing.</h3>
        <p>Shape, texture and finish are part of the feeling of getting dressed.</p>
      </article>
      <article>
        <span>03 / LIVE</span>
        <h3>Your style, your story.</h3>
        <p>Take what speaks to you and make it part of your own everyday language.</p>
      </article>
    </section>
  </>;
}
