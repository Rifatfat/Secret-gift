# USER_FLOW.md

# Secret Gift - User Flow Documentation

---

# 1. Overview

Dokumen ini menjelaskan seluruh alur utama pengguna dalam platform Secret Gift.

Fokus utama flow:

* emotional pacing
* cinematic interaction
* low friction
* mobile-first experience
* immersive storytelling

User experience harus terasa:

* simple
* emotional
* aesthetic
* memorable

---

# 2. Primary User Types

## 2.1 Sender

User yang membuat dan mengirim Secret Gift.

---

## 2.2 Recipient

User yang menerima dan membuka Secret Gift.

---

# 3. High-Level Product Flow

```text
Landing Page
   ↓
Create Gift
   ↓
Customize Experience
   ↓
Preview Gift
   ↓
Publish Gift
   ↓
Generate Private Link
   ↓
Share Link
   ↓
Recipient Opens Gift
   ↓
Cinematic Reveal
   ↓
Emotional Experience
```

---

# 4. Sender Flow

# 4.1 Landing Page Flow

## Goal

Membangun curiosity dan emotional attraction.

---

## User Journey

### Step 1

User membuka website Secret Gift.

---

### Step 2

User melihat:

* cinematic hero section
* emotional tagline
* animated visual preview
* “Create Gift” CTA button

---

### Emotional Goal

User merasa:

* penasaran
* tertarik
* emotional curiosity

---

# 4.2 Create Gift Flow

## Goal

User mulai membuat emotional digital gift.

---

## Flow

### Step 1

User klik:
“Create Gift”

---

### Step 2

System membuat:

* temporary draft
* autosave session
* unique draft ID

---

### Step 3

User masuk ke Gift Builder.

---

# 4.3 Gift Builder Flow

## Goal

Membuat proses crafting terasa personal dan immersive.

---

## Available Features

### Bouquet System

User dapat:

* drag flower
* rotate flower
* resize flower
* reposition flower
* layering arrangement

---

### Media Upload

User dapat:

* upload 5 photos
* upload 1 video (max 20 sec)

---

### Message System

User dapat:

* menulis confession/message
* line breaks support
* markdown-style formatting

---

### Theme System

User dapat:

* pilih preset theme
* custom background
* custom typography
* custom animation

---

### Music System

User dapat:

* pilih built-in music
* autoplay enabled
* disable music optional

---

### Anonymous Option

User dapat memilih:

* anonymous
* show identity

---

### Autosave

System otomatis:

* save draft periodically
* restore session automatically

---

# 4.4 Preview Flow

## Goal

Memberikan emotional validation sebelum publish.

---

## Flow

### Step 1

User klik:
“Preview Gift”

---

### Step 2

System menampilkan:

* opening animation
* cinematic reveal
* final bouquet presentation

---

### Step 3

User dapat:

* edit kembali
* publish gift

---

# 4.5 Publish Flow

## Goal

Mengubah draft menjadi shareable experience.

---

## Flow

### Step 1

User klik:
“Publish Gift”

---

### Step 2

System melakukan:

* validation
* upload media
* generate public slug
* create gift record

---

### Step 3

System menghasilkan:
private shareable link.

Example:

```text
secretgift.vercel.app/g/x82js
```

---

### Step 4

User dapat:

* copy link
* share via WhatsApp
* share via Instagram
* share manually

---

### Emotional Goal

User merasa:

* excited
* nervous
* emotionally invested

---

# 5. Recipient Flow

# 5.1 Opening Link Flow

## Goal

Membangun anticipation.

---

## Flow

### Step 1

Recipient membuka shared link.

---

### Step 2

System menampilkan:

* dark cinematic overlay
* soft background blur
* ambient animation

---

### Step 3

Text muncul:

> “Someone made this for you.”

---

### Step 4

Muncul tombol:

> “Open Gift”

---

### Emotional Goal

Recipient merasa:

* penasaran
* deg-degan
* curious

---

# 5.2 Opening Animation Flow

## Goal

Menciptakan cinematic emotional reveal.

---

## Sequence

### Step 1

Envelope animation opens.

---

### Step 2

Flower unwrap animation starts.

---

### Step 3

Soft cinematic fade transition.

---

### Step 4

Music fade-in begins.

---

### Step 5

Typing animation menampilkan message.

---

### Step 6

Bouquet reveal displayed.

---

### Step 7

Photos dan video muncul secara cinematic.

---

### Emotional Goal

Recipient merasa:

* special
* emotionally touched
* immersive emotional experience

---

# 5.3 Gift Interaction Flow

## User Actions

Recipient dapat:

* melihat bouquet
* membaca message
* melihat foto
* memutar video
* mendengarkan music

---

## Restrictions

Recipient tidak dapat:

* reply
* edit
* re-share publicly

---

# 5.4 Expired Gift Flow

## Rules

Gift expired setelah 4 hari.

---

## Expired State

Jika expired:
system menampilkan:

```text
This Secret Gift has expired.
```

Optional:

* soft fade visual
* nostalgic UI tone

---

# 6. Guest User Flow

# Goal

Minimize friction.

---

## Flow

User dapat:

* langsung create gift
* tanpa login
* tanpa registration

---

## System Behavior

System membuat:

* temporary session
* local draft storage
* anonymous usage tracking

---

# 7. Abuse Report Flow

## Goal

Mencegah harassment dan inappropriate content.

---

## Flow

### Step 1

Recipient klik:
“Report Gift”

---

### Step 2

User memilih alasan:

* harassment
* inappropriate image
* spam
* offensive message

---

### Step 3

System:

* save report
* send moderation alert
* notify admin email

Destination:

```text
pridewearr@gmail.com
```

---

# 8. Daily Limit Flow

## Free User Rules

* max 1 gift/day

---

## Flow

Jika limit tercapai:
system menampilkan:

```text
You’ve reached today’s free gift limit.
```

---

## Future Premium CTA

Optional future upgrade:

```text
Unlock unlimited gifts with Premium.
```

---

# 9. Premium Flow (Future)

## Premium Features

* unlimited gifts
* more photos
* longer videos
* premium themes
* premium animations
* premium music

---

## Payment Plan

Planned:

* QRIS
* DANA
* GoPay
* Midtrans

---

# 10. Mobile-First Experience

## Priority

Platform dioptimalkan untuk:

* mobile interaction
* portrait orientation
* touch gestures
* smooth animation

---

## UX Goals

Interaction harus terasa:

* smooth
* responsive
* emotional
* cinematic

---

# 11. Emotional UX Direction

Setiap flow harus menciptakan:

## Before Opening

* curiosity
* tension

---

## During Reveal

* immersion
* anticipation
* emotional payoff

---

## After Viewing

* attachment
* memorable impression
* emotional resonance

---

# 12. UX Philosophy

Secret Gift bukan sekadar flow aplikasi.

Secret Gift adalah emotional storytelling system.

Setiap interaction harus:

* intentional
* cinematic
* soft
* immersive
* emotionally paced

User harus merasa:

> “someone genuinely made this for me.”
