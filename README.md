# Clinical Recovery Portal

A browser-based in-room recovery platform for post-operative patients. Delivers guided physiotherapy programs via hospital TV systems, with a clinical admin portal for content management.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Apps                          │
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────────┐  │
│  │  TV Portal   │  │ Admin Portal  │  │  Mobile QR PWA   │  │
│  │  (Next.js)   │  │  (Next.js)    │  │  (Next.js)       │  │
│  └──────┬───────┘  └──────┬────────┘  └────────┬─────────┘  │
└─────────┼─────────────────┼────────────────────┼────────────┘
          │                 │                    │
          ▼                 ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend API (Node.js + Express)                 │
└──────┬──────────────┬──────────────────┬────────────────────┘
       │              │                  │
       ▼              ▼                  ▼
┌────────────┐ ┌─────────────┐  ┌────────────────┐
│  Supabase  │ │  Supabase   │  │ Cloudflare R2  │
│ PostgreSQL │ │ Auth + RT   │  │ Video Storage  │
└────────────┘ └─────────────┘  └────────────────┘
```

## Tech Stack

| Layer              | Technology                          |
| ------------------ | ----------------------------------- |
| Frontend (TV)      | Next.js, Tailwind CSS               |
| Frontend (Admin)   | Next.js, Tailwind CSS, shadcn/ui    |
| Mobile QR Scanner  | Next.js PWA (browser camera API)    |
| Backend API        | Node.js, Express.js, TypeScript     |
| Database           | Supabase (PostgreSQL)               |
| ORM                | Prisma                              |
| Authentication     | Supabase Auth (JWT)                 |
| Realtime           | Supabase Realtime (QR linking)      |
| Video Storage      | Cloudflare R2 (S3-compatible)       |
| Video Delivery     | Cloudflare CDN (zero egress)        |
| Validation         | Zod                                 |
| Monorepo           | Turborepo + pnpm                    |

## Project Structure

```
rehab/
├── apps/
│   ├── tv-portal/              # Patient TV Portal
│   │   └── src/
│   │       ├── app/            # Pages (welcome, dashboard, programs, education)
│   │       ├── components/tv/  # TV-optimized components (QR, video player, cards)
│   │       ├── hooks/          # useSession, useRealtimeSession, useTVNavigation
│   │       └── lib/            # Supabase client
│   │
│   ├── admin-portal/           # Clinical Admin Portal
│   │   └── src/
│   │       ├── app/            # Pages (login, dashboard, programs, patients, education)
│   │       ├── components/     # UI, forms, tables, layout
│   │       ├── hooks/          # useAuth, useUpload
│   │       └── lib/            # Supabase client, API wrapper
│   │
│   └── mobile-qr/             # Mobile QR Scanner PWA
│       └── src/
│           ├── app/            # Pages (patient code entry, QR scan)
│           └── components/     # PatientCodeForm, QRScanner
│
├── packages/
│   ├── api/                    # Backend REST API
│   │   └── src/
│   │       ├── config/         # Supabase, Cloudflare R2, env
│   │       ├── middleware/     # Auth, error handler, validation
│   │       ├── routes/         # Auth, programs, exercises, education, patients, sessions, upload
│   │       ├── controllers/    # Request handlers
│   │       ├── services/       # Business logic
│   │       ├── validators/     # Zod schemas
│   │       └── utils/          # Response wrapper, QR generator, patient code generator
│   │
│   ├── db/                     # Database layer
│   │   └── prisma/
│   │       ├── schema.prisma   # Full DB schema
│   │       ├── migrations/     # Auto-generated migrations
│   │       └── seed.ts         # Seed data
│   │
│   └── shared/                 # Shared across apps and API
│       └── src/
│           ├── types/          # TypeScript interfaces (program, exercise, patient, session)
│           ├── constants/      # Conditions (Hip/Knee), stages, statuses
│           └── utils/          # Shared Zod schemas
│
├── package.json                # Root workspace config
├── turbo.json                  # Turborepo pipeline
├── docker-compose.yml          # Local dev (optional)
└── .env.example                # Environment variable template
```

## User Portals

### 1. Patient TV Portal

Accessed via hospital Smart TV browser. Patients interact using TV remote.

**Session Flow:**
1. TV displays welcome screen with a unique QR code
2. Patient opens a mobile link, enters their Patient Code
3. Patient scans the QR code on TV using mobile camera
4. TV auto-refreshes to the patient's personalized dashboard (mobile no longer needed)
5. Session ends on "Exit Session" or 30-minute inactivity timeout

**Features:**
- Daily Recovery Guide based on current recovery stage
- Hip / Knee pathway selection with stage-based programs (Day 1-2, Week 1, Week 2, Discharge Prep)
- Sequential exercise video playback with tips, controls (Pause, Replay, Next)
- Education section with categorized videos (Surgery, Recovery, Do's & Don'ts, Pain Management)
- Program completion screen with replay / return options

### 2. Clinical Admin Portal

Secure web portal for physiotherapists and clinical leads.

**Features:**
- Dashboard with stats (total programs, exercises, videos)
- Program Builder — multi-step wizard (create program, add exercises, review, publish)
- Exercise management with video upload to Cloudflare R2
- Education video management with categories, draft/publish workflow
- Patient management (create records, assign programs, generate patient codes, discharge/archive)
- Supabase Auth with auto-logout on inactivity

### 3. Mobile QR Scanner (PWA)

Lightweight Progressive Web App — no install required.

- Patient enters their Patient Code
- Camera activates to scan TV QR code
- Links TV session to patient via backend API

## Database Schema

| Table                 | Purpose                                       |
| --------------------- | --------------------------------------------- |
| `admins`              | Admin users (physiotherapists, clinical leads) |
| `patients`            | Patient records with surgery type and stage    |
| `programs`            | Recovery programs (Hip/Knee, stage-based)      |
| `exercises`           | Individual exercises with video URLs           |
| `program_exercises`   | Junction table: exercises within a program     |
| `patient_programs`    | Junction table: programs assigned to patients  |
| `education_categories`| Education content categories                   |
| `education_videos`    | Education videos within categories             |
| `tv_sessions`         | Active TV sessions with QR linking state       |

## API Endpoints

| Method | Endpoint                         | Description               |
| ------ | -------------------------------- | ------------------------- |
| POST   | `/api/auth/login`                | Admin login               |
| POST   | `/api/auth/logout`               | Admin logout              |
| GET    | `/api/programs`                  | List programs             |
| POST   | `/api/programs`                  | Create program            |
| PUT    | `/api/programs/:id`              | Update program            |
| PATCH  | `/api/programs/:id/publish`      | Publish / unpublish       |
| GET    | `/api/exercises`                 | List exercises            |
| POST   | `/api/exercises`                 | Create exercise           |
| GET    | `/api/education/categories`      | List education categories |
| POST   | `/api/education/categories`      | Create category           |
| GET    | `/api/education/videos`          | List education videos     |
| POST   | `/api/education/videos`          | Upload education video    |
| GET    | `/api/patients`                  | List patients             |
| POST   | `/api/patients`                  | Create patient            |
| PATCH  | `/api/patients/:id/discharge`    | Discharge patient         |
| POST   | `/api/sessions/create`           | TV creates a session      |
| POST   | `/api/sessions/validate-code`    | Validate patient code     |
| POST   | `/api/sessions/link`             | Link QR scan to patient   |
| POST   | `/api/upload/video`              | Upload video to R2        |
| POST   | `/api/upload/thumbnail`          | Upload thumbnail to R2    |

## Implementation Phases

| Phase | Week | Focus                                                    |
| ----- | ---- | -------------------------------------------------------- |
| 1     | 1    | Monorepo setup, DB schema, Supabase + R2 config, API scaffold |
| 2     | 2    | Admin auth, dashboard, exercise management               |
| 3     | 3    | Program builder, education management, patient management|
| 4     | 4    | TV welcome + QR, mobile scanner, session linking         |
| 5     | 5    | TV pathways, video player, education section, TV nav     |
| 6     | 6    | Testing, TV browser compat, UI polish, deployment        |

## Environment Variables

```env
# Supabase
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=

# App
NODE_ENV=development
API_PORT=4000
JWT_SECRET=
SESSION_TIMEOUT_MINUTES=30
ADMIN_INACTIVITY_TIMEOUT_MINUTES=15
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Set up environment
cp .env.example .env
# Fill in Supabase and Cloudflare R2 credentials

# Run database migrations
pnpm db:migrate

# Seed database (optional)
pnpm db:seed

# Start all apps in development
pnpm dev
```

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `pnpm dev`        | Start all apps in dev mode         |
| `pnpm build`      | Build all apps for production      |
| `pnpm db:migrate` | Run Prisma migrations              |
| `pnpm db:seed`    | Seed database with sample data     |
| `pnpm db:studio`  | Open Prisma Studio (DB browser)    |
| `pnpm lint`       | Lint all packages                  |
| `pnpm test`       | Run all tests                      |
