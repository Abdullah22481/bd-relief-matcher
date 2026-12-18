# BD Relief Matcher

**Hyper-local disaster relief coordination, with a 2G SMS fallback, built for Bangladesh.**

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-OpenStreetMap-199900?logo=leaflet&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?logo=pwa&logoColor=white)

**[Live Application](https://bd-relief-matcher.vercel.app)** · **[Source Repository](https://github.com/Abdullah22481/bd-relief-matcher)** · **[Report an Issue](https://github.com/Abdullah22481/bd-relief-matcher/issues)**

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [2G Offline SMS Protocol](#2g-offline-sms-protocol)
- [Database Design & Security](#database-design--security)
- [Getting Started](#getting-started)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

---

## Overview

Every year, floods, cyclones, and infrastructure outages test communities across Bangladesh. In those moments, grassroots relief efforts often stall, not for lack of willing people, but because communication breaks down:

- **Urgent requests are scattered across social media** with no structured location data.
- **Volunteers duplicate trips** to well-known areas while neighboring communities go unserved.
- **Mobile data blackouts** cut stranded residents off from the web apps they would otherwise rely on.

**BD Relief Matcher** is built to close these gaps. It brings together real-time proximity matching, atomic ticket claiming, dual-party delivery verification, and a two-way 2G SMS gateway in a single, offline-resilient Progressive Web App (PWA). The goal is simple: get the right help to the right place, and confirm that it arrived.

---

## Key Features

### 1. Public Information & Survival Portal

| Page | Route | What it offers |
|------|-------|----------------|
| Home | `/` | Live dispatch preview, operational metrics, relief category breakdown, and a directory of national emergency hotlines (**999**, **16163**, **1090**). |
| About | `/about` | Problem analysis, engineering principles, current capabilities, and a phased development roadmap. |
| How It Works | `/how-it-works` | Step-by-step workflows for residents requesting aid and volunteers fulfilling requests. |
| Success Cases | `/success-cases` | A live log of completed deliveries, including response times, locations, and handover notes. |
| Field Guides | `/guides` | Bilingual (English | বাংলা) protocols for non-verbal handover verification, prioritizing essential supplies (Chira, Gur, ORS, Halotab), and waterproof transport precautions. |
| Survival FAQ | `/faq` | A searchable 28-item knowledge base covering resource rationing, rooftop and night-time signaling, solo survival steps, and hazard-specific guidance (floods, cyclones, earthquakes, gas leaks). |

### 2. Crisis Command Center (`/dashboard`)

- **Live Relief Map**: An interactive OpenStreetMap view with color-coded status markers, live KPI counters, Haversine distance sorting, and category filters.

  | Marker | Color | Meaning |
  |--------|-------|---------|
  | Urgent Need | `#DC2626` | A request waiting for help |
  | Supply Offer | `#059669` | Resources available to share |
  | Volunteer Dispatched | `#D97706` | Help is on the way |

- **Nearby Requests Feed**: A searchable, filterable dispatch queue with one-tap `tel:` calling, Google Maps routing links, and claim/verification modals.
- **Request & Offer Submission**: No account required. Includes browser GPS detection, an interactive pin-drop map, and automatic generation of a 4-digit verification PIN.
- **Offline SMS Center**: A 2G SMS command builder and an interactive webhook simulator connected to `/api/sms-webhook`.
- **Field Checklist**: A pre-handover safety checklist and emergency dispatch directory.

### 3. Two-Way 2G SMS Webhook (`/api/sms-webhook`)

- Accepts `POST` (JSON or form-urlencoded) and `GET` payloads from Bangladeshi SMS gateways (**BulkSMSBD**, **SSL Wireless**, **MiMSMS**), **Twilio**, or Android SMS-to-webhook forwarder apps.
- Parses structured text messages into live map pins (`source: 'sms'`) and replies with a confirmation that includes the requester's 4-digit delivery PIN.

### 4. Offline PWA Resilience

- Active relief requests are cached in `localStorage`, while static assets and map tiles are cached by a custom Service Worker (`public/sw.js`).
- Even with intermittent connectivity, users can still view previously loaded coordinates and phone numbers.

---

## System Architecture

| Layer | Technology | Role |
|-------|-----------|------|
| Frontend Framework | Next.js (App Router), TypeScript | Server and client rendering, plus API route handlers |
| UI & Styling | Tailwind CSS | High-contrast design system built on a 60-30-10 color rule with triage-based status colors |
| Geospatial Mapping | Leaflet, OpenStreetMap | Client-side tile rendering and custom status markers |
| Database & Realtime | Supabase (PostgreSQL) | Persistent storage and WebSocket state synchronization |
| Data Integrity | PostgreSQL RLS & RPC Functions | Atomic claim locking, PIN verification, and geographic bounds enforcement |
| Offline Ingestion | `/api/sms-webhook`, Service Worker | 2G text message parsing and local asset/data caching |

---

## 2G Offline SMS Protocol

When mobile data (4G/5G) is unavailable, anyone can submit a request or supply offer with a standard SMS:

```text
<SOS|NEED|OFFER> <CATEGORY> <LAT> <LNG> <AREA_AND_DETAILS>
```

**Valid categories:** `WATER`, `FOOD`, `MEDICINE`, `POWER_BANK`, `BOAT`, `SHELTER`

**Examples**

```text
SOS WATER 23.8583 90.2667 Need 20L clean drinking water near Savar Bazar
OFFER BOAT 23.8610 90.2715 Rescue boat with life jackets available at Bank Colony
SOS MEDICINE Urgent insulin needed near Dhamrai Bus Stand
```

> **Note:** If GPS coordinates are omitted, the parser falls back to the regional center coordinates and keeps the area description intact.

---

## Database Design & Security

The core table, `relief_requests`, is protected by several safeguards at the database level:

- **Geographic bounds enforcement**: Constraints (`lat BETWEEN 20.0 AND 27.0` and `lng BETWEEN 88.0 AND 93.0`) keep every pin within Bangladesh.
- **Atomic claim locking** (`claim_relief_request`): A PostgreSQL RPC moves a record from `open` to `claimed` in a single atomic step and records `claimed_by_phone`, so two volunteers can never claim the same request.
- **Dual handover verification**: Delivery is confirmed from both sides.
  - `verify_and_resolve_request(request_id, pin, note)`: validates the 4-digit `claim_pin` entered by the volunteer and marks the request `resolved`.
  - `requester_confirm_delivery(request_id, requester_phone, note)`: normalizes the trailing 10 digits of the phone number so the original requester can independently confirm receipt from their own device.

---

## Getting Started

### Prerequisites

- Node.js and npm
- A [Supabase](https://supabase.com) project

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Abdullah22481/bd-relief-matcher.git
cd bd-relief-matcher
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_or_publishable_key
```

**4. Start the development server**

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Roadmap

- [ ] **Bangla Voice Transcription**: Voice-to-text SOS intake for elderly residents and anyone unable to type.
- [ ] **Institutional Shelter Dashboards**: Dedicated capacity and inventory views for local shelters, Fire Service units, and relief organizations.
- [ ] **Peer-to-Peer Mesh Relay**: Local Bluetooth/Wi-Fi packet forwarding for areas under a total cellular blackout.

---

## Contributing

Contributions are warmly welcome. Whether you are fixing a bug, improving the documentation, or testing with a local SMS gateway, your feedback helps make this tool more reliable when it matters most.

- Open an [issue](https://github.com/Abdullah22481/bd-relief-matcher/issues) to report a bug or suggest an improvement.
- Submit a pull request with a clear description of your changes.
- Share real-world gateway testing results, especially from Bangladeshi SMS providers.

---

<p align="center"><i>Built to help communities stay connected when it matters most.</i></p>
