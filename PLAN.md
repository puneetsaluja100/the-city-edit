# The City Edit — Product Plan

Version: 0.2  
First city: Kota, Rajasthan

## Product promise

A thoughtfully curated guide to Indian cities: places worth visiting, food worth trying and local stories worth knowing.

Tagline: **Every city has a story.**

## Milestone 1 — Foundation

- [x] Create repository and project structure
- [x] Build responsive editorial homepage
- [x] Load city and place content from JSON
- [x] Add category filtering and place search
- [ ] Review the homepage on desktop and mobile
- [ ] Verify all place information before public launch

## Milestone 2 — Kota guide

- [ ] Confirm the first 10 places through visits and research
- [ ] Add original photos and short videos
- [ ] Add place detail pages with story, price, timings and best time to visit
- [ ] Add share and directions actions
- [ ] Add a suggestion form

## Milestone 3 — Publish

- [ ] Set up Cloudflare Pages
- [ ] Add a custom domain when the brand/domain checks are complete
- [ ] Configure privacy-conscious analytics
- [ ] Publish Instagram, YouTube and WhatsApp channel links

## Milestone 4 — Expand

- [ ] Add a second city using data only
- [ ] Add city-specific landing pages and illustrated maps
- [ ] Introduce trails and curated itineraries when audience demand supports them

## Editorial and trust rules

1. Recommendations are never for sale.
2. Clearly label sponsored content and free products/meals received in exchange for coverage.
3. Verify facts and display the last-checked date.
4. Ask permission before filming inside businesses or filming people up close.
5. Use original, licensed or permissioned media.
6. Do not publish unverified prices, opening hours or access information.

## Technical direction

Start with semantic HTML, CSS and vanilla JavaScript. Keep content separate in JSON. Avoid a framework, database, login system or app until real requirements justify the added maintenance.


## Current SEO maintenance

The ranked backlog and release/validation log in [README.md](README.md#prioritised-product-and-maintenance-backlog) are the operational source of truth. Keep all six published place guides at `/kota/places/<slug>/` (Riverfront slug `kota-riverfront`), all four experiences at `/experience?id=<id>`, and the legacy place template only as fallback. Five static place guides retain progressive Hindi enhancement and legacy redirects. Align links, canonical/OG metadata, JSON-LD and sitemap with these routes; retain and test legacy aliases. Verify deployment independently before marking a release complete.

## Visual direction

January 2027 refresh: a photograph-led city magazine with warm paper, deep forest green and terracotta accents. Keep the atlas interactive, use real place photography, and reuse the shared `css/editorial.css` layer across templates. Prefer readable, useful content and mobile touch targets over decorative labels. Preserve existing routes, metadata, analytics and translations when improving presentation. Validate on desktop and mobile; mark deployment separately from source checks.


Atlas update: retain the schematic SVG rather than imply geographical precision. Use the synchronized photo browser, ordered editorial trails, exclusive trail/category filters and native expanded view. Keep the actual location links, guide URLs and translations intact. Run `node --test tests/map.test.cjs` before map releases, then separately verify live desktop and mobile behaviour.
