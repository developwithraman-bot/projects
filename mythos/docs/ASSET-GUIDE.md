# Art Direction — The Spark of Creation

## Core image
One full-bleed image of Michelangelo's *Creation of Adam* fills the entire viewport. The scroll interaction gradually magnifies the image around the near-touching fingertips. The painting—not UI panels or cards—is the primary attraction.

Source: Wikimedia Commons, Michelangelo, Creation of Adam 01.jpg:
https://commons.wikimedia.org/wiki/File:Michelangelo,_Creation_of_Adam_01.jpg

## Palette
- Deep Obsidian: #0D0C0B
- Warm Alabaster: #F4EFE6
- Burnished Gold: #C5A059

## Type
- Cinzel for monumental headings.
- Cormorant Garamond for expressive editorial copy.
- DM Mono for tiny index labels and progress metadata.

## Interaction
- Native browser scrolling; no scroll hijacking.
- A sticky 100svh image stage inside a 480vh scroll track.
- GSAP ScrollTrigger scrub: 0.6.
- One continuous image scale from 1.04 to 2.55, focused around the fingertip gap.
- Four editorial text moments fade and rise in at the chapter boundaries.
- No menu links, option panels, project card grid or buttons.
- Reduced-motion users retain the sequential text changes while the image stays still.

## Composition
- Keep the fingertips near the visual center during desktop and mobile crops.
- Text lives near the outer edges / lower corners and must not cover the touch point.
- Keep vignette subtle: the painting remains bright and clearly visible.
- Keep borders, grain and gold metadata very restrained.
