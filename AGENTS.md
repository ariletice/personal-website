# AGENTS.md

## Cursor Cloud specific instructions

This repo is a **static HTML/CSS/JS portfolio site** — no framework, no build step, and no package manager. There are no dependencies to install (no `package.json`, lockfiles, or `node_modules`). The only requirement is Python 3 (already present) for serving files locally.

### Running the site

Serve the repo root with any static server (see `README.md`):

```bash
python3 -m http.server 8000
```

- **Version 2** (root site): `http://localhost:8000/`
- **Version 3** (SVG-diagram rebuild): `http://localhost:8000/v3/`

Non-obvious caveat: **v3 uses ES modules** (`v3/js/main.js` imports from `v3/js/modules/`), so it must be loaded over HTTP — opening `v3/index.html` via `file://` will fail to load its JS. Always use the static server, not direct file opening, when testing v3.

### Lint / test / build

There is no lint config, no test suite, and no build. "Building" is a no-op; deployment just publishes the repo root (`netlify.toml` → `publish = "."`). Validation is manual/visual in the browser.

### Expected missing assets (not bugs)

- `assets/hero/hero-city-loop.mp4` (v2 hero video) is not committed — the hero still renders.
- `assets/resume.pdf` / `v3/assets/resume.pdf` are placeholders (see `v3/assets/resume-placeholder.txt`); the "Download Resume" button 404s until added.
- The v2 contact form has no backend endpoint configured (`js/main.js`), so submitting shows a graceful error with a `mailto:` fallback. This is expected.
