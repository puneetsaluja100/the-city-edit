# The City Edit

**Every city has a story.** A curated guide to India's food, culture, heritage and hidden corners.

Live site: <https://thecityedit.netlify.app>

The first edition covers **Kota, Rajasthan**. City content lives in data files rather than page code, with the aim of adding cities one at a time. [Known limitations](#known-limitations) lists what still ties the front end to Kota.

## What's in the first edition

- **Homepage** (`index.html`): an illustrated hero, four curated experiences, an interactive illustrated map of Kota, a searchable and filterable grid of places, a short editorial manifesto and a "suggest a place" section.
- **Kota guide** (`/kota/`) and **places directory** (`/kota/places/`): static, crawlable landing pages for the city.
- **Six place guides**: Kota Riverfront, Kishore Sagar, Jagmandir Palace, Garh Palace, Seven Wonders Park and the Kota Kachori trail.
- **Four experiences**: Heritage trail, Lakeside day, Photo stops and Local flavours. Each is a short, ordered route through the places.
- **English and Hindi** on the homepage and the `place.html` guides, with a language toggle.
- **Share and directions**: "Share on WhatsApp" and "Open in Google Maps" on place guides.
- **SEO and analytics**: per-page metadata, structured data, sitemap, Google Analytics 4 and a privacy notice.

## Design

The site is meant to read like a small city magazine written by a local friend ("not everything, just the things worth finding"), not like a listings directory.

- **Curation over completeness.** A few places, each with a reason to be there. Experiences are short routes, not endless lists.
- **Trust first.** Timings, fees and access rules appear only once verified. Otherwise the page says the details are pending. The Riverfront guide shows the date its entry information was checked against the official portal.
- **Editorial visual language.** Warm paper background (`#f7f5ef`), near-black ink, a terracotta accent and a soft sage, set in Playfair Display (headings, with italic emphasis) and DM Sans (body). Small letter-spaced uppercase labels and numbered cards (`01 / THE HERITAGE EDIT`) give it a printed-edition feel. Noto Sans and Noto Serif Devanagari cover Hindi text.
- **Illustration instead of stock imagery.** The hero artwork is built from CSS shapes and the city map is an inline SVG drawing ("a curated city map, not to scale"), so neither needs image files.
- **Accessible by default.** Skip link, semantic landmarks, `aria-live` regions for results, `aria-pressed` on filter chips and map pins, native `<dialog>` photo viewers (Esc closes them; the Riverfront viewer also supports arrow keys), alt text on images and `prefers-reduced-motion` handling.
- **Responsive.** Layouts adapt at several breakpoints between 480px and 850px, with a wide-screen rule at 1200px.

## How it's built

Plain HTML, CSS and vanilla JavaScript. There is no framework, bundler, package manager or build step. Content sits in JSON and small scripts render it in the browser. This follows the plan in [PLAN.md](PLAN.md) to avoid a framework, database or login system until real requirements justify them.

### Three kinds of page

| Pages | How they are produced | Why |
| --- | --- | --- |
| `index.html` | Static shell. `js/app.js` fetches `data/places/kota.json` and renders the places grid, search, filters and map pins. | One interactive page. |
| `place.html?id=<place-id>` and `experience.html?id=<experience-id>` | One template each. JS reads `id` from the query string, fetches the JSON, builds the page and updates the title, meta tags and structured data at runtime. | One template serves every place or experience without a hand-written page per entry. |
| `/kota/`, `/kota/places/`, `/kota/places/kota-riverfront/` | Hand-written static HTML with clean URLs and absolute asset paths. | Fully crawlable without JavaScript. The Riverfront guide is the first place promoted to a pre-rendered page. |

Legacy Riverfront URLs (`/kota-riverfront.html` and `/place.html?id=chambal-riverfront`) are redirected to the clean URL in `_redirects`, and the homepage links straight to the clean URL.

### Data model

**`data/places/kota.json`** is an array of places:

| Field | Purpose |
| --- | --- |
| `id`, `name`, `area`, `teaser` | Identity and card copy. |
| `category` | `food`, `heritage` or `outdoors`. Drives the filter chips and map pin colours. |
| `mapPosition` | `{x, y}` as percentages on the illustrated map. Places without it get no pin. |
| `mapsUrl` | Target of "Open in Google Maps". |
| `images.cover`, `images.gallery[]` | Card and hero image, and optional photo gallery. |
| `story` | Optional fallback body text for the place page. |
| `bestTime`, `timings`, `entryFee`, `duration` | Optional visit details shown in the "useful bits" sidebar. None are set yet, so the sidebar says details will be added after verification. |
| `status`, `symbol`, `lastChecked` | Editorial bookkeeping (`candidate` or `research-needed`). Not read by the front end yet. |

**`data/experiences/kota.json`** is an object keyed by experience id. Each entry has `kicker`, `title`, `intro`, `note` and `stops`, an ordered list of place ids.

**`data/cities.json`** is a city registry (id, name, state, tagline, `contentFile`). It is not read by any script yet.

Long-form place copy (headings, highlights, visit notes, related places) and the Hindi translations of place text live in JS objects, `placeEditorial` and `placeHindi` in `js/place.js`, with a copy of `placeHindi` in `js/app.js`. UI strings and the Hindi interface translations are in `js/i18n.js`.

### Features

- **Language switching.** `js/i18n.js` swaps elements marked `data-i18n` between English and Hindi. The choice is saved in `localStorage` (`tce-language`) and mirrored in a `?lang=` parameter so shared links open in the same language. It fires a `tce-language-change` event, which the page scripts listen for to re-render.
- **Search and filters.** Client-side substring search over name, area, teaser, category and the Hindi name and teaser. The category chips filter both the grid and the map pins.
- **Illustrated map.** An inline SVG with absolutely positioned pin buttons. It supports drag to pan, mouse-wheel and button zoom (1x to 2.4x) and a reset. Selecting a pin updates a side panel with the image, teaser and a link to the guide.
- **Photo gallery.** A native `<dialog>` viewer with previous and next controls. JSON-driven pages use `openPhotoViewer()` in `js/place.js`. The static Riverfront page has its own inline script.
- **SEO.** `js/seo.js` provides `tceSetSeo()`, which updates the title, description, canonical URL, Open Graph and Twitter tags and JSON-LD on JS-rendered pages. Static pages carry their metadata in the HTML. JSON-LD types used: `WebSite`, `CollectionPage` and `TouristAttraction`. `sitemap.xml` and `robots.txt` are maintained by hand.
- **Analytics.** `js/analytics.js` loads GA4 using the measurement ID in `js/analytics-config.js` and exposes `tceTrack()`. Custom events: `place_link_click`, `map_place_select`, `place_view` and `experience_view`. See [privacy.html](privacy.html) for the visitor-facing notice.
- **Cache busting.** Asset URLs in the HTML carry a manual `?v=YYYYMMDD-N` suffix. Bump it when you change a CSS or JS file.

## Project structure

```text
the-city-edit/
├── index.html                  Homepage: hero, experiences, map, places grid
├── place.html                  Place guide template (?id=<place-id>)
├── experience.html             Experience template (?id=<experience-id>)
├── privacy.html                Privacy and analytics notice
├── kota/
│   ├── index.html              Kota city guide (static)
│   └── places/
│       ├── index.html          Places directory (static)
│       └── kota-riverfront/
│           └── index.html      Riverfront guide (static, English only)
├── css/
│   ├── styles.css              Shared tokens, layout and homepage styles
│   ├── place.css               Place guide and photo viewer styles
│   ├── directory.css           /kota/ and /kota/places/ styles
│   └── experience.css          Experience page styles
├── js/
│   ├── app.js                  Homepage: places grid, search, filters, map
│   ├── place.js                Place guide rendering, editorial copy, viewer
│   ├── experience.js           Experience page rendering
│   ├── i18n.js                 English/Hindi strings and language switching
│   ├── seo.js                  Runtime meta tag and JSON-LD helper
│   ├── analytics.js            GA4 loader and tceTrack()
│   └── analytics-config.js     GA4 measurement ID
├── data/
│   ├── cities.json             City registry
│   ├── places/kota.json        Kota places
│   └── experiences/kota.json   Kota experiences
├── assets/images/places/kota/<place-id>/   Cover and gallery images
├── _redirects                  Netlify redirect rules
├── sitemap.xml
├── robots.txt
├── PLAN.md                     Product plan and milestones
└── README.md
```

## Run locally

This is a static website that loads JSON with `fetch()`, so serve it over a local web server rather than opening `index.html` directly.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Serve from the repo root: the static pages under `/kota/` use absolute paths such as `/css/styles.css`.

## Adding content

**A place**
1. Add images under `assets/images/places/kota/<place-id>/`.
2. Add an entry to `data/places/kota.json`. It then appears in the homepage grid, on the map (if it has `mapPosition`) and at `place.html?id=<place-id>`.
3. Optional: add long-form copy to `placeEditorial` in `js/place.js`, plus Hindi text to `placeHindi` in both `js/place.js` and `js/app.js`. Without them the page falls back to the JSON text in English.
4. Add the URL to `sitemap.xml` and a card to `kota/places/index.html`, which is hand-maintained.

**An experience**
1. Add an entry to `data/experiences/kota.json` listing existing place ids in `stops`.
2. Add its card to the experiences section of `index.html` (hand-written) and its URL to `sitemap.xml`.

## Content principles

- Recommendations are editorial; payment never guarantees a recommendation.
- Label all paid placements clearly.
- Verify opening hours, prices, access rules and visitor information before publishing, and show when they were last checked.
- Use original or properly licensed photos, video and writing.
- Keep city content in JSON so the same website can serve multiple cities. Long-form copy and Hindi translations are the current exception (see below).

## Deployment

The site is hosted on Netlify at <https://thecityedit.netlify.app>. The repository needs no build step: it is plain files that any static host can serve, and `_redirects` holds the Netlify redirect rules. Canonical URLs, `sitemap.xml` and `robots.txt` all use the `netlify.app` domain, so update them if a custom domain is added.

## Known limitations

- **Front end is still Kota-specific.** `js/app.js`, `js/place.js` and `js/experience.js` fetch `data/places/kota.json` (and the Kota experiences) directly, and `data/cities.json` is unused. A second city needs small code changes as well as new data files.
- **Some content is outside JSON.** Long-form place copy and Hindi text are in JS, and `placeHindi` is duplicated in two files. Homepage experience cards and the directory cards are hand-written HTML, so a new place or experience means edits in several files.
- **Analytics and runtime SEO are not on every page.** Only `index.html` and `place.html` load `analytics.js` and `seo.js`. `experience.html` loads only `experience.js`, so its `experience_view` event and dynamic meta tags do not fire. The static `/kota/` pages and the Riverfront guide have no analytics.
- **Hindi is partial.** The static Riverfront guide, the directory pages and the experience pages are English only.
- **Very large gallery photos.** The Riverfront gallery originals range from about 0.25 MB to 11.8 MB, and three are over 10 MB. The gallery grid loads them directly, so resize and compress them (for example to about 2000px wide) before adding more galleries.
- **Verification is incomplete.** No place has `lastChecked` set, and only the Riverfront guide has verified visit details. "Suggest a place" is a `mailto:` placeholder rather than a form.

## Roadmap

See [PLAN.md](PLAN.md) for milestones and editorial rules.

---

*This README was last checked against the code on 19 December 2026.*
