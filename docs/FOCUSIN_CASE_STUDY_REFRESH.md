# Focusin case study · 15 December 2026

The page follows one decision from a menu bar check-in to a timed break. The
hero pairs the same Window Breath suggestion in two appearances. The walkthrough
uses a separate Scattered example for Focus, then shows Tired and Window Breath
for Break due and Break. All images show the December SwiftUI development build
with sample data.

## Media

Run `npm run media:focusin` from the portfolio root with the sibling Focusin
repository available. The hero comes from `../focusin/docs/evidence/orbit/focusin.png`.
Set `FOCUSIN_CAPTURES` to the folder containing the native renders below. The
default is `../focusin/.build-local/orbit-qa`. These local renders are only
needed to regenerate the committed WebPs.

| Source | Walkthrough stage |
| --- | --- |
| light-focusing.png | Focus |
| light-break-due.png | Break due |
| dark-breaking.png | Break |

Keep the intrinsic image sizes in the page and Open Graph metadata aligned
with the generator output. The source app's `docs/ORBIT_UI_QA.md` records the
temporary native window checks and fallback Swift test runner. Standard XCTest,
signed integration checks and beta feedback remain pending.

## Portfolio checks

Run `npx playwright test focusin.spec.ts portfolio.spec.ts --grep Focusin`
for keyboard navigation, recovery scenarios, evidence, image loading, horizontal
overflow and automated accessibility checks at 1440, 390 and 320 pixels.
