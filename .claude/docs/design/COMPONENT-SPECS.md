# Component Specifications

## Overview

This document defines the specifications for all UI components in the Angkor Digital design system. Each component includes anatomy, variants, states, and implementation examples for Next.js + React + Tailwind CSS 4.

---

## Table of Contents

1. [Buttons](#buttons)
2. [Cards](#cards)
3. [Navigation](#navigation)
4. [Hero Section](#hero-section)
5. [Stats Display](#stats-display)
6. [Service Cards](#service-cards)
7. [Project Cards](#project-cards)
8. [Testimonials](#testimonials)
9. [Blog Cards](#blog-cards)
10. [Footer](#footer)
11. [Form Elements](#form-elements)
12. [Badges & Tags](#badges--tags)

---

## Buttons

### Anatomy

```
┌─────────────────────────────────┐
│  [Icon]  Label Text  [Icon]    │
└─────────────────────────────────┘
     ↑          ↑          ↑
  Leading    Content    Trailing
   Icon                   Icon
```

### Variants

#### Primary Button (CTA)

```tsx
interface PrimaryButtonProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}
```

**Specifications:**

| Property | sm | md | lg |
|----------|----|----|-----|
| Height | 36px | 44px | 52px |
| Padding X | 16px | 24px | 32px |
| Font Size | 14px | 16px | 18px |
| Border Radius | full | full | full |
| Icon Size | 16px | 18px | 20px |
| Icon Gap | 8px | 10px | 12px |

**States:**

| State | Background | Text | Shadow | Transform |
|-------|------------|------|--------|-----------|
| Default | solar-500 | navy-950 | shadow-md | none |
| Hover | solar-400 | navy-950 | shadow-glow | scale(1.02) |
| Active | solar-600 | navy-950 | shadow-sm | scale(0.98) |
| Disabled | solar-500/50 | navy-950/50 | none | none |
| Loading | solar-500 | navy-950 | shadow-md | none |

**Implementation:**

```tsx
// components/ui/Button.tsx
import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  `inline-flex items-center justify-center gap-2.5
   font-semibold transition-all duration-150 ease-out
   focus-visible:outline-none focus-visible:ring-2
   focus-visible:ring-solar-500 focus-visible:ring-offset-2
   focus-visible:ring-offset-navy-950
   disabled:pointer-events-none disabled:opacity-50`,
  {
    variants: {
      variant: {
        primary: `bg-solar-500 text-navy-950 shadow-md
                  hover:bg-solar-400 hover:shadow-glow hover:scale-[1.02]
                  active:bg-solar-600 active:scale-[0.98]`,
        secondary: `bg-navy-800 text-slate-50 border border-navy-700
                    hover:bg-navy-700 hover:border-solar-500/30
                    active:bg-navy-900`,
        ghost: `text-slate-200 hover:text-slate-50 hover:bg-navy-800/50`,
        outline: `border-2 border-slate-400 text-slate-200
                  hover:border-solar-500 hover:text-solar-500`,
      },
      size: {
        sm: 'h-9 px-4 text-sm rounded-full',
        md: 'h-11 px-6 text-base rounded-full',
        lg: 'h-13 px-8 text-lg rounded-full',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, loading, icon, iconPosition = 'right', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({ variant, size, fullWidth, className })}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading && <Spinner className="animate-spin" />}
        {!loading && icon && iconPosition === 'left' && icon}
        {children}
        {!loading && icon && iconPosition === 'right' && icon}
      </button>
    );
  }
);
```

#### Secondary Button

Same structure, different colors:
- Background: `navy-800`
- Border: `navy-700`
- Text: `slate-50`
- Hover: `navy-700` with `solar-500/30` border

#### Ghost Button

- Background: transparent
- Text: `slate-200` → `slate-50` on hover
- Hover background: `navy-800/50`

---

## Cards

### Base Card

```
┌────────────────────────────────────────┐
│                                        │
│   ┌────────────────────────────────┐   │
│   │         Image/Media            │   │
│   └────────────────────────────────┘   │
│                                        │
│   Eyebrow / Category                   │
│   Title Heading                        │
│   Description text that can span       │
│   multiple lines...                    │
│                                        │
│   [CTA Button]            Meta Info    │
│                                        │
└────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Background | gradient-card or navy-900 |
| Border | 1px navy-700/50 |
| Border Radius | 24px (2xl) |
| Padding | 24px |
| Shadow | shadow-md |
| Hover Shadow | shadow-lg |
| Hover Border | solar-500/20 |
| Transition | 300ms ease-out |

**Implementation:**

```tsx
// components/ui/Card.tsx
import { forwardRef } from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated';
  hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = true, children, ...props }, ref) => {
    const variants = {
      default: 'bg-navy-900',
      glass: 'glass',
      elevated: 'bg-navy-800 shadow-lg',
    };

    return (
      <div
        ref={ref}
        className={`
          ${variants[variant]}
          rounded-2xl border border-navy-700/50
          transition-all duration-300 ease-out
          ${hover ? 'hover:border-solar-500/20 hover:shadow-lg hover:-translate-y-1' : ''}
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export const CardHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`p-6 pb-0 ${className}`} {...props} />
);

export const CardContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`p-6 ${className}`} {...props} />
);

export const CardFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`p-6 pt-0 flex items-center ${className}`} {...props} />
);

export const CardImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <div className={`relative overflow-hidden rounded-t-2xl ${className}`}>
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </div>
);
```

---

## Navigation

### Header Navigation

```
┌──────────────────────────────────────────────────────────────────┐
│  [Logo]     Nav Link   Nav Link   Nav Link   Nav Link   [CTA]   │
└──────────────────────────────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Height | 80px |
| Background | navy-950/80 + backdrop-blur |
| Position | sticky top-0 |
| Z-Index | 50 |
| Container | max-w-7xl, centered |
| Padding X | 24px (mobile), 48px (desktop) |

**Nav Link States:**

| State | Color | Weight | Decoration |
|-------|-------|--------|------------|
| Default | slate-300 | 500 | none |
| Hover | slate-50 | 500 | none |
| Active | solar-500 | 600 | underline offset-8 |

**Implementation:**

```tsx
// components/layout/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';

const navItems = [
  { label: 'About us', href: '/about' },
  { label: 'What We do', href: '/services' },
  { label: 'Our work', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'Say hi', href: '/contact' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-navy-950/80 backdrop-blur-lg border-b border-navy-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-slate-50 font-display">
              Dolio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    text-sm font-medium transition-colors duration-150
                    ${pathname === item.href
                      ? 'text-solar-500 underline underline-offset-8'
                      : 'text-slate-300 hover:text-slate-50'
                    }
                  `}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Button size="sm" className="hidden md:inline-flex">
            Get Started
          </Button>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-slate-300 hover:text-slate-50">
            <MenuIcon className="w-6 h-6" />
          </button>
        </nav>
      </div>
    </header>
  );
}
```

---

## Hero Section

### Layout Structure

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│     Eyebrow Badge                                                │
│                                                                  │
│     Main Headline That                                           │
│     Commands Attention                                           │
│                                                                  │
│     Supporting description text that provides                    │
│     context and value proposition.                               │
│                                                                  │
│     [Primary CTA]  [Secondary CTA]                              │
│                                                                  │
│                            ┌─────────────────┐                   │
│                            │                 │                   │
│                            │   Hero Image    │                   │
│                            │                 │                   │
│                            └─────────────────┘                   │
└──────────────────────────────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Min Height | 100vh or 800px |
| Background | gradient-hero |
| Padding Y | 120px top, 80px bottom |
| Content Max Width | 600px (text), 500px (image) |
| Layout | CSS Grid, 7/5 split on desktop |

**Typography:**

| Element | Style |
|---------|-------|
| Eyebrow | body-sm, uppercase, tracking-wide, solar-500 |
| Headline | display-2xl (72px), extrabold, slate-50 |
| Description | body-xl, slate-300, max-w-md |

**Implementation:**

```tsx
// components/sections/Hero.tsx
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.08),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-7 space-y-8">
            <Badge variant="accent">World Class</Badge>

            <h1 className="text-display-2xl font-extrabold text-slate-50 tracking-tighter">
              Digital{' '}
              <span className="text-gradient">Agency</span>
            </h1>

            <p className="text-body-xl text-slate-300 max-w-md leading-relaxed">
              Full-service design support that growing B2B companies need. World leading agency.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Our Projects
              </Button>
              <Button variant="ghost" size="lg">
                Learn More
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/hero-image.jpg"
                alt="Creative team collaboration"
                className="w-full h-auto object-cover"
              />
              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
            </div>

            {/* Floating accent element */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-solar-500 rounded-2xl -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-slate-400 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
```

---

## Stats Display

### Layout

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│   4.8k           12+            2.5k+          120+             │
│   Job Completed  Industry Exp   World Clients  Won Awards       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Layout | 4-column grid, responsive |
| Background | navy-900 or transparent |
| Padding | 48px vertical |
| Gap | 32px |

**Stat Item:**

| Element | Style |
|---------|-------|
| Number | display-lg (48px), bold, slate-50 |
| Label | body-sm, slate-400 |
| Divider | 1px navy-700 (between items) |

**Implementation:**

```tsx
// components/sections/Stats.tsx
const stats = [
  { value: '4.8k', label: 'Job Completed' },
  { value: '12+', label: 'Industry Experience' },
  { value: '2.5k+', label: 'World wide Clients' },
  { value: '120+', label: 'Won Awards' },
];

export function Stats() {
  return (
    <section className="py-16 border-y border-navy-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`
                text-center py-4
                ${index < stats.length - 1 ? 'md:border-r md:border-navy-700' : ''}
              `}
            >
              <div className="text-display-lg font-bold text-slate-50 mb-2">
                {stat.value}
              </div>
              <div className="text-body-sm text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## Service Cards

### Layout

```
┌────────────────────────────────┐
│   [Icon]                       │
│                                │
│   Service Title                │
│                                │
│   Description text about       │
│   this service offering...     │
│                                │
│   [Read More →]                │
└────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Background | navy-800/50 or glass |
| Border | 1px navy-700/50 |
| Border Radius | 24px |
| Padding | 32px |
| Icon Container | 48px, rounded-xl, navy-700 bg |
| Hover | border-solar-500/30, -translate-y-1 |

**Implementation:**

```tsx
// components/ui/ServiceCard.tsx
import { Card, CardContent } from '@/components/ui/Card';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

export function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <Card className="group p-8">
      <CardContent className="p-0 space-y-6">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-navy-700 flex items-center justify-center text-solar-500">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-display-sm font-semibold text-slate-50">
          {title}
        </h3>

        {/* Description */}
        <p className="text-body-md text-slate-400 leading-relaxed">
          {description}
        </p>

        {/* Link */}
        <a
          href={href}
          className="inline-flex items-center gap-2 text-solar-500 font-medium
                     group-hover:gap-3 transition-all duration-200"
        >
          Read More
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </CardContent>
    </Card>
  );
}
```

---

## Project Cards

### Layout

```
┌────────────────────────────────────────┐
│                                        │
│   ┌────────────────────────────────┐   │
│   │                                │   │
│   │        Project Image           │   │
│   │                                │   │
│   │   ┌──────────────────────┐     │   │
│   │   │  Overlay Content     │     │   │
│   │   │  Project Title       │     │   │
│   │   └──────────────────────┘     │   │
│   │                                │   │
│   └────────────────────────────────┘   │
│                                        │
│   Project Title                        │
│   Short description                    │
│                                        │
└────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Image Aspect Ratio | 4:3 or 16:9 |
| Image Border Radius | 20px |
| Overlay | gradient from bottom, navy-950/80 |
| Hover | scale image 1.05, reveal overlay |

**Implementation:**

```tsx
// components/ui/ProjectCard.tsx
interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  category: string;
  href: string;
}

export function ProjectCard({ image, title, description, category, href }: ProjectCardProps) {
  return (
    <a href={href} className="group block">
      <Card className="overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500
                       group-hover:scale-105"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300
                          flex flex-col justify-end p-6">
            <span className="text-solar-500 text-body-sm font-medium mb-2">
              {category}
            </span>
            <h3 className="text-display-sm font-semibold text-slate-50">
              {title}
            </h3>
          </div>
        </div>

        {/* Content */}
        <CardContent>
          <h3 className="text-body-lg font-semibold text-slate-50 mb-2 group-hover:text-solar-500 transition-colors">
            {title}
          </h3>
          <p className="text-body-sm text-slate-400">
            {description}
          </p>
        </CardContent>
      </Card>
    </a>
  );
}
```

---

## Testimonials

### Layout

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│   "                                                            │
│   Lorem ipsum dolor sit amet, consectetur adipiscing elit.     │
│   Sed do eiusmod tempor incididunt ut labore et dolore        │
│   magna aliqua.                                                │
│                                                    "           │
│                                                                │
│   ┌────┐  Name                          ★★★★★                 │
│   │ Av │  Position, Company                                   │
│   └────┘                                                       │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Background | navy-800/30 or glass |
| Border Radius | 24px |
| Padding | 40px |
| Quote Icon | 48px, solar-500/20 |
| Avatar | 56px, rounded-full |

**Implementation:**

```tsx
// components/ui/TestimonialCard.tsx
import { Quote, Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

export function TestimonialCard({ quote, author, role, avatar, rating }: TestimonialCardProps) {
  return (
    <Card className="p-10 relative">
      {/* Quote Icon */}
      <Quote className="absolute top-8 left-8 w-12 h-12 text-solar-500/20" />

      {/* Quote Text */}
      <blockquote className="relative z-10 mb-8">
        <p className="text-body-lg text-slate-200 leading-relaxed italic">
          "{quote}"
        </p>
      </blockquote>

      {/* Author */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={avatar}
            alt={author}
            className="w-14 h-14 rounded-full object-cover border-2 border-navy-700"
          />
          <div>
            <div className="font-semibold text-slate-50">{author}</div>
            <div className="text-body-sm text-slate-400">{role}</div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < rating ? 'fill-solar-500 text-solar-500' : 'text-slate-600'}`}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}
```

---

## Blog Cards

### Layout

```
┌────────────────────────────────────────┐
│   ┌────────────────────────────────┐   │
│   │                                │   │
│   │        Featured Image          │   │
│   │                                │   │
│   └────────────────────────────────┘   │
│                                        │
│   Category  •  Date                    │
│                                        │
│   Blog Post Title That Can             │
│   Span Multiple Lines                  │
│                                        │
│   [Read More →]                        │
│                                        │
└────────────────────────────────────────┘
```

**Implementation:**

```tsx
// components/ui/BlogCard.tsx
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardImage } from '@/components/ui/Card';

interface BlogCardProps {
  image: string;
  category: string;
  date: string;
  title: string;
  href: string;
}

export function BlogCard({ image, category, date, title, href }: BlogCardProps) {
  return (
    <a href={href} className="group block">
      <Card>
        <CardImage src={image} alt={title} className="aspect-video" />
        <CardContent className="space-y-4">
          {/* Meta */}
          <div className="flex items-center gap-2 text-body-sm text-slate-400">
            <span className="text-solar-500">{category}</span>
            <span>•</span>
            <span>{date}</span>
          </div>

          {/* Title */}
          <h3 className="text-body-lg font-semibold text-slate-50 group-hover:text-solar-500 transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Link */}
          <div className="inline-flex items-center gap-2 text-solar-500 text-body-sm font-medium">
            Read More
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
```

---

## Form Elements

### Text Input

```tsx
// components/ui/Input.tsx
import { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-body-sm font-medium text-slate-200">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full h-12 px-4 rounded-xl
            bg-navy-800 border border-navy-700
            text-slate-50 placeholder:text-slate-500
            focus:outline-none focus:border-solar-500 focus:ring-1 focus:ring-solar-500
            transition-colors duration-150
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-error focus:border-error focus:ring-error' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-body-sm text-error">{error}</p>
        )}
      </div>
    );
  }
);
```

### Textarea

```tsx
// components/ui/Textarea.tsx
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-body-sm font-medium text-slate-200">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full min-h-[120px] px-4 py-3 rounded-xl
            bg-navy-800 border border-navy-700
            text-slate-50 placeholder:text-slate-500
            focus:outline-none focus:border-solar-500 focus:ring-1 focus:ring-solar-500
            transition-colors duration-150 resize-y
            ${error ? 'border-error focus:border-error focus:ring-error' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-body-sm text-error">{error}</p>
        )}
      </div>
    );
  }
);
```

---

## Badges & Tags

### Variants

```tsx
// components/ui/Badge.tsx
import { cva, type VariantProps } from 'class-variance-authority';

const badgeVariants = cva(
  'inline-flex items-center rounded-full font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-navy-800 text-slate-200 border border-navy-700',
        accent: 'bg-solar-500/10 text-solar-500 border border-solar-500/20',
        success: 'bg-success/10 text-success border border-success/20',
        warning: 'bg-warning/10 text-warning border border-warning/20',
        error: 'bg-error/10 text-error border border-error/20',
      },
      size: {
        sm: 'px-2.5 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-1.5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={badgeVariants({ variant, size, className })} {...props} />
  );
}
```

---

## Footer

### Layout

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│   Newsletter Section                                             │
│   Subscribe CTA with email input                                 │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│   [Logo]        Company     Services     Resources    Contact   │
│                 About       Web Design   Blog         Email      │
│   Brief desc    Careers     Branding     Docs         Phone      │
│                 Press       UX Design    FAQ          Address    │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│   © 2024 Company          Terms  Privacy         [Social Icons] │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Background | navy-950 |
| Border Top | 1px navy-800 |
| Padding | 80px top, 32px bottom |
| Link Columns | 4 on desktop, 2 on tablet, stacked mobile |

---

## Animation Specifications

### Page Load Sequence

```css
/* Staggered fade-up animation */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-up {
  animation: fadeUp 0.5s ease-out forwards;
  opacity: 0;
}

/* Stagger delays */
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
.delay-400 { animation-delay: 400ms; }
```

### Scroll-triggered animations

Use Intersection Observer for scroll-based reveals:

```tsx
// hooks/useScrollAnimation.ts
import { useEffect, useRef, useState } from 'react';

export function useScrollAnimation(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
```

---

## Responsive Breakpoints Summary

| Component | Mobile (<640px) | Tablet (640-1024px) | Desktop (>1024px) |
|-----------|----------------|---------------------|-------------------|
| Nav | Hamburger menu | Collapsed | Full |
| Hero | Stack, full-width | 50/50 split | 7/5 grid |
| Stats | 2x2 grid | 4 columns | 4 columns |
| Services | 1 column | 2 columns | 4 columns |
| Projects | 1 column | 2 columns | 3 columns |
| Footer | Stacked | 2x2 grid | 4 columns |

---

## File Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── BlogCard.tsx
│   │   └── TestimonialCard.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Container.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── Stats.tsx
│       ├── Services.tsx
│       ├── Projects.tsx
│       ├── Testimonials.tsx
│       └── Blog.tsx
├── hooks/
│   └── useScrollAnimation.ts
└── styles/
    └── globals.css (with design tokens)
```
