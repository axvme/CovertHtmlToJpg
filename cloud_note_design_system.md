---
name: "Cloud Note — Flat Dark Workspace"
description: "Flat, minimal dark-mode design system inspired by Panic Nova, Craft Docs, and Zed Editor."
---

## Overview

Cloud Note is a local-first workspace for writing notes, editing code, and working with user-owned AI keys. The interface is quiet, crisp, and utilitarian—built for developers and technical writers who spend hours in dark-mode editors.

The visual language follows **Flat Minimalism** with **Low-Contrast Outlines**: deep neutral surfaces stepped by subtle tonal shifts (`#101114` sunken, `#141518` canvas, `#1C1E23` elevated panel, `#24272F` active control) and separated by 1px hairline borders (`#2B2E36`). There are no drop shadows, no glassmorphism, no neon glows, and no decorative gradients.

### Do's and Don'ts

- **Do** use 1px solid `#2B2E36` borders and tonal surface steps to separate panels, inputs, and cards.
- **Do** keep typography crisp with **Inter** for UI and **JetBrains Mono** for code, filenames, status badges, and metadata.
- **Don't** add light/dark theme toggles, neon glows, purple/pink AI gradients, glassmorphism (`backdrop-blur`), or heavy drop shadows.
- **Don't** include ads, "Pro" / "Upgrade" / "Pricing" labels, "Admin Login" buttons, or Lorem Ipsum.

## Colors

A strictly dark-mode palette anchored on deep charcoal neutrals (`#141518` canvas, `#1C1E23` panels, `#101114` sunken inputs) with a single restrained Cobalt Blue accent (`#3B82F6`) for primary actions and brand mark, plus semantic status dots (`#22C55E` online/synced, `#F59E0B` pending).

```yaml
colors:
  canvas: "#141518"
  surface: "#1C1E23"
  surface-sunken: "#101114"
  surface-active: "#24272F"
  border-subtle: "#2B2E36"
  accent-blue: "#3B82F6"
  accent-blue-hover: "#2563EB"
  text-primary: "#F3F4F6"
  text-muted: "#8E95A5"
  status-online: "#22C55E"
  status-pending: "#F59E0B"
  status-conflict: "#EF4444"
  code-keyword: "#60A5FA"
  code-type: "#38BDF8"
  code-fn: "#F3F4F6"
```

## Typography

**Inter** handles all interface copy, headings, form labels, and buttons. **JetBrains Mono** is reserved for code snippets, file tabs, status badges (`LOCAL-FIRST`), and compact metadata.

```yaml
typography:
  headline-xl:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-xl-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  title-sm:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.15px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  mono-xs:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.02em
```

## Layout & Spacing

Designed for a compact 1440×900 widescreen desktop frame (16:10) with generous horizontal breathing room (`40px` outer padding) and a balanced 2-column grid (`54%` left showcase, `40%` / max `400px` right auth card). Spacing follows a strict 4px base unit.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 28px
  3xl: 40px
```

## Elevation & Depth

Strictly flat. Hierarchy is communicated exclusively through surface luminance steps (`#101114` sunken → `#141518` canvas → `#1C1E23` card/frame → `#24272F` active control) and 1px solid `#2B2E36` hairline borders. No drop shadows or blur effects are used anywhere.

## Shapes

Crisp, technical corner radii: `4px` for small badges and inline code elements, `6px` for buttons, inputs, and segmented controls, `8px` for the editor preview frame, and `12px` for the main auth card.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Fast, understated transitions (`120ms ease-out`) on hover, focus, and tab switches. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Direct, calm, and technical—written like developer documentation rather than marketing copy. Sentence case for headings, labels, and value propositions; concise action verbs on buttons ("Sign In", "Continue with Google", "Continue as Guest (Local Only)").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
