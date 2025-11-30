const express = require("express");
const router = express.Router();
const { getCourses, getCourseById } = require("../models/courses");
const { addSchemaOrgMarkup } = require("../utils/schemaOrg");

/**
 * @swagger
 * /api/courses:
 *   get:
 *     summary: Get all golf courses
 *     tags: [Courses]
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         description: Filter by city name
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Filter by country code (e.g., NL, BE, DE)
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
 *         description: List of golf courses
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Course'
 *                 meta:
 *                   $ref: '#/components/schemas/Meta'
 */
router.get("/", async (req, res) => {
  try {
    const { city, country, limit = 50, offset = 0 } = req.query;

    let courses = await getCourses();

    // Apply filters
    if (city) {
      courses = courses.filter((course) =>
        course.address?.addressLocality
          ?.toLowerCase()
          .includes(city.toLowerCase())
      );
    }

    if (country) {
      courses = courses.filter(
        (course) => course.address?.addressCountry === country.toUpperCase()
      );
    }

    // Pagination
    const total = courses.length;
    const paginatedCourses = courses.slice(
      parseInt(offset),
      parseInt(offset) + parseInt(limit)
    );

    // Add schema.org markup
    const coursesWithSchema = paginatedCourses.map((course) =>
      addSchemaOrgMarkup(course, "GolfCourse")
    );

    res.json({
      data: coursesWithSchema,
      meta: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        count: coursesWithSchema.length,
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
 * /api/courses/{id}:
 *   get:
 *     summary: Get a specific golf course by ID
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Course ID
 *     responses:
 *       200:
 *         description: Golf course details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Course'
 *                 meta:
 *                   $ref: '#/components/schemas/Meta'
 *       404:
 *         description: Course not found
 */
router.get("/:id", async (req, res) => {
  try {
    const course = await getCourseById(req.params.id);

    if (!course) {
      return res.status(404).json({
        error: "Not Found",
        message: `Course with ID ${req.params.id} not found`,
      });
    }

    const courseWithSchema = addSchemaOrgMarkup(course, "GolfCourse");

    res.json({
      data: courseWithSchema,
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
