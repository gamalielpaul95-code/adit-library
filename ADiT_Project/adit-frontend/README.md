# ADiT — Adventist Digital Library Tanzania (Frontend)

Mfumo wa Frontend wa ADiT, uliojengwa kwa Next.js 16 + React 19 + Tailwind CSS v4,
ukifuata Hati ya Mahitaji ya Mfumo (SRD) ya ADiT.

## Jinsi ya Kuendesha

```bash
npm install
npm run dev
```

Fungua http://localhost:3000 kwenye kivinjari chako.

## Kurasa Zilizopo

- `/` — Ukurasa wa Mwanzo (Hero, Search, Categories, Featured Documents)
- `/login` — Kuingia (Email + Google OAuth UI)
- `/register` — Kujisajili (Email + Google OAuth UI)
- `/library` — Kuvinjari/Kutafuta Nyaraka (na vichungi vya kundi/lugha)
- `/library/[id]` — Ukurasa wa Hati (PDF Viewer mockup, Download, Favorite)
- `/categories` — Makundi Yote
- `/dashboard` — Dashibodi ya Mtumiaji (Vipendwa, Historia ya Upakuaji)
- `/about` — Kuhusu ADiT

## Muundo wa Design

- **Rangi**: Ink Navy (#16213F), Parchment (#F6F1E4), Antique Gold (#A87C25), Archive Teal (#2F5D55)
- **Fonti**: Lora (serif - vichwa), Inter (sans - maandishi), JetBrains Mono (catalog numbers)
- **Signature element**: "Catalog Card" — kadi za hati zinazofanana na kadi za maktaba za kizamani (library catalog cards) zenye namba za ADiT-XXXX

## Hatua Zifuatazo (Backend)

Data zote kwa sasa ni mock data (`src/lib/data.ts`). Hatua inayofuata ni kuunganisha:
- Backend API (Laravel/NestJS)
- Database (MySQL/SQLite)
- Real Authentication (Email + Google OAuth)
- PDF.js kwa real PDF viewing
- File storage (AWS S3/Firebase)

Tazama Hati ya SRD kwa maelezo kamili.

## Admin/Librarian Panel (Mpya)

- `/admin` — Paneli ya usimamizi (inalindwa kwa role: admin/librarian)
  - **Muhtasari** (admin pekee) — ripoti za watumiaji, nyaraka, upakuaji, chati ya siku 14
  - **Nyaraka** — jedwali kamili la CRUD: ongeza, hariri, futa nyaraka moja kwa moja
    kwenye database ya backend (modal form yenye fields zote za metadata kutoka SRD)

Ingia kama admin (admin@adit.tz / Admin@123) kuona "Paneli ya Admin" kwenye dashibodi yako.

## Upload ya PDF (Mpya)

Kwenye `/admin` &rarr; tab ya Nyaraka &rarr; Ongeza/Hariri Hati:
1. Jaza taarifa za hati kisha bonyeza "Hifadhi"
2. Sehemu ya "Faili za Hati" itafunguka — pakia PDF halisi na/au picha ya jalada
3. Ukurasa wa hati (`/library/[id]`) utaonyesha PDF halisi kwenye kivinjari
   (badala ya mockup) na kitufe cha "Pakua PDF" kitafungua faili halisi.
