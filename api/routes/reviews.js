const express = require("express");
const router = express.Router();
const {
  getReviews,
  getReviewById,
  getReviewsByCourseId,
} = require("../models/reviews");
const { addSchemaOrgMarkup } = require("../utils/schemaOrg");

/**
 * @swagger
 * /api/reviews:
 *   get:
 *     summary: Get all golf course reviews
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: courseId
 *         schema:
 *           type: string
 *         description: Filter by course ID
 *       - in: query
 *         name: minRating
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 5
 *         description: Minimum rating (1-5)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *         description: Maximum number of results
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           default: 0
 *         description: Number of results to skip
 *     responses:
 *       200:
 *         description: List of golf course reviews
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Review'
 *                 meta:
 *                   $ref: '#/components/schemas/Meta'
 */
router.get("/", async (req, res) => {
  try {
    const { courseId, minRating, limit = 50, offset = 0 } = req.query;

    let reviews = await getReviews();

    // Apply filters
    if (courseId) {
      reviews = await getReviewsByCourseId(courseId);
    }

    if (minRating) {
      const min = parseInt(minRating);
      reviews = reviews.filter(
        (review) => review.reviewRating?.ratingValue >= min
      );
    }

    // Sort by date (newest first)
    reviews.sort(
      (a, b) => new Date(b.datePublished) - new Date(a.datePublished)
    );

    // Pagination
    const total = reviews.length;
    const paginatedReviews = reviews.slice(
      parseInt(offset),
      parseInt(offset) + parseInt(limit)
    );

    // Add schema.org markup
    const reviewsWithSchema = paginatedReviews.map((review) =>
      addSchemaOrgMarkup(review, "Review")
    );

    res.json({
      data: reviewsWithSchema,
      meta: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        count: reviewsWithSchema.length,
        source_url: `${req.protocol}://${req.get("host")}${req.originalUrl}`,
        last_updated: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

/**
 * @swagger
 * /api/reviews/{id}:
 *   get:
 *     summary: Get a specific review by ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Review ID
 *     responses:
 *       200:
 *         description: Review details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Review'
 *                 meta:
 *                   $ref: '#/components/schemas/Meta'
 *       404:
 *         description: Review not found
 */
router.get("/:id", async (req, res) => {
  try {
    const review = await getReviewById(req.params.id);

    if (!review) {
      return res.status(404).json({
        error: "Not Found",
        message: `Review with ID ${req.params.id} not found`,
      });
    }

    const reviewWithSchema = addSchemaOrgMarkup(review, "Review");

    res.json({
      data: reviewWithSchema,
      meta: {
        source_url: `${req.protocol}://${req.get("host")}${req.originalUrl}`,
        last_updated: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

module.exports = router;
