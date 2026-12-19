# The City Edit — Reusable Place Guide

Status: implementation standard  
First city: Kota, Rajasthan

## Purpose

Use one shared editorial page structure for place guides. Keep the Kota Riverfront's dedicated long-form page as an intentional flagship exception; do not flatten it into the generic template just for consistency.

The existing generic route is `/place.html?id=<place-id>`. It reads place basics and image paths from `data/places/kota.json`, then renders the editorial sections in `js/place.js`. New standard place guides should use this route unless they genuinely need a distinct long-form treatment.

## Page structure

1. **Hero**
   - Category / editorial kicker
   - Place name and neighbourhood
   - One-sentence introduction
   - Original cover photograph
   - Directions and WhatsApp share actions

2. **Guide navigation**
   - The story
   - What to notice (when editorial highlights exist)
   - Photo story (when a gallery exists)
   - Plan your visit

3. **The story**
   - A concise, specific introduction
   - A second paragraph that gives the visitor a way to experience the place
   - Avoid generic tourism filler and unsupported superlatives

4. **What to notice** (optional)
   - Up to three numbered observations
   - Each item has a short title and useful explanation
   - Use this for details a visitor might otherwise miss

5. **Photo story** (optional)
   - Prefer original photographs
   - Add meaningful alt text
   - Keep the gallery focused; remove images that do not add a distinct view
   - Support an accessible full-size viewer

6. **Plan your visit**
   - Best time
   - Opening hours
   - Entry fee
   - Suggested duration
   - Include only verified values; otherwise say the detail has not yet been verified
   - Add a last-checked date whenever practical information is published

7. **Explore nearby** (optional)
   - Two or three genuinely related places
   - Prefer geographic or thematic relationships over arbitrary recommendations

## Content model

Keep factual place data separate from editorial copy.

### Place record — `data/places/<city>.json`

Required:
- `id`: stable, URL-safe identifier
- `name`
- `category`
- `area`
- `teaser`
- `mapsUrl`
- `images.cover`

Optional:
- `story`
- `timings`
- `entryFee`
- `bestTime`
- `duration`
- `images.gallery`
- `lastChecked`
- `status`

### Editorial record — currently `placeEditorial` in `js/place.js`

For each language:
- `kicker`
- `heading`
- `intro`
- `second`
- `highlights`: array of [number, title, explanation]
- `visitTitle`
- `visitText`
- `related`: array of place IDs
- `relatedLabel`

Optional editorial modules:
- `features`: named sub-places or details
- `quickFacts`: short, sourced facts that genuinely help orient the reader

Keep English and Hindi content equivalent in usefulness, not necessarily literal translations.

## Editorial and trust checks

Before publishing:
- Verify names, location and factual claims against reliable sources or a first-hand visit.
- Do not invent opening hours, entry fees, accessibility, facilities or travel times.
- Label uncertain or changing information clearly.
- Use original, licensed or permissioned photographs only.
- Use specific, descriptive image alt text.
- Keep sponsored placement separate from editorial recommendations.
- Check both languages, mobile layout, links, image loading and keyboard navigation.

## Reuse rule

A new place should be added as content, not as a new page design. Add a bespoke page only when the place needs a genuinely different storytelling format (as the Riverfront guide does). Avoid adding one-off CSS or JavaScript branches for ordinary place pages.
