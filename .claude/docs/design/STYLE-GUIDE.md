# Angkor Digital Style Guide

## Brand Essence

Angkor Digital is a **world-class creative digital agency** that combines bold confidence with refined professionalism. The visual identity conveys innovation, expertise, and premium quality through a striking dark-mode-first aesthetic with vibrant accent colors.

---

## Design Philosophy

### Core Principles

1. **Bold Confidence** - Large typography, strong color contrasts, commanding presence
2. **Premium Quality** - Refined spacing, elegant transitions, attention to detail
3. **Modern Innovation** - Contemporary layouts, subtle animations, cutting-edge feel
4. **Human Connection** - Real photography, approachable language, warm accents

### Visual Tone

| Attribute | Expression |
|-----------|------------|
| Professional | Dark backgrounds, structured grids, clean typography |
| Creative | Asymmetric layouts, overlapping elements, dynamic compositions |
| Trustworthy | Consistent patterns, proven metrics display, client testimonials |
| Energetic | Yellow accents, motion design, bold CTAs |

---

## Color System

### Primary Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Navy Deep** | `#0a0f1a` | 10, 15, 26 | Primary backgrounds |
| **Navy Base** | `#111827` | 17, 24, 39 | Secondary backgrounds, cards |
| **Navy Light** | `#1e293b` | 30, 41, 59 | Elevated surfaces, borders |

### Accent Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Solar Yellow** | `#fbbf24` | 251, 191, 36 | Primary CTAs, highlights |
| **Solar Bright** | `#fcd34d` | 252, 211, 77 | Hover states, gradients |
| **Solar Warm** | `#f59e0b` | 245, 158, 11 | Active states, emphasis |

### Supporting Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Slate 50** | `#f8fafc` | 248, 250, 252 | Primary text on dark |
| **Slate 200** | `#e2e8f0` | 226, 232, 240 | Secondary text |
| **Slate 400** | `#94a3b8` | 148, 163, 184 | Muted text, captions |
| **Slate 600** | `#475569` | 71, 85, 105 | Disabled states |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success** | `#22c55e` | Positive states, confirmations |
| **Warning** | `#f59e0b` | Alerts, important notices |
| **Error** | `#ef4444` | Errors, destructive actions |
| **Info** | `#3b82f6` | Informational elements |

### Gradient Definitions

```css
/* Hero gradient - subtle depth */
--gradient-hero: linear-gradient(135deg, #0a0f1a 0%, #111827 50%, #1e293b 100%);

/* Card gradient - glass effect */
--gradient-card: linear-gradient(145deg, rgba(30, 41, 59, 0.8) 0%, rgba(17, 24, 39, 0.6) 100%);

/* Accent gradient - CTA buttons */
--gradient-accent: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);

/* Text gradient - display headlines */
--gradient-text: linear-gradient(135deg, #f8fafc 0%, #94a3b8 100%);
```

---

## Typography

### Font Stack

**Display Font**: `Plus Jakarta Sans` - Bold, modern geometric sans-serif for headlines
**Body Font**: `Inter` - Highly legible, optimized for screens
**Mono Font**: `JetBrains Mono` - Code snippets, technical content

```css
--font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Type Scale

| Name | Size | Line Height | Weight | Usage |
|------|------|-------------|--------|-------|
| `display-2xl` | 72px / 4.5rem | 1.1 | 800 | Hero headlines |
| `display-xl` | 60px / 3.75rem | 1.1 | 700 | Page titles |
| `display-lg` | 48px / 3rem | 1.2 | 700 | Section headlines |
| `display-md` | 36px / 2.25rem | 1.2 | 600 | Card titles |
| `display-sm` | 30px / 1.875rem | 1.3 | 600 | Subsection headers |
| `body-xl` | 20px / 1.25rem | 1.6 | 400 | Lead paragraphs |
| `body-lg` | 18px / 1.125rem | 1.7 | 400 | Body text |
| `body-md` | 16px / 1rem | 1.7 | 400 | Default body |
| `body-sm` | 14px / 0.875rem | 1.6 | 400 | Captions, metadata |
| `body-xs` | 12px / 0.75rem | 1.5 | 500 | Labels, badges |

### Typography Guidelines

1. **Headlines**: Always use display font, sentence case, tight letter-spacing (-0.02em)
2. **Body Copy**: Inter at 16-18px, generous line-height (1.7), moderate letter-spacing
3. **Emphasis**: Use font-weight 600 for emphasis, avoid italics
4. **Links**: Underline on hover, use accent color for interactive states

---

## Spacing System

### Base Unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| `space-0` | 0 | Reset |
| `space-1` | 4px | Tight gaps |
| `space-2` | 8px | Icon gaps, small padding |
| `space-3` | 12px | Button padding, small margins |
| `space-4` | 16px | Card padding, standard gaps |
| `space-5` | 20px | Medium spacing |
| `space-6` | 24px | Section padding |
| `space-8` | 32px | Large gaps |
| `space-10` | 40px | Component separation |
| `space-12` | 48px | Section margins |
| `space-16` | 64px | Large section gaps |
| `space-20` | 80px | Hero spacing |
| `space-24` | 96px | Page section breaks |
| `space-32` | 128px | Major visual breaks |

### Layout Spacing

- **Container max-width**: 1280px
- **Container padding**: 24px (mobile), 48px (tablet), 64px (desktop)
- **Section vertical spacing**: 96px - 128px
- **Card internal padding**: 24px - 32px
- **Grid gap**: 24px - 32px

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-none` | 0 | Sharp edges |
| `radius-sm` | 4px | Small elements, tags |
| `radius-md` | 8px | Inputs, small cards |
| `radius-lg` | 12px | Buttons, cards |
| `radius-xl` | 16px | Large cards, modals |
| `radius-2xl` | 24px | Feature cards, images |
| `radius-3xl` | 32px | Hero elements |
| `radius-full` | 9999px | Pills, avatars, circular buttons |

---

## Shadows & Elevation

| Level | Shadow | Usage |
|-------|--------|-------|
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.3)` | Subtle lift |
| `shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.4)` | Cards at rest |
| `shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.5)` | Elevated cards |
| `shadow-xl` | `0 20px 25px -5px rgba(0,0,0,0.5)` | Modals, dropdowns |
| `shadow-glow` | `0 0 40px rgba(251,191,36,0.3)` | Accent glow effect |
| `shadow-inner` | `inset 0 2px 4px rgba(0,0,0,0.3)` | Pressed states |

---

## Motion & Animation

### Timing Functions

```css
--ease-default: cubic-bezier(0.4, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-smooth: cubic-bezier(0.65, 0, 0.35, 1);
```

### Duration Scale

| Token | Value | Usage |
|-------|-------|-------|
| `duration-fast` | 150ms | Micro-interactions, hovers |
| `duration-normal` | 300ms | Standard transitions |
| `duration-slow` | 500ms | Page transitions, reveals |
| `duration-slower` | 700ms | Complex animations |

### Animation Patterns

1. **Hover States**: Scale 1.02-1.05, shadow increase, 150ms ease-out
2. **Page Loads**: Staggered fade-up, 30ms delay between elements
3. **Scroll Reveals**: Fade-up with 20px translate, 500ms ease-out
4. **Button Press**: Scale 0.98, 100ms ease-in

---

## Iconography

### Style Guidelines

- **Style**: Outlined, 1.5-2px stroke weight
- **Size Scale**: 16px, 20px, 24px, 32px, 48px
- **Color**: Inherit from parent or use slate-400 for muted
- **Recommended Library**: Lucide Icons or Heroicons

### Icon Usage

| Context | Size | Style |
|---------|------|-------|
| Inline with text | 16-20px | Match text color |
| Button icons | 20px | Match button text |
| Feature icons | 24-32px | Accent color or slate-200 |
| Hero decorative | 48px+ | Accent with glow |

---

## Photography & Imagery

### Photo Style

1. **Subject**: Diverse, professional people in modern workspaces
2. **Lighting**: Natural, warm tones, soft shadows
3. **Composition**: Candid moments, collaborative scenes
4. **Color Treatment**: Slightly desaturated, warm highlights
5. **Aspect Ratios**: 16:9 (hero), 4:3 (cards), 1:1 (avatars)

### Image Treatment

- Apply subtle dark overlay (15-25% opacity) for text readability
- Use `object-fit: cover` for consistent framing
- Implement lazy loading with blur-up placeholder
- Border radius matching container (usually 16-24px)

---

## Grid System

### Breakpoints

| Name | Min Width | Columns | Container |
|------|-----------|---------|-----------|
| `xs` | 0 | 4 | 100% |
| `sm` | 640px | 4 | 100% |
| `md` | 768px | 8 | 100% |
| `lg` | 1024px | 12 | 100% |
| `xl` | 1280px | 12 | 1280px |
| `2xl` | 1536px | 12 | 1280px |

### Grid Usage

- **Hero sections**: Full-bleed, asymmetric 7/5 or 8/4 splits
- **Feature grids**: 3-4 columns on desktop, 2 on tablet, 1 on mobile
- **Content sections**: 2/3 + 1/3 or centered single column
- **Card grids**: Auto-fit with min 300px

---

## Accessibility

### Color Contrast

- All text meets WCAG AA (4.5:1 for body, 3:1 for large text)
- Interactive elements have 3:1 contrast against backgrounds
- Focus states use visible outlines (2px solid accent)

### Motion

- Respect `prefers-reduced-motion` for all animations
- Provide static fallbacks for essential animations
- Keep animation durations under 500ms for critical UI

### Interactive States

Every interactive element must have:
1. **Hover**: Visual feedback (color, shadow, or scale change)
2. **Focus**: Visible focus ring (2px offset, accent color)
3. **Active**: Pressed state (scale or color shift)
4. **Disabled**: 50% opacity, no pointer events

---

## Dark Mode (Primary)

This design system is **dark-mode-first**. The primary experience uses navy backgrounds with light text. Light mode variations should:

1. Swap navy backgrounds for slate-50/white
2. Swap light text for navy/slate-900
3. Maintain yellow accent colors
4. Adjust shadows for light backgrounds
5. Keep all other design tokens consistent
