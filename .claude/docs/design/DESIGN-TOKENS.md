# Design Tokens

## Overview

Design tokens are the atomic visual design decisions that form the foundation of the Angkor Digital design system. This document provides tokens in multiple formats for implementation flexibility.

---

## Tailwind CSS 4 Implementation

Tailwind CSS 4 uses CSS-native configuration with `@theme` directives. Add these tokens to your `globals.css`:

```css
@import "tailwindcss";

/* ============================================
   ANGKOR DIGITAL DESIGN TOKENS
   Tailwind CSS 4 Native Configuration
   ============================================ */

@theme {
  /* ----------------------------------------
     COLORS
     ---------------------------------------- */

  /* Navy - Primary backgrounds */
  --color-navy-950: #0a0f1a;
  --color-navy-900: #111827;
  --color-navy-800: #1e293b;
  --color-navy-700: #334155;
  --color-navy-600: #475569;

  /* Solar - Accent/CTA */
  --color-solar-500: #fbbf24;
  --color-solar-400: #fcd34d;
  --color-solar-600: #f59e0b;
  --color-solar-700: #d97706;

  /* Slate - Text & UI */
  --color-slate-50: #f8fafc;
  --color-slate-100: #f1f5f9;
  --color-slate-200: #e2e8f0;
  --color-slate-300: #cbd5e1;
  --color-slate-400: #94a3b8;
  --color-slate-500: #64748b;
  --color-slate-600: #475569;

  /* Semantic */
  --color-success: #22c55e;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #3b82f6;

  /* ----------------------------------------
     TYPOGRAPHY
     ---------------------------------------- */

  /* Font Families */
  --font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* Font Sizes */
  --text-display-2xl: 4.5rem;    /* 72px */
  --text-display-xl: 3.75rem;    /* 60px */
  --text-display-lg: 3rem;       /* 48px */
  --text-display-md: 2.25rem;    /* 36px */
  --text-display-sm: 1.875rem;   /* 30px */
  --text-body-xl: 1.25rem;       /* 20px */
  --text-body-lg: 1.125rem;      /* 18px */
  --text-body-md: 1rem;          /* 16px */
  --text-body-sm: 0.875rem;      /* 14px */
  --text-body-xs: 0.75rem;       /* 12px */

  /* Line Heights */
  --leading-display: 1.1;
  --leading-heading: 1.2;
  --leading-body: 1.7;
  --leading-tight: 1.4;

  /* Letter Spacing */
  --tracking-tighter: -0.02em;
  --tracking-tight: -0.01em;
  --tracking-normal: 0;
  --tracking-wide: 0.01em;

  /* Font Weights */
  --font-regular: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  --font-extrabold: 800;

  /* ----------------------------------------
     SPACING
     ---------------------------------------- */

  --spacing-0: 0;
  --spacing-1: 0.25rem;   /* 4px */
  --spacing-2: 0.5rem;    /* 8px */
  --spacing-3: 0.75rem;   /* 12px */
  --spacing-4: 1rem;      /* 16px */
  --spacing-5: 1.25rem;   /* 20px */
  --spacing-6: 1.5rem;    /* 24px */
  --spacing-8: 2rem;      /* 32px */
  --spacing-10: 2.5rem;   /* 40px */
  --spacing-12: 3rem;     /* 48px */
  --spacing-16: 4rem;     /* 64px */
  --spacing-20: 5rem;     /* 80px */
  --spacing-24: 6rem;     /* 96px */
  --spacing-32: 8rem;     /* 128px */

  /* ----------------------------------------
     BORDER RADIUS
     ---------------------------------------- */

  --radius-none: 0;
  --radius-sm: 0.25rem;   /* 4px */
  --radius-md: 0.5rem;    /* 8px */
  --radius-lg: 0.75rem;   /* 12px */
  --radius-xl: 1rem;      /* 16px */
  --radius-2xl: 1.5rem;   /* 24px */
  --radius-3xl: 2rem;     /* 32px */
  --radius-full: 9999px;

  /* ----------------------------------------
     SHADOWS
     ---------------------------------------- */

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
  --shadow-glow-sm: 0 0 20px rgba(251, 191, 36, 0.2);
  --shadow-glow: 0 0 40px rgba(251, 191, 36, 0.3);
  --shadow-glow-lg: 0 0 60px rgba(251, 191, 36, 0.4);
  --shadow-inner: inset 0 2px 4px rgba(0, 0, 0, 0.3);

  /* ----------------------------------------
     TRANSITIONS
     ---------------------------------------- */

  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.65, 0, 0.35, 1);

  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-slower: 700ms;

  /* ----------------------------------------
     BREAKPOINTS
     ---------------------------------------- */

  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;

  /* ----------------------------------------
     Z-INDEX
     ---------------------------------------- */

  --z-base: 0;
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-fixed: 30;
  --z-modal-backdrop: 40;
  --z-modal: 50;
  --z-popover: 60;
  --z-tooltip: 70;
}

/* ============================================
   CSS CUSTOM PROPERTIES (Runtime Variables)
   ============================================ */

:root {
  /* Semantic color mappings */
  --background: var(--color-navy-950);
  --background-secondary: var(--color-navy-900);
  --background-tertiary: var(--color-navy-800);

  --foreground: var(--color-slate-50);
  --foreground-secondary: var(--color-slate-200);
  --foreground-muted: var(--color-slate-400);

  --accent: var(--color-solar-500);
  --accent-hover: var(--color-solar-400);
  --accent-active: var(--color-solar-600);

  --border: var(--color-navy-700);
  --border-subtle: var(--color-navy-800);

  /* Gradients */
  --gradient-hero: linear-gradient(135deg, var(--color-navy-950) 0%, var(--color-navy-900) 50%, var(--color-navy-800) 100%);
  --gradient-card: linear-gradient(145deg, rgba(30, 41, 59, 0.8) 0%, rgba(17, 24, 39, 0.6) 100%);
  --gradient-accent: linear-gradient(135deg, var(--color-solar-500) 0%, var(--color-solar-600) 100%);
  --gradient-text: linear-gradient(135deg, var(--color-slate-50) 0%, var(--color-slate-400) 100%);
}

/* Light mode overrides (optional) */
@media (prefers-color-scheme: light) {
  :root.light-mode {
    --background: var(--color-slate-50);
    --background-secondary: white;
    --background-tertiary: var(--color-slate-100);

    --foreground: var(--color-navy-950);
    --foreground-secondary: var(--color-navy-800);
    --foreground-muted: var(--color-slate-500);

    --border: var(--color-slate-200);
    --border-subtle: var(--color-slate-100);
  }
}

/* ============================================
   UTILITY CLASSES
   ============================================ */

/* Typography utilities */
.text-display-2xl {
  font-family: var(--font-display);
  font-size: var(--text-display-2xl);
  line-height: var(--leading-display);
  font-weight: var(--font-extrabold);
  letter-spacing: var(--tracking-tighter);
}

.text-display-xl {
  font-family: var(--font-display);
  font-size: var(--text-display-xl);
  line-height: var(--leading-display);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-tighter);
}

.text-display-lg {
  font-family: var(--font-display);
  font-size: var(--text-display-lg);
  line-height: var(--leading-heading);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-tight);
}

.text-display-md {
  font-family: var(--font-display);
  font-size: var(--text-display-md);
  line-height: var(--leading-heading);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-tight);
}

.text-display-sm {
  font-family: var(--font-display);
  font-size: var(--text-display-sm);
  line-height: var(--leading-heading);
  font-weight: var(--font-semibold);
}

/* Gradient text */
.text-gradient {
  background: var(--gradient-text);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Glow effects */
.glow-accent {
  box-shadow: var(--shadow-glow);
}

.glow-accent-lg {
  box-shadow: var(--shadow-glow-lg);
}

/* Glass effect */
.glass {
  background: var(--gradient-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

---

## JavaScript/TypeScript Token Export

For programmatic access to tokens:

```typescript
// tokens.ts

export const colors = {
  navy: {
    950: '#0a0f1a',
    900: '#111827',
    800: '#1e293b',
    700: '#334155',
    600: '#475569',
  },
  solar: {
    400: '#fcd34d',
    500: '#fbbf24',
    600: '#f59e0b',
    700: '#d97706',
  },
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
  },
  semantic: {
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
} as const;

export const typography = {
  fontFamily: {
    display: "'Plus Jakarta Sans', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
  fontSize: {
    'display-2xl': '4.5rem',
    'display-xl': '3.75rem',
    'display-lg': '3rem',
    'display-md': '2.25rem',
    'display-sm': '1.875rem',
    'body-xl': '1.25rem',
    'body-lg': '1.125rem',
    'body-md': '1rem',
    'body-sm': '0.875rem',
    'body-xs': '0.75rem',
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    display: 1.1,
    heading: 1.2,
    body: 1.7,
    tight: 1.4,
  },
  letterSpacing: {
    tighter: '-0.02em',
    tight: '-0.01em',
    normal: '0',
    wide: '0.01em',
  },
} as const;

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  '3xl': '2rem',
  full: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
  glow: {
    sm: '0 0 20px rgba(251, 191, 36, 0.2)',
    DEFAULT: '0 0 40px rgba(251, 191, 36, 0.3)',
    lg: '0 0 60px rgba(251, 191, 36, 0.4)',
  },
  inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.3)',
} as const;

export const animation = {
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    smooth: 'cubic-bezier(0.65, 0, 0.35, 1)',
  },
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '700ms',
  },
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  modalBackdrop: 40,
  modal: 50,
  popover: 60,
  tooltip: 70,
} as const;

// Type exports for TypeScript usage
export type ColorToken = typeof colors;
export type TypographyToken = typeof typography;
export type SpacingToken = typeof spacing;
export type BorderRadiusToken = typeof borderRadius;
export type ShadowToken = typeof shadows;
export type AnimationToken = typeof animation;
export type BreakpointToken = typeof breakpoints;
export type ZIndexToken = typeof zIndex;
```

---

## CSS Variables Reference

Quick reference for all CSS custom properties:

| Category | Variable | Value |
|----------|----------|-------|
| **Background** | `--background` | Navy 950 |
| | `--background-secondary` | Navy 900 |
| | `--background-tertiary` | Navy 800 |
| **Text** | `--foreground` | Slate 50 |
| | `--foreground-secondary` | Slate 200 |
| | `--foreground-muted` | Slate 400 |
| **Accent** | `--accent` | Solar 500 |
| | `--accent-hover` | Solar 400 |
| | `--accent-active` | Solar 600 |
| **Border** | `--border` | Navy 700 |
| | `--border-subtle` | Navy 800 |
| **Gradients** | `--gradient-hero` | Multi-stop navy |
| | `--gradient-card` | Glass effect |
| | `--gradient-accent` | Solar gradient |

---

## Usage Examples

### Button with tokens

```tsx
<button className="
  bg-solar-500 hover:bg-solar-400 active:bg-solar-600
  text-navy-950 font-semibold
  px-6 py-3 rounded-full
  shadow-md hover:shadow-glow
  transition-all duration-fast ease-out
  hover:scale-[1.02] active:scale-[0.98]
">
  Get Started
</button>
```

### Card with glass effect

```tsx
<div className="
  glass rounded-2xl p-6
  border border-navy-700/50
  hover:border-solar-500/30
  transition-colors duration-normal
">
  {/* Card content */}
</div>
```

### Display heading

```tsx
<h1 className="
  font-display text-display-xl font-bold
  tracking-tighter leading-display
  text-slate-50
">
  Digital Agency
</h1>
```
