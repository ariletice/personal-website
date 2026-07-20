# Arielle Stevenson — Portfolio (Version 3)

An independent build of the transit-map portfolio concept: a warm, editorial "clean subway ad" homepage. A squiggly taupe scenic route (the nonlinear career path) runs above a straight electric-blue throughline (Creative Operator → AI-Native Builder), with chartreuse marking the transfer point and lavender for supporting accents.

Plain HTML/CSS/JS — no framework, no build step, no dependencies (fonts load from Google Fonts).

## Viewing the site

`js/main.js` is loaded as an ES module, which most browsers block from running over the bare `file://` protocol. Serve the folder with any static server rather than double-clicking `index.html`:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/v3/
```

## Structure

- `index.html` — all page sections: nav, transit hero + ticker, about, scenic route timeline, throughline, intersections, selected work, playground, resume + receipts, contact, footer
- `css/tokens.css` — color system, type scale, spacing, radii, shadow, motion tokens
- `css/base.css` — resets, typography, buttons, tags, cards, layout primitives, scroll-reveal base
- `css/components.css` — navbar, tooltip card, ticker, timeline, identity/intersection/project cards, resume panel, footer
- `css/hero.css` — hero grid backdrop + SVG transit diagram styling
- `css/animations.css` — keyframes and the `prefers-reduced-motion` overrides
- `css/responsive.css` — breakpoint overrides (base styles are mobile-first already)
- `js/main.js` — entry point (`type="module"`) that wires up the modules below
- `js/modules/heroAnimation.js` — sequences the scenic → express line draw-in, stop stagger, and transfer-point pulse
- `js/modules/tooltip.js` — hover/focus/tap tooltip cards for every stop and throughline endpoint
- `js/modules/ticker.js` — lightweight hover-state hook for the LED ticker
- `js/modules/scrollReveal.js` — fade/rise-in for below-fold sections and cards
- `js/modules/nav.js` — active-link highlighting as you scroll
- `js/modules/projectDetails.js` — syncs `aria-expanded` for the "View details" disclosures
- `assets/` — favicon; add `resume.pdf` here so the "Download Resume" button works (see `assets/resume-placeholder.txt`)

## Placeholders to swap

- Email: `hello@ariellestevenson.com` (Resume + Receipts and Contact)
- LinkedIn: `linkedin.com/in/ariellestevenson`
- Resume file: `assets/resume.pdf`
- Project "View details" copy in the Selected Work section is a short placeholder blurb — swap for real case-study detail whenever it's ready.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, labeled `section`s, `footer`) with a logical heading order and a skip-to-content link.
- Every hero stop and throughline endpoint is a real, keyboard-focusable link with a descriptive `aria-label`; hover/tooltip cards also appear on keyboard focus and on tap.
- Ticker is a single link with `aria-label="Go to Resume and Receipts."`.
- `prefers-reduced-motion: reduce` disables line drawing, the transfer-point pulse, ticker shimmer/marquee, scroll-reveal motion, and smooth scrolling.
- Focus-visible outlines are used everywhere (not color alone) to indicate keyboard focus.
