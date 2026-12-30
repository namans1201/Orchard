# Orchard: the `dev` look

A reworked version of the Orchard page, with editing-app mockups on gradient
backgrounds, scroll reveals and a closing call to action.

For the project overview, section list and setup, see the README on `main`.

## What this branch changes

### New components

| File | Purpose |
| --- | --- |
| `src/components/FadeInOnScroll.tsx` | Reusable intersection-observer wrapper that reveals children as they enter the viewport. 48 lines. |
| `src/components/CTABanner.tsx` | Closing call-to-action band. 26 lines. |

### Substantially reworked

`Hero`, `StickyScrollSection`, `BentoTabs`, `FAQAccordion`, `Intelligence`,
`CreatorBanner` and `index.css`.

`HighlightsGallery`, `TransitionsGrid`, `IPadFeatures`, `SoundEditing`,
`VideoEditing`, `Workflows` and `App.tsx` receive smaller adjustments, mostly to
wrap sections in the new scroll-reveal component.

## Status

`main` and `dev` are two looks for the same page, kept separate on purpose. The
scroll reveals, the mockups and the closing call to action exist only here.

## Run

```bash
npm install
npm run dev
```
