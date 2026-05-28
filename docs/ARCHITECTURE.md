# ARCHITECTURE.md

# Secret Gift - System Architecture Documentation

---

# 1. Overview

Dokumen ini menjelaskan arsitektur sistem Secret Gift.

Architecture dirancang untuk:

* scalable emotional consumer product
* mobile-first experience
* cinematic interaction
* fast deployment
* AI-friendly development
* low operational complexity

Secret Gift menggunakan modern serverless architecture untuk mempercepat development dan deployment.

---

# 2. Core Technology Stack

# Frontend

* Next.js App Router
* React
* TailwindCSS
* Framer Motion

---

# Backend

* Next.js Route Handlers
* Server Actions (optional)

---

# Database

* PostgreSQL (Supabase)

---

# Storage

* Supabase Storage

---

# Authentication

* Guest-first architecture
* Optional Supabase Auth

---

# Deployment

* Vercel

---

# Security

* Cloudflare Turnstile CAPTCHA

---

# 3. High-Level Architecture

```text id="1onq3f"
Client (Mobile/Web)
        ↓
Next.js Frontend
        ↓
Route Handlers / API Layer
        ↓
Supabase Services
   ├── PostgreSQL
   ├── Storage
   └── Auth
```

---

# 4. Frontend Architecture

# 4.1 Frontend Philosophy

Frontend adalah core experience dari Secret Gift.

Priority:

1. emotional immersion
2. cinematic interaction
3. animation smoothness
4. mobile responsiveness
5. aesthetic consistency

---

# 4.2 Frontend Structure

```text id="e8v1qe"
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

# 4.3 App Router Structure

```text id="8k5f3h"
app/
 ├── page.tsx
 ├── create/
 ├── preview/
 ├── g/[slug]/
 ├── premium/
 ├── themes/
 └── api/
```

---

# 4.4 Feature-Based Structure

```text id="7kfs1x"
features/
 ├── gift-builder/
 ├── opening-sequence/
 ├── music-player/
 ├── gift-preview/
 ├── media-upload/
 ├── theme-system/
 └── report-system/
```

---

# 5. UI Architecture

# 5.1 UI Principles

UI harus:

* cinematic
* soft
* emotional
* immersive
* minimal clutter

---

# 5.2 Component Rules

## Components must:

* be reusable
* have clear responsibility
* support mobile-first design
* avoid duplicated logic

---

## Components must NOT:

* contain business logic
* directly access database
* contain duplicated styling

---

# 5.3 Design Direction

## Visual Style

Hybrid:

* dreamy pastel
* dark romantic cinematic

---

## UX Style

* smooth transitions
* floating animations
* cinematic reveal pacing
* emotional storytelling

---

# 5.4 Typography

## Font Combination

* elegant serif
* handwritten accent
* modern readable body text

---

# 6. Animation Architecture

# 6.1 Animation Philosophy

Animation adalah core emotional system.

Animation bukan decorative feature.

Animation digunakan untuk:

* anticipation
* pacing
* immersion
* emotional tension

---

# 6.2 Animation Stack

Using:

* Framer Motion
* CSS transitions
* GPU accelerated transforms

---

# 6.3 Animation Priorities

## Critical Animations

* opening sequence
* envelope animation
* bouquet reveal
* typing effect
* cinematic fade
* floating petals

---

## Animation Rules

### Must:

* smooth
* responsive
* optimized

---

### Must NOT:

* laggy
* excessive
* distracting

---

# 7. Backend Architecture

# 7.1 Backend Philosophy

Backend harus:

* lightweight
* predictable
* scalable
* serverless-friendly

---

# 7.2 API Structure

```text id="oz76l2"
api/
 ├── gifts/
 ├── media/
 ├── themes/
 ├── reports/
 ├── premium/
 └── captcha/
```

---

# 7.3 Route Design Principles

## Routes must:

* follow RESTful naming
* return consistent responses
* validate all inputs
* handle errors gracefully

---

# 7.4 Response Format

## Success Response

```json
{
  "success": true,
  "data": {},
  "message": "Gift created successfully"
}
```

---

## Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {}
}
```

---

# 8. Database Architecture

# 8.1 Database Design Goals

Database harus:

* scalable
* normalized
* readable
* AI-friendly

---

# 8.2 Core Tables

```text id="ls6dz3"
users
gifts
gift_items
gift_media
themes
music_library
gift_reports
daily_usage
premium_subscriptions
```

---

# 8.3 Database Rules

## Slug

Unique and indexed.

---

## Gift Expiration

Automatically expire after 4 days.

---

## Daily Limit

1 free gift/day.

---

# 9. Media Storage Architecture

# 9.1 Storage Provider

Supabase Storage.

---

# 9.2 Buckets

```text id="6z7ntr"
gift-photos
gift-videos
gift-assets
music-library
```

---

# 9.3 Upload Rules

## Photos

* max 5
* optimized compression

---

## Video

* max 20 seconds
* mobile optimized

---

# 9.4 Media Optimization

All uploaded media should:

* be compressed
* use CDN delivery
* lazy load when possible

---

# 10. Guest User Architecture

# 10.1 Guest-First Philosophy

Guest flow adalah default experience.

Reason:

* low friction
* higher virality
* faster onboarding

---

# 10.2 Guest Tracking

Using:

* browser fingerprint
* local storage
* temporary session IDs

---

# 10.3 Daily Usage Tracking

Used for:

* spam prevention
* daily free limit

---

# 11. Security Architecture

# 11.1 Security Priorities

Protect against:

* spam
* abuse
* malicious uploads
* excessive requests

---

# 11.2 CAPTCHA

Using:

* Cloudflare Turnstile

Applied to:

* publish gift
* report submission

---

# 11.3 Upload Validation

Validate:

* file type
* file size
* video duration

---

# 11.4 Abuse Prevention

Using:

* report system
* daily limits
* CAPTCHA
* media restrictions

---

# 11.5 Private Gift System

All gifts are:

* private
* accessible only by direct URL
* not indexed publicly

---

# 12. Deployment Architecture

# 12.1 Deployment Platform

Vercel.

---

# 12.2 Deployment Goals

* fast global delivery
* minimal DevOps overhead
* serverless scalability

---

# 12.3 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

---

# 12.4 CI/CD

Using:

* GitHub integration
* automatic deployment
* preview deployment

---

# 13. Performance Strategy

# 13.1 Performance Goals

Platform harus:

* fast on mobile
* smooth animations
* lightweight initial load

---

# 13.2 Optimization Techniques

## Use:

* lazy loading
* image optimization
* dynamic imports
* asset compression
* CDN caching

---

# 13.3 Avoid:

* unnecessary rerenders
* oversized media
* blocking animations

---

# 14. Scalability Strategy

# MVP Phase

Priority:

* simplicity
* speed
* emotional quality

---

# Growth Phase

Can scale using:

* Supabase scaling
* Vercel edge delivery
* CDN optimization

---

# Future Scaling Possibilities

* premium subscriptions
* analytics
* AI features
* advanced customization

---

# 15. Admin Architecture

# Simple Admin Dashboard

Features:

* view reports
* delete gifts
* monitor abuse

---

# Admin Priorities

* lightweight
* secure
* simple moderation

---

# 16. AI Coding Agent Rules

# AI must:

* follow folder structure strictly
* maintain naming consistency
* avoid duplicated components
* use mobile-first design
* preserve cinematic UX

---

# AI must NOT:

* overengineer architecture
* create unnecessary abstractions
* add unused dependencies
* break animation consistency
* create inconsistent UI patterns

---

# 17. Product Engineering Philosophy

Secret Gift adalah emotional consumer product.

Engineering harus mendukung:

* emotional immersion
* cinematic pacing
* aesthetic storytelling

Technology should feel invisible.

User harus merasakan:

* emotion
* atmosphere
* immersion

bukan complexity system di belakang layar.

The best engineering is the one users never notice.
