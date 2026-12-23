# KYO regression protocol

KYO uses an iterative regression loop rather than treating a successful deploy as proof that a build is correct.

## Automated source checks

Run from the kyo directory:

\`\`\`sh
node --test tests/regression.test.mjs
\`\`\`

The suite pins SHA-256 fingerprints of the original hero markup, React composition, liquid/thermal shader module, canonical hero CSS, and identity CSS. Any accidental edit to those protected sections fails the suite.

It also checks the two portal triggers, six-frame cylinder, unique gallery image sources, local-only image handling, mobile/reduced-motion fallbacks, and Worker routes.

## Browser regression pass

After source tests pass and before/after deployment, inspect these states at desktop and mobile widths:

1. Hero at its initial state; test reveal, thermal, chrome, pointer and drag interactions.
2. Portal 01 at entry, middle progress, exit, and reverse scroll.
3. First image environment with all image assets loaded.
4. Portal 02 at entry, middle progress, exit, and reverse scroll.
5. Six-frame cylinder at the first, middle, and final frames.
6. Local image replacement with one image and with several images; confirm images remain local.
7. Final archive and end-of-journey state.
8. Reduced-motion layout and no-WebGL CSS fallback.

## Refinement rule

For each failed check: record the observed failure, isolate the affected layer, make the smallest fix, rerun the targeted check, then rerun the full source suite and affected browser states. A fix is not accepted when it creates a regression elsewhere.

Do not claim console, GPU, frame-rate, or browser interaction verification unless those signals were actually observed.