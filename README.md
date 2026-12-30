# Orchard

A single-page Apple-style product marketing site, built as a front-end study in
scroll-driven layout and sectioned storytelling. The page is composed of 14
independent section components stacked inside one scroll container, on a black
canvas with Tailwind utility styling.

There is no backend, no routing and no data fetching. Everything is static
presentation.

## Stack

- React 19 with TypeScript
- Vite
- Tailwind CSS utility classes
- 6 runtime dependencies

## Structure

`src/App.tsx` mounts the sections in fixed order. Each file under
`src/components/` owns one band of the page:

```
src/
  App.tsx                       section order and page shell
  components/
    GlobalNav.tsx               top-level Apple-style nav
    LocalNav.tsx                sticky product sub-nav
    Hero.tsx                    opening hero
    CreatorBanner.tsx           creator callout band
    HighlightsGallery.tsx       horizontal highlight reel
    VideoEditing.tsx            video feature band
    VisualSearchTabs.tsx        tabbed visual search feature
    Intelligence.tsx            intelligence feature band
    TransitionsGrid.tsx         transitions grid
    SoundEditing.tsx            audio feature band
    Workflows.tsx               workflow feature band
    IPadFeatures.tsx            device feature grid
    FAQAccordion.tsx            expandable FAQ
    Footer.tsx                  site footer
    StickyScrollSection.tsx     shared sticky-scroll wrapper
```

## Run

```bash
npm install
npm run dev
```

The dev server prints its URL on start.

```bash
npm run build     # production build
```

## Branches

The two branches are two looks for the same page. They are kept separate on purpose.

| Branch | What it looks like |
| --- | --- |
| `main` (default) | The original page. Photos fill the sections, and each one changes as you scroll through its text. |
| `dev` | The reworked page. The hero and the Intelligence section show editing-app mockups on gradient backgrounds. It adds `CTABanner.tsx`, a closing call to action, and `FadeInOnScroll.tsx`, which reveals sections as they come into view. |

To see the other look, run `git switch dev`, then `npm install` and `npm run dev`.
