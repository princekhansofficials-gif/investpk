# Design Brief

**Tone**: Professional modern financial with local warmth. Confidence, clarity, accessibility.

**Differentiation**: Multi-tier plan cards with "popular" highlight on mid-tier. Local payment method badges (EasyPaisa/JazzCash). WhatsApp CTA inline with contact info for familiarity.

## Color Palette (OKLCH)

| Name | L | C | H | Role |
|------|---|---|---|------|
| Primary (Emerald) | 0.55 | 0.18 | 155 | Growth, trust, CTAs |
| Accent (Gold) | 0.75 | 0.14 | 80 | Highlights, prosperity |
| Background | 0.98 | 0.01 | 220 | Soft off-white, approachable |
| Foreground | 0.15 | 0.05 | 220 | Dark charcoal, readable |
| Muted | 0.85 | 0.02 | 220 | Subtle backgrounds |

## Typography

| Layer | Font | Weight | Usage |
|-------|------|--------|-------|
| Display | Space Grotesk | 600–700 | Hero, plan titles, CTAs |
| Body | Plus Jakarta Sans | 400–600 | Content, plan descriptions |
| Mono | Geist Mono | 400 | Code, amounts, payment refs |

## Structural Zones

| Zone | Background | Border | Notes |
|------|------------|--------|-------|
| Header | `bg-card` | `border-b border-border` | Clean nav, subtle depth |
| Hero | `bg-background` | None | Large typography, confidence |
| Plans Grid | `bg-background` | None | 7 cards, mid-tier elevated |
| Footer | `bg-muted/20` | `border-t border-border` | Link groups, muted tone |

## Component Patterns

- **Plan Cards**: `bg-card shadow-subtle`, hover `shadow-elevated`, mid-tier has `ring-2 ring-primary`
- **CTA Buttons**: `bg-primary text-primary-foreground`, gold accent on hover
- **Payment Badges**: outlined pills, emerald text on muted background
- **WhatsApp CTA**: primary green icon + text inline, transition-smooth on hover

## Motion & Animation

- Hover effects on cards: `scale-105 shadow-elevated`
- Button transitions: `transition-smooth`
- Plan highlight: subtle entrance fade-in on load

## Constraints

- Light mode only (no dark mode)
- Mobile-first responsive (sm, md, lg breakpoints)
- AA+ contrast: all foreground-on-background pairs verified
- No generics: all tokens custom OKLCH values
