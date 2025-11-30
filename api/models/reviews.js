const supabase = require("../utils/db");
const { addSchemaOrgMarkup } = require("../utils/schemaOrg");

// Fallback sample data if Supabase is not configured
const sampleReviews = [
  {
    id: "review-001",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "John Smith",
    },
    datePublished: "2024-01-15T10:30:00Z",
    reviewBody:
      "Excellent course with well-maintained greens and fairways. The staff was very friendly and helpful. Highly recommend!",
    reviewRating: {
      "@type": "Rating",
      ratingValue: 5,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: {
      "@type": "GolfCourse",
      id: "course-001",
      name: "Amsterdam Golf Club",
    },
  },
  {
    id: "review-002",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "Maria Garcia",
    },
    datePublished: "2024-01-20T14:15:00Z",
    reviewBody:
      "Beautiful course but quite challenging. The facilities are top-notch, especially the restaurant. Worth the visit!",
    reviewRating: {
      "@type": "Rating",
      ratingValue: 4,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: {
      "@type": "GolfCourse",
      id: "course-002",
      name: "Brussels Golf & Country Club",
    },
  },
  {
    id: "review-003",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "Thomas Müller",
    },
    datePublished: "2024-02-01T09:00:00Z",
    reviewBody:
      "Great value for money. The course is in good condition and the 27-hole layout offers variety. Will come back!",
    reviewRating: {
      "@type": "Rating",
      ratingValue: 4,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: {
      "@type": "GolfCourse",
      id: "course-003",
      name: "Berlin Golf Resort",
    },
  },
  {
    id: "review-004",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "Sarah Johnson",
    },
    datePublished: "2024-02-10T16:45:00Z",
    reviewBody:
      "Amazing experience! The course design is fantastic and the views are stunning. Perfect for a weekend getaway.",
    reviewRating: {
      "@type": "Rating",
      ratingValue: 5,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: {
      "@type": "GolfCourse",
      id: "course-001",
      name: "Amsterdam Golf Club",
    },
  },
];

// Transform database row to schema.org format
async function transformReview(row) {
  // Fetch course name if course_id exists
  let courseName = null;
  if (row.course_id) {
    const { data: course } = await supabase
      .from("courses")
      .select("name")
      .eq("id", row.course_id)
      .single();
    courseName = course?.name;
  }

  return {
    id: row.id,
    "@type": "Review",
    author: {
      "@type": "Person",
      name: row.author_name,
    },
    datePublished: row.date_published,
    reviewBody: row.review_body,
    reviewRating: {
      "@type": "Rating",
      ratingValue: row.rating_value,
      bestRating: row.best_rating || 5,
      worstRating: row.worst_rating || 1,
    },
    itemReviewed: row.course_id
      ? {
          "@type": "GolfCourse",
          id: row.course_id,
          name: courseName || "Golf Course",
        }
      : undefined,
  };
}

async function getReviews() {
  if (!supabase) {
    return sampleReviews;
  }

  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("date_published", { ascending: false });

    if (error) {
      console.error("Error fetching reviews:", error);
      return sampleReviews; // Fallback to sample data
    }

    return Promise.all(data.map(transformReview));
  } catch (error) {
    console.error("Error in getReviews:", error);
    return sampleReviews; // Fallback to sample data
  }
}

async function getReviewById(id) {
  if (!supabase) {
    return sampleReviews.find((review) => review.id === id);
  }

  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching review:", error);
      return null;
    }

    return data ? await transformReview(data) : null;
  } catch (error) {
    console.error("Error in getReviewById:", error);
    return null;
  }
}

async function getReviewsByCourseId(courseId) {
  if (!supabase) {
    return sampleReviews.filter(
      (review) => review.itemReviewed?.id === courseId
    );
  }

  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("course_id", courseId)
      .order("date_published", { ascending: false });

    if (error) {
      console.error("Error fetching reviews by course:", error);
      return [];
    }

    return Promise.all(data.map(transformReview));
  } catch (error) {
    console.error("Error in getReviewsByCourseId:", error);
    return [];
  }
}

module.exports = {
  getReviews,
  getReviewById,
  getReviewsByCourseId,
};
