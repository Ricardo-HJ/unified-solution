# Golfamore API Data Dictionary

## Overview

This document defines the data structures and schemas used in the Golfamore API. All data follows schema.org standards for maximum AI and LLM compatibility.

## Data Types

### GolfCourse

Represents a golf course with complete location and facility information.

**Schema.org Type**: `GolfCourse`

**Fields:**

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@context` | string | Yes | Schema.org context | `"https://schema.org"` |
| `@type` | string | Yes | Schema.org type | `"GolfCourse"` |
| `id` | string | Yes | Unique course identifier | `"course-001"` |
| `name` | string | Yes | Course name | `"Amsterdam Golf Club"` |
| `description` | string | No | Course description | `"A beautiful 18-hole..."` |
| `url` | string (URI) | No | Course page URL | `"https://golfamore.com/..."` |
| `image` | string (URI) | No | Course image URL | `"https://golfamore.com/..."` |
| `address` | PostalAddress | Yes | Physical address | See PostalAddress |
| `geo` | GeoCoordinates | No | Geographic coordinates | See GeoCoordinates |
| `telephone` | string | No | Contact phone number | `"+31 20 123 4567"` |
| `priceRange` | string | No | Price range indicator | `"€€"` |
| `numberOfHoles` | integer | No | Number of holes | `18` |
| `courseType` | string | No | Type of course | `"Championship"` |
| `facilities` | array[string] | No | Available facilities | `["Driving Range", ...]` |
| `openingHours` | string | No | Opening hours | `"Mo-Su 07:00-20:00"` |
| `aggregateRating` | AggregateRating | No | Overall rating | See AggregateRating |
| `metadata` | Metadata | Yes | API metadata | See Metadata |

### Offer

Represents a golf course offer, deal, or promotion.

**Schema.org Type**: `Offer`

**Fields:**

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@context` | string | Yes | Schema.org context | `"https://schema.org"` |
| `@type` | string | Yes | Schema.org type | `"Offer"` |
| `id` | string | Yes | Unique offer identifier | `"offer-001"` |
| `name` | string | Yes | Offer name | `"Early Bird Special"` |
| `description` | string | No | Offer description | `"Book before 10 AM..."` |
| `url` | string (URI) | No | Offer page URL | `"https://golfamore.com/..."` |
| `price` | number | Yes | Offer price | `45.00` |
| `priceCurrency` | string | Yes | Currency code | `"EUR"` |
| `availability` | string (URI) | Yes | Availability status | `"https://schema.org/InStock"` |
| `validFrom` | string (ISO 8601) | Yes | Offer start date | `"2024-01-01T00:00:00Z"` |
| `validThrough` | string (ISO 8601) | No | Offer end date | `"2024-12-31T23:59:59Z"` |
| `priceValidUntil` | string (date) | No | Price validity date | `"2024-12-31"` |
| `itemOffered` | GolfCourseReference | Yes | Related course | See GolfCourseReference |
| `seller` | Organization | Yes | Seller information | See Organization |
| `category` | string | No | Offer category | `"Green Fee Discount"` |
| `metadata` | Metadata | Yes | API metadata | See Metadata |

### Review

Represents a user review of a golf course.

**Schema.org Type**: `Review`

**Fields:**

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@context` | string | Yes | Schema.org context | `"https://schema.org"` |
| `@type` | string | Yes | Schema.org type | `"Review"` |
| `id` | string | Yes | Unique review identifier | `"review-001"` |
| `author` | Person | Yes | Review author | See Person |
| `datePublished` | string (ISO 8601) | Yes | Publication date | `"2024-01-15T10:30:00Z"` |
| `reviewBody` | string | Yes | Review text | `"Excellent course..."` |
| `reviewRating` | Rating | Yes | Rating information | See Rating |
| `itemReviewed` | GolfCourseReference | Yes | Reviewed course | See GolfCourseReference |
| `metadata` | Metadata | Yes | API metadata | See Metadata |

## Supporting Types

### PostalAddress

**Schema.org Type**: `PostalAddress`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"PostalAddress"` |
| `streetAddress` | string | Yes | Street address | `"Golfweg 123"` |
| `addressLocality` | string | Yes | City | `"Amsterdam"` |
| `addressRegion` | string | No | State/Region | `"North Holland"` |
| `postalCode` | string | Yes | Postal code | `"1234 AB"` |
| `addressCountry` | string | Yes | Country code (ISO 3166-1) | `"NL"` |

### GeoCoordinates

**Schema.org Type**: `GeoCoordinates`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"GeoCoordinates"` |
| `latitude` | number | Yes | Latitude | `52.3676` |
| `longitude` | number | Yes | Longitude | `4.9041` |

### AggregateRating

**Schema.org Type**: `AggregateRating`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"AggregateRating"` |
| `ratingValue` | number | Yes | Average rating | `4.5` |
| `reviewCount` | integer | Yes | Number of reviews | `127` |
| `bestRating` | integer | Yes | Maximum rating | `5` |
| `worstRating` | integer | Yes | Minimum rating | `1` |

### Rating

**Schema.org Type**: `Rating`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"Rating"` |
| `ratingValue` | integer | Yes | Rating value | `5` |
| `bestRating` | integer | Yes | Maximum rating | `5` |
| `worstRating` | integer | Yes | Minimum rating | `1` |

### Person

**Schema.org Type**: `Person`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"Person"` |
| `name` | string | Yes | Person's name | `"John Smith"` |

### Organization

**Schema.org Type**: `Organization`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"Organization"` |
| `name` | string | Yes | Organization name | `"Golfamore"` |
| `url` | string (URI) | No | Organization URL | `"https://golfamore.com"` |

### GolfCourseReference

**Schema.org Type**: `GolfCourse`

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `@type` | string | Yes | Schema.org type | `"GolfCourse"` |
| `id` | string | Yes | Course ID | `"course-001"` |
| `name` | string | Yes | Course name | `"Amsterdam Golf Club"` |

### Metadata

API-specific metadata for AI trust and tracking.

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `source` | string | Yes | Data source | `"Golfamore API"` |
| `source_url` | string (URI) | Yes | Source URL | `"https://api.golfamore.com/..."` |
| `last_updated` | string (ISO 8601) | Yes | Last update timestamp | `"2024-01-15T10:30:00Z"` |
| `api_version` | string | Yes | API version | `"1.0.0"` |

## Response Meta Object

All list endpoints return a `meta` object with pagination and metadata:

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `total` | integer | Yes | Total number of items | `100` |
| `limit` | integer | Yes | Items per page | `50` |
| `offset` | integer | Yes | Items skipped | `0` |
| `count` | integer | Yes | Items in current response | `50` |
| `source_url` | string (URI) | Yes | Request URL | `"https://api.golfamore.com/..."` |
| `last_updated` | string (ISO 8601) | Yes | Last update timestamp | `"2024-01-15T10:30:00Z"` |

## Query Parameters

### Common Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `limit` | integer | 50 | Maximum number of results |
| `offset` | integer | 0 | Number of results to skip |

### Course-Specific Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `city` | string | Filter by city name |
| `country` | string | Filter by country code (ISO 3166-1) |

### Offer-Specific Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `courseId` | string | Filter by course ID |
| `active` | boolean | Filter by active status |

### Review-Specific Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `courseId` | string | Filter by course ID |
| `minRating` | integer | Minimum rating (1-5) |

## Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 404 | Resource not found |
| 429 | Too many requests (rate limit exceeded) |
| 500 | Internal server error |

## Date Formats

- **ISO 8601**: Used for timestamps (e.g., `"2024-01-15T10:30:00Z"`)
- **Date**: Used for date-only fields (e.g., `"2024-12-31"`)

## Currency Codes

ISO 4217 currency codes (e.g., `EUR`, `USD`, `GBP`)

## Country Codes

ISO 3166-1 alpha-2 country codes (e.g., `NL`, `BE`, `DE`, `FR`)

---

**Version**: 1.0.0  
**Last Updated**: 2024-01-15

