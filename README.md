This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

# 📍 Next.js PWA – Address Lookup & Live Tracking (Frontend)

## 📖 Overview
This is the **frontend** of the assignment, built using **Next.js**.  
It provides a map-based UI for:

- Address lookup
- Automatic user location detection
- Displaying locations on a Leaflet map
- Live tracking of a delivery agent

The application is PWA-ready and focuses on clarity, responsiveness, and extensibility.

---

## 🛠 Tech Stack
- **Next.js (App Router)**
- **React**
- **Leaflet**
- **OpenStreetMap**
- JavaScript
- PWA configuration

---

## 📄 Pages

### 1️⃣ Address Lookup (`/`)
Features:
- Detects user’s current location using browser geolocation
- Shows loader while location is being fetched
- Allows manual address entry if permission is denied
- Converts address to latitude/longitude using OpenStreetMap (Nominatim)
- Displays the location on a Leaflet map
- Expands address into:
  - Street
  - City
  - State
- Uses a simple in-memory cache to avoid duplicate address lookups

---

### 2️⃣ Live Delivery Agent Tracking (`/tracking`)
Features:
- Fetches live agent location from backend
- Polls backend every 2 seconds
- Updates marker position in near real-time on the map
- Shows loading state until first location update

---

## 🌍 Environment Variables

Create a `.env.local` file in the `frontend` folder:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
