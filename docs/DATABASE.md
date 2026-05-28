# DATABASE.md

# Secret Gift - Database Design Documentation

---

# 1. Overview

Dokumen ini menjelaskan struktur database utama untuk platform Secret Gift.

Database dirancang untuk:

* scalable consumer product
* emotional media experience
* mobile-first interaction
* future premium monetization
* AI-friendly architecture

Database menggunakan:

* PostgreSQL
* Supabase

---

# 2. Database Design Principles

## Principles

### 1. Clean Relationships

Semua relasi harus jelas dan scalable.

---

### 2. Future Monetization Ready

Struktur mendukung:

* premium features
* subscriptions
* payment integration

---

### 3. Media Optimization

Dirancang untuk:

* photos
* short videos
* music references

---

### 4. AI-Friendly Naming

Naming harus:

* konsisten
* readable
* predictable

---

### 5. Mobile-First Performance

Optimized untuk:

* fast retrieval
* lightweight queries
* emotional loading experience

---

# 3. Entity Relationship Overview

```text id="dbj77x"
users
 └── gifts
      ├── gift_items
      ├── gift_media
      ├── gift_messages
      ├── gift_music
      ├── gift_themes
      ├── gift_reports
      └── gift_views
```

---

# 4. Tables

# 4.1 users

## Description

Menyimpan data pengguna registered.

Guest users tidak wajib memiliki account.

---

## Columns

| Column     | Type         | Description       |
| ---------- | ------------ | ----------------- |
| id         | uuid         | Primary key       |
| email      | varchar(255) | User email        |
| full_name  | varchar(255) | User full name    |
| avatar_url | text         | Profile image     |
| is_premium | boolean      | Premium status    |
| created_at | timestamp    | Created timestamp |
| updated_at | timestamp    | Updated timestamp |

---

## Notes

* Optional authentication
* Guest mode prioritized

---

# 4.2 gifts

## Description

Table utama untuk setiap Secret Gift.

---

## Columns

| Column       | Type                | Description             |
| ------------ | ------------------- | ----------------------- |
| id           | uuid                | Primary key             |
| user_id      | uuid nullable       | Owner user              |
| slug         | varchar(100) unique | Public URL slug         |
| title        | varchar(255)        | Gift title              |
| message      | text                | Main confession/message |
| is_anonymous | boolean             | Anonymous mode          |
| status       | varchar(50)         | draft/published/expired |
| theme_id     | uuid                | Selected theme          |
| music_id     | uuid nullable       | Selected music          |
| expires_at   | timestamp           | Expiration date         |
| published_at | timestamp nullable  | Publish timestamp       |
| created_at   | timestamp           | Created timestamp       |
| updated_at   | timestamp           | Updated timestamp       |

---

## Rules

* expires_at = published_at + 4 days
* slug unique
* draft autosaved

---

# 4.3 gift_items

## Description

Menyimpan semua object bouquet.

---

## Columns

| Column     | Type        | Description          |
| ---------- | ----------- | -------------------- |
| id         | uuid        | Primary key          |
| gift_id    | uuid        | Relation to gifts    |
| item_type  | varchar(50) | flower/sticker/decor |
| asset_url  | text        | Asset source         |
| pos_x      | integer     | X position           |
| pos_y      | integer     | Y position           |
| scale      | decimal     | Scale size           |
| rotation   | decimal     | Rotation degree      |
| z_index    | integer     | Layer order          |
| created_at | timestamp   | Created timestamp    |

---

## Purpose

Menyimpan draggable canvas state.

---

# 4.4 gift_media

## Description

Menyimpan semua media upload.

---

## Columns

| Column           | Type             | Description       |
| ---------------- | ---------------- | ----------------- |
| id               | uuid             | Primary key       |
| gift_id          | uuid             | Relation to gifts |
| media_type       | varchar(50)      | photo/video       |
| media_url        | text             | File URL          |
| thumbnail_url    | text nullable    | Preview thumbnail |
| duration_seconds | integer nullable | Video duration    |
| display_order    | integer          | Display sequence  |
| created_at       | timestamp        | Created timestamp |

---

## Rules

### Photos

* max 5

### Videos

* max 1
* max 20 seconds

---

# 4.5 themes

## Description

Menyimpan preset visual themes.

---

## Columns

| Column          | Type         | Description       |
| --------------- | ------------ | ----------------- |
| id              | uuid         | Primary key       |
| name            | varchar(100) | Theme name        |
| background_url  | text         | Background asset  |
| primary_color   | varchar(20)  | Main color        |
| secondary_color | varchar(20)  | Accent color      |
| font_family     | varchar(100) | Typography        |
| animation_style | varchar(100) | Animation preset  |
| created_at      | timestamp    | Created timestamp |

---

## Initial Themes

* Romantic Pink
* Dark Mystery
* Warm Cozy
* Elegant White

---

# 4.6 music_library

## Description

Built-in background music library.

---

## Columns

| Column           | Type         | Description             |
| ---------------- | ------------ | ----------------------- |
| id               | uuid         | Primary key             |
| title            | varchar(255) | Music title             |
| category         | varchar(100) | romantic/mysterious/etc |
| audio_url        | text         | Audio file              |
| duration_seconds | integer      | Duration                |
| is_active        | boolean      | Availability            |
| created_at       | timestamp    | Created timestamp       |

---

## Notes

No custom MP3 upload for MVP.

---

# 4.7 gift_reports

## Description

Menyimpan report abusive content.

---

## Columns

| Column      | Type          | Description      |
| ----------- | ------------- | ---------------- |
| id          | uuid          | Primary key      |
| gift_id     | uuid          | Related gift     |
| reason      | varchar(255)  | Report reason    |
| description | text nullable | Additional note  |
| reported_at | timestamp     | Report timestamp |

---

## Report Reasons

* harassment
* spam
* offensive content
* inappropriate media

---

# 4.8 daily_usage

## Description

Tracking daily free usage limitation.

---

## Columns

| Column              | Type         | Description        |
| ------------------- | ------------ | ------------------ |
| id                  | uuid         | Primary key        |
| fingerprint_id      | varchar(255) | Anonymous tracking |
| total_gifts_created | integer      | Daily usage        |
| usage_date          | date         | Current date       |
| created_at          | timestamp    | Created timestamp  |

---

## Rules

* max 1 gift/day for free users

---

# 4.9 premium_subscriptions (Future)

## Description

Future monetization system.

---

## Columns

| Column     | Type         | Description        |
| ---------- | ------------ | ------------------ |
| id         | uuid         | Primary key        |
| user_id    | uuid         | Related user       |
| provider   | varchar(100) | Midtrans/DANA/etc  |
| plan_name  | varchar(100) | Subscription plan  |
| amount     | decimal      | Payment amount     |
| status     | varchar(50)  | active/expired     |
| started_at | timestamp    | Subscription start |
| expires_at | timestamp    | Subscription end   |

---

# 5. Relationship Design

# users → gifts

## Relationship

One-to-many

### Explanation

Satu user dapat membuat banyak gifts.

---

# gifts → gift_items

## Relationship

One-to-many

### Explanation

Satu gift memiliki banyak decorative items.

---

# gifts → gift_media

## Relationship

One-to-many

### Explanation

Satu gift memiliki beberapa media.

---

# gifts → themes

## Relationship

Many-to-one

### Explanation

Satu gift menggunakan satu preset theme.

---

# gifts → music_library

## Relationship

Many-to-one

### Explanation

Satu gift menggunakan satu background music.

---

# gifts → gift_reports

## Relationship

One-to-many

### Explanation

Satu gift dapat menerima beberapa reports.

---

# 6. Storage Structure

## Supabase Storage Buckets

### gift-photos

Menyimpan uploaded photos.

---

### gift-videos

Menyimpan uploaded videos.

---

### gift-assets

Menyimpan:

* flowers
* stickers
* decorative assets

---

### music-library

Menyimpan built-in music.

---

# 7. Database Constraints

## gifts.slug

Must be unique.

---

## gift_media

* max 5 photos
* max 1 video

---

## video duration

Max 20 seconds.

---

## expiration

Gift automatically expired after 4 days.

---

# 8. Performance Considerations

## Indexed Columns

### gifts.slug

Fast public retrieval.

---

### gifts.status

Fast filtering.

---

### gifts.published_at

Sorting optimization.

---

### daily_usage.fingerprint_id

Fast anti-spam lookup.

---

# 9. Security Considerations

## Private Access

Gift bersifat private via slug URL.

---

## No Public Gallery

Mencegah unwanted exposure.

---

## Abuse Prevention

* CAPTCHA
* report system
* daily creation limit

---

## Guest User Protection

Menggunakan anonymous fingerprint tracking.

---

# 10. Future Scalability

## Future Features Supported

### Premium Features

* unlimited gifts
* advanced themes
* more media

---

### Analytics

Future support:

* open tracking
* conversion tracking
* engagement metrics

---

### AI Features

Future support:

* AI confession generator
* AI bouquet suggestions
* AI emotional templates

---

# 11. Database Philosophy

Database Secret Gift dirancang untuk:

* emotional consumer product
* scalable media experience
* cinematic interaction
* mobile-first performance

Struktur harus:

* clean
* predictable
* maintainable
* AI-friendly
* scalable

Complexity should remain hidden behind emotional simplicity.
