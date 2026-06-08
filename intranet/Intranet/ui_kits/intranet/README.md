# UI Kit — Intranet CASA

High-fidelity recreation of the **internal CASA portal** for the Comunicación &amp; Estrategia Comercial team. Built from `intranet/index.html` and `intranet/CLAUDE.md`.

## Run it
Open `index.html`. Click any module card to open its detail panel; "← Volver al panel" returns to the dashboard.

## Screens
- **Dashboard** — navy hero band (with the institutional family photo) + "Módulos de Acción" grid (6 modules).
- **Planes** — comercializables (Origen, Origen+, CASA PLUS) + planes de cartera reference.
- **Copagos** — searchable matrix: prestación × plan, color-coded ($0 green, s/aut. red).
- **Reintegros** — value cards + "actualizado" callout.
- **Protocolos** — protocol cards (AM-01…AM-12) with code badges.
- **Directorio** — contact cards for sede central + delegaciones.
- **Gestión** — administrative flow cards (afiliación, bajas, formularios 11/2 & 107/8).

## Components (JSX)
| File | Exports |
|---|---|
| `Topbar.jsx` | `IntranetTopbar` — 54px navy sticky bar + nav + user |
| `Modules.jsx` | `SectionTitle`, `IntranetHero`, `ModuleGrid`, `iconTone`, `tagTone`, `INTRANET_MODULES` |
| `Panels.jsx` | `PanelPlanes`, `PanelCopagos`, `PanelReintegros`, `PanelProtocolos`, `PanelDirectorio`, `PanelGestion` |
| `app.jsx` | `IntranetApp` — shell + router |

## Visual rules honored
- Segoe UI / system font (no webfont) — denser than the public site.
- Cooler navy `#1A3A6B` topbar; `#17345E` table headers.
- Module cards: 12px radius, `#D8DEE9` border, hover lift + border colorize.
- Color-coded category tags (az/vd/nr/vi/rd/gr) — exact tokens from source.
- `pulse` status dot on "datos vigentes" badge.

## Notes
- All figures (copagos, reintegros, contacts) are **mock**. Per `intranet/CLAUDE.md` §6, never hardcode real financial or member data into mockups.
- Production uses emoji glyphs in module icons; preserved here for fidelity. Institutional copy elsewhere uses HTML-entity line icons.
