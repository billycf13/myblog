---
name: Cyber-Minimalist Portfolio
colors:
  surface: '#10141a'
  surface-dim: '#10141a'
  surface-bright: '#353940'
  surface-container-lowest: '#0a0e14'
  surface-container-low: '#181c22'
  surface-container: '#1c2026'
  surface-container-high: '#262a31'
  surface-container-highest: '#31353c'
  on-surface: '#dfe2eb'
  on-surface-variant: '#b9caca'
  inverse-surface: '#dfe2eb'
  inverse-on-surface: '#2d3137'
  outline: '#849495'
  outline-variant: '#3a494a'
  surface-tint: '#00dce5'
  primary: '#e9feff'
  on-primary: '#003739'
  primary-container: '#00f5ff'
  on-primary-container: '#006c71'
  inverse-primary: '#00696e'
  secondary: '#ecffe3'
  on-secondary: '#003907'
  secondary-container: '#13ff43'
  on-secondary-container: '#007117'
  tertiary: '#fff8fb'
  on-tertiary: '#520072'
  tertiary-container: '#f5d1ff'
  on-tertiary-container: '#9c00d6'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#63f7ff'
  primary-fixed-dim: '#00dce5'
  on-primary-fixed: '#002021'
  on-primary-fixed-variant: '#004f53'
  secondary-fixed: '#72ff70'
  secondary-fixed-dim: '#00e639'
  on-secondary-fixed: '#002203'
  on-secondary-fixed-variant: '#00530e'
  tertiary-fixed: '#f8d8ff'
  tertiary-fixed-dim: '#ebb2ff'
  on-tertiary-fixed: '#320047'
  on-tertiary-fixed-variant: '#74009f'
  background: '#10141a'
  on-background: '#dfe2eb'
  surface-variant: '#31353c'
typography:
  display-hero:
    fontFamily: JetBrains Mono
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style
The design system targets an "Indie Dev meets Sysadmin" aesthetic, blending the raw, technical nature of terminal interfaces with the refined clarity of modern SaaS design. It evokes a sense of deep technical competence, precision, and low-level system proximity.

The visual style is a hybrid of **Minimalism** and **Terminal-Brutalism**. It utilizes a dark-mode-first approach with high-contrast neon accents to simulate a command-line environment, while employing **Glassmorphism** to ensure the interface feels layered and contemporary rather than dated. The emotional response should be one of "controlled complexity"—an interface that feels powerful yet meticulously organized.

## Colors
The palette is rooted in a deep, nocturnal base to reduce eye strain and emphasize the "hacker" aesthetic.
- **Primary (Electric Cyan):** Used for primary actions, active states, and focal points. It represents the "user" layer.
- **Secondary (Vibrant Green):** Reserved for success states, "system online" indicators, and terminal prompts (`$`).
- **Tertiary (Neon Purple):** Used sparingly for highlights, hover states, and categorizing advanced technical skills (e.g., Automation/DevOps).
- **Neutral:** The background is a specific near-black navy (#0d1117) to provide more depth than pure black, allowing for subtle shadows and glass effects.

## Typography
The typography strategy creates a clear distinction between "System Output" and "Content." 
- **JetBrains Mono** is the voice of the engineer. It is used for all headings, labels, buttons, and code blocks. This font reinforces the terminal theme and technical rigor.
- **Inter** provides high-legibility for long-form reading in the blog and project descriptions. It balances the rigidity of the monospace font with a modern, approachable feel.
- **Hierarchy:** Use tight line heights for headlines to maintain a dense, technical look. Increase line-height for body text to ensure readability against the dark background.

## Layout & Spacing
The layout follows a **Fixed Grid** approach for the main content to maintain architectural stability, while utilizing fluid elements for terminal windows and code blocks.

- **Grid:** 12-column grid on desktop with a 24px gutter. On mobile, transition to a single-column stack with 16px side margins.
- **Terminal Hero:** The hero section should span the full width of the container, mimicking a maximized terminal window.
- **Spacing Rhythm:** Use a strict 8px base unit. Components should be spaced in multiples of 8px (16, 24, 32, 64) to maintain a systematic, "built-on-a-grid" feel reminiscent of circuit layouts.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Glassmorphism** rather than traditional drop shadows.
- **Surfaces:** The primary background is the darkest layer. Cards and sections use a slightly lighter shade of navy (#161b22) with a 1px border.
- **Glassmorphism:** Navigation bars and floating panels use a semi-transparent background (alpha 0.7) with a `backdrop-filter: blur(12px)`.
- **Glow Effects:** Critical elements like active terminal prompts or primary buttons feature a subtle outer glow (box-shadow: 0 0 15px) using the primary cyan color at 30% opacity.
- **Borders:** Instead of shadows, use low-contrast 1px borders (#30363d) to define shapes, creating a flat but structural appearance.

## Shapes
The shape language is "Soft-Technical." Elements use a subtle 4px (`0.25rem`) corner radius to avoid the aggressive sharpness of pure brutalism while remaining more professional and disciplined than consumer-facing rounded apps.
- **Inputs & Buttons:** 4px radius.
- **Cards & Terminal Windows:** 8px (`rounded-lg`) for a more substantial structural feel.
- **Code Highlights:** 2px radius for extreme precision.

## Components
- **Terminal Hero:** A container with a top bar featuring three colored dots (red, yellow, green). Content is typed out via a cursor animation. The prompt uses the secondary green color: `user@portfolio:~$`.
- **Project Cards:** Semi-transparent "Glass" cards with a 1px border. They include a header with the project title in JetBrains Mono and a footer containing a row of tech-stack badges.
- **Badges/Chips:** Rectangular with minimal rounding. Use a "ghost" style (outline only) for secondary skills and solid background with high contrast text for primary expertise.
- **Sticky Navbar:** Top-aligned with a blurred background. Navigation links should have a subtle monospace underscore that appears on hover in the primary cyan color.
- **Code Blocks:** Darker background than the main UI (#05070a). Use a "copy" button in the top right corner. Syntax highlighting should follow a "Night Owl" or "Dracula" inspired palette.
- **Input Fields:** Bottom-border only or very thin 1px outline. When focused, the border should transition to primary cyan with a faint glow.