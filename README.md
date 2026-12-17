# TurfFill — Innovation Pitch Landing Page

> **Book indoor turfs by chat. Auto-fill empty seats nearby.**

**TurfFill** is a single-page innovation pitch website built for **Innovation & Entrepreneurship (Assignment 1 of 3)**. It presents a local indoor turf booking and last-minute player fill network designed around Pakistan's cash-first turf culture.

---

## Product Idea

Across local indoor futsal and box cricket turfs, roughly **1 in 4 booked matches collapse in the final two hours** when a teammate drops out last minute. Meanwhile, solo players nearby have no way to discover open seats minutes away.

TurfFill solves this with a two-role architecture (**Player** and **Turf Owner**) and an owner-created **Space** for every booked slot:

1. **Discover & Book via Chat:** Players browse nearby indoor turfs and message the **Turf Owner** directly inside the app to confirm a time slot.
2. **Optional Advance Direct to Owner:** If the turf requires a small advance deposit, the player sends it directly to the owner's saved account (JazzCash / EasyPaisa / Bank).
3. **Owner Opens a Live Space:** Once confirmed, the Turf Owner creates a **Space** for that time slot and generates a shareable **Space Link** so the original squad can join for **PKR 0 online**.
4. **Automatic 5 / 10 / 15 km Dropout Alerts:** If any player leaves the Space before kickoff, TurfFill automatically alerts nearby players within a configurable **5 km, 10 km, or 15 km** radius.
5. **Instant Seat Claim:** A nearby player claims the open spot by paying **PKR 100 online directly to TurfFill**, then arrives and pays their normal equal match share physically at the turf.

---

## Payment & Revenue Model

TurfFill keeps match fees frictionless and cash-first while collecting platform revenue automatically:

| Party | Online Payment | Physical Cash at Turf |
| :--- | :--- | :--- |
| **Original Squad Players** | **PKR 0** (optional booking advance goes directly to Turf Owner's account) | Equal match share (e.g., PKR 600 for a 10-player PKR 6,000 slot) |
| **Nearby Fill-In Player (Stranger)** | **PKR 100 online directly to TurfFill app** to claim the empty seat | Equal match share (e.g., PKR 600) paid physically at the turf |
| **Turf Owner** | Keeps **100%** of the slot fee (never collects or remits the PKR 100 fill fee) | Collects full slot balance on-site |

### How TurfFill Earns Money
1. **PKR 100 per filled empty seat** — paid online directly to the TurfFill app by the nearby player claiming an open spot.
2. **PKR 3,500 / month per partner turf** — flat monthly subscription for turf listing, direct booking chat, and Space management tools.

---

## Innovation & Entrepreneurship Frameworks Covered

- **Hero Section:** Startup name, one-line promise, clear two-role breakdown (`Player` & `Turf Owner`), and primary call-to-action.
- **Interactive Prototype:** Live simulation of both **Turf Owner Chat** (with owner's saved advance account) and **Live Space & Nearby Alert** (`5 / 10 / 15 km` radius selector, teammate dropout, and instant nearby fill).
- **Why? What? How? Discovery Questions:** Three founding questions explaining the local coordination problem, the Space mechanism, and cash-first adoption.
- **3-I Model (Idea, Implementation, Impact):** Includes a concrete measurable target — **78% reduction in last-minute match cancellations within 90 days** across pilot indoor turfs.
- **Four Innovation Types Selector:** Tabbed comparison of *Incremental*, *Radical*, *Disruptive*, and *Architectural* innovation, classifying TurfFill under **Architectural Innovation** (re-wiring existing chat, share links, and GPS proximity alerts into a new Space-fill loop).
- **Founding Team Profile:** Declares the founding team as **Entrepreneurs** (contrasted against *Intrapreneurs* and *Managers*) and explains why.
- **Revenue Flow Diagram & Calculator:** Step-by-step cash-vs-online flow diagram and interactive two-slider monthly/annual revenue calculator.
- **Validated Waitlist Form:** Client-side validated waitlist for **Players** and **Turf Owners** (persisted locally in `localStorage` with zero backend required).

---

## Founding Team / Developers

Built by five student co-founders acting as **Entrepreneurs**:

| Name | Focus Area |
| :--- | :--- |
| **Rana Kabeer** | Product Vision & Space Architecture |
| **Rehan Khalid** | Turf Owner Partnerships & Operations |
| **Naseeb Ullah** | Frontend & Mobile Experience |
| **Talal Haider** | Growth & Nearby Alerts |
| **Sami Ullah** | Backend Systems & Verification |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Build Tool:** Vite 8
- **Architecture:** Strictly client-side single-page application (no backend required; waitlist entries persist in browser `localStorage`)
- **Testing:** Pure business-logic unit tests using Node's built-in `node:test` runner via `tsx`

---

## Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:3000)
npm run dev

# 3. Run unit tests for Space, radius, revenue, and waitlist logic
npx tsx --test src/utils/turfLogic.test.ts

# 4. Type-check and build for production
npm run lint
npm run build
```
