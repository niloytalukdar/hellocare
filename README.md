# HelloCare

**Care Today. Healthier Tomorrow.**  
*জরুরি সময়ে, পাশে আছি।*

A Bangla-first coordination platform for urgent blood requests in Bangladesh. HelloCare structures emergency requests in Bangla or English, builds a transparent donor shortlist with clear reason tags, coordinates staged outreach (**Smart Relay**), tracks every step, and provides fallback options so no urgent request hits a dead end.

> **Disclaimer:** HelloCare coordinates urgent requests. It does not diagnose, prescribe, certify donor eligibility, or guarantee blood. Final decisions rest with qualified doctors and hospital or blood-bank staff.

---

## UN SDG Alignment

- **SDG 3 — Good Health and Well-Being (Target 3.8)**: Supporting timely access to essential healthcare coordination across urban and rural Bangladesh through Bangla-first accessibility.

---

## Feature Status (Frontend Prototype)

| Feature | Status | Notes |
| --- | --- | --- |
| Bilingual UI (`EN \| বাংলা`) | Implemented | Full typed dictionaries in `lib/i18n/en.ts` & `bn.ts` |
| Light & Dark Glass Theme | Implemented | Light default (`next-themes`), user-toggled dark mode |
| Bangla/English Request Parser | Simulated | Local rule-based parser in `lib/simulated-parser.ts` |
| Transparent Donor Matching | Simulated | Reason tags only — no percentage match scores |
| Smart Relay Staged Outreach | Simulated | Batch 1 (nearby) → Batch 2 (wider) → Batch 3 (banks) |
| Blood Bank Directory & Map | Simulated | Leaflet + OpenStreetMap (`© OpenStreetMap contributors`) |
| 6 Role-Based Dashboards | Implemented (Demo) | `localStorage` demo session; no backend/OTP/SMS |
| Live Hospital EHR & Payments | Planned | Future roadmap items |

---

## Role Matrix

| Role | Route | Primary Capabilities |
| --- | --- | --- |
| **Patient / Family** | `/dashboard/patient` | Create & track requests, view donor shortlist, Smart Relay, fallback & blood bank map |
| **Donor** | `/dashboard/donor` | Self-declared availability toggle, respond to nearby requests (masked contacts) |
| **CHW** | `/dashboard/chw` | Manage assigned cases, create assisted requests, escalate to organisations |
| **Hospital / Blood Bank** | `/dashboard/hospital` | Manage incoming requests, update 8-group blood stock, demo bed counts |
| **NGO / CSR** | `/dashboard/ngo` | View aggregate-only analytics & run simulated blood drive campaigns |
| **Platform Admin** | `/dashboard/admin` | Overview charts, organisation verification queue, reports & audit log |

---

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion**: Tailwind CSS v4, Framer Motion, Lucide Icons
- **Forms & Validation**: React Hook Form, Zod
- **3D & Maps**: React Three Fiber (`@react-three/fiber`, `@react-three/drei`), Leaflet (`react-leaflet`) + OpenStreetMap
- **Charts & Theming**: Recharts, `next-themes`, `next/font` (`Inter`, `Noto Sans Bengali`)

---

## Deployment (Vercel)

```bash
npm install
npm run build
npx vercel
```

Or connect your GitHub repository directly to [Vercel](https://vercel.com) for automatic deployments.

---

## Demo Controls

- **Language**: Click `EN | বাংলা` in the navbar or dashboard top bar.
- **Theme**: Click the Sun/Moon toggle in the navbar or dashboard top bar (light mode is default on first visit).
- **Demo Sign-In & Role Switching**: Visit `/login` (any valid email + 6+ character password) or `/role` to switch between all 6 roles. No real authentication, OTP, or SMS is used.
- **Custom Logo**: Place `hellocare-logo.png`, `hellocare-logo-dark.png`, and `hellocare-mark.png` in `/public/brand/`. `<BrandLogo />` switches automatically with no code changes.
