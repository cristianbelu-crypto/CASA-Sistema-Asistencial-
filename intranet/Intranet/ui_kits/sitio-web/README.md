# UI Kit — Sitio Web CASA

High-fidelity recreation of the **public CASA website** (`casaweb`-style marketing site). Built from `sitio-web/index.html`, `planes.html`, `afiliacion.html`, `contacto.html` and the canonical stylesheet `sitio-web/css/styles.css`.

## Run it
Open `index.html`. It's a click-through SPA — navigate via the header or the in-page CTAs.

## Screens
- **Inicio** — hero (navy gradient + frosted cards + stats), services grid, featured plans, testimonials, news, CTA banner.
- **Planes** — page hero + filter pills + full plan grid (BAS, MED, PLUS, Joven, Jubilados, Integral). "Afiliarme con este plan" routes to Afiliación.
- **Afiliación** — 4-step explainer + validated solicitud form with success state.
- **Contacto** — contact info card + message form.
- **Cartilla** — intentionally stubbed (the live cartilla is a backend-driven search; see disclaimer in-screen).

## Components (JSX)
| File | Exports |
|---|---|
| `Topbar.jsx` | `Topbar`, `Header` — info bar + sticky white header with pill nav + CTA |
| `Hero.jsx` | `Hero`, frosted `FrostedCard`, `Stat` |
| `Plans.jsx` | `PlanCard`, `PlansGrid`, `PlanFilters`, `PLAN_DATA` |
| `Sections.jsx` | `SectionHead`, `ServicesGrid`, `TestimonialsGrid`, `NewsGrid`, `CTABanner`, `PageHero` |
| `Afiliacion.jsx` | `AfiliacionForm`, `ContactBlock` |
| `Footer.jsx` | `Footer` — 4-col footer |
| `app.jsx` | `App` — router + composition |

## Visual rules honored
- Poppins 900 headings / Inter body.
- Pill CTAs (radius 50px), navy `#0B2C4A` primary.
- Cards: 12–16px radius, navy-tinted soft shadow, hover lift.
- Hero gradient 135° navy→darker + radial blobs + frosted glass cards.
- Real photography from `assets/photos/`.

## Notes
- Forms are cosmetic (no backend).
- Icons use HTML entities inside circular tint chips, matching production. See root README → Iconography.
