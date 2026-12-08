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

`npm run build:js` re-minifies `assets/js/main.min.js`. You only need it after editing the theme JS.

## Architecture / content flow

- **Home page** is `_pages/about.md` (permalink `/`). Its front matter `research_themes` (icon key, title, text) drives the research-theme cards rendered by `_includes/research-themes.html`, whose inline SVG icons are chosen by key, and recent news is edited inline there. Older news items move to `_pages/archived-news.md`.
- **Navigation** is defined in `_data/navigation.yml`. Site-wide author and sidebar info lives in `_config.yml` under `author:`.
- **Publications live in `_data/publications.yml`** (one entry per paper; the header comment documents the fields). Entries display in file order (newest first) on a year timeline in `_pages/publications.md`. Topic filter chips come from each entry's `topics`; the chip order is the `topics` list in that page's front matter, and chip labels must match exactly. `hidden: true` keeps an entry off the site. Each entry renders through `_includes/publication-single.html`, with status badges (preprint, PhD/SM thesis), one "paper" link (a publisher/arXiv menu when both exist), and a "cite" toggle (BibTeX built from the entry's fields); filtering, menus and the toggle live in `assets/js/site.js`. The home page's Recent Publications uses the first four non-thesis entries via `_includes/pub-compact.html`. Old `/publication/*.html` URLs redirect to `/publications/` via `redirect_from`. `_includes/pub-icons/` holds unused line-drawing thumbnails from an earlier design. The CV's `CV/pubs.bib` is maintained separately by hand.
- **Project pages** live in the `projects` collection (`_projects/<name>.md`, served at `/projects/<name>/`, layout `_layouts/project.html`). Front matter `pub_key` points at the paper's entry in `_data/publications.yml`; the layout builds the header (title, or `short_title` with the rest as a subtitle), authors, link chips and BibTeX from that entry. The page body holds only the figures, abstract and results, using `.proj-fig` figures (`.proj-fig__grid` for side-by-side images, `.proj-fig--teaser` for the top image). Images go in `images/projects/<name>/`. Setting the entry's `links.website` to the site path (e.g. `/projects/guardian/`) adds a "website" chip on /publications/ and makes the home Recent Publications title link there. BibTeX markup is shared through `_includes/pub-bibtex.html`. Host videos externally (YouTube) instead of committing them.
- **Teaching** (`_pages/teaching.md`) and **CommLab** (`_pages/commlab.md`) render from `_data/teaching.yml` (institutions → courses/mentorship) and `_data/commlab.yml` (CommKit articles and blog posts linking to the CommLab site, grouped by year). Both, like publications, use the shared timeline markup `.tl` > `.tl__label` + `.tl__items` > `.tl__entry` (`.tl--wide` for longer labels), styled in `_sass/_site.scss`.
- **Personal interests** (`_pages/personal-interests.md`) is a justified-row photo collage driven by its front matter `photos` list (file, `w`/`h` aspect ratio, activity, place, coords); list order sets the rows. It uses resized copies in `images/personal_interests/web/` and has a click-to-enlarge lightbox in `assets/js/site.js`.
- **CV** is a git submodule at `CV/` (`git@github.com:nrober1122/CV.git`). `_pages/cv.html` is an HTML CV built from `_data/cv.yml` (experience, education, awards, presentations, service, reviewing) plus `_data/publications.yml` and `_data/teaching.yml`, rendered with `_includes/cv-item.html`; it links `CV/cv.pdf` for download. The HTML and the LaTeX PDF are kept in sync by hand. CV changes must be committed and pushed in the CV repo first; then the submodule pointer is committed and pushed in this repo. Run `git submodule update --init` if `CV/` is empty.
- **`defense/index.html`** is a standalone HTML page (inline CSS, no Jekyll layout) served at `/defense`. `defense/defense_instructions_obsolete/` is an archived earlier version.
- Collections in `_config.yml`: `publications` and `talks` produce output. `teaching` and `portfolio` have `output: false`.
- **Layout & styling:** the site no longer uses the theme's sidebar/greedy-nav. `_layouts/default.html` wraps every page with `_includes/masthead.html` (sticky top bar fed by `_data/navigation.yml`) and `_includes/site-footer.html`. Interior pages use `single`/`archive` (centered single column); the home page uses `_layouts/home.html`, which reads `hero:` fields (location, typed `prefix` + `rotate` phrases, role) from `_pages/about.md` front matter. Home `##` headings get an editor-style `##` prefix via CSS. Colors/fonts are in `_sass/_variables.scss` (Inter + JetBrains Mono, teal `$accent`); all site styling is in `_sass/_site.scss`, imported last in `assets/css/main.scss`. Interactions are in `assets/js/site.js`: light/dark theme toggle (system default; a pre-paint script in `_includes/head/custom.html` sets `data-theme` to avoid flashes), hero canvas simulation of robots with a CBF safety filter that avoid obstacles/each other/the cursor, typed line, ET clock, card spotlight, scroll reveal, current-nav. Each section is scoped in its own block (shared `var` names inside one function scope previously collided). All respect `prefers-reduced-motion`. Theme colors are CSS custom properties defined at the top of `_sass/_site.scss` (`:root` light, `dark-tokens` mixin for dark); use `var(--...)` there rather than Sass color variables.
- Theme templates live in `_layouts/` and `_includes/`, and styles live in `_sass/`. Many files in `_pages/`, `_talks/`, `files/paper*.pdf`, and some of `images/` are leftover template examples.
