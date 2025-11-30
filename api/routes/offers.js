const express = require("express");
const router = express.Router();
const {
  getOffers,
  getOfferById,
  getOffersByCourseId,
} = require("../models/offers");
const { addSchemaOrgMarkup } = require("../utils/schemaOrg");

/**
 * @swagger
 * /api/offers:
 *   get:
 *     summary: Get all golf course offers
 *     tags: [Offers]
 *     parameters:
 *       - in: query
 *         name: courseId
 *         schema:
 *           type: string
 *         description: Filter by course ID
 *       - in: query
 *         name: active
 *         schema:
 *           type: boolean
 *         description: Filter by active status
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
 *         description: List of golf course offers
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Offer'
 *                 meta:
 *                   $ref: '#/components/schemas/Meta'
 */
router.get("/", async (req, res) => {
  try {
    const { courseId, active, limit = 50, offset = 0 } = req.query;

    let offers = await getOffers();

    // Apply filters
    if (courseId) {
      offers = await getOffersByCourseId(courseId);
    }

    if (active !== undefined) {
      const isActive = active === "true";
      const now = new Date();
      offers = offers.filter((offer) => {
        const validFrom = new Date(offer.validFrom);
        const validThrough = offer.validThrough
          ? new Date(offer.validThrough)
          : null;
        const currentlyActive =
          validFrom <= now && (!validThrough || validThrough >= now);
        return isActive ? currentlyActive : !currentlyActive;
      });
    }

    // Pagination
    const total = offers.length;
    const paginatedOffers = offers.slice(
      parseInt(offset),
      parseInt(offset) + parseInt(limit)
    );

    // Add schema.org markup
    const offersWithSchema = paginatedOffers.map((offer) =>
      addSchemaOrgMarkup(offer, "Offer")
    );

    res.json({
      data: offersWithSchema,
      meta: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        count: offersWithSchema.length,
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
 * /api/offers/{id}:
 *   get:
 *     summary: Get a specific offer by ID
 *     tags: [Offers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Offer ID
 *     responses:
 *       200:
 *         description: Offer details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Offer'
 *                 meta:
 *                   $ref: '#/components/schemas/Meta'
 *       404:
 *         description: Offer not found
 */
router.get("/:id", async (req, res) => {
  try {
    const offer = await getOfferById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        error: "Not Found",
        message: `Offer with ID ${req.params.id} not found`,
      });
    }

    const offerWithSchema = addSchemaOrgMarkup(offer, "Offer");

    res.json({
      data: offerWithSchema,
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
