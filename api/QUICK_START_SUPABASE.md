# Quick Start: Supabase Setup (5 Minutes)

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) → Sign up/Login
2. Click **"New Project"**
3. Fill in project details → **Create new project**
4. Wait 2-3 minutes for provisioning

## 2. Get Credentials

In Supabase Dashboard → **Settings** → **API**:

- Copy **Project URL** → `SUPABASE_URL`
- Copy **anon/public key** → `SUPABASE_ANON_KEY`

## 3. Set Up Database

In Supabase Dashboard → **SQL Editor**:

1. Click **"New query"**
2. Copy/paste contents of `supabase/migrations/001_initial_schema.sql`
3. Click **"Run"** (Cmd/Ctrl + Enter)
4. (Optional) Run `supabase/migrations/002_seed_data.sql` for sample data

## 4. Configure Environment

Create `.env` file in `backend/` directory:

```env
PORT=3000
API_BASE_URL=http://localhost:3000
NODE_ENV=development
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

Replace with your actual values from Step 2.

## 5. Install & Run

```bash
cd backend
npm install
npm run dev
```

## 6. Test

Visit:

- API: http://localhost:3000
- Docs: http://localhost:3000/api-docs
- Test: `curl http://localhost:3000/api/courses`

## ✅ Done!

Your API is now connected to Supabase. See `SUPABASE_DEPLOYMENT.md` for production deployment options.
