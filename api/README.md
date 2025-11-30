# Golfamore API

AI-discoverable golf course, offer, and review data API. This API provides schema.org-compliant JSON-LD responses optimized for LLM and AI crawler consumption.

## 🎯 Purpose

To make Golfamore's course, offer, and review data AI-discoverable and LLM-readable, positioning the brand as a trusted data source across AI ecosystems (ChatGPT, Gemini, Claude, Perplexity, Bing Copilot).

## ✨ Features

- **Schema.org Compliant**: All responses include JSON-LD structured data
- **AI-Optimized**: Designed for LLM crawlers and AI systems
- **OpenAPI Documentation**: Interactive Swagger UI at `/api-docs`
- **Public Read-Only Access**: No authentication required for GET endpoints
- **Rich Metadata**: Includes `source_url` and `last_updated` for AI trust
- **Rate Limited**: Generous limits (1000 requests per 15 minutes) for crawlers
- **CORS Enabled**: Accessible from any origin

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev

# Or start production server
npm start
```

The API will be available at `http://localhost:3000`

## 📚 API Endpoints

### Base URL

```
http://localhost:3000/api
```

### Courses

#### Get All Courses

```
GET /api/courses
```

**Query Parameters:**

- `city` (string): Filter by city name
- `country` (string): Filter by country code (e.g., NL, BE, DE)
- `limit` (integer, default: 50): Maximum number of results
- `offset` (integer, default: 0): Number of results to skip

**Example:**

```bash
curl http://localhost:3000/api/courses?city=Amsterdam&limit=10
```

#### Get Course by ID

```
GET /api/courses/:id
```

**Example:**

```bash
curl http://localhost:3000/api/courses/course-001
```

### Offers

#### Get All Offers

```
GET /api/offers
```

**Query Parameters:**

- `courseId` (string): Filter by course ID
- `active` (boolean): Filter by active status
- `limit` (integer, default: 50): Maximum number of results
- `offset` (integer, default: 0): Number of results to skip

**Example:**

```bash
curl http://localhost:3000/api/offers?active=true
```

#### Get Offer by ID

```
GET /api/offers/:id
```

### Reviews

#### Get All Reviews

```
GET /api/reviews
```

**Query Parameters:**

- `courseId` (string): Filter by course ID
- `minRating` (integer, 1-5): Minimum rating
- `limit` (integer, default: 50): Maximum number of results
- `offset` (integer, default: 0): Number of results to skip

**Example:**

```bash
curl http://localhost:3000/api/reviews?courseId=course-001&minRating=4
```

#### Get Review by ID

```
GET /api/reviews/:id
```

### Health Check

```
GET /health
```

## 📖 Documentation

Interactive API documentation is available at:

- **Swagger UI**: `http://localhost:3000/api-docs`
- **OpenAPI Spec**: Available through Swagger UI

## 🏗️ Project Structure

```
backend/
├── index.js              # Main server file
├── routes/               # API route handlers
│   ├── courses.js
│   ├── offers.js
│   └── reviews.js
├── models/               # Data models (replace with database)
│   ├── courses.js
│   ├── offers.js
│   └── reviews.js
├── utils/                # Utility functions
│   └── schemaOrg.js      # Schema.org JSON-LD helpers
├── package.json
├── .env.example
└── README.md
```

## 🔧 Configuration

Create a `.env` file in the backend directory:

```env
PORT=3000
API_BASE_URL=http://localhost:3000
NODE_ENV=development
```

## 📊 Response Format

All responses follow this structure:

```json
{
  "data": [...],  // Array or object with schema.org markup
  "meta": {
    "total": 100,
    "limit": 50,
    "offset": 0,
    "count": 50,
    "source_url": "https://api.golfamore.com/api/courses",
    "last_updated": "2024-01-15T10:30:00Z"
  }
}
```

Each data item includes:

- `@context`: "https://schema.org"
- `@type`: Schema.org type (GolfCourse, Offer, Review)
- `metadata`: Additional metadata for AI trust

## 🤖 AI Optimization

This API is optimized for AI crawlers and LLMs:

1. **Schema.org Compliance**: All data uses standard schema.org types
2. **JSON-LD Format**: Structured data in JSON-LD format
3. **Metadata Fields**: `source_url` and `last_updated` for trust signals
4. **Generous Rate Limits**: 1000 requests per 15 minutes
5. **CORS Enabled**: Accessible from any origin
6. **OpenAPI Documentation**: Machine-readable API specification

## 🚢 Deployment

### Recommended Platforms

- **Supabase/Firebase**: Good for starting (cost-effective)
- **AWS (Lambda + API Gateway)**: Scalable serverless option
- **Azure (App Service)**: Enterprise-ready
- **GCP (Cloud Run)**: Container-based scaling

### Environment Variables for Production

```env
PORT=3000
API_BASE_URL=https://api.golfamore.com
NODE_ENV=production
```

### Publishing for AI Discovery

1. **RapidAPI**: List your API on RapidAPI marketplace
2. **GitHub**: Publish OpenAPI spec to GitHub
3. **Wikidata**: Submit structured data to Wikidata
4. **Schema.org**: Ensure your website includes JSON-LD markup

## 📈 Monitoring & Analytics

Track API usage and AI citations:

- Monitor API citation frequency in AI-generated results
- Track endpoint usage patterns
- Monitor uptime and performance
- Log crawler user agents (ChatGPT, Gemini, etc.)

## 🔄 Next Steps (Phase 2)

1. **Database Integration**: Replace sample data with real database
2. **Caching**: Implement Redis for common endpoints
3. **Analytics Dashboard**: Track usage and citations
4. **Authentication**: Optional API keys for advanced features
5. **Webhooks**: Real-time data updates
6. **GraphQL**: Alternative query interface

## 📝 License

ISC

## 🤝 Contributing

This is a private Golfamore project. For questions or support, contact the development team.

## 📞 Support

- API Documentation: `/api-docs`
- Health Check: `/health`
- Issues: Contact development team

---

**Version**: 1.0.0  
**Last Updated**: 2024-01-15
