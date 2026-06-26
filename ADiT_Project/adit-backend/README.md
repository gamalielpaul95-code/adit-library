# ADiT — Backend API (NestJS + SQLite)

Backend API kamili ya Adventist Digital Library Tanzania, ikifuata Hati ya SRD.

## Teknolojia
- **Framework**: NestJS (Node.js)
- **Database**: SQLite (kwa kutumia `node:sqlite` ya ndani ya Node.js 22+ — hakuna native build inayohitajika)
- **Auth**: JWT (Email/Password) + Google OAuth endpoint (tayari kwa kuunganishwa na Google Sign-In ya frontend)
- **Validation**: class-validator

## Jinsi ya Kuendesha

```bash
npm install
npm run start:dev
```

Server itaanza kwenye **http://localhost:4000/api**

Database (`data/adit.sqlite`) itaundwa kiotomatiki na ku-seed:
- Roles: admin, registered_user, librarian, guest
- Makundi 13 kutoka SRD
- Nyaraka 6 za mfano
- Akaunti ya Admin: `admin@adit.tz` / `Admin@123`

## Muundo wa Endpoints (kulingana na SRD)

### FR-01 Authentication
| Method | Endpoint | Maelezo |
|---|---|---|
| POST | `/api/auth/register` | Jisajili kwa email |
| POST | `/api/auth/login` | Ingia kwa email |
| POST | `/api/auth/google` | Ingia/Jisajili kwa Google |

### FR-02 User Profile
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/users/me` | JWT |
| PUT | `/api/users/me` | JWT |

### FR-03/FR-04 Documents & Categories
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/documents?q=&category=&language=&author=&page=&limit=` | Public |
| GET | `/api/documents/:id` | Public |
| POST | `/api/documents` | Librarian/Admin |
| PUT | `/api/documents/:id` | Librarian/Admin |
| DELETE | `/api/documents/:id` | Librarian/Admin |
| GET | `/api/categories` | Public |

### FR-07 Downloads
| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/documents/:id/download` | JWT (huongeza counter + history) |
| GET | `/api/downloads/history` | JWT |

### FR-08 Favorites
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/favorites` | JWT |
| POST | `/api/favorites/:documentId` | JWT |
| DELETE | `/api/favorites/:documentId` | JWT |

### FR-09 Reports (Admin)
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/reports/overview` | Admin only |

## Database Schema

Majedwali yote 9 kutoka SRD yameundwa: `users`, `roles`, `categories`, `documents`,
`downloads`, `favorites`, `notifications`, `activity_logs`, `settings`.
Tazama `src/database/database.service.ts`.

## Role-Based Access Control

- **Guest** — anaweza kuona/kutafuta nyaraka tu (hahitaji token)
- **Registered User** — download, favorites, profile
- **Librarian** — yote ya Registered User + kuongeza/kuhariri/kufuta nyaraka
- **Admin** — yote + ripoti za mfumo (`/api/reports/overview`)

## Kumbuka kwa Production

1. Badilisha `JWT_SECRET` katika `.env`
2. Endpoint ya `/api/auth/google` kwa sasa inaamini data kutoka kwa client — kwa
   production, thibitisha `idToken` server-side kwa `google-auth-library` dhidi ya
   funguo za umma za Google kabla ya kuamini barua pepe/jina.
3. Hamisha kutoka SQLite kwenda MySQL kwa uzalishaji mkubwa (kama ilivyoainishwa
   kwenye SRD) — muundo wa jedwali tayari umepangiliwa kufanana.
4. Ongeza upload ya faili halisi za PDF kwenda AWS S3/Firebase (sasa ni metadata tu).

## Upload ya Faili (Mpya)

| Method | Endpoint | Auth | Maelezo |
|---|---|---|---|
| POST | `/api/documents/:id/upload` | Librarian/Admin | Pakia faili la PDF (hadi 50MB, PDF pekee) |
| POST | `/api/documents/:id/cover` | Librarian/Admin | Pakia picha ya jalada (hadi 5MB) |

Faili zinahifadhiwa kwenye `uploads/documents/` na `uploads/covers/`, na zinafikika
moja kwa moja kupitia `http://localhost:4000/uploads/...` (static serving).
