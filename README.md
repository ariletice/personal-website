# Arielle Stevenson — Portfolio (Version 2)

A responsive single-page portfolio homepage built around a transit-map concept: a squiggly scenic route (the nonlinear career path) over a straight express throughline (Creative Operator → AI-Native Builder). Eco-Electric palette: warm cream, deep cocoa, taupe, electric sky blue, chartreuse, and lavender.

Plain HTML/CSS/JS — no framework, no build step, no dependencies.

## Viewing the site

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

- `index.html` — all page sections (nav, transit hero, ticker, about, journey timeline, throughline, intersections, selected work, playground, resume + receipts, contact, footer)
- `css/styles.css` — design tokens, layout, components, animations, responsive rules
- `js/main.js` — hero line draw-in trigger, station tooltips (hover/focus/tap), scroll reveals
- `assets/` — favicon; add `resume.pdf` here so the "Download Resume" button works

## Placeholders to swap

- Email: `hello@ariellestevenson.com` (in Resume + Receipts and Contact)
- LinkedIn: `linkedin.com/in/ariellestevenson`
- Resume file: `assets/resume.pdf`

## Accessibility

- Semantic landmarks and heading order; all interactive stops are keyboard-focusable links
- Station tooltips appear on hover, keyboard focus, and tap; Escape dismisses
- Ticker is a single link with `aria-label="Go to Resume and Receipts."`
- `prefers-reduced-motion` disables line drawing, pulses, shimmer, marquee, and smooth scrolling
