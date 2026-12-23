# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Static site for computer science courses given by François Brucker, published at https://francoisbrucker.github.io/cours_informatique/. Built with [Eleventy (11ty)](https://www.11ty.dev/) v3, Nunjucks templates, and Tailwind CSS.

## Commands

All commands run from the `docs/` directory:

```bash
npm install                      # First-time setup
npm run serve                    # Dev server at http://localhost:8080
npm run build                    # Production build (local paths)
npm run build-github             # Production build for GitHub Pages (prefixed paths)
npm run clean                    # Remove dist/
npm run node-modules-front       # Install frontend deps in dist/ (needed after clean)
npm run debug                    # Eleventy build with full DEBUG output
```

`npm test` runs `jest`, but the project has no tests.

Deployment is automatic via GitHub Actions on push to `main` (`.github/workflows/github-pages.yml`).

## Architecture

```
docs/
├── .eleventy.js          # Eleventy entry point: wires plugins, markdown, assets, Typst
├── config/
│   ├── markdown/
│   │   └── shortcodes/quotes/   # Custom paired shortcodes (see below)
│   ├── assets.js         # Static asset passthrough
│   ├── filters.js        # siteUrl filter for URL resolution
│   ├── post-build.js     # Tailwind CSS compilation (runs after Eleventy)
│   ├── pseudocode.js     # Prism language `pseudocode` (French keywords, variable highlighting)
│   └── typst.js          # Typst: .typ templates + {% typst %} / {% algorithme %} shortcodes
├── src/                  # Input (markdown + templates)
│   ├── _includes/
│   │   ├── layout/       # base.njk (HTML shell, MathJax), post.njk (content pages), index.njk
│   │   ├── toc.njk       # Floating table of contents (included by post.njk)
│   │   └── tree.njk      # Tree listing (used by tutoriels/index.njk)
│   ├── assets/           # CSS (stylesheets/main.css), JS, images
│   ├── cours/            # Course content by topic
│   ├── enseignements/    # School-specific course pages (ECM, MPCI)
│   └── tutoriels/        # Tutorials
└── dist/                 # Generated output (gitignored)
```

## Content authoring

### Frontmatter

Every page, including course index pages, uses `layout/post.njk`:

```yaml
---
layout: layout/post.njk
title: Page Title
tags: ["cours", "algorithmie"]   # optional
authors:
  - François Brucker
resume: "Short summary"          # optional
date: 2026-01-02                 # optional
eleventyComputed:
  eleventyNavigation:
    key: "{{ page.url }}"
    title: "{{ title | safe }}"
    parent: "{{ '../' | siteUrl(page.url) }}"
---
```

### Custom shortcodes

All are paired shortcodes (content between open/close tags, rendered as markdown):

| Shortcode | Purpose |
|---|---|
| `{% info %}...{% endinfo %}` | Informational callout (cyan) |
| `{% attention %}...{% endattention %}` | Warning callout |
| `{% note %}...{% endnote %}` | Note callout |
| `{% definition "Titre" %}...{% enddefinition %}` | Definition callout, rendered "**Définition** (Titre)". Always give a plain title (the defined concept, no `**`, no backslash: Nunjucks strings eat them). Propositions and theorems use `{% proposition %}` (below); anything else that is not a definition (abus de notation, problème…) uses `{% note "**…**" %}` |
| `{% proposition %}`, `{% proposition "Nom" %}`, `{% proposition "Nom", "Théorème" %}` ...`{% endproposition %}` | Proposition callout, rendered "**Proposition**" or "**Proposition** (Nom)"; the 2nd arg replaces the word "Proposition" (`Théorème`, `Lemme`, `Corollaire`…). Use `""` as 1st arg for no name: `{% proposition "", "Théorème" %}` |
| `{% retenir %}...{% endretenir %}` | "À retenir" callout |
| `{% faire %}...{% endfaire %}` | Action/task callout |
| `{% exercice %}...{% endexercice %}` | Exercise block |
| `{% details "Title" %}...{% enddetails %}` | Collapsible section |
| `{% code %}`, `{% code "python" %}`, `{% code "python", "open" %}` ...`{% endcode %}` | Collapsible code section (a `details`) titled "code" + optional label ("code python"); 2nd arg `"open"` opens it by default |
| `{% prerequis "Label" %}...{% endprerequis %}` | Prerequisites block |
| `{% lien %}...{% endlien %}` | Related links |
| `{% chemin %}...{% endchemin %}` | File path display |
| `{% aller %}...{% endaller %}` | Navigation link |

Typst shortcodes (defined in `config/typst.js`, compiled to SVG at build time):

| Shortcode | Purpose |
|---|---|
| `{% typst "#set …", … %}...{% endtypst %}` | Arbitrary Typst content rendered as SVG; arguments are prepended Typst lines |
| `{% algorithme %}...{% endalgorithme %}` | Pseudocode written with the Typst `lovelace` package, rendered as SVG |

`.typ` files in `src/` are also compiled as templates (output SVG).

### Links

External links are detected automatically: any link whose `href` starts with `http://` or `https://` is styled as external via a CSS attribute selector in `src/assets/stylesheets/main.css`. No class is needed:

```markdown
[Some site](https://example.com/)
```

Internal links must therefore never be absolute `https://…` URLs to the site itself. Links within the same course are relative (`../algorithme-sélection`); links to another course start with `/` from the site root (`/cours/coder-et-développer/…/écrire-fonctions/#lambda`), not with a long chain of `../`. The `.externe` class still exists to force external styling on a link (or on all links inside an element) when needed.

Other markdown-it-attrs classes:

- `{.fichier}`: file/path styling with a file icon, mostly on inline code (`` `/dev/random`{.fichier} ``)
- `{.interne}`: internal-link styling, typically on placeholder links to pages not written yet (`[ensembles](){.interne}`)

### Code blocks

A custom Prism language `pseudocode` (in `config/pseudocode.js`) is registered for algorithm pseudocode with French keywords (`algorithme`, `si/sinon`, `tant que`, `pour`, etc.). Use it with a ```` ```pseudocode ```` fenced block.

The pseudocode syntax is defined by the course itself in `src/cours/algorithmie/1-algorithme/pseudo-code/` (`briques-de-base/index.md` for the base syntax, `abus.md` for allowed shorthands, `algorithmes-fonctions.md` for algorithms and functions). Read it before writing pseudocode and stick to it. In particular:

- variables: `ref x int`, or `ref x ← 0` with initialization; multiple assignment `a, b ← b, a` is allowed;
- arrays only, no tuples or other structures: type `[]int`; creation `[n]int` (cells are `∅` and must be initialized, e.g. `T[:] ← 0`); literals `[0, 0, 0]` or ranges `[a .. b[`; slices `T[i:j]`; length `T.longueur`;
- comparisons `==`, `≠`, `<`, `>`, `≤`, `≥`; logic `et`, `ou`, `non`;
- loops: `pour chaque x de T:`, `pour chaque i de [a .. b[:`, `tant que …:`; signatures `algorithme nom(T: []int, x: int) → bool:` with `rendre`;
- `algorithme` is reserved for the algorithm being presented; the support algorithms it calls are declared `fonction` (e.g. `fonction modulo(a: []bit, b: int) → int:` used by `algorithme uniforme_approché(…)`), and the text calls them "la fonction `…`". Never turn a `fonction` into an `algorithme`.

### Table of contents

`src/_includes/toc.njk` (included at the end of `post.njk`) builds a floating "Sommaire" client-side from the article's `h2`/`h3` headings, ignoring headings inside `<details>`, and adds an `id` to headings that lack one. It is fixed top-left, closed by default, and toggled by its button; the active section is highlighted on scroll. It also moves the header's scroll-to-top/bottom arrow buttons to the right of the "Sommaire" button. Pages with fewer than two headings get no TOC, and the arrows stay in the header. Styles are under `#toc` in `src/assets/stylesheets/main.css`.

### Math

MathJax is loaded client-side in `src/_includes/layout/base.njk` (served from `dist/assets/node_modules/mathjax`, hence `npm run node-modules-front`). Inline math: `$…$` or `\(…\)`; display math: `$$…$$`, which must always be wrapped in a `<div>` block, each tag on its own line:

```markdown
<div>
$$
f = 2 \cdot \text{inv}(T) + (n - 1 - p)
$$
</div>
```

Inline math goes through markdown before MathJax sees it; display math inside `<div>` does not (it is an HTML block). Hence:

- in inline math, any backslash before ASCII punctuation is eaten by markdown, so double it: set braces `$\\{0, 1\\}$`, spaces `\\,` `\\;`. In display math write them normally: `\{0, 1\}`, `\,`;
- in inline math, write subscripts `\_`: two `_` next to punctuation in the same paragraph (`$(u_i)_{i \in \mathbb{N}}$ … $(v_i)_{i \geq 0}$`) are read as emphasis, and the `{…}` that follows can be swallowed as a markdown-it-attrs attribute. Write `$(u_i)\_{i \in \mathbb{N}}$`. Display math keeps plain `_`.

When introducing a notation (defining a quantity), use `:=` written `\coloneqq`, not `=`: `$r \coloneqq |c_{01} - c_{10}|$`. Keep `=` for equalities that are stated or proved.

Logarithms are written `\ln` (e.g. `$\mathcal{O}(n\ln(n))$`, `\ln^2(n)`), never a bare `\log`. Use `\log` only with an explicit base: `\log_2(n)`, `\log_b(n)`, `\log_{10}(n)`.

The `eleventy-plugin-mathjax` import in `config/markdown/index.js` is commented out and unused.

### Bulk edits

Some course examples contain their own `node_modules/` (e.g. under `src/cours/web/projet-numérologie/`). Exclude `node_modules` when searching or doing mass replacements in `src/`.
