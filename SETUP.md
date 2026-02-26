# Clinical Recovery Portal — Setup Guide

Complete setup instructions for Supabase, Cloudflare R2 (optional), and local development.

---

## 1. Supabase Setup

### 1.1 Create Project

1. Go to https://supabase.com and sign in
2. Click **New Project**
3. Fill in:
   - **Name**: `rehab-portal`
   - **Database Password**: choose a strong password (save it)
   - **Region**: pick closest to your users
4. Wait for project to be created (~2 minutes)

### 1.2 Get Credentials

All credentials are found in **Settings** (gear icon in left sidebar).

| Variable | Where to Find |
|---|---|
| `SUPABASE_URL` | Settings → API → **Project URL** |
| `SUPABASE_ANON_KEY` | Settings → API → **anon public** key |
| `SUPABASE_SERVICE_ROLE_KEY` | Settings → API → **service_role** key (click Reveal) |
| `DATABASE_URL` | Click **Connect** button (top bar) → Connection String tab → URI → Method: **Transaction pooler** |
| `DIRECT_URL` | Same as above but Method: **Session pooler** |

### 1.3 Connection String Format

Transaction pooler (port 6543) — used for app runtime:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-[N]-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true
```

Session pooler (port 5432) — used for migrations:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-[N]-[REGION].pooler.supabase.com:5432/postgres
```

**Important**: If your password contains special characters (`?`, `@`, `#`, etc.), URL-encode them:
| Character | Encoded |
|---|---|
| `?` | `%3F` |
| `@` | `%40` |
| `#` | `%23` |
| `!` | `%21` |

### 1.4 Enable Realtime (Required for QR Session Linking)

1. Go to **Database → Tables** in Supabase dashboard
2. Click on `tv_sessions` table
3. Toggle **Enable Realtime** at the top of the page

This allows the TV portal to receive real-time updates when a patient scans the QR code.

### 1.5 Storage Buckets (Auto-Created)

Run this command to automatically create storage buckets:
```bash
npx tsx scripts/setup-storage.ts
```

This creates two public buckets:
- `videos` — exercise and education videos (max 50MB per file)
- `thumbnails` — thumbnail images (max 5MB per file)

**To create manually:**
1. Go to **Storage** in Supabase dashboard
2. Click **New bucket**
3. Create `videos` bucket → check **Public bucket**
4. Create `thumbnails` bucket → check **Public bucket**

---

## 2. Cloudflare R2 Setup (Optional — Future Migration)

R2 is not required for the current setup. Supabase Storage is used instead. If you want to migrate to R2 later (for larger video storage or zero-egress CDN), follow these steps:

### 2.1 Create Account

1. Go to https://dash.cloudflare.com and sign up
2. **Note**: R2 requires a credit card on file even for the free tier

### 2.2 Create Bucket

1. Go to **R2 Object Storage** in the sidebar
2. Click **Create bucket**
3. Name: `rehab-media`

### 2.3 Create API Token

1. Go to **R2 → Manage R2 API Tokens**
2. Click **Create API Token**
3. Permissions: **Object Read & Write**
4. Specify bucket: `rehab-media`
5. Copy **Access Key ID** and **Secret Access Key** (shown once only)

### 2.4 Enable Public Access

1. Go to your bucket → **Settings**
2. Under **Public access**, click **Allow Access**
3. Copy the public URL (e.g., `https://pub-xxx.r2.dev`)

### 2.5 R2 Environment Variables

```env
R2_ACCOUNT_ID=your-account-id
R2_ACCESS_KEY_ID=your-access-key
R2_SECRET_ACCESS_KEY=your-secret-key
R2_BUCKET_NAME=rehab-media
R2_PUBLIC_URL=https://pub-xxx.r2.dev
```

### 2.6 R2 Free Tier Limits

| Resource | Free Allowance |
|---|---|
| Storage | 10 GB/month |
| Class A operations (write) | 1M/month |
| Class B operations (read) | 10M/month |
| Egress (bandwidth) | Unlimited (free) |

---

## 3. Environment Variables

### 3.1 Create `.env` File

```bash
cp .env.example .env
```

### 3.2 Full `.env` Template

```env
# === Supabase ===
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJI...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJI...

# Transaction pooler (app runtime — port 6543)
DATABASE_URL=postgresql://postgres.YOUR-REF:YOUR-PASSWORD@aws-N-REGION.pooler.supabase.com:6543/postgres?pgbouncer=true
# Session pooler (migrations — port 5432)
DIRECT_URL=postgresql://postgres.YOUR-REF:YOUR-PASSWORD@aws-N-REGION.pooler.supabase.com:5432/postgres

# === Frontend Public Keys ===
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJI...
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_MOBILE_URL=http://localhost:3002

# === Storage ===
STORAGE_BUCKET_VIDEOS=videos
STORAGE_BUCKET_THUMBNAILS=thumbnails

# === App Config ===
NODE_ENV=development
API_PORT=4000
JWT_SECRET=your-random-string-min-32-characters
SESSION_TIMEOUT_MINUTES=30
ADMIN_INACTIVITY_TIMEOUT_MINUTES=15
```

---

## 4. Database Commands

### 4.1 Push Schema to Database

```bash
cd packages/db
cp ../../.env .env
npx prisma db push
```

### 4.2 Generate Prisma Client

```bash
cd packages/db
npx prisma generate
```

### 4.3 Seed Database (Sample Data)

```bash
cd packages/db
npx tsx prisma/seed.ts
```

This creates:
- 1 admin user record (`admin@rehab.com`)
- 3 hip exercises + 3 knee exercises
- 1 hip recovery program + 1 knee recovery program
- 4 education categories
- 1 sample patient (`PAT-001`)

### 4.4 Open Database Browser

```bash
cd packages/db
npx prisma studio
```

Opens at http://localhost:5555

### 4.5 Reset Database (Destructive)

```bash
cd packages/db
npx prisma db push --force-reset
npx tsx prisma/seed.ts
```

---

## 5. Admin User Setup

### 5.1 Create Admin in Supabase Auth

```bash
npx tsx scripts/create-admin.ts
```

Default credentials:
- **Email**: `admin@rehab.com`
- **Password**: `Admin@123`

### 5.2 Create Admin Manually (Supabase Dashboard)

1. Go to **Authentication → Users** in Supabase dashboard
2. Click **Add user → Create new user**
3. Enter email and password
4. Check **Auto Confirm User**
5. Then add the same email to the `admins` table in the database

---

## 6. Run the Application

### 6.1 Install Dependencies

```bash
pnpm install
```

### 6.2 Start All Apps (Turborepo)

```bash
pnpm dev
```

### 6.3 Start Apps Individually

```bash
# Terminal 1 — Backend API
cd packages/api && npx tsx watch src/index.ts

# Terminal 2 — Admin Portal
cd apps/admin-portal && pnpm dev

# Terminal 3 — TV Portal
cd apps/tv-portal && pnpm dev

# Terminal 4 — Mobile QR Scanner
cd apps/mobile-qr && pnpm dev
```

### 6.4 App URLs

| App | URL | Purpose |
|---|---|---|
| API Server | http://localhost:4000 | Backend REST API |
| API Health Check | http://localhost:4000/health | API status |
| Admin Portal | http://localhost:3001 | Staff management portal |
| TV Portal | http://localhost:3000 | Patient TV interface |
| Mobile QR Scanner | http://localhost:3002 | QR code scanner PWA |

---

## 7. API Testing (curl)

### Health Check
```bash
curl http://localhost:4000/health
```

### Login
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@rehab.com","password":"Admin@123"}'
```

### Dashboard Stats (Authenticated)
```bash
TOKEN="your-jwt-token-from-login"
curl http://localhost:4000/api/dashboard/stats \
  -H "Authorization: Bearer $TOKEN"
```

### List Programs
```bash
curl http://localhost:4000/api/programs
```

### List Exercises
```bash
curl http://localhost:4000/api/exercises
```

### Create TV Session
```bash
curl -X POST http://localhost:4000/api/sessions/create
```

### Validate Patient Code
```bash
curl -X POST http://localhost:4000/api/sessions/validate-code \
  -H "Content-Type: application/json" \
  -d '{"patientCode":"PAT-001"}'
```

---

## 8. Project Scripts Reference

| Command | Description |
|---|---|
| `pnpm install` | Install all dependencies |
| `pnpm dev` | Start all apps in dev mode |
| `pnpm build` | Build all apps for production |
| `pnpm lint` | Lint all packages |
| `npx tsx scripts/setup-storage.ts` | Create Supabase storage buckets |
| `npx tsx scripts/create-admin.ts` | Create admin user in Supabase Auth |
| `cd packages/db && npx prisma db push` | Push schema to database |
| `cd packages/db && npx prisma generate` | Generate Prisma client |
| `cd packages/db && npx tsx prisma/seed.ts` | Seed sample data |
| `cd packages/db && npx prisma studio` | Open database browser |

---

## 9. Troubleshooting

### "Can't reach database server"
- Your machine may not support IPv6. Use **Session pooler** (port 5432) connection string from Supabase Connect dialog.
- Check if your password has special characters — URL-encode them.

### "EADDRINUSE: address already in use"
- Port is already occupied. Kill the process:
```bash
npx kill-port 4000   # for API
npx kill-port 3000   # for TV portal
npx kill-port 3001   # for Admin portal
npx kill-port 3002   # for Mobile QR
```

### "Environment variable not found: DATABASE_URL"
- Prisma needs `.env` in the `packages/db` directory:
```bash
cp .env packages/db/.env
```

### "Invalid login credentials"
- Make sure admin user exists in both Supabase Auth AND the `admins` table in the database.
- Run `npx tsx scripts/create-admin.ts` and `cd packages/db && npx tsx prisma/seed.ts`.

### Supabase Realtime not working (QR scan doesn't update TV)
- Go to Supabase dashboard → Database → Tables → `tv_sessions` → Enable Realtime toggle.
