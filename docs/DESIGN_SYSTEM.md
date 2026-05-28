# DESIGN_SYSTEM.md

# Secret Gift - Design System Documentation

---

# 1. Overview

Dokumen ini menjadi visual source of truth untuk seluruh UI/UX Secret Gift.

Design System dibuat untuk menjaga:

* aesthetic consistency
* emotional immersion
* cinematic interaction
* mobile-first experience
* scalable UI architecture

Semua design decision harus mengikuti prinsip:

> emotional-first design.

---

# 2. Design Philosophy

Secret Gift bukan sekadar website.

Secret Gift adalah emotional cinematic experience.

UI harus terasa:

* dreamy
* soft
* romantic
* mysterious
* immersive
* handcrafted

---

# 3. Emotional Design Goals

Setiap halaman harus menciptakan perasaan:

## Before Opening

* curiosity
* anticipation

---

## During Reveal

* emotional immersion
* cinematic pacing
* intimacy

---

## After Experience

* warmth
* attachment
* emotional resonance

---

# 4. Core Visual Identity

# Design Style

Hybrid visual style:

* dreamy pastel aesthetic
* dark romantic cinematic
* scrapbook-inspired emotion
* soft immersive atmosphere

---

# Product Should Feel Like

Combination of:

* handwritten emotional letter
* cinematic memory
* scrapbook diary
* romantic midnight atmosphere

---

# Product Should NOT Feel Like

* corporate dashboard
* fintech app
* productivity SaaS
* gaming interface
* cyberpunk UI
* generic template website

---

# 5. Color System

# PRIMARY COLORS

## Dreamy Pink

```css id="n7r7q7"
#F7D6E0
```

Used for:

* emotional highlights
* romantic accents
* soft buttons

---

## Warm Beige

```css id="ksl8r2"
#F5E6DA
```

Used for:

* backgrounds
* soft cards
* cozy sections

---

## Elegant White

```css id="nlp6xw"
#FFF9F6
```

Used for:

* content surfaces
* clean layering
* cinematic softness

---

## Dark Romantic

```css id="yo2ujj"
#1F1A1D
```

Used for:

* overlays
* cinematic scenes
* emotional contrast

---

## Muted Rose

```css id="0fs2yd"
#D8A7B1
```

Used for:

* hover states
* subtle accents
* decorative elements

---

# SUPPORT COLORS

## Soft Gold

```css id="m2v6vx"
#E7C8A0
```

Used sparingly for:

* premium feel
* elegant glow

---

## Mist Gray

```css id="1sryr0"
#D9D9D9
```

Used for:

* borders
* subtle dividers
* secondary UI

---

# COLOR RULES

## MUST

* use soft tones
* maintain cinematic contrast
* prioritize emotional warmth

---

## MUST NOT

* use oversaturated colors
* use neon colors
* use harsh contrast
* use corporate blue-heavy palettes

---

# 6. Typography System

# TYPOGRAPHY PHILOSOPHY

Typography harus terasa:

* emotional
* elegant
* soft
* personal

---

# FONT COMBINATION

# Primary Serif

## Playfair Display

Used for:

* headings
* emotional titles
* cinematic text

---

# Handwritten Accent

## Caveat

Used for:

* personal notes
* emotional accents
* romantic highlights

---

# Body Font

## Inter

Used for:

* readable UI text
* descriptions
* inputs

---

# TYPOGRAPHY SCALE

## Hero Heading

```css id="mjlwmv"
font-size: 48px
font-weight: 700
line-height: 1.1
```

---

## Section Heading

```css id="pj57dx"
font-size: 32px
font-weight: 600
```

---

## Body Text

```css id="5fdq7j"
font-size: 16px
line-height: 1.7
```

---

## Small Text

```css id="4g6o6y"
font-size: 14px
line-height: 1.5
```

---

# TYPOGRAPHY RULES

## MUST

* prioritize readability
* use generous spacing
* maintain elegant hierarchy

---

## MUST NOT

* overuse handwritten fonts
* use futuristic fonts
* use meme typography

---

# 7. Spacing System

# SPACING PHILOSOPHY

UI harus terasa:

* breathable
* soft
* elegant
* uncluttered

---

# SPACING SCALE

```css id="a2g5c7"
4px
8px
12px
16px
24px
32px
48px
64px
```

---

# RULES

## MUST

* use consistent spacing
* create visual breathing room

---

## MUST NOT

* overcrowd UI
* stack elements too tightly

---

# 8. Border Radius System

# STYLE

Rounded and soft.

---

# RADIUS SCALE

```css id="b9yt3w"
8px
12px
16px
24px
32px
```

---

# RULES

## Cards

Use:

```css id="vs5sna"
24px
```

---

## Buttons

Use:

```css id="p7gdzv"
16px
```

---

## Inputs

Use:

```css id="xkmn1x"
12px
```

---

# 9. Shadow System

# SHADOW PHILOSOPHY

Shadows harus:

* soft
* cinematic
* atmospheric

---

# CARD SHADOW

```css id="v4g4to"
0 10px 40px rgba(0,0,0,0.08)
```

---

# MODAL SHADOW

```css id="kqv9kn"
0 20px 80px rgba(0,0,0,0.18)
```

---

# GLOW EFFECT

Use soft glow only.

---

# MUST NOT

* use harsh shadows
* use aggressive glows
* use neon effects

---

# 10. Blur System

# BLUR IS IMPORTANT

Blur digunakan untuk:

* cinematic atmosphere
* emotional depth
* soft layering

---

# STANDARD BLUR

```css id="pkk3r9"
backdrop-blur: 12px
```

---

# OVERLAY BLUR

```css id="mjlwm7"
backdrop-blur: 24px
```

---

# 11. Animation System

# ANIMATION PHILOSOPHY

Animation adalah emotional pacing system.

Bukan sekadar visual decoration.

---

# ANIMATION STYLE

Must feel:

* cinematic
* smooth
* immersive
* emotional
* elegant

---

# REQUIRED ANIMATIONS

## Envelope Opening

Slow cinematic unfolding.

---

## Flower Reveal

Soft floating motion.

---

## Typing Effect

Emotional pacing.

---

## Fade Transition

Smooth cinematic fade.

---

## Floating Particles

Very subtle petals/dust effects.

---

# ANIMATION SPEED

## Standard Transition

```css id="jlwmzb"
300ms - 500ms
```

---

## Cinematic Reveal

```css id="sy57fg"
800ms - 1500ms
```

---

# EASING

Use:

```css id="bzt8v7"
ease-out
cubic-bezier(0.22, 1, 0.36, 1)
```

---

# MUST NOT

* aggressive bounce
* meme animation
* fast shaking
* excessive motion

---

# 12. Layout System

# LAYOUT PHILOSOPHY

Mobile-first cinematic storytelling.

---

# PRIMARY TARGET

Mobile portrait mode.

---

# CONTENT WIDTH

## Mobile

```css id="f3gnrp"
100%
padding: 16px
```

---

## Desktop

```css id="vtjlwm"
max-width: 1280px
```

---

# SECTION STRUCTURE

Use:

* large spacing
* cinematic vertical rhythm
* emotional pacing

---

# 13. Card System

# CARD STYLE

Cards should feel:

* soft
* layered
* scrapbook-inspired
* tactile

---

# CARD RULES

## MUST

* use blur
* soft shadows
* warm backgrounds

---

## OPTIONAL

* paper texture
* subtle grain
* cinematic overlay

---

# 14. Button System

# BUTTON PHILOSOPHY

Buttons harus terasa:

* soft
* elegant
* emotional

---

# PRIMARY BUTTON

Style:

* rounded
* soft shadow
* warm gradient
* subtle hover animation

---

# HOVER EFFECT

Use:

* slight scale
* subtle brightness
* smooth transition

---

# MUST NOT

* sharp corners
* aggressive hover
* gaming-style glow

---

# 15. Input System

# INPUT STYLE

Inputs harus:

* minimal
* elegant
* soft
* readable

---

# INPUT RULES

## Use

* warm backgrounds
* soft borders
* generous padding

---

## Avoid

* hard outlines
* corporate form styling

---

# 16. Image Presentation Style

# PHOTO STYLE

Presentation:

* polaroid inspired
* scrapbook aesthetic
* cinematic layering

---

# IMAGE EFFECTS

Optional:

* soft grain
* subtle vignette
* faded corners

---

# MUST NOT

* overfilter photos
* heavy saturation
* meme editing

---

# 17. Video Presentation Style

# VIDEO STYLE

Should feel:

* intimate
* emotional
* cinematic

---

# VIDEO RULES

## MUST

* autoplay carefully
* maintain smooth loading
* prioritize mobile playback

---

# 18. Theme System

# INITIAL THEMES

## Romantic Pink

Soft dreamy romantic atmosphere.

---

## Dark Mystery

Midnight emotional cinematic atmosphere.

---

## Warm Cozy

Comforting scrapbook warmth.

---

## Elegant White

Minimal soft emotional elegance.

---

# 19. Accessibility Rules

# MUST

* readable contrast
* touch-friendly spacing
* readable font sizes

---

# MUST NOT

sacrifice readability for aesthetics.

---

# 20. Final Design Philosophy

Secret Gift harus terasa seperti:

* emotional memory
* handwritten digital letter
* cinematic emotional package

Technology should disappear behind emotion.

Every screen should feel:

* intentional
* warm
* cinematic
* immersive
* aesthetically crafted

The UI should never feel mass-produced.

It should feel made for someone special.
