# Supabase Deployment Guide for Golfamore API

This guide will walk you through deploying the Golfamore API with Supabase as the database backend.

## Prerequisites

- Node.js 16+ installed
- A Supabase account (free tier available at [supabase.com](https://supabase.com))
- Git (optional, for version control)

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - **Name**: `golfamore-api` (or your preferred name)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is sufficient to start
4. Click "Create new project"
5. Wait 2-3 minutes for the project to be provisioned

## Step 2: Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

These will be your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.

## Step 3: Set Up Database Schema

### Option A: Using Supabase SQL Editor (Recommended)

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
4. Click "Run" (or press Cmd/Ctrl + Enter)
5. Wait for the migration to complete
6. (Optional) Run `supabase/migrations/002_seed_data.sql` to add sample data

### Option B: Using Supabase CLI (Advanced)

If you have Supabase CLI installed:

```bash
# Install Supabase CLI (if not installed)
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

## Step 4: Configure Environment Variables

1. In your project root (`backend/` directory), create a `.env` file:

```env
# Server Configuration
PORT=3000
API_BASE_URL=http://localhost:3000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

2. Replace `your-project-id` and `your-anon-key-here` with your actual values from Step 2

## Step 5: Install Dependencies

```bash
cd backend
npm install
```

This will install all dependencies including `@supabase/supabase-js`.

## Step 6: Test Locally

```bash
# Start the development server
npm run dev
```

Visit:

- API: http://localhost:3000
- API Docs: http://localhost:3000/api-docs
- Health Check: http://localhost:3000/health

Test an endpoint:

```bash
curl http://localhost:3000/api/courses
```

You should see data from your Supabase database (or sample data if migrations haven't run).

## Step 7: Deploy to Production

### Option A: Deploy API to Supabase Edge Functions (Recommended)

Supabase Edge Functions run on Deno and are perfect for serverless APIs.

1. Install Supabase CLI:

```bash
npm install -g supabase
```

2. Initialize Supabase in your project:

```bash
supabase init
```

3. Create an Edge Function:

```bash
supabase functions new golfamore-api
```

4. Copy your Express app logic to the Edge Function (requires adaptation for Deno)

### Option B: Deploy to Vercel (Easiest)

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. In your `backend/` directory:

```bash
vercel
```

3. Follow the prompts and add your environment variables when asked

4. Your API will be deployed at `https://your-project.vercel.app`

### Option C: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your repository
4. Add environment variables in Railway dashboard
5. Railway will auto-deploy

### Option D: Deploy to Render

#### Method 1: Using render.yaml (Recommended)

1. A `render.yaml` file is already created in the project root
2. Go to [render.com](https://render.com)
3. Click "New" → "Blueprint"
4. Connect your GitHub repository
5. Render will automatically detect `render.yaml` and configure the service
6. Add environment variables in the Render dashboard:
   - `API_BASE_URL`: Your Render service URL (e.g., `https://golfamore-api.onrender.com`)
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_ANON_KEY`: Your Supabase anon key
7. Click "Apply" to deploy

#### Method 2: Manual Configuration

1. Go to [render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your repository
4. Configure:
   - **Root Directory**: `backend` (IMPORTANT!)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
   - **Node Version**: 18 or higher
5. Add environment variables:
   - `NODE_ENV`: `production`
   - `PORT`: `10000` (Render sets this automatically, but you can specify)
   - `API_BASE_URL`: Your Render service URL
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_ANON_KEY`: Your Supabase anon key
6. Click "Create Web Service" to deploy

## Step 8: Update Environment Variables for Production

After deployment, update your production environment variables:

```env
PORT=3000
API_BASE_URL=https://your-api-domain.com
NODE_ENV=production
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 9: Verify Deployment

1. Test your production API:

```bash
curl https://your-api-domain.com/health
curl https://your-api-domain.com/api/courses
```

2. Check API documentation:
   - Visit `https://your-api-domain.com/api-docs`

## Step 10: Configure Supabase for Production

### Enable Row Level Security (Already Done)

The migrations already set up RLS policies for public read access. Verify in Supabase:

- Go to **Authentication** → **Policies**
- Ensure policies are active

### Set Up Database Backups

1. In Supabase dashboard, go to **Settings** → **Database**
2. Enable **Point-in-time Recovery** (available on paid plans)
3. Or set up manual backups

### Monitor Usage

1. Go to **Settings** → **Usage**
2. Monitor:
   - API requests
   - Database size
   - Bandwidth

## Troubleshooting

### "Error: Supabase credentials not found"

- Check that `.env` file exists and has correct values
- Verify `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set
- Restart your server after changing `.env`

### "Error fetching courses: ..."

- Verify database migrations have run successfully
- Check Supabase dashboard → **Table Editor** to see if tables exist
- Verify RLS policies are set correctly

### "Connection timeout"

- Check your Supabase project is active (not paused)
- Verify network connectivity
- Check if your IP is blocked (unlikely with anon key)

### API returns sample data instead of database data

- Verify Supabase credentials in `.env`
- Check that migrations ran successfully
- Look for error messages in server logs

## Next Steps

1. **Add Real Data**: Import your actual course, offer, and review data
2. **Set Up Monitoring**: Use Supabase dashboard or external tools
3. **Configure Caching**: Consider adding Redis for frequently accessed data
4. **Set Up CI/CD**: Automate deployments with GitHub Actions
5. **Add Analytics**: Track API usage and performance

## Cost Optimization

### Free Tier Limits

- **Database Size**: 500 MB
- **Bandwidth**: 5 GB/month
- **API Requests**: Unlimited (with rate limits)

### When to Upgrade

- Database exceeds 500 MB
- Need more bandwidth
- Require point-in-time recovery
- Need dedicated resources

## Security Best Practices

1. **Never commit `.env` file** - Already in `.gitignore`
2. **Use environment variables** for all secrets
3. **Rotate keys** periodically in Supabase dashboard
4. **Monitor usage** for unusual patterns
5. **Keep dependencies updated**: `npm audit` regularly

## Support

- **Supabase Docs**: https://supabase.com/docs
- **Supabase Discord**: https://discord.supabase.com
- **API Documentation**: `/api-docs` endpoint

---

**Last Updated**: 2024-01-15
