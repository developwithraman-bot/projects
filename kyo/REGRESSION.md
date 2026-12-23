# KYO regression protocol

KYO is intentionally reduced to two sections: the protected hero and one image carousel.

## Automated source checks

Run from the kyo directory:

    node --test tests/regression.test.mjs

The suite pins SHA-256 fingerprints of the original hero markup, React composition, liquid/thermal shader module, canonical hero CSS and identity CSS.

It also checks that:
- Exactly one carousel exists after the hero.
- There are five unique image slides.
- Previous/next, keyboard, touch and pointer navigation are present.
- Mobile and reduced-motion styles exist.
- All portal, tunnel, cylindrical-gallery and scroll-pinning systems remain removed.

## Browser regression pass

After every deployment, inspect desktop and mobile:

1. Hero at initial load. Check REVEAL, THERMAL, CHROME, pointer movement and drag.
2. Carousel first image and first/last disabled states.
3. Previous/next buttons and slide counter.
4. Keyboard left/right navigation.
5. Touch swipe on mobile and pointer drag on desktop.
6. Image loading, responsive cropping and no horizontal page overflow.
7. Confirm scrolling is ordinary page scrolling: no pinned sections, portals, tunnels or automatic movement.
8. Confirm reduced-motion setting removes carousel easing.

## Refinement rule

For each failed check: record the observed failure, isolate the affected layer, make the smallest fix, rerun the targeted check, then rerun the full source suite and affected browser states. A fix is not accepted if it creates a regression elsewhere.

Do not claim console, GPU, frame-rate or browser interaction verification unless those signals were actually observed.
