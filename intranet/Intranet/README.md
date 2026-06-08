# CASA Design System

Design system for **CASA — Sistema Asistencial**, the health-coverage program for lawyers of the Province of Buenos Aires, operated by the **Caja de Previsión Social para Abogados de la Provincia de Buenos Aires** (a.k.a. *Caja de la Abogacía*).

This system covers two surfaces:

- **Sitio Web** — public marketing site (`https://www.casaweb.org.ar`-style). Audience: prospective and current affiliates (lawyers + family groups). Tone: institutional-modern, warm, informative.
- **Intranet CASA** — internal portal for CASA staff and Caja directors. Audience: employees, area leads, executives. Tone: operational + executive-ready, dense information, clear hierarchy.

> **Project lead:** Cristian Belu — Lic. en Comunicación Social, Comercial & Comunicación, CASA.

---

## Sources

Materials this system was built from (all local, no external access required from the reader):

| Source | What's in it |
|---|---|
| `intranet/` (local folder) | Full intranet HTML mockup (`index.html`, ~1600 lines), plan logos (BAS, MED, PLUS, INTEGRAL, JOVEN, JUBYPEN, NOVEL, ORIGEN, ORIGEN+), code badges (1001/2001/3001/4001), banner SVG, regulation PDFs, protocol PDFs. `CLAUDE.md` documents tone, audience and content templates. |
| `sitio-web/` (local folder) | Public site: `index.html`, `planes.html`, `cartilla.html`, `afiliacion.html`, `contacto.html`, `intranet.html`. Stylesheet `css/styles.css` (~1200 lines) is the canonical source for the public-site visual system. `WebCASA/` contains 100+ JPEG photos (campaigns, plan covers, infographics, credentials). |

Originals are kept under `_source/` for reference; user-facing tokens live in `colors_and_type.css` and `assets/`.

---

## Index

```
README.md                  ← you are here
colors_and_type.css        ← all design tokens (colors, type, spacing, radii, shadow)
SKILL.md                   ← skill manifest for portable use (Claude Code compatible)

assets/
  plan-logos/              ← BAS, MED, PLUS, INTEGRAL, JOVEN, JUBYPEN, NOVEL, ORIGEN, ORIGEN+ (SVG)
  plan-codes/              ← 1001/2001/3001/4001 code badges (SVG)
  photos/                  ← curated photo library (plan covers, family, credential, etc.)
  banner-casa.svg          ← brand banner

preview/                   ← Design-System-tab cards (one specimen per concept)

ui_kits/
  sitio-web/               ← public site components + sample page
  intranet/                ← intranet components + sample dashboard

_source/                   ← original code snapshots (intranet HTML, sitio-web CSS+HTML, CLAUDE.md)
```

### Quick links
- **Foundations:** [`colors_and_type.css`](colors_and_type.css) — tokens + semantic type classes. Add `data-surface="intranet"` to switch palette/font.
- **Public site kit:** [`ui_kits/sitio-web/`](ui_kits/sitio-web/index.html) — runnable click-through; see its README for component list.
- **Intranet kit:** [`ui_kits/intranet/`](ui_kits/intranet/index.html) — runnable dashboard + module panels.
- **Specimen cards:** [`preview/`](preview/) — one card per foundation/component (exact values live here).
- **Portable skill:** [`SKILL.md`](SKILL.md) — Agent-Skills-compatible manifest for use in Claude Code.

---

## Content fundamentals

CASA writes for two audiences with the same voice — institutional, modern, restrained, **never decorative**. Marketing and intranet share these rules; what differs is register and density.

### Person & address

- **Voseo** in pieces aimed at affiliates or employees: *"querés afiliarte"*, *"encontrá tu plan"*, *"sumate a CASA"*.
- **Usted / third person** for executive reports, board pieces, formal documents: *"se recomienda"*, *"el área propone"*.
- Spanish **rioplatense profesional** throughout — Argentinian, not neutral-LATAM.

### Headlines & UI copy

Direct, specific, no filler. Examples from the live site & intranet:

- `Una cobertura pensada para vos`
- `Encontrá el plan que mejor se adapta a tu situación profesional y familiar`
- `¿Todavía no sos afiliado a CASA?`
- `Quiero afiliarme` (CTA), `Ver detalle`, `Afiliarme con este plan`
- `Cobertura para abogados bonaerenses` (eyebrow)
- Intranet section titles: `Planes`, `Copagos`, `Protocolos`, `Reintegros`, `Gestión`, `Directorio`

Avoid: *"nos enorgullece anunciar"*, *"es un placer compartir"*, *"en CASA creemos que..."*. Go to the point.

### Casing

- **Sentence case** for body, list items, captions.
- **Title Case-ish** for H1/H2 — but more typically a single phrase capitalized like a sentence (`Nuestros Planes`, `Planes y Coberturas`).
- **UPPERCASE eyebrows** with extra letter-spacing for section tags (`COBERTURA PARA ABOGADOS BONAERENSES`, `¿QUÉ OFRECEMOS?`).
- Plan names are always **ALL CAPS** in product context: BAS, MED, PLUS, INTEGRAL. Numeric codes are formatted as `BAS 1001`, `MED 3001`, `PLUS 4001`.

### Numbers, data, sources

- Numbers go with their period and source: *"Cuotas CASA — Mayo 2026"*, *"FEMEBA — Abril 2026"*.
- "+45 años de trayectoria", "+4 planes disponibles", "24hs asistencia de emergencias" — stat phrasing is a `+` or `24hs` prefix plus a short, lowercased uppercase-eyebrow label below.
- If data is missing, **say so** — never invent. Member data is never exposed.

### Hierarchy

Conclusion first (for directives), action first (for affiliates). One idea per slide / one idea per card. Bullets only when truly enumerable.

### Emoji

**No emoji** in any institutional piece. Public-site uses HTML entity symbols (`&#10010;`, `&#9829;`, `&#9992;`) inside circular icon chips, never emoji pictographs.

### Vibe

Sober, modern, trustworthy. Closer to a bank or a colegio profesional than a startup or a clinic-chain ad. Warm photography (families, generational, hands, healthcare workers) softens the navy palette.

---

## Visual foundations

### Two visual registers, one system

The public **Sitio Web** uses a richer palette and Poppins/Inter typography for a marketing feel. The **Intranet** dims saturation, switches to Segoe UI/system font, and packs more density. They share the same color *family* (navy + medical-teal accents) and the same plan-logo assets — affiliates moving between the two products should feel the family resemblance.

### Color

- **Primary navy**: `#0B2C4A` (web) / `#1A3A6B` (intranet). Used for headings, primary buttons, nav, hero gradients, table headers.
- **Primary navy dark**: `#071E33` — hover state, footer.
- **Mid navy**: `#1A5080` (web) / `#2356A8` (intranet) — links, secondary buttons, info chips.
- **Navy tint**: `#E3EDF7` (web) / `#EAF0FB` (intranet) — info backgrounds, chip surfaces, hover states.
- **Teal accent**: `#16A085` — secondary CTA, success/health connotation. Tint `#D5F4E6`.
- **Orange accent**: `#E67E22` (web) / `#E07B30` (intranet) — alerts, "Más completo" ribbon, sede call-outs. Tint `#FDF0E6`.
- **Green / Verde**: `#1D7A5F` (intranet) / `#27AE60` (web) — reintegros, monto, "yes" cells. Tint `#E5F5F0`.
- **Red / Rojo**: `#C0392B` — alta complejidad / urgent protocol modal headers. Tint `#FDECEA`.
- **Violet / Violeta**: `#6B4DA6` — Jubilados plan, occasional category accent. Tint `#F0EBF8`.
- **Neutrals**: text `#1E2535`/`#1A202C`, muted `#5A6478`/`#6B7280`, light `#9CA3AF`, border `#D8DEE9`/`#D1D5DB`, light border `#E5E7EB`, bg `#F4F6FA`/`#F5F7FA`, bg-alt `#EEF2F5`, white `#FFF`.

All swatches and semantic mappings live in `colors_and_type.css`.

### Typography

- **Sitio Web headings**: `Poppins` 800/900, letter-spacing `-0.5px` to `-1px`.
- **Sitio Web body**: `Inter` 400/500/600/700.
- **Intranet**: `Segoe UI` + system fallback — no webfont. This is intentional — internal portal stays fast and consistent on Windows-corporate environments.
- **Mono**: `IBM Plex Mono` (occasional — plan codes, table micro-labels).
- Numerals are **tabular** wherever they sit in a table or stat block.
- Eyebrows: 11px / 13px, uppercase, 1.2–1.5px letter-spacing, primary-color.

### Spacing & rhythm

- Base unit: **8px**. Card padding 16/20/24/28/36, section padding 48/56/70, content max-width 1240–1280px.
- Cards stack with 14–28px gaps depending on density. Intranet is denser (14px) than the website (28px).

### Radii

- 6–8px for inputs, chips, small buttons.
- 12px (`--radius`) for cards.
- 16px (`--radius-lg`) for premium cards / form containers.
- **50px / pill** for primary CTAs (`btn-primary`, `btn-afiliar`, filter buttons) — pill buttons are the brand's most recognizable component.

### Shadows

A two-tier system:
- `--s1 / shadow-sm` : `0 2px 8–12px rgba(navy, .08–.09)` — resting cards.
- `--s2 / shadow-md`: `0 4–6px 20–24px rgba(navy, .15–.16)` — hover.
- `--shadow-lg` / `--shadow-xl` exist on the website for hero CTAs and elevated CTAs.
- All shadows tint with primary navy alpha, not pure black — this is what gives CASA cards their "soft official" feel.

### Borders

- Hairline `1px solid var(--border)` (#D1D5DB / #D8DEE9) on cards.
- 1.5–2px on form inputs (becomes primary on focus).
- 4px **left-color accent** on info/alert callouts (`.planes-intro`, `.rein-intro`, `.m-alert`, `.req-box`). This is one of the brand's signature treatments. *Note: use sparingly — only for genuine callouts, never as decoration.*

### Backgrounds & imagery

- **Hero gradients**: 135° navy-to-darker-navy (`#0B2C4A → #071E33 → #051A28`), often with a soft white/teal radial blob floating top-right. Public hero is fixed-attachment.
- **Photography**: warm, candid, generational. Families, grandparents-with-grandchildren, healthcare workers, abogados. Photos are full-color (not stylized), softly lit, no aggressive grading. The iconic asset is `casa-edificio.jpg` — family of four against a white brick wall, arms forming a roof (this is *the* hero image).
- **No illustrations, no gradients-on-cards, no abstract shapes** beyond the hero blobs.

### Animation

- All transitions: `0.18s–0.3s` with `cubic-bezier(0.4, 0, 0.2, 1)` (web) or simple ease (intranet).
- Hover: cards `translateY(-4px to -8px)` + shadow lift + sometimes border-color → primary. No bounces.
- Hero blobs have a slow 20–25s `float` keyframe (vertical drift only).
- Status dots pulse 2s infinite (`@keyframes pulse`) — green for "online / actualizado", red would be reserved for incidents.
- `prefers-reduced-motion` is honored on the website.

### Hover & press states

- Buttons: darker bg + `translateY(-1px to -2px)` + larger shadow.
- Links: underline on hover (text links), navy → darker on solid buttons.
- Cards: `-4 to -8px` lift + shadow upgrade + sometimes border colorizes to primary.
- Filter pills: filled state (primary bg + white text); unfilled outline.
- No "press / active" depression — CASA stays *up*, never sinks.

### Transparency & blur

- Hero cards use `rgba(255,255,255,0.1)` + `backdrop-filter: blur(16px)` (frosted glass over the navy gradient).
- Hero eyebrow chip: teal at 20% alpha + blur 10px.
- Otherwise opaque — no blur on regular cards.

### Layout rules

- Sticky topbar (intranet 54px, web 72px).
- Container `max-width: 1240–1280px`, 24px horizontal padding.
- Grids: `repeat(auto-fit, minmax(280–290px, 1fr))` for plan & news cards; explicit `repeat(3, 1fr)` for module cards collapsing to 2/1 at breakpoints.
- Mobile: hamburger appears < 768px; topbar hides; plan grid collapses to 1 column < 480px.

### Card anatomy

A CASA card has:
1. An optional **image strip** (cover, 110–180px height) at the top.
2. A **colored header band** (primary navy or a per-plan variant) with title + tagline, or a plain white header with icon chip + title.
3. A **body**: 16–20px padding, feature list with check-circle bullets.
4. An optional **footer band**: `bg-alt` strip with code label + CTA button.
5. Border 1–2px, radius 12px, shadow `--s1`, hover-lift to `--s2`.

---

## Iconography

CASA does **not** ship a custom icon font or a curated SVG icon set. Across both surfaces, the codebase reaches for:

- **HTML numeric entities** as inline symbols — phone `&#9742;`, envelope `&#9993;`, check `&#10003;`, plus `&#10010;`, heart `&#9829;`, plane `&#9992;`, ambulance `&#128657;`, laptop `&#128187;`, brain `&#129504;`, etc. They sit inside a circular tinted chip (`.service-icon`, `.mod-icon`, `.contact-ico`, 36–72px, `border-radius:50%`, primary-tint background, primary-color glyph).
- **No emoji pictographs** in institutional content — only the line-art Unicode glyphs above.
- **No icon font** like Font Awesome or Material Icons.

For this design system, we substitute **Lucide Icons** (`https://unpkg.com/lucide@latest`) as the closest CDN-available match — they have the same monoline weight that the brand reaches for when designers (vs. devs writing HTML entities) draw icons. The plan-detail logos (BAS, MED, PLUS…) are real SVGs and are shipped in `assets/plan-logos/`.

> **🚩 Substitution flag:** The intranet/website use raw HTML entities as icons, not a real icon set. Lucide is a stand-in. If CASA decides to formalize an icon system, this should be replaced. **Ask Cristian whether to commit to Lucide, build a custom set, or keep the HTML-entity approach.**

### Logos & brand marks

In `assets/`:

- `plan-logos/{BAS,MED,PLUS,INTEGRAL,JOVEN,JUBYPEN,NOVEL,ORIGEN,ORIGEN+}.svg` — the plan wordmarks (used in cards, copago tables, regulation PDFs).
- `plan-codes/{1001,2001,3001,4001}.svg` — the numeric code badges that pair with a plan name (e.g. `BAS 1001`, `MED 3001`, `PLUS 4001`, `INTEGRAL 2001`).
- `banner-casa.svg` — the wide CASA brand banner.
- No standalone "CASA" master logomark was provided as an SVG — the live sites render `CASA` as a Poppins 900 wordmark (32–36px) over a tiny `Sistema de Salud` / `Caja de Previsión Social` line. We replicate that in `Logo.jsx`.

> **🚩 Asset flag:** Ask Cristian for a high-resolution CASA + Caja de la Abogacía master logo (SVG with isotipo + wordmark variants), if one exists.

### Photography

`assets/photos/` holds the curated subset of the 100+ JPEGs in `sitio-web/WebCASA/`. The hero family-house image (`casa-edificio.jpg`) is the brand's most recognizable photograph and appears in the intranet hero as well.

---

## Fonts

The website uses **Inter** + **Poppins** loaded from Google Fonts (already linked from `colors_and_type.css`). The intranet uses **Segoe UI** with a system fallback — no webfont is loaded. No local `.ttf`/`.woff2` files are needed; if CASA later switches to a self-hosted font, drop them into a `fonts/` folder and update the `@font-face` rules.

> **🚩 Font flag:** Inter and Poppins are pulled from Google Fonts. If CASA needs offline / corporate-network compliance, ask for licensed files to self-host. The intranet stays on Segoe UI deliberately (Windows-corporate environments).

---

## Caveats & open questions

- The CASA master logo file was never provided; we recreate the wordmark in code. **Ask for an SVG master logo.**
- Iconography is HTML-entity-based in production. We use Lucide as a documentation stand-in. **Confirm direction.**
- The intranet's hero family photo is embedded as base64 in the production HTML. We extracted the file via `assets/photos/casa-edificio.jpg`.
- Reintegro amounts, copago figures, and plan pricing referenced in the intranet are mock — never hardcode real financial data into mockups (see `_source/intranet-CLAUDE.md` §6).
