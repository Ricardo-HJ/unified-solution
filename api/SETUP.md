# Golfamore API - Setup Guide

## Quick Setup (5 minutes)

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Create a `.env` file in the `backend` directory:

```env
PORT=3000
API_BASE_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

### 4. Verify Installation

Open your browser and visit:
- **API Root**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/health

### 5. Test Endpoints

```bash
# Get all courses
curl http://localhost:3000/api/courses

# Get a specific course
curl http://localhost:3000/api/courses/course-001

# Get all offers
curl http://localhost:3000/api/offers

# Get all reviews
curl http://localhost:3000/api/reviews
```

## Project Structure

```
backend/
├── index.js                 # Main Express server
├── routes/                  # API route handlers
│   ├── courses.js          # /api/courses endpoints
│   ├── offers.js           # /api/offers endpoints
│   └── reviews.js          # /api/reviews endpoints
├── models/                  # Data models (replace with DB)
│   ├── courses.js          # Course data/schema
│   ├── offers.js           # Offer data/schema
│   └── reviews.js          # Review data/schema
├── utils/                   # Utility functions
│   └── schemaOrg.js        # Schema.org JSON-LD helpers
├── package.json            # Dependencies
├── .env                    # Environment variables (create this)
├── .gitignore             # Git ignore rules
├── README.md              # Main documentation
├── API_DATA_DICTIONARY.md # Data structure reference
└── SETUP.md               # This file
```

## Next Steps

1. **Replace Sample Data**: Update `models/*.js` files to connect to your database
2. **Configure Production**: Update `.env` with production settings
3. **Deploy**: Deploy to your chosen platform (AWS, Azure, GCP, Supabase, etc.)
4. **Monitor**: Set up analytics and monitoring
5. **Publish**: List on RapidAPI, GitHub, and other platforms for AI discovery

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, change it in your `.env` file:
```env
PORT=3001
```

### Dependencies Not Installing

Make sure you have Node.js 16+ installed:
```bash
node --version
```

If issues persist, try:
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues

The API is configured to allow all origins by default. If you need to restrict CORS, edit `index.js` and update the CORS configuration.

## Development Tips

- Use `npm run dev` for development (auto-reloads on file changes)
- Check `/api-docs` for interactive API documentation
- All responses include schema.org JSON-LD markup
- Sample data is in the `models/` directory - replace with real database connections

## Production Deployment

See the main README.md for deployment options and recommendations.

