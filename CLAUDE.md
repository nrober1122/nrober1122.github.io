# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal academic website (Nicholas Rober) served by GitHub Pages at https://nrober1122.github.io. It is a Jekyll site built on the academicpages fork of the Minimal Mistakes theme. There is no test suite or linter; "building" means Jekyll renders the site, and pushing to `master` deploys it through GitHub Pages.

## Commands

```bash
bundle install                      # install Ruby deps (delete Gemfile.lock and retry if it fails)
bundle exec jekyll serve            # serve at http://localhost:4000
bundle exec jekyll serve --config _config.yml,_config.dev.yml   # local overrides (localhost url, analytics off, expanded sass)
```

`_config.yml` is not reloaded by `jekyll serve`. Restart the server after editing it.

Regenerate publications (pulls the Google Sheet, so it needs network access and pandas):
```bash
cd markdown_generator && python publications.py
```

`npm run build:js` re-minifies `assets/js/main.min.js`. You only need it after editing the theme JS.

## Architecture / content flow

- **Home page** is `_pages/about.md` (permalink `/`). Its front matter `research_themes` (icon key, title, text) drives the research-theme cards rendered by `_includes/research-themes.html`, whose inline SVG icons are chosen by key, and recent news is edited inline there. Older news items move to `_pages/archived-news.md`.
- **Navigation** is defined in `_data/navigation.yml`. Site-wide author and sidebar info lives in `_config.yml` under `author:`.
- **Publications are generated, not hand-edited.** `markdown_generator/publications.py` downloads the source Google Sheet as TSV and caches it as `markdown_generator/nrober_bib.tsv`. It then **deletes every `_publications/*.md`**, rewrites one file per row (front matter + bibtex), and writes the combined `nrober.bib` at the repo root. Manual edits to `_publications/` are overwritten on the next run, so change the spreadsheet instead.
  - `_pages/publications.md` groups entries by the front-matter `status` field ("in review" → Pre-prints; "published"/"accepted"/"to appear" → Peer-Reviewed; `type` containing "thesis" → Theses) and filters on `include_on_website`.
  - Each entry is rendered by `_includes/publication-single.html`. The thumbnail comes from `images/publications/<image>`, and the link buttons come from the `links_to_*` / `arxiv` / `official_link` fields.
  - Ordering quirk (from the README): sorting uses the generated filename/date, and months come out reversed, so the spreadsheet's month numbers sometimes need adjusting to get the right display order.
- **CV** is a git submodule at `CV/` (`git@github.com:nrober1122/CV.git`). `_pages/cv.html` embeds `CV/cv.pdf` in an iframe. CV changes must be committed and pushed in the CV repo first; then the submodule pointer is committed and pushed in this repo. Run `git submodule update --init` if `CV/` is empty.
- **`defense/index.html`** is a standalone HTML page (inline CSS, no Jekyll layout) served at `/defense`. `defense/defense_instructions_obsolete/` is an archived earlier version.
- Collections in `_config.yml`: `publications` and `talks` produce output. `teaching` and `portfolio` have `output: false`.
- **Layout & styling:** the site no longer uses the theme's sidebar/greedy-nav. `_layouts/default.html` wraps every page with `_includes/masthead.html` (sticky top bar fed by `_data/navigation.yml`) and `_includes/site-footer.html`. Interior pages use `single`/`archive` (centered single column); the home page uses `_layouts/home.html`, which reads `hero:` fields (location, typed `prefix` + `rotate` phrases, role) from `_pages/about.md` front matter. Home `##` headings get an editor-style `##` prefix via CSS. Colors/fonts are in `_sass/_variables.scss` (Inter + JetBrains Mono, teal `$accent`); all site styling is in `_sass/_site.scss`, imported last in `assets/css/main.scss`. Interactions are in `assets/js/site.js`: light/dark theme toggle (system default; a pre-paint script in `_includes/head/custom.html` sets `data-theme` to avoid flashes), hero canvas simulation of robots with a CBF safety filter that avoid obstacles/each other/the cursor, typed line, ET clock, card spotlight, scroll reveal, current-nav. Each section is scoped in its own block (shared `var` names inside one function scope previously collided). All respect `prefers-reduced-motion`. Theme colors are CSS custom properties defined at the top of `_sass/_site.scss` (`:root` light, `dark-tokens` mixin for dark); use `var(--...)` there rather than Sass color variables.
- Theme templates live in `_layouts/` and `_includes/`, and styles live in `_sass/`. Many files in `_pages/`, `_posts/`, `_talks/`, `files/paper*.pdf`, and some of `images/` are leftover template examples.
