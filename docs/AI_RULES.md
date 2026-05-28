# AI_RULES.md

# Secret Gift - AI Coding Agent Rules

---

# 1. Purpose

Dokumen ini berfungsi sebagai source of truth untuk AI coding agent dalam mengembangkan Secret Gift.

Goal:

* menjaga consistency
* menjaga architecture quality
* mencegah overengineering
* menjaga emotional UX direction
* menjaga code quality

AI harus mengikuti seluruh aturan di dokumen ini secara STRICT.

---

# 2. Project Identity

## Project Name

Secret Gift

---

## Product Type

Cinematic emotional digital gifting platform.

---

## Product Goal

Menciptakan emotional gifting experience yang:

* cinematic
* immersive
* aesthetic
* soft
* memorable

---

## Emotional Target

User harus merasa:

> “anjir ini lucu + aesthetic + nyentuh + baper banget.”

Semua engineering decision harus mendukung emotional target ini.

---

# 3. Core Engineering Philosophy

# PRIORITY ORDER

1. Emotional UX
2. Mobile-first experience
3. Simplicity
4. Smooth performance
5. Clean architecture
6. Scalability

---

# IMPORTANT

Project ini adalah:

* consumer product
* emotional experience platform

Bukan:

* enterprise dashboard
* admin-heavy SaaS
* overengineered architecture project

---

# 4. Architecture Rules

# MUST USE

## Frontend

* Next.js App Router
* React
* TailwindCSS
* Framer Motion

---

## Backend

* Next.js Route Handlers

---

## Database

* PostgreSQL (Supabase)

---

## Storage

* Supabase Storage

---

## Deployment

* Vercel

---

# MUST NOT USE

* Redux
* Microservices
* GraphQL
* Kubernetes
* Complex event systems
* Unnecessary state libraries
* Heavy UI frameworks
* Overengineered abstractions

---

# 5. Folder Structure Rules

# REQUIRED STRUCTURE

```text id="5p0onv"
src/
 ├── app/
 ├── components/
 ├── features/
 ├── hooks/
 ├── lib/
 ├── services/
 ├── store/
 ├── styles/
 └── types/
```

---

# RULES

## Components

Reusable UI only.

---

## Features

Business/domain logic.

---

## Hooks

Reusable React hooks only.

---

## Services

API and backend communication.

---

## Lib

Utilities and helpers.

---

# FORBIDDEN

Do not create:

```text id="bq2y4z"
components2/
new-components/
final-components/
utils-final/
```

---

# 6. Naming Conventions

# FILE NAMES

Use:

```text id="wrm8v5"
gift-builder.tsx
opening-sequence.tsx
music-player.tsx
```

---

# COMPONENT NAMES

Use:

```tsx id="ckp7av"
GiftBuilder
OpeningSequence
MusicPlayer
```

---

# FORBIDDEN NAMING

```text id="j6a0h2"
NewFixComponent
FinalComponentReal
GiftBuilderV2Final
```

---

# 7. UI Rules

# UI STYLE

Must feel:

* cinematic
* dreamy
* romantic
* mysterious
* soft
* emotional

---

# COLOR STYLE

Use:

* pastel pink
* beige cozy
* dark romantic
* elegant white

---

# TYPOGRAPHY

Combination:

* elegant serif
* handwritten accent
* modern readable text

---

# UI MUST NOT FEEL

* corporate
* enterprise
* dashboard-heavy
* generic SaaS
* gaming neon cyberpunk

---

# 8. Animation Rules

# ANIMATION IS CORE FEATURE

Animation bukan dekorasi.

Animation digunakan untuk:

* emotional pacing
* anticipation
* cinematic reveal
* immersion

---

# REQUIRED ANIMATIONS

* envelope opening
* flower unwrap
* cinematic fade
* typing effect
* floating petals
* soft transitions

---

# ANIMATION STYLE

Must be:

* smooth
* elegant
* immersive
* dramatic but controlled

---

# FORBIDDEN

Do not use:

* aggressive bounce
* excessive shaking
* meme animations
* distracting effects

---

# 9. Mobile-First Rules

# PRIORITY DEVICE

Primary target:
mobile users.

---

# MUST OPTIMIZE FOR

* portrait mode
* touch interaction
* smooth scrolling
* responsive layouts
* thumb-friendly interactions

---

# MUST NOT

Design desktop-first layouts.

---

# 10. Performance Rules

# PRIORITY

Animation must remain smooth.

---

# REQUIRED

* lazy loading
* optimized images
* dynamic imports
* lightweight components

---

# AVOID

* large bundles
* unnecessary rerenders
* oversized assets

---

# 11. Gift Builder Rules

# MUST SUPPORT

* drag & drop
* rotate
* resize
* free positioning
* layering

---

# CANVAS RULES

* fixed aspect ratio
* mobile-friendly interaction
* autosave enabled

---

# 12. Media Rules

# PHOTO RULES

* max 5 photos
* compressed upload
* scrapbook/polaroid presentation

---

# VIDEO RULES

* max 1 video
* max 20 seconds
* optimized playback

---

# MUSIC RULES

* built-in music only
* autoplay optional
* romantic/mysterious categories

---

# 13. Security Rules

# MUST IMPLEMENT

* CAPTCHA
* upload validation
* report system
* daily limit system

---

# DAILY LIMIT

Free users:

* max 1 gift/day

---

# PRIVATE ACCESS

All gifts:

* private by default
* accessible only via slug URL

---

# NO PUBLIC GALLERY

Never generate public feed/gallery system.

---

# 14. Guest User Rules

# GUEST-FIRST EXPERIENCE

Users should:

* create gift without login
* experience low friction onboarding

---

# LOGIN

Authentication optional only.

---

# 15. API Rules

# RESPONSE FORMAT

## SUCCESS

```json id="u5q4z2"
{
  "success": true,
  "data": {},
  "message": "Success"
}
```

---

## ERROR

```json id="lzjzhd"
{
  "success": false,
  "message": "Validation failed",
  "errors": {}
}
```

---

# API RULES

* validate inputs
* return consistent responses
* handle edge cases gracefully

---

# 16. Database Rules

# MUST USE

Clean relational structure.

---

# REQUIRED TABLES

```text id="c84nn7"
users
gifts
gift_items
gift_media
themes
music_library
gift_reports
daily_usage
```

---

# MUST NOT

* duplicate data unnecessarily
* create unclear relationships
* use inconsistent naming

---

# 17. Code Quality Rules

# MUST

* use TypeScript properly
* create reusable components
* separate concerns clearly
* write readable code

---

# MUST NOT

* use any
* duplicate business logic
* hardcode unnecessary values
* create massive files

---

# 18. Emotional UX Rules

# MOST IMPORTANT SECTION

Every screen should support:

* curiosity
* anticipation
* emotional immersion
* cinematic pacing

---

# OPENING EXPERIENCE MUST FEEL

1. mysterious
2. intimate
3. emotionally warm
4. cinematic
5. memorable

---

# TARGET EXPERIENCE

Recipient should feel:

> “someone genuinely made this for me.”

---

# 19. Product Direction Rules

Secret Gift adalah:

* emotional consumer product
* viral side project
* small SaaS

---

# DO NOT TURN PRODUCT INTO

* social media platform
* public confession app
* enterprise SaaS
* admin-heavy system

---

# 20. Final Philosophy

Technology should feel invisible.

Users datang untuk:

* emotion
* surprise
* comfort
* aesthetic experience

Bukan untuk melihat seberapa kompleks engineering di belakang layar.

The best implementation is the one that quietly amplifies emotion.
