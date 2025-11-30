require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const coursesRoutes = require("./routes/courses");
const offersRoutes = require("./routes/offers");
const reviewsRoutes = require("./routes/reviews");

const app = express();
const PORT = process.env.PORT || 4000;

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: false, // Allow Swagger UI
  })
);

// CORS - Allow AI crawlers and public access
app.use(
  cors({
    origin: "*", // Public API - allow all origins
    methods: ["GET", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept", "User-Agent"],
  })
);

// Rate limiting - generous limits for AI crawlers
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // 1000 requests per window per IP
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api/", limiter);

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger/OpenAPI documentation
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Golfamore API",
      version: "1.0.0",
      description:
        "AI-discoverable golf course, offer, and review data API. Schema.org compliant JSON-LD responses.",
      contact: {
        name: "Golfamore API Support",
        url: "https://golfamore.com",
      },
      license: {
        name: "ISC",
      },
    },
    servers: [
      {
        url: process.env.API_BASE_URL || `http://localhost:${PORT}`,
        description: "Golfamore API Server",
      },
    ],
    tags: [
      { name: "Courses", description: "Golf course information" },
      { name: "Offers", description: "Golf course offers and deals" },
      { name: "Reviews", description: "Golf course reviews" },
    ],
    components: {
      schemas: {
        Course: {
          type: "object",
          properties: {
            "@context": { type: "string", example: "https://schema.org" },
            "@type": { type: "string", example: "GolfCourse" },
            id: { type: "string", example: "course-001" },
            name: { type: "string", example: "Amsterdam Golf Club" },
            description: { type: "string" },
            url: { type: "string", format: "uri" },
            image: { type: "string", format: "uri" },
            address: { $ref: "#/components/schemas/PostalAddress" },
            geo: { $ref: "#/components/schemas/GeoCoordinates" },
            telephone: { type: "string" },
            priceRange: { type: "string", example: "€€" },
            numberOfHoles: { type: "integer" },
            courseType: { type: "string" },
            facilities: { type: "array", items: { type: "string" } },
            openingHours: { type: "string" },
            aggregateRating: { $ref: "#/components/schemas/AggregateRating" },
            metadata: { $ref: "#/components/schemas/Metadata" },
          },
        },
        Offer: {
          type: "object",
          properties: {
            "@context": { type: "string", example: "https://schema.org" },
            "@type": { type: "string", example: "Offer" },
            id: { type: "string", example: "offer-001" },
            name: { type: "string" },
            description: { type: "string" },
            url: { type: "string", format: "uri" },
            price: { type: "number", format: "float" },
            priceCurrency: { type: "string", example: "EUR" },
            availability: {
              type: "string",
              example: "https://schema.org/InStock",
            },
            validFrom: { type: "string", format: "date-time" },
            validThrough: { type: "string", format: "date-time" },
            priceValidUntil: { type: "string", format: "date" },
            itemOffered: { $ref: "#/components/schemas/GolfCourseReference" },
            seller: { $ref: "#/components/schemas/Organization" },
            category: { type: "string" },
            metadata: { $ref: "#/components/schemas/Metadata" },
          },
        },
        Review: {
          type: "object",
          properties: {
            "@context": { type: "string", example: "https://schema.org" },
            "@type": { type: "string", example: "Review" },
            id: { type: "string", example: "review-001" },
            author: { $ref: "#/components/schemas/Person" },
            datePublished: { type: "string", format: "date-time" },
            reviewBody: { type: "string" },
            reviewRating: { $ref: "#/components/schemas/Rating" },
            itemReviewed: { $ref: "#/components/schemas/GolfCourseReference" },
            metadata: { $ref: "#/components/schemas/Metadata" },
          },
        },
        PostalAddress: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "PostalAddress" },
            streetAddress: { type: "string" },
            addressLocality: { type: "string" },
            addressRegion: { type: "string" },
            postalCode: { type: "string" },
            addressCountry: { type: "string" },
          },
        },
        GeoCoordinates: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "GeoCoordinates" },
            latitude: { type: "number", format: "float" },
            longitude: { type: "number", format: "float" },
          },
        },
        AggregateRating: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "AggregateRating" },
            ratingValue: { type: "number", format: "float" },
            reviewCount: { type: "integer" },
            bestRating: { type: "integer" },
            worstRating: { type: "integer" },
          },
        },
        Rating: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "Rating" },
            ratingValue: { type: "integer" },
            bestRating: { type: "integer" },
            worstRating: { type: "integer" },
          },
        },
        Person: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "Person" },
            name: { type: "string" },
          },
        },
        Organization: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "Organization" },
            name: { type: "string" },
            url: { type: "string", format: "uri" },
          },
        },
        GolfCourseReference: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "GolfCourse" },
            id: { type: "string" },
            name: { type: "string" },
          },
        },
        Metadata: {
          type: "object",
          properties: {
            source: { type: "string", example: "Golfamore API" },
            source_url: { type: "string", format: "uri" },
            last_updated: { type: "string", format: "date-time" },
            api_version: { type: "string", example: "1.0.0" },
          },
        },
        Meta: {
          type: "object",
          properties: {
            total: { type: "integer" },
            limit: { type: "integer" },
            offset: { type: "integer" },
            count: { type: "integer" },
            source_url: { type: "string", format: "uri" },
            last_updated: { type: "string", format: "date-time" },
          },
        },
      },
    },
  },
  apis: ["./routes/*.js", "./index.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Raw OpenAPI JSON specification for tools and AI agents
app.get("/openapi.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

// API routes
app.use("/api/courses", coursesRoutes);
app.use("/api/offers", offersRoutes);
app.use("/api/reviews", reviewsRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    name: "Golfamore API",
    version: "1.0.0",
    description: "AI-discoverable golf course, offer, and review data",
    documentation: "/api-docs",
    endpoints: {
      courses: "/api/courses",
      offers: "/api/offers",
      reviews: "/api/reviews",
      health: "/health",
    },
    schemaOrg: "https://schema.org",
    lastUpdated: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `The endpoint ${req.method} ${req.path} does not exist.`,
    documentation: "/api-docs",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: "Internal Server Error",
    message:
      process.env.NODE_ENV === "development"
        ? err.message
        : "An error occurred",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Golfamore API server running on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/api-docs`);
  console.log(`Health Check: http://localhost:${PORT}/health`);
});

module.exports = app;
