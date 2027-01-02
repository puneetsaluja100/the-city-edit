# The City Edit

**Every city has a story.** A curated guide to India's food, culture, heritage and hidden corners.

Live site: <https://thecityedit.netlify.app>

The first edition covers **Kota, Rajasthan**. City content lives in data files rather than page code, with the aim of adding cities one at a time. [Known limitations](#known-limitations) lists what still ties the front end to Kota.

## What's in the first edition

- **Homepage** (`index.html`): a photo-led hero, four curated experiences, an interactive illustrated map of Kota, a searchable and filterable grid of places, a short editorial manifesto and a "suggest a place" section.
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
- **Editorial visual language.** Warm paper (`#faf8f3`), deep forest green, terracotta accents and soft sand, set in Playfair Display (headings, with italic emphasis) and DM Sans (body). The shared `css/editorial.css` layer aligns spacing, typography, contrast, navigation, card surfaces and touch controls across the site. Noto Sans and Noto Serif Devanagari cover Hindi text.
- **Real place photography.** The homepage uses an existing photo of the Chambal Riverfront; experience heroes use the first stop’s existing cover. Place and directory cards share a readable photo-led layout. The illustrated SVG atlas remains a curated, approximate map (not to scale). No new stock or generated images were introduced.
- **Accessible by default.** Skip link, semantic landmarks, `aria-live` regions for results, `aria-pressed` on filter chips and map pins, native `<dialog>` photo viewers (Esc closes them; the Riverfront viewer also supports arrow keys), alt text on images and `prefers-reduced-motion` handling.
- **Responsive.** Layouts adapt at several breakpoints between 480px and 850px, with a wide-screen rule at 1200px.

## How it's built

Plain HTML, CSS and vanilla JavaScript. There is no framework, bundler, package manager or build step. Content sits in JSON and small scripts render it in the browser. This follows the plan in [PLAN.md](PLAN.md) to avoid a framework, database or login system until real requirements justify them.

### Three kinds of page

| Pages | How they are produced | Why |
| --- | --- | --- |
| `index.html` | Static shell. `js/app.js` fetches `data/places/kota.json` and renders the places grid, search, filters and map pins. | One interactive page. |
| `/place?id=<place-id>` and `/experience?id=<experience-id>` (served by the `place.html` and `experience.html` templates) | One template each. JS reads `id` from the query string, fetches the JSON, builds the page and updates the title, meta tags and structured data at runtime. | The shared place template remains as legacy fallback; all four experiences remain JS-rendered. |
| `/kota/`, `/kota/places/`, `/kota/places/<slug>/` (six guides) | Hand-written static HTML with clean URLs and absolute asset paths. | Fully crawlable without JavaScript. All six place guides are pre-rendered; five retain English/Hindi switching. Riverfront remains English-only. |

Place-guide links, sitemap entries and canonical/OG/JSON-LD URLs no longer use `/place?id=<place-id>` for the six published IDs; all six published place guides now have static canonical URLs under `/kota/places/` (Riverfront uses `kota-riverfront`). All six place guides have dedicated legacy `/place` and `/place.html` query redirects above the generic rule, including explicit language forwarding for the five bilingual guides. The Netlify rules in `_redirects` direct legacy `/place.html` requests to `/place` with their query parameters, and the Riverfront-specific aliases (`/kota-riverfront.html` and either place route with `id=chambal-riverfront`, optionally with `lang`) to the static guide. The earlier Riverfront route and redirects were verified on production on 1 January 2027; Riverfront query aliases may retain query parameters in the address bar, while the static canonical remains parameter-free.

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
- **Illustrated map.** The original SVG atlas has labelled, category-coloured pins, a synchronized photo list and a selected-place preview with previous/next navigation. Choose a curated trail for numbered stops in editorial order and a dashed schematic connection, or filter by category; switching modes clears the conflicting filter. Category selection also updates the directory grid. Expand the atlas in a native dialog (Escape closes it); use zoom buttons, Ctrl+wheel or +/− when focused, drag or arrow keys when zoomed, and Reset/0. Normal wheel scrolling is not captured. This is not a navigation map; the location link opens Google Maps.
- **Photo gallery.** A native `<dialog>` viewer with previous and next controls. JSON-driven pages use `openPhotoViewer()` in `js/place.js`. The static Riverfront page has its own inline script.
- **SEO.** `js/seo.js` provides `tceSetSeo()`, which updates the title, description, canonical URL, Open Graph and Twitter tags and JSON-LD on JS-rendered pages. Static pages carry their metadata in the HTML. JSON-LD types used: `WebSite`, `CollectionPage` and `TouristAttraction`. `sitemap.xml` and `robots.txt` are maintained by hand.
- **Analytics.** `js/analytics.js` loads GA4 using the measurement ID in `js/analytics-config.js` and exposes `tceTrack()`. It loads on every page except the privacy notice. Custom events include `place_link_click`, `map_place_select`, `map_trail_select`, `map_directions_click`, `place_view` and `experience_view`. Map-place selection is emitted for deliberate pin/list/step actions, not the initial default or language redraw. See [privacy.html](privacy.html) for the visitor-facing notice.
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
│       ├── kota-riverfront/
│       │   └── index.html      Riverfront guide (static, English only)
│       ├── kishore-sagar/       Kishore Sagar guide (static, English/Hindi)
│       ├── jagmandir-palace/    Jagmandir guide (static, English/Hindi)
│       ├── garh-palace/         Garh Palace guide (static, English/Hindi)
│       ├── seven-wonders-park/  Seven Wonders guide (static, English/Hindi)
│       └── kota-kachori/        Kachori trail (static, English/Hindi)
├── css/
│   ├── styles.css              Shared tokens, layout and homepage styles
│   ├── place.css               Place guide and photo viewer styles
│   ├── directory.css           /kota/ and /kota/places/ styles
│   ├── experience.css          Experience page styles
│   └── editorial.css           Shared final visual-system layer (loaded last)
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
1. Add images under `assets/images/places/kota/<place-id>/`. Export them as real JPEGs about 2000px on the long edge (roughly 0.2 to 0.5 MB each); the gallery grid loads them directly.
2. Add an entry to `data/places/kota.json`. It then appears in the homepage grid and map (if it has `mapPosition`). For each published guide, use the static route convention and update the JS routing surfaces, sitemap and redirects together.
3. Optional: add long-form copy to `placeEditorial` in `js/place.js`, plus Hindi text to `placeHindi` in both `js/place.js` and `js/app.js`. Without them the page falls back to the JSON text in English.
4. Add the URL to `sitemap.xml` and a card to `kota/places/index.html`, which is hand-maintained.

**An experience**
1. Add an entry to `data/experiences/kota.json` listing existing place ids in `stops`.
2. Add its card to the experiences section of `index.html` (hand-written) and its clean `/experience?id=<experience-id>` URL to `sitemap.xml`.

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
- **Hindi is partial.** The static Riverfront guide, the directory pages and the experience pages are English only; the other five static place guides support Hindi.
- **Verification is incomplete.** No place has `lastChecked` set, and only the Riverfront guide has verified visit details. "Suggest a place" is a `mailto:` placeholder rather than a form.

## Roadmap

See [PLAN.md](PLAN.md) for milestones and editorial rules.

---

## Maintenance baseline (30 December 2026)

This section is the working source of truth for future maintenance. Before proposing or making a change, read this README and inspect the relevant live files on the default branch. Do not assume an item is unfinished just because an old checklist says so.

### Verified as implemented in the repository

| Area | Current evidence | Status |
| --- | --- | --- |
| Clean Kota Riverfront URL | `/kota/places/kota-riverfront/` exists as a static page and is linked from the homepage | Implemented |
| Kota landing pages | `/kota/` and `/kota/places/` are part of the site structure | Implemented |
| Riverfront editorial page | Static guide includes story, seven gallery frames, visit information, official booking link and related places | Implemented |
| Homepage experiences | Four experience cards and a follow-up link to the Riverfront guide are present in `index.html` | Implemented |
| Internal discovery links | Homepage links to the Riverfront guide and Kota city guide; Riverfront links to related place guides | Partially implemented; audit the full linking graph before changing |
| SEO foundations | Canonical/meta/social tags, structured data, `sitemap.xml`, `robots.txt`, and Google Search Console verification markup are present | Implemented; validate live indexing separately |
| GA4 tracking | `js/analytics-config.js` and `js/analytics.js` are loaded by the homepage; custom events are documented in this README | Implemented in code; live data/consent behaviour should be checked separately |
| English/Hindi | Homepage, five static place guides and legacy JS-rendered place template have language support | Partially implemented; static Riverfront, directory and experience pages remain English-only |
| WhatsApp sharing and directions | Homepage and Riverfront page include share/directions actions | Implemented on those pages; check other page templates separately |
| Kota content model | Six place entries and four experience routes are described in the data model | Implemented as an initial editorial set, not yet fully fact-verified |
| Multi-city architecture | `data/cities.json` exists, but current rendering scripts still load Kota-specific data | Not implemented |

### Known work still requiring verification or implementation

- The product plan in `PLAN.md` is older than the current site. Its unchecked items include work that is already present, such as share/directions actions and analytics. Reconcile `PLAN.md` with the live code before treating it as an active task list.
- The place data currently marks entries as `candidate` or `research-needed`; `lastChecked` is null in the inspected Kota data. Do not present all place facts as verified.
- A suggestion form is not implemented; the current suggestion path is a mailto placeholder.
- Multi-city rendering is not data-driven yet; the city registry is currently unused by the front-end scripts.
- Hindi coverage is incomplete on static directory, Riverfront and experience pages.
- Review mobile and desktop behaviour on the live site before changing visual details. Do not assume previously reported visual issues remain.
- Analytics being present in source code does not prove that events are being received correctly. Verify the live GA4 property before drawing performance conclusions.

### Change and approval protocol

1. **Audit first.** Read this README, inspect the relevant source files and recent commits, and check the live page when the change affects user-visible behaviour.
2. **Compare before deciding.** Classify each candidate as already implemented, partially implemented, broken, unverified or genuinely missing. Do not repeat completed work.
3. **Choose the highest-value next change.** Prioritise user impact, SEO/indexability, editorial trust, mobile usability and effort. Explain why it is the next action.
4. **Prepare one reviewable proposal.** State the exact files, intended change, expected benefit, risks and how it will be tested. Bundle only tightly related changes.
5. **Wait for approval before changing production code or publishing.** After approval, make the smallest coherent change, inspect the diff, run available checks and report the exact commit/deployment status. Never imply that a code commit is live until deployment is verified.
6. **Update this README and `PLAN.md` after the change.** Record what changed, what was tested, and what remains open so the next review starts from the actual state.

## Prioritised product and maintenance backlog

This backlog supersedes the unchecked task lists in the older PLAN.md. Statuses describe repository evidence as of 30 December 2026; anything requiring live-site, Search Console, GA4, device or external-provider access remains unverified until checked. Items are ordered by value and dependency, not by the order in which they appeared in the original plan.

Status key: **Ready to audit** = evidence gathering can start; **Needs verification** = implementation or live behaviour is uncertain; **Not implemented** = repository evidence shows a missing capability; **Later** = intentionally deferred.

### P0 — SEO and discoverability (start here)

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| SEO-01 | Crawl and indexability audit across homepage, Kota landing pages, directory, six place guides and four experiences | 13 sitemap URLs inspected 1 Jan 2027; continue monitoring | Three were indexed, two discovered but not crawled, eight unknown to Google; this is a URL-inspection sample, not a full coverage report. Experience routes now render their matching canonicals in production. Reinspect the six static canonical place URLs after deployment and recrawl. |
| SEO-02 | Google Search Console coverage and performance review | Needs verification | Compare indexed, excluded, discovered and crawled-not-indexed URLs with the sitemap; inspect queries/pages and date range. Separate GSC facts from hypotheses. |
| SEO-03 | Internal-link and crawl-path audit | Partially implemented | Map links between homepage, Kota, directory, experiences and place guides; identify orphan/weakly linked pages and propose only justified links. |
| SEO-04 | Search snippet and page-intent improvements | Needs verification | Review title, description, H1 and content intent for pages with impressions but weak/no clicks; avoid changing pages without query evidence. |
| SEO-05 | Technical SEO and structured-data validation | Experience and place URL consistency fixes verified live on 1 Jan 2027 | All six place-guide links and sitemap entries now use static routes; canonical/OG and JSON-LD match the selected ID, without language parameters. Netlify aliases, rendered metadata, all four experiences plus homepage/map, city, directory and Riverfront links verified on production. Monitor Google-selected canonicals and indexing after recrawl. |
| SEO-06 | Content depth and topical coverage for Kota | Needs verification | Compare each guide against search intent and editorial quality; prioritise missing useful information, original media and genuinely helpful related links. |
| SEO-07 | Performance and mobile SEO | Needs verification | Measure representative mobile/desktop pages and Core Web Vitals where available; document bottlenecks before proposing optimisations. |

### P1 — Editorial quality and trust

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| EDIT-01 | Verify facts for the six existing Kota place entries | Needs verification | Research authoritative sources or first-hand observations; record source, date checked and uncertainty for timings, fees, access and visitor guidance. |
| EDIT-02 | Improve incomplete place guides and Kota directory coverage | Needs verification | Identify thin or template-only pages; propose specific useful additions, not generic word-count expansion. |
| EDIT-03 | Add an actual place-suggestion workflow | Not implemented | Replace the mailto-only placeholder with a usable, spam-conscious submission path and clear privacy expectations. |
| EDIT-04 | Establish editorial status and review cadence | Partially implemented | Define candidate, research-needed, verified and needs-recheck states; make last-checked dates visible where relevant. |
| EDIT-05 | Expand original/licensed photo and video coverage | Ongoing | Track media gaps by place and secure rights/permissions before publication. |

### P1 — Analytics and measurement

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| DATA-01 | Verify GA4 is receiving valid production events | Needs verification; account label requires confirmation | Windsor.ai currently shows a connected GA4 account labelled “wedding-design-website”, not “The City Edit”. This label alone does not prove the wrong property is connected. Confirm its property and measurement ID match thecityedit.netlify.app before trusting reports; then verify realtime/debug events, page views, custom events and consent behaviour. |
| DATA-02 | Verify Google Search Console property and sitemap health | Needs verification | Confirm the exact property, submitted sitemap status and current indexing signals. |
| DATA-03 | Define a small growth dashboard and reporting cadence | Not implemented | Agree core measures: organic clicks/impressions/CTR/position, landing pages, engaged sessions and meaningful content interactions. |
| DATA-04 | Add or refine events only where measurement gaps are demonstrated | Needs verification | Document event names, parameters and intended decisions; avoid collecting unnecessary personal data. |

### P1 — Operations and maintainability

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| OPS-01 | Maintain this README as the project source of truth | In progress | Update after approved changes with evidence, files changed, tests, deployment state and remaining work. |
| OPS-02 | Reconcile PLAN.md with this ranked backlog | Ready to do | Remove stale duplicated checklists; make PLAN.md a concise product/technical principles document or link it to this backlog. |
| OPS-03 | Add repeatable checks for links, sitemap, metadata and JSON validity | Not implemented | Select lightweight checks compatible with the static site; document how to run them. |
| OPS-04 | Establish an approval and release log | In progress | Keep proposals, approvals, commits, test results and deployment verification traceable. |
| OPS-05 | Verify production deployment after every approved release | Needs verification | Check the deployed URL and changed behaviour; never equate a Git commit with a successful deployment. |

### P2 — Internationalisation and experience

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| UX-01 | Complete Hindi coverage on static Riverfront, directory and experience pages | Not implemented | Translate navigation, content and metadata; verify typography, language links and mobile layout. |
| UX-02 | Audit responsive behaviour and accessibility | Visual system updated; full device/browser audit remains open | Test representative pages on narrow and wide viewports, keyboard navigation, focus, contrast, image loading and reduced motion. |
| UX-03 | Review homepage visual polish and map interactions | Visual redesign verified in production on 1 Jan 2027 (desktop) | Photo-led opening, balanced type, uniform discovery cards, map contrast and responsive controls. Verified the deployed desktop layout and map/search interactions; test physical mobile devices and continue improving original media coverage. |
| UX-04 | Complete social profile and sharing destinations | Partially implemented | Confirm official profile URLs and add only active, maintained destinations; test share text and deep links. |

### P2 — Infrastructure and brand

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| INFRA-01 | Decide whether to stay on Netlify or migrate to Cloudflare Pages | Later / decision needed | Compare cost, current deployment workflow, redirects, headers, forms and operational effort. No migration unless there is a measurable benefit. |
| INFRA-02 | Evaluate and configure a custom domain | Later / decision needed | Check availability, brand fit, renewal cost and canonical/redirect migration plan before purchase or DNS changes. |
| INFRA-03 | Review hosting security, redirects and response headers | Needs verification | Inspect current production configuration and apply proportionate improvements without breaking clean URLs. |

### P2 — Multi-city architecture and expansion

| ID | Work item | Current status | Next deliverable / acceptance criteria |
| --- | --- | --- | --- |
| CITY-01 | Make city selection and content loading data-driven | Not implemented | Use the existing city registry; remove hard-coded Kota assumptions from rendering paths while keeping current Kota URLs stable. |
| CITY-02 | Move editorial copy and translations into a maintainable content model | Partially implemented | Reduce duplicated Hindi objects and hand-maintained cards; define a migration that does not regress existing pages. |
| CITY-03 | Define reusable city landing-page and map patterns | Partially implemented | Identify which components can be shared and which should remain city-specific; retain crawlable landing pages. |
| CITY-04 | Select and launch the second city | Later / gated | Choose only after the Kota content and publishing workflow are reliable and the choice is supported by audience/editorial opportunity. |

### SEO audit evidence snapshot (30 December 2026)

- Connected Search Console property: https://thecityedit.netlify.app/.
- Sitemap: https://thecityedit.netlify.app/sitemap.xml; last downloaded 28 December 2026; zero errors and zero warnings.
- URL inspection: homepage is submitted and indexed; clean Kota Riverfront URL is submitted and indexed; /kota/ and /kota/places/ are currently unknown to Google; the sampled /experience.html?id=... URLs are also unknown to Google.
- A separately inspected `/experience?id=lakeside-day` URL was indexed, while the initial HTML declared a generic `/experience.html` canonical and homepage/sitemap used `/experience.html?id=...`. The code has now been aligned on `/experience?id=...`; production rendering and Google's canonical selection still need revalidation.
- Last-28-day Search Console page data returned 1 click and 158 impressions across the three returned pages. The Riverfront page received 154 impressions, zero clicks and average position 10.6948. The query “river front kota” returned 84 impressions, zero clicks and average position 9.7143. Search Console data can be delayed by roughly 2–3 days; do not treat the latest dates as complete.
- The homepage and Riverfront URL passed URL inspection. Neither returned rich results.
- These checks are an initial audit sample, not a full crawl of every sitemap URL.

### Execution order and decision rules

1. Start with **SEO-01** and **SEO-02**: establish what Google can crawl and what Search Console actually reports before changing copy or metadata.
2. Use those findings to choose one narrowly scoped SEO fix. The proposal must name the affected URLs/files, evidence, expected benefit, risk and validation method.
3. Work through editorial verification and analytics validation next, because trustworthy content and measurement underpin growth.
4. Defer hosting migration, domain purchase and multi-city expansion until evidence shows they are worthwhile.
5. Re-check this backlog after every completed item. Mark work complete only when its acceptance criteria are met; distinguish repository implementation from verified live behaviour.

### Current active item

**SEO-05 — Monitor canonical selection and indexing after the verified release.** On 1 January the four experience routes and all five clean place routes were verified live with matching canonical and structured data; the five legacy place aliases preserved their ID and language, and the Riverfront aliases resolved to the dedicated static guide. The new sitemap and link targets were verified. Monitor Google-selected canonicals and indexing as Google recrawls; no further URL changes without new evidence.

---

*Backlog created 30 December 2026 from the repository review. It is a working prioritisation, not a claim that live-site behaviour or external analytics have been verified.*

---

*README reviewed against the repository on 30 December 2026. Experience URL/canonical source changes committed on 30 December 2026; live deployment and rendered metadata remain subject to production verification. Live analytics delivery is not certified by this source-code review.*


### Change log — 30 December 2026

- **Approved SEO fix: experience URL/canonical consistency.** Updated the four homepage experience links and four sitemap entries to the clean `/experience?id=<id>` convention; changed the template fallback canonical and Open Graph URL to `/experience`; set the ID-specific canonical and Open Graph URL immediately when the experience script starts (before content fetches), and retained the matching structured-data URL; refreshed the `experience.js` cache-busting suffix. No unrelated site content or design was changed.
- **Files changed:** `index.html`, `experience.html`, `js/experience.js`, `sitemap.xml`, `README.md`.
- **Source validation:** passed for all four experience IDs: each is present in the experience data, homepage links and sitemap; runtime canonical generation uses the matching ID; no old `.html?id=` experience URLs remain in the sitemap. Live production verification is still pending. This is not marked fully complete until all four URLs resolve and expose their matching canonical after rendering.


### Change log — 1 January 2027

- **Performance baseline:** GSC 24–30 Dec: 162 impressions, 3 clicks, 1.85% CTR and position 9.80 vs 23 impressions, 0 clicks and position 19.78 on 17–23 Dec. Riverfront dominated page-level impressions. Three of 13 inspected sitemap URLs were indexed; two discovered; eight unknown. GA4 hostname-filtered data confirmed for The City Edit (6 sessions, 3 engaged sessions in 24–30 Dec). The sample is small and recent changes cannot yet be credited for traffic gains.
- **Prior changes:** Verified live on 1 Jan: four experience routes with matching rendered canonical/JSON-LD; updated Riverfront metadata and Kota landing page link. Google may still report older crawled metadata.
- **Approved SEO fix: place URL consistency.** Standardised five dynamic guides on `/place?id=<id>` across sitemap, canonical (including the early URL before data fetch), Open Graph, structured data, homepage grid/map, experience stops, directory, city and related links. Preserved existing content, English/Hindi behaviour, static Riverfront URL and experience canonicals. Updated cache versions for the three changed scripts. Direct legacy query routes were observed to render instead of redirecting; the narrow Netlify rules now consolidate the .html alias and both Riverfront aliases (with or without the language parameter).
- **Pre-deployment checks:** All 13 sitemap URLs map to existing templates or static paths; JS/JSON/JSON-LD syntax, link destinations and redirect rules reviewed; Node runtime tests with a minimal DOM test double passed for all five dynamic guides in both languages (including early canonical, rendered metadata, share/related links, missing/unknown IDs), all six homepage link targets, and all four experience canonicals and nine stop links. Local full-browser testing was unavailable because Chromium's executable was missing. Netlify routing requires live verification; no production deployment is implied by these checks.
- **Production verification:** Implementation commit [2a3d8573f634c345b5a132e141a42f5c288c116b](https://github.com/puneetsaluja100/the-city-edit/commit/2a3d8573f634c345b5a132e141a42f5c288c116b) confirmed on main. The production sitemap lists the five clean place routes (13 URLs total); all five render matching ID-specific canonical, OG URL and JSON-LD, with the new script version. All five legacy aliases with `lang=en` navigated to the clean route, retaining ID and language; Hindi was also observed across the five clean guides. Five Riverfront legacy variants navigated to its static page (query parameters may be retained; canonical remains clean). All four experiences retained their matching metadata; all nine stop links, six homepage cards, a map-pin selection, and Kota city/directory/Riverfront links were checked live. This confirms the production behavior, not yet Google recrawl/indexing; no HTTP status codes were captured from the browser.
- **Next:** Monitor indexing, Google-selected canonicals and impressions for the newly consolidated URLs over 2–4 weeks. Do not interpret daily changes as causal.

### Change log — 1 January 2027 (visual refresh)

- **User-requested site-wide visual refresh:** reviewed the live homepage, Kota city landing and Riverfront guide. Replaced the generic CSS hero illustration with an existing Riverfront photo and direct guide link, simplified decorative text, introduced a coherent warm-paper/forest/terracotta system, improved responsive navigation and readable typography, aligned experience/place cards, map controls, city and directory pages, five dynamic place guides, four experience heroes, Riverfront and privacy page. Experience heroes now show a photo of their first stop. The existing SVG map remains approximate; its missing closing tag was corrected.
- **Scope:** `css/editorial.css` (loaded last and cache-versioned across all seven templates), seven HTML templates plus `js/app.js`, `js/place.js`, `js/experience.js`, `js/i18n.js`, README and PLAN. Reused existing photo assets, added lazy loading to below-fold cards, and retained the current translations (the new hero caption is also translated). No route, canonical, Open Graph, JSON-LD, sitemap, redirect, analytics, or data-model changes.
- **Validation:** all seven HTML templates parsed; 125 local link/asset references, 13 sitemap URLs, six places and four experiences checked; confirmed static metadata unchanged, route/analytics files unchanged, all JS syntax valid, and the SVG marker container is a sibling of the SVG. Runtime tests with a minimal DOM test double passed homepage search/category/trail filtering, six map pins, selected guide links, zoom/reset, all four experience hero photos and stop links, and all five dynamic place guides in English and Hindi including canonical/JSON-LD and sharing links. Local Chromium executable unavailable; real-browser responsive and production checks remain separate. No claims about Core Web Vitals or indexing.
- **Remaining:** inspect deployed layout and map/gallery interactions; continue sourcing higher-resolution original photos for guides with small covers. The existing partial-language and editorial-verification limitations remain.

- **Live verification (1 January):** Netlify served the new visual layer and existing hero photo following [64fbb281406e4273e7cd95dd5830353897cbb2f0](https://github.com/puneetsaluja100/the-city-edit/commit/64fbb281406e4273e7cd95dd5830353897cbb2f0). Inspected the homepage, experience collection, map, Kota landing, places directory, a dynamic place and an experience, and the Riverfront guide visually at a 1363px desktop viewport. Verified all five dynamic guides and four experiences rendered matching canonical, OG and JSON-LD URLs, no horizontal document overflow, and their expected guide/stop content. Live homepage had six cards/pins, five trails; search, category/trail selection, zoom/reset, English/Hindi switching and language-specific share link worked. Riverfront gallery opened, advanced to the next frame and closed; all seven frames remain. The existing lower-resolution place covers are a priority for future original-photography work. Follow-up polish aligns the Kota cover image to the full hero height and restores consistent directory kicker styling; the cache suffix is bumped. Physical mobile/browser viewport testing remains unverified (the local Chromium binary was unavailable and the live browser provided a desktop viewport).

### Change log — 1 January 2027 (atlas experience)

- **User-requested map enhancement:** retain the existing hand-drawn SVG, six place coordinates, original photo covers and four curated experiences. Add a unified toolbar, labelled category pins and numbered trail connections in the supplied editorial stop order, matching photo-browser cards, previous/next navigation with a counter, a full-trail link, and an expanded native-dialog view. Category and trail modes are mutually exclusive, eliminating empty intersections. Zoom and pan are bounded; normal wheel scrolling remains available. New interface strings and trail summaries are translated into Hindi.
- **Scope:** homepage HTML, `js/app.js`, `js/i18n.js`, new homepage-only `css/map.css`, `tests/map.test.cjs`, README and PLAN. No changes to existing guide/experience routes, source place data, illustrated geography, static SEO metadata, sitemap, redirects or analytics configuration. The trail line is a schematic sequence, never turn-by-turn directions. The existing map-place event now reflects deliberate selections only.
- **Source verification:** run `node --test tests/map.test.cjs` (built-in Node test runner, no dependencies). Asserts all six pins and guide links, all four trail orders and connecting points, synchronized selection and mode switching, directory search, keyboard/zoom/pan/reset, dialog relocation/return, Hindi selection retention, and interaction-only analytics. The automated DOM double is not a real browser; deployment and responsive visual checks are separate.

- **Production review (1 January):** [24d7098b102a2f5be6b9d79aea9aaff4f1ce705c](https://github.com/puneetsaluja100/the-city-edit/commit/24d7098b102a2f5be6b9d79aea9aaff4f1ce705c) deployed on Netlify. Inspected desktop and a 500px narrow browser viewport; verified no document overflow, six initial pins and guide cards, lakeside stop order and next-stop preview, native expand/Escape restore, zoom/reset, Food-to-Heritage mode switching, Hindi selection and translation retention, photo-list selection and loaded cover photos, and unchanged homepage canonical. Follow-up improves mobile selected-marker label placement, keeps the selected card visible within the horizontal rail and widens the expanded atlas on larger screens. No physical phone test or live analytics-delivery verification.

### 2 January 2027 — Kishore Sagar static guide pilot

- **Evidence:** Search Console showed Riverfront indexed (matching canonical, last crawl 18 December); Kishore Sagar and Seven Wonders Park query URLs were unknown to Google and never crawled. Sitemap read 28 December with no errors or warnings. Search impressions were concentrated on the static Riverfront guide; that is a reason to pilot, not proof that JavaScript caused non-indexing. Riverfront snippet was already updated 31 December; preserve it.
- **Approved scope:** Promote just Kishore Sagar to `/kota/places/kishore-sagar/` with complete static English HTML, Hindi enhancement, existing original cover, canonical/social/JSON-LD, useful visitor notes, shared editorial CSS and one existing `place_view` event. Source: [Rajasthan Tourism Kota guide](https://www.tourism.rajasthan.gov.in/kota.html), checked 2 January. Current boating, availability, opening hours and fees remain unverified. No other guide rewrite or analytics configuration change.
- **Routing:** Sitemap replaces one URL (13 total); directory, Riverfront related link, homepage grid/map, experience stops and dynamic related links use the new route. Legacy query aliases have dedicated 301 rules retaining explicit language; query-free canonical remains stable. Cache suffixes changed for modified scripts.
- **Validation:** Run `node --test tests/map.test.cjs tests/kishore-sagar.test.cjs`, JS syntax and HTML/JSON-LD/sitemap checks before pushing. Source checks do not substitute for live Netlify, redirect or responsive verification. Monitor indexing/Google canonical and first impressions separately over the next weeks; no ranking guarantee.

- **Production verification (2 January):** [33a5958e7e3afae0f4b0ba06ab075c0439110f4e](https://github.com/puneetsaluja100/the-city-edit/commit/33a5958e7e3afae0f4b0ba06ab075c0439110f4e) is live. All three automated tests passed, JS syntax and 13 unique sitemap routes passed, candidate commit diff was exactly 16 intended files and remote content matched local checks. Verified the live guide (1363px desktop, no horizontal overflow, existing cover loaded at 515px natural width), matching canonical/OG/JSON-LD, Hindi/English switching and localized WhatsApp, all four legacy URL variants (both paths, with and without explicit language), current directory, Riverfront related link, homepage (six map pins), Lakeside Day stop links, Hindi Jagmandir related link and sitemap. Browser did not expose a mobile viewport or verify GA4 event delivery; the existing low-resolution cover is a future original-photo opportunity. GSC inspection of the new URL immediately after release reports unknown to Google / never crawled; monitor, do not claim indexing.

### 2 January 2027 — remaining four place guides, approved batch

- Search Console inspected the four legacy query URLs (Jagmandir, Garh, Seven Wonders and Kota Kachori); all were unknown to Google and never crawled. The Riverfront is indexed; Kishore Sagar's new static URL was unknown at release. Migration improves independent crawlability, not a guaranteed ranking or indexation outcome.
- All six existing destinations now have static HTML canonical routes. Preserve the five bilingual guides, original covers, editorial stories/highlights, Google Maps, localized sharing and existing `place_view` event via `js/static-place.js` for the four new pages. Kishore Sagar keeps its tested script. No other guide or experience rewrite. Add the missing static directory card for the existing Kachori Trail.
- Added destination-specific sourced background from Rajasthan Tourism (Kota, museums/Seven Wonders, Hindi heritage walk). No new vendor recommendation, hours, prices or access claims. Kachori is explicitly an exploratory food article with WebPage schema, not a single tourist attraction.
- Legacy query aliases for all five bilingual guides (plus existing Riverfront aliases) redirect to their clean routes including explicit languages. Update homepage atlas/grid, experience stops, city and directory links, related links, sitemap, cache versions and route regression tests. Four experience pages remain dynamic and out of this batch. Five automated tests passed (atlas, Kishore and shared static guides); all 13 unique sitemap targets and six static guide anchor/link checks passed; JavaScript and JSON syntax passed. Production verification follows separately.

- **Production verification (2 January):** [6d171221b3521f303457b531634920de536f0fbf](https://github.com/puneetsaluja100/the-city-edit/commit/6d171221b3521f303457b531634920de536f0fbf) live. Candidate commit diff was the 22 intended files and every remote file matched the tested local version. Verified all four new clean routes, distinct canonical/OG/JSON-LD URLs and schema types, loaded existing covers (335–612 px natural widths), desktop 1363px no horizontal overflow, language toggle and localized share URLs. All 16 legacy path/language combinations checked (both /place and /place.html, with no language and with Hindi). Live directory contains six clean links, homepage has six pins and six clean guide links; tested all four experience pages' nine stop links; live sitemap contains no legacy place query URLs. Fresh Search Console inspection of the four new canonicals reports unknown to Google / never crawled; no indexing claim. Mobile physical-device testing, actual GA4 delivery and cover provenance/high-resolution replacement remain open. The four experiences stay dynamic.
