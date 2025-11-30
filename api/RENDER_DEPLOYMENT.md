# Render Deployment Guide for Golfamore API

This guide provides step-by-step instructions for deploying the Golfamore API to Render.

## Prerequisites

- GitHub repository with your code
- Supabase project set up (see `SUPABASE_DEPLOYMENT.md`)
- Render account (free tier available at [render.com](https://render.com))

## Quick Deploy (Using render.yaml)

### Step 1: Push to GitHub

Make sure your code is pushed to GitHub, including the `render.yaml` file in the root directory.

### Step 2: Deploy on Render

1. Go to [render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub account if not already connected
4. Select your repository: `JosueGa04/golfamore`
5. Render will detect the `render.yaml` file automatically
6. Click **"Apply"**

### Step 3: Configure Environment Variables

In the Render dashboard, go to your service → **Environment** tab and add:

```
NODE_ENV=production
PORT=10000
API_BASE_URL=https://your-service-name.onrender.com
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

**Important**: Replace:

- `your-service-name` with your actual Render service name
- `your-project-id` with your Supabase project ID
- `your-anon-key-here` with your Supabase anon key

### Step 4: Deploy

1. Click **"Save Changes"**
2. Render will automatically start building and deploying
3. Wait 2-3 minutes for the build to complete
4. Your API will be live at `https://your-service-name.onrender.com`

## Manual Deploy (Without render.yaml)

If you prefer to configure manually:

### Step 1: Create Web Service

1. Go to [render.com](https://render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository: `JosueGa04/golfamore`

### Step 2: Configure Build Settings

**Critical Settings:**

- **Name**: `golfamore-api` (or your preferred name)
- **Environment**: `Node`
- **Region**: Choose closest to your users
- **Branch**: `main` (or your default branch)
- **Root Directory**: `backend` ⚠️ **IMPORTANT!**
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Node Version**: `18` or higher

### Step 3: Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"** and add:

| Key                 | Value                                    |
| ------------------- | ---------------------------------------- |
| `NODE_ENV`          | `production`                             |
| `PORT`              | `10000`                                  |
| `API_BASE_URL`      | `https://your-service-name.onrender.com` |
| `SUPABASE_URL`      | `https://your-project-id.supabase.co`    |
| `SUPABASE_ANON_KEY` | `your-anon-key-here`                     |

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Render will start building
3. Monitor the build logs
4. Once deployed, your API will be live

## Verify Deployment

### 1. Check Health Endpoint

```bash
curl https://your-service-name.onrender.com/health
```

Expected response:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "version": "1.0.0"
}
```

### 2. Test API Endpoints

```bash
# Get all courses
curl https://your-service-name.onrender.com/api/courses

# Get API documentation
curl https://your-service-name.onrender.com/api-docs
```

### 3. Check API Documentation

Visit: `https://your-service-name.onrender.com/api-docs`

## Troubleshooting

### Build Fails: "Could not read package.json"

**Problem**: Render is looking for `package.json` in the root directory.

**Solution**:

- Set **Root Directory** to `backend` in Render settings
- Or use the `render.yaml` file (which handles this automatically)

### Build Fails: "Module not found"

**Problem**: Dependencies not installing correctly.

**Solution**:

- Check that `package.json` is in the `backend/` directory
- Verify build command is `npm install` (not `npm ci`)
- Check build logs for specific missing modules

### API Returns Sample Data Instead of Database Data

**Problem**: Supabase credentials not configured.

**Solution**:

- Verify `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set in Render environment variables
- Check that values don't have extra spaces or quotes
- Restart the service after adding environment variables

### Service Goes to Sleep (Free Tier)

**Problem**: Render free tier services sleep after 15 minutes of inactivity.

**Solution**:

- First request after sleep takes 30-60 seconds to wake up
- Consider upgrading to paid plan for always-on service
- Or use a service like UptimeRobot to ping your API every 5 minutes

### CORS Errors

**Problem**: API not accessible from frontend.

**Solution**:

- The API is already configured with CORS enabled for all origins
- If issues persist, check that your frontend is making requests to the correct URL

## Render Free Tier Limits

- **Sleep**: Services sleep after 15 minutes of inactivity
- **Build Time**: 90 minutes per month
- **Bandwidth**: 100 GB/month
- **Memory**: 512 MB RAM

## Upgrading to Paid Plan

If you need:

- Always-on service (no sleep)
- More resources
- Better performance
- Priority support

Upgrade in Render dashboard → **Settings** → **Plan**

## Custom Domain (Optional)

1. In Render dashboard → **Settings** → **Custom Domains**
2. Add your domain
3. Follow DNS configuration instructions
4. Update `API_BASE_URL` environment variable

## Monitoring

### View Logs

1. Go to your service in Render dashboard
2. Click **"Logs"** tab
3. View real-time logs and errors

### Set Up Alerts

1. Go to **Settings** → **Alerts**
2. Configure email/Slack notifications for:
   - Deploy failures
   - Service crashes
   - High error rates

## Continuous Deployment

Render automatically deploys when you push to your connected branch:

1. Push code to GitHub
2. Render detects changes
3. Automatically builds and deploys
4. You'll receive email notification when complete

## Rollback

If a deployment fails:

1. Go to **"Events"** tab in Render dashboard
2. Find the last successful deployment
3. Click **"Rollback"**

## Support

- **Render Docs**: https://render.com/docs
- **Render Status**: https://status.render.com
- **Render Community**: https://community.render.com

---

**Last Updated**: 2024-01-15
