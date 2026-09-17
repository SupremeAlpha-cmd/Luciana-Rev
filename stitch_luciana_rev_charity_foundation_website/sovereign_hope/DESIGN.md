---
name: Sovereign Hope
colors:
  surface: '#fef7ff'
  surface-dim: '#e0d6ea'
  surface-bright: '#fef7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f0ff'
  surface-container: '#f4eaff'
  surface-container-high: '#efe4f9'
  surface-container-highest: '#e9dff3'
  on-surface: '#1e1927'
  on-surface-variant: '#4a4450'
  inverse-surface: '#332e3d'
  inverse-on-surface: '#f7edff'
  outline: '#7b7481'
  outline-variant: '#ccc3d2'
  surface-tint: '#6f4da0'
  primary: '#24004c'
  on-primary: '#ffffff'
  primary-container: '#3b166a'
  on-primary-container: '#a783da'
  inverse-primary: '#d7baff'
  secondary: '#7d5800'
  on-secondary: '#ffffff'
  secondary-container: '#fdbf47'
  on-secondary-container: '#704e00'
  tertiary: '#191621'
  on-tertiary: '#ffffff'
  tertiary-container: '#2e2a36'
  on-tertiary-container: '#97919f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eddcff'
  primary-fixed-dim: '#d7baff'
  on-primary-fixed: '#290055'
  on-primary-fixed-variant: '#573486'
  secondary-fixed: '#ffdea9'
  secondary-fixed-dim: '#fabc45'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5f4100'
  tertiary-fixed: '#e7dfef'
  tertiary-fixed-dim: '#cbc4d3'
  on-tertiary-fixed: '#1d1a25'
  on-tertiary-fixed-variant: '#494551'
  background: '#fef7ff'
  on-background: '#1e1927'
  surface-variant: '#e9dff3'
typography:
  headline-display:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  headline-display-mobile:
    fontFamily: Playfair Display
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  space-2xs: 0.25rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
  space-3xl: 4.5rem
  space-4xl: 6rem
  gutter-mobile: 1rem
  gutter-desktop: 1.5rem
  container-max: 1240px
---

## Brand & Style

This design system expresses compassionate authority, institutional stature, and radical transparency for international humanitarian intervention. Built on the tenets of dignity, hope, and demonstrable impact, the visual identity blends classical editorial grace with contemporary non-profit clarity.

### Personality & Emotional Response
- **Dignified & Noble:** Elevates humanitarian aid beyond pity, honoring both beneficiaries and donors with reverence, institutional credibility, and high aesthetic pride.
- **Radiant & Uplifting:** Generates momentum, warmth, and unyielding optimism without veering into superficiality.
- **Trustworthy & Accountable:** Instills supreme confidence through clear visual structures, regulatory verification tokens, metric-focused reporting surfaces, and friction-free donor touchpoints.

### Movement & Aesthetic Execution
The design merges **Modern Editorial Elegance** with **Refined Tactile Surfaces**. It pairs majestic serif display typography reminiscent of timeless broadsheets with crisp, humanist body layouts, resting upon soft, lavender-tinted alabaster canvases and illuminated by warm gold calls to action.

## Colors

The color palette centers on sovereign depth, radiant hope, and clean, high-contrast readability.

### Key Roles & Semantic Application
- **Primary (`#3B166A` / `#2A114B` Deep Royal Purple):** The anchor of institutional trust and noble purpose. Applied to navigational headers, major display headings, primary brand surfaces, high-authority badge containers, and footer baselines.
- **Secondary (`#D49B24` / `#E5A93C` Radiant Warm Gold / Amber):** The beacon of action and urgent compassion. Reserved strictly for primary conversion points—such as "Donate Now", progress indicators, key impact metrics, and active campaign highlights. Must always sit against deep purple or crisp alabaster to satisfy WCAG AA contrast.
- **Tertiary (`#E8E0F0` / `#F3EFF8` Soft Lilac & Muted Lavender):** Tinted foundational washes that replace stark gray dividers and cold surfaces. Creates gentle card nesting, quiet secondary action pills, table headers, and form field resting backgrounds.
- **Neutral (`#1A1523` Midnight Plum & `#FAFAF9` Warm Alabaster):** The deep text neutral ensures crisp legibility with a warmer hue than pure black, while Warm Alabaster serves as the primary canvas for editorial readability.

### Color Rules & Accessibility
- Never render gold text (`#D49B24`) on a light or lilac background; gold text is permitted only over `#2A114B` or `#3B166A`.
- On light canvases, gold must function as a filled button background with dark neutral (`#1A1523`) or deep purple (`#2A114B`) foreground typography.
- Legal markers, CAC registration tags, and audit badges require solid contrast ratings (>7:1) using deep purple text over muted lavender pills.

## Typography

The type system balances evocative editorial prestige with accessible, modern clarity.

- **Headlines (`Playfair Display`):** Conveys narrative weight, historic consequence, and human dignity. Used for major hero statements, campaign titles, story intros, and testimonial pull quotes. Keep line lengths under 60 characters to maintain structural balance.
- **Body & Controls (`Plus Jakarta Sans`):** Provides a friendly, clear, and open humanist cadence. Chosen for superior legibility across diverse screen sizes, data-dense donor tables, and multi-field contribution flows.
- **Labels & Microcopy (`Plus Jakarta Sans` uppercase/semi-bold):** Deployed for regulatory tracking numbers (e.g. CAC registration), category tags, status badges, and data indicators with distinct character spacing (`0.05em` to `0.08em`) to enforce legibility.

## Layout & Spacing

A 12-column responsive fluid grid anchored by strict vertical rhythm based on an 8px base grid (with a 4px baseline sub-unit for tight UI elements).

### Screen Breakpoints & Adaptive Layouts
- **Desktop (1024px+):** 12 columns, `1.5rem` (24px) gutters, outer margin dynamic up to `1240px` content container. Asymmetrical layouts are encouraged for donor narratives (e.g., 7 columns for human interest storytelling, 5 columns for fixed donation cards).
- **Tablet (768px – 1023px):** 8 columns, `1.25rem` (20px) gutters, `2rem` outer page margins. Impact stat cards collapse into 2x2 grids.
- **Mobile (320px – 767px):** 4 columns, `1rem` (16px) gutters, `1rem` outer page margins. All donation workflows, tier selections, and program cards reflow into a single unified column. Critical conversion actions stick to a fixed bottom drawer.

### Rhythm & Whitespace
High-level sections alternate between warm alabaster canvas and full-bleed deep purple blocks, separated by generous structural breathing room (`space-3xl` to `space-4xl`) to maintain an uncluttered, dignified presentation.

## Elevation & Depth

Visual hierarchy uses a refined ambient layering technique instead of harsh drop shadows. Surfaces feel bathed in soft, diffused light with an organic purple-tinted depth.

### Elevation Levels
- **Level 0 (Flat / Canvas):** Pure background surfaces (`#FAFAF9` or `#F3EFF8`) with zero elevation.
- **Level 1 (Cards & Modules):** Resting state for program listings, impact metrics, and story summaries.
  - Shadow: `0px 4px 20px -2px rgba(42, 17, 75, 0.05), 0px 2px 6px -1px rgba(42, 17, 75, 0.03)`
  - Border: 1px solid `#E8E0F0`
- **Level 2 (Interactive Floating / Hover):** Activated cards, open dropdowns, and hover states.
  - Shadow: `0px 12px 28px -4px rgba(42, 17, 75, 0.09), 0px 4px 10px -2px rgba(42, 17, 75, 0.04)`
  - Transform: `translateY(-2px)` transition with standard cubic-bezier curves.
- **Level 3 (Modals, Overlays & Sticky CTAs):** Donation modal drawers, legal certificates, and critical alerts.
  - Shadow: `0px 24px 48px -8px rgba(42, 17, 75, 0.18)`
  - Scrim: `#1A1523` at 65% opacity with a subtle `4px` backdrop blur to isolate focus on giving.

## Shapes

The design uses balanced, modern curves (`roundedness: 2`, where base components use `0.5rem` / 8px and prominent containers use `1rem` to `1.5rem`).

- **Base Components (Inputs, Small Badges, Toggles):** `8px` (`0.5rem`) for a clean, stable structure.
- **Cards, Content Panels, and Feature Blocks:** `16px` (`1rem`) to create approachable, inviting surfaces.
- **Hero Banners & Floating Donation Units:** `24px` (`1.5rem`) outer rounding for a polished, modern finish.
- **Action Pills & Status Tags:** Full circular pill rounding (`9999px`) reserved for status badges (e.g., "Active Campaign", "CAC Verified") and chip selections.

## Components

### Buttons
- **Primary Action (Gold Donation CTA):**
  - Background: `#D49B24` with bold neutral text (`#1A1523`).
  - Padding: `0.875rem 1.75rem`. Roundedness: `0.5rem`.
  - Hover: Background shifts to `#E5A93C`, shadow elevates to Level 2.
- **Secondary Action (Institutional Purple):**
  - Background: `#3B166A` with white text (`#FFFFFF`).
  - Hover: Background darkens to `#2A114B`.
- **Tertiary / Outline Button:**
  - Border: `1.5px solid #3B166A`, transparent fill, `#3B166A` label.
  - Hover: Background washes with `#F3EFF8`.

### Donation Cards & Tier Selectors
- Modular cards displaying predefined currency amounts ($25, $50, $100, custom).
- Selected state displays a `2px` solid border in `#D49B24`, a faint background wash of `#F3EFF8`, and an integrated checkmark badge.

### Impact Progress Bars
- Background track: `8px` height, filled with `#E8E0F0`, rounded `9999px`.
- Active meter: `#D49B24` transitioning to `#E5A93C` with smooth CSS width interpolation. Accompanied by two metadata labels: total funds raised and percentage of target reached.

### Institutional Trust Badges (CAC & Governance)
- Small pill badges combining a verified lock/shield icon, CAC registration number (`CAC Reg: 8075036`), and transparent status.
- Rendered with a `#F3EFF8` background, `#2A114B` text, and a fine `#E8E0F0` border.

### Input Fields & Selects
- Height: `48px`, background: `#FFFFFF`, border: `1px solid #E8E0F0`, corner radius: `8px`.
- Focus state: Border transitions to `#3B166A` with an ambient glow (`0 0 0 3px rgba(59, 22, 106, 0.12)`). No default browser outlines.
- Labels: `label-lg`, floated or positioned directly above the field with generous vertical margin.

### Cards & Story Snippets
- Built with a top photo container (16:9 ratio, subtle inner gradient), followed by category tags, a `headline-sm` Playfair Display title, a 2-line excerpt, and a direct text link with an arrow indicator.
- Base background: `#FFFFFF` surrounded by Level 1 elevation.