const supabase = require("../utils/db");
const { addSchemaOrgMarkup } = require("../utils/schemaOrg");

// Fallback sample data if Supabase is not configured
const sampleOffers = [
  {
    id: "offer-001",
    "@type": "Offer",
    name: "Early Bird Special - Amsterdam Golf Club",
    description: "Book before 10 AM and save 25% on green fees",
    url: "https://golfamore.com/offers/early-bird-amsterdam",
    price: 45.0,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    validFrom: "2024-01-01T00:00:00Z",
    validThrough: "2024-12-31T23:59:59Z",
    priceValidUntil: "2024-12-31",
    itemOffered: {
      "@type": "GolfCourse",
      id: "course-001",
      name: "Amsterdam Golf Club",
    },
    seller: {
      "@type": "Organization",
      name: "Golfamore",
      url: "https://golfamore.com",
    },
    category: "Green Fee Discount",
  },
  {
    id: "offer-002",
    "@type": "Offer",
    name: "Weekend Package - Brussels Golf",
    description:
      "Complete weekend package including 2 rounds and accommodation",
    url: "https://golfamore.com/offers/weekend-brussels",
    price: 299.0,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    validFrom: "2024-01-15T00:00:00Z",
    validThrough: "2024-06-30T23:59:59Z",
    priceValidUntil: "2024-06-30",
    itemOffered: {
      "@type": "GolfCourse",
      id: "course-002",
      name: "Brussels Golf & Country Club",
    },
    seller: {
      "@type": "Organization",
      name: "Golfamore",
      url: "https://golfamore.com",
    },
    category: "Package Deal",
  },
  {
    id: "offer-003",
    "@type": "Offer",
    name: "Student Discount - Berlin Golf Resort",
    description: "50% off for students with valid ID",
    url: "https://golfamore.com/offers/student-berlin",
    price: 30.0,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    validFrom: "2024-02-01T00:00:00Z",
    validThrough: "2024-12-31T23:59:59Z",
    priceValidUntil: "2024-12-31",
    itemOffered: {
      "@type": "GolfCourse",
      id: "course-003",
      name: "Berlin Golf Resort",
    },
    seller: {
      "@type": "Organization",
      name: "Golfamore",
      url: "https://golfamore.com",
    },
    category: "Student Discount",
  },
];

// Transform database row to schema.org format
async function transformOffer(row) {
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
    "@type": "Offer",
    name: row.name,
    description: row.description,
    url: row.url,
    price: parseFloat(row.price),
    priceCurrency: row.price_currency,
    availability: row.availability,
    validFrom: row.valid_from,
    validThrough: row.valid_through,
    priceValidUntil: row.price_valid_until,
    itemOffered: row.course_id
      ? {
          "@type": "GolfCourse",
          id: row.course_id,
          name: courseName || "Golf Course",
        }
      : undefined,
    seller: {
      "@type": "Organization",
      name: row.seller_name || "Golfamore",
      url: row.seller_url || "https://golfamore.com",
    },
    category: row.category,
  };
}

async function getOffers() {
  if (!supabase) {
    return sampleOffers;
  }

  try {
    const { data, error } = await supabase.from("offers").select("*");

    if (error) {
      console.error("Error fetching offers:", error);
      return sampleOffers; // Fallback to sample data
    }

    return Promise.all(data.map(transformOffer));
  } catch (error) {
    console.error("Error in getOffers:", error);
    return sampleOffers; // Fallback to sample data
  }
}

async function getOfferById(id) {
  if (!supabase) {
    return sampleOffers.find((offer) => offer.id === id);
  }

  try {
    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching offer:", error);
      return null;
    }

    return data ? await transformOffer(data) : null;
  } catch (error) {
    console.error("Error in getOfferById:", error);
    return null;
  }
}

async function getOffersByCourseId(courseId) {
  if (!supabase) {
    return sampleOffers.filter((offer) => offer.itemOffered?.id === courseId);
  }

  try {
    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .eq("course_id", courseId);

    if (error) {
      console.error("Error fetching offers by course:", error);
      return [];
    }

    return Promise.all(data.map(transformOffer));
  } catch (error) {
    console.error("Error in getOffersByCourseId:", error);
    return [];
  }
}

module.exports = {
  getOffers,
  getOfferById,
  getOffersByCourseId,
};
