# AURA ONE — The Spark of Creation

A full-bleed, scroll-led digital art experience built around classical mythology and Renaissance painting.

## Experience

- One persistent, full-viewport visual stage; the artwork is the page, not a card gallery.
- Four full-bleed painting states (Creation of Adam, Galatea, Apollo and Daphne, and Birth of Venus) transition inside the same canvas using scroll-linked horizontal mask reveals.
- The opening painting holds as the visitor enters; the camera then moves through each visual chapter with slow zoom and parallax.
- Two companion artwork fragments float at the edges of the main composition as atmospheric layers, never as a gallery or card grid.
- Four short editorial passages fade and reveal in sequence, with small typography positioned away from the focal area.
- Native vertical scroll and trackpad movement drive the cinematic timeline. Horizontal touch swipes and arrow keys move to the previous or next chapter.
- GSAP ScrollTrigger scrubs the motion in both directions without hijacking native scroll.
- Responsive image crops, touch handling and reduced-motion support.

## Stack

React 19, TypeScript, Vite, GSAP 3 and ScrollTrigger.

## Run locally

~~~bash
cd aura-one
npm install
npm run dev
~~~

Build:

~~~bash
npm run check
npm run build
npm run preview
~~~

## Artwork

The main artwork is Michelangelo's *Creation of Adam*, held in the Sistine Chapel. The other visual chapters use public-domain or public-domain-mark reproductions of classical paintings hosted on Wikimedia Commons:

- Michelangelo — *The Creation of Adam*: https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg
- Raphael — *The Triumph of Galatea*: https://commons.wikimedia.org/wiki/File:Raphael%27s_Triumph_of_Galatea_01.jpg
- Nicolas Poussin — *Apollo and Daphne*: https://commons.wikimedia.org/wiki/File:Poussin_Apollo_and_Daphne.jpg
- Sandro Botticelli — *The Birth of Venus*: https://commons.wikimedia.org/wiki/File:Botticelli_Venus.jpg

Check each Commons file page for jurisdiction-specific reuse terms if redistributing the images separately.

## Deployment

Standalone project in the projects monorepo:
https://aura-one.ramans.workers.dev/

The existing GitHub Actions deployment workflow is `.github/workflows/aura-one-deploy.yml`. It builds the app and deploys the `aura-one` Worker on pushes to `main` that touch this folder. AURELLE and EMBERFALL are separate projects.
