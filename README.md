# Pragati Nursing School — Official Website & Enquiries Platform

**Institution:** Pragati Nursing School  
**Courses:** A.N.M. (2 Years) / G.N.M. (3 Years) · Eligibility: 12th Pass  
**Institute Code:** `0733`  
**Address:** Kranti Nagar, Patoda, Tal. Patoda, Dist. Beed, Maharashtra  
**Helpline:** `8856084808`

---

## Architecture

- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lucide Icons
- **Backend:** Node.js + Express (`server/index.mjs`) with built-in SQLite (`node:sqlite` -> `data/pragati.db`)
- **PDF Generation:** `scripts/generate-pdfs.mjs` builds real downloadable PDF documents in `public/downloads/`
- **Staff Content Portal:** `/admin` allows editing Vision/Mission/About statements, publishing/deleting notices, managing faculty entries, and tracking admission enquiries.

---

## Configuration (`.env`)

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description |
| :--- | :--- |
| `PORT` | Backend/production server port (default `3001`) |
| `ADMIN_PASSCODE` | Passcode for `/admin` portal (default `pragati0733` for local dev — change in production) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ADMISSION_NOTIFY_EMAIL` | Optional SMTP credentials for email alerts on new enquiries (all enquiries are always persisted to SQLite regardless) |
| `NOTICE_FEED_URLS` | Optional comma-separated official RSS/Atom/JSON feed URLs for automatic nursing notice board aggregation |
| `NOTICE_CACHE_MINUTES` | Cache duration for external feed polling (default `30` minutes) |

---

## Scripts

- `npm run dev` — Runs Express API (`:3001`) + Vite Dev Server (`:5173`) concurrently
- `npm run generate:pdfs` — Rebuilds downloadable PDFs in `public/downloads/`
- `npm run build` — Type-checks (`tsc -b`) and builds production bundle (`dist/`)
- `npm start` — Runs production Express server serving both `/api/*` and `dist/`
- `npm run test:api` — Runs backend API, SQLite persistence, and RSS feed parser tests
