# FORMA — dear you ♡

A small, scrollable love-note website: soft pink editorial styling, hand-drawn hearts, an original teddy-bear illustration, plush-toy photography, gentle scroll reveals and a few tiny interactive surprises.

## Stack

- Next.js App Router, React and TypeScript
- GSAP + ScrollTrigger for lightweight scroll reveals and gentle floating motion
- CSS illustrations and responsive layouts
- Lucide React icons

The experience intentionally uses native scrolling and does not require a WebGL scene, database, API credentials or a heavy animation runtime. It respects reduced-motion preferences and keeps the interactions keyboard-accessible.

## Local development

From the repository root, run: cd forma && npm install && npm run dev

Open http://localhost:3000.

## Images and character artwork

The teddy-bear sticker is an original inline SVG illustration created for this site. Photography is embedded from Unsplash and credited in the footer:

- [Minha Baek — pink and white bear plush toy](https://unsplash.com/photos/pink-and-white-bear-plush-toy-QXqBcIsbgiw)
- [Jason Leung — colourful assortment of stuffed toys](https://unsplash.com/photos/a-colorful-assortment-of-cute-stuffed-toys-gGaupc9rcZ4)

The site does not use Hello Kitty or Disney's Winnie-the-Pooh artwork. It uses an original bear illustration instead, avoiding unlicensed character assets in a publicly shareable website.

## Quality checks

Run npm run typecheck and npm run build from the forma directory.
