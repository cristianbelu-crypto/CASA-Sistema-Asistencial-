---
name: casa-design
description: Use this skill to generate well-branded interfaces and assets for CASA (Sistema Asistencial · Caja de Previsión Social para Abogados de la Provincia de Buenos Aires), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping the public website and the internal intranet.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

This design system covers **two surfaces** that share one brand family:
- **Sitio Web** — public marketing site (Poppins/Inter, richer palette, pill CTAs).
- **Intranet** — internal portal (Segoe UI/system font, cooler navy, denser layout).

## Where things are
- `README.md` — full brand context, content fundamentals, visual foundations, iconography.
- `colors_and_type.css` — all design tokens. Import it, then add `data-surface="intranet"` on a wrapper to switch palette + font.
- `assets/` — plan logos (SVG), code badges, curated photography, banner.
- `preview/` — specimen cards for every foundation + component (good reference for exact values).
- `ui_kits/sitio-web/` and `ui_kits/intranet/` — React (JSX-over-Babel) component recreations + runnable `index.html`.

## How to use
If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out and create static HTML files for the user to view. Pull components from the matching UI kit and reuse the tokens in `colors_and_type.css`.

If working on production code, copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them: **which surface** (public web vs intranet), **what** they want to build, and a couple of focused design questions — then act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Brand rules of thumb
- Voseo for affiliate/employee-facing copy; usted for executive/board pieces. Rioplatense Spanish.
- No emoji in institutional copy (the intranet module icons are the documented exception). Use HTML-entity line glyphs in circular tint chips.
- Navy primary, teal/green/orange/red/violet as semantic accents. Shadows tint navy-alpha, never black.
- Pill CTAs, 12px card radius, soft hover lift. No bluish-purple gradients, no abstract decoration.
- Never hardcode real financial figures or member data into mockups.
