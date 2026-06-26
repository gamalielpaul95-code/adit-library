# 🏛️ ADiT — Adventist Digital Library Tanzania v1.0

> **Navy Blue · Blue · White · Gold RGB** — Design ya kiwango cha kimataifa  
> Built by Gamaliel Paul (VisionRaj) · SDA Church Tanzania

---

## ⚡ Kuendesha Ndani ya Kompyuta Yako (Local)

```bash
# Terminal 1 — Backend
cd adit-backend && npm install && npm run start:dev
# ✓ http://localhost:4000/api

# Terminal 2 — Frontend
cd adit-frontend && npm install
npm run build && npm run start
# ✓ http://localhost:3000
```
**Admin:** `admin@adit.tz` / `Admin@123`

---

## 🚀 Deployment ya Bure — GitHub + Netlify + Railway

| Sehemu | Huduma | Gharama | Faili Iliyopo |
|--------|--------|---------|---------------|
| Frontend (Next.js) | [Netlify](https://netlify.com) | **BURE** | `netlify.toml` |
| Backend (NestJS) | [Railway](https://railway.app) | **BURE** ($5/mwezi credit) | `railway.toml` |
| Msimbo (Source) | [GitHub](https://github.com) | **BURE** | — |

### Hatua Fupi (dakika 30-45):

1. **GitHub** — `git init && git push` → github.com
2. **Railway** → Deploy from GitHub → root: `adit-backend` → Weka Variables za .env.example
3. **Netlify** → Import GitHub → root: `adit-frontend` → Weka `NEXT_PUBLIC_API_URL` = Railway URL
4. **Done!** — Tovuti yako inaonekana duniani kote

> 📖 **Angalia: `ADiT_Mwongozo_GitHub_Netlify.pdf`** — Mwongozo kamili wa hatua kwa hatua

---

## 📁 Faili Muhimu za Deployment

```
adit-frontend/
├── netlify.toml          ← Usanidi wa Netlify
├── next.config.ts        ← Next.js standalone output
├── .env.production       ← Badilisha NEXT_PUBLIC_API_URL
└── public/_redirects     ← API proxy rules

adit-backend/
├── railway.toml          ← Usanidi wa Railway
└── .env.example          ← Nakili hizi kwenye Railway Variables
```

### Badilisha Baada ya Railway Kukupa URL:

**1. `adit-frontend/netlify.toml`** (mstari wa redirects):
```
from = "/api/*"
to   = "https://YOUR_RAILWAY_URL.up.railway.app/api/:splat"
```

**2. `adit-frontend/.env.production`**:
```
NEXT_PUBLIC_API_URL=https://YOUR_RAILWAY_URL.up.railway.app/api
```

**3. `adit-frontend/public/_redirects`** (mstari wa kwanza):
```
/api/*  https://YOUR_RAILWAY_URL.up.railway.app/api/:splat  200
```

---

## 🗂️ Kurasa Zote (12) & API (24 endpoints)

| URL | Maelezo |
|-----|---------|
| `/` | Landing — Hero + Logo + Gamaliel Banner + Categories + Docs |
| `/library` | Maktaba — Search + Filter |
| `/library/[id]` | Hati — PDF Viewer + Download + Favorite |
| `/login` / `/register` | Auth pages |
| `/forgot-password` / `/reset-password` | Password Reset |
| `/dashboard` | Dashibodi ya mtumiaji |
| `/categories` | Makundi 13 |
| `/about` | Kuhusu ADiT |
| `/admin` | Admin Panel — Muhtasari · Nyaraka · Watumiaji · Matangazo |

---

## ✅ Vipengele Kamili (20/20)

| # | Kipengele | Status |
|---|-----------|--------|
| 1 | Design PRO (Navy/Blue/Gold RGB + Glassmorphism) | ✅ |
| 2 | Splash Screen Animated | ✅ |
| 3 | Logo Halisi ya ADiT | ✅ |
| 4 | Banner ya Gamaliel (Hero section) | ✅ |
| 5 | Frontend — kurasa 12 | ✅ |
| 6 | Backend API — endpoints 24 | ✅ |
| 7 | Authentication (Email + JWT) | ✅ |
| 8 | Password Reset (token-based) | ✅ |
| 9 | Role-Based Access Control (Admin/Librarian/User/Guest) | ✅ |
| 10 | Document CRUD + Metadata kamili | ✅ |
| 11 | PDF Upload (50MB) + Cover Image (5MB) | ✅ |
| 12 | PDF Viewer (iframe halisi) | ✅ |
| 13 | Search & Filter (kundi/lugha/mwandishi) | ✅ |
| 14 | Favorites & Download History | ✅ |
| 15 | Notifications / Matangazo (FR-10) | ✅ |
| 16 | User Management (Admin) + Role Changes | ✅ |
| 17 | Reports & Charts (Downloads per day) | ✅ |
| 18 | Docker + Nginx (VPS deployment) | ✅ |
| 19 | Netlify + Railway config files | ✅ |
| 20 | SRD Document (kurasa 10, kitaalamu) | ✅ |

---

*Gamaliel Paul (VisionRaj) · Balili SDA Church, Bunda, Mara · Juni 2026*  
*Maarifa · Imani · Huduma — Seventh-day Adventist Church Tanzania*
