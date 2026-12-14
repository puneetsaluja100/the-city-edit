# The City Edit

**Every city has a story.** A curated guide to India's food, culture, heritage and hidden corners.

The project starts with Kota, Rajasthan, and is designed to expand city by city without rewriting the site.

## Current status

Milestone 1: responsive, data-driven homepage foundation.

## Run locally

This is a static website that loads JSON using `fetch()`, so serve it over a local web server rather than opening `index.html` directly.

With Python 3:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Project structure

```text
the-city-edit/
├── index.html
├── README.md
├── PLAN.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── data/
    ├── cities.json
    └── places/
        └── kota.json
```

## Content principles

- Recommendations are editorial; payment never guarantees a recommendation.
- Label all paid placements clearly.
- Verify opening hours, prices, access rules and visitor information before publishing.
- Use original or properly licensed photos, video and writing.
- Keep city content in JSON so the same website can serve multiple cities.

## Deployment

The site is compatible with static hosting such as Cloudflare Pages. No build command is required for this first version.
