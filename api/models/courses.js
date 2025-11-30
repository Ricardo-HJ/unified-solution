const supabase = require("../utils/db");
const { addSchemaOrgMarkup } = require("../utils/schemaOrg");

// Fallback sample data if Supabase is not configured
const sampleCourses = [
  {
    id: "course-001",
    "@type": "GolfCourse",
    name: "Amsterdam Golf Club",
    description:
      "A beautiful 18-hole championship golf course located in the heart of Amsterdam.",
    url: "https://golfamore.com/courses/amsterdam-golf-club",
    image: "https://golfamore.com/images/courses/amsterdam-golf-club.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Golfweg 123",
      addressLocality: "Amsterdam",
      addressRegion: "North Holland",
      postalCode: "1234 AB",
      addressCountry: "NL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.3676,
      longitude: 4.9041,
    },
    telephone: "+31 20 123 4567",
    priceRange: "€€",
    numberOfHoles: 18,
    courseType: "Championship",
    facilities: [
      "Driving Range",
      "Putting Green",
      "Pro Shop",
      "Restaurant",
      "Parking",
    ],
    openingHours: "Mo-Su 07:00-20:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.5,
      reviewCount: 127,
      bestRating: 5,
      worstRating: 1,
    },
  },
  {
    id: "course-002",
    "@type": "GolfCourse",
    name: "Brussels Golf & Country Club",
    description:
      "Premier golf destination in Belgium with stunning views and challenging holes.",
    url: "https://golfamore.com/courses/brussels-golf-country-club",
    image: "https://golfamore.com/images/courses/brussels-golf.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenue du Golf 45",
      addressLocality: "Brussels",
      addressRegion: "Brussels-Capital",
      postalCode: "1000",
      addressCountry: "BE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.8503,
      longitude: 4.3517,
    },
    telephone: "+32 2 123 4567",
    priceRange: "€€€",
    numberOfHoles: 18,
    courseType: "Championship",
    facilities: [
      "Driving Range",
      "Putting Green",
      "Pro Shop",
      "Restaurant",
      "Spa",
      "Parking",
    ],
    openingHours: "Mo-Su 06:30-21:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.7,
      reviewCount: 89,
      bestRating: 5,
      worstRating: 1,
    },
  },
  {
    id: "course-003",
    "@type": "GolfCourse",
    name: "Berlin Golf Resort",
    description:
      "Modern golf facility with 27 holes and excellent practice facilities.",
    url: "https://golfamore.com/courses/berlin-golf-resort",
    image: "https://golfamore.com/images/courses/berlin-golf-resort.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Golfstraße 78",
      addressLocality: "Berlin",
      addressRegion: "Berlin",
      postalCode: "10115",
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.52,
      longitude: 13.405,
    },
    telephone: "+49 30 123 4567",
    priceRange: "€€",
    numberOfHoles: 27,
    courseType: "Resort",
    facilities: [
      "Driving Range",
      "Putting Green",
      "Pro Shop",
      "Restaurant",
      "Hotel",
      "Parking",
    ],
    openingHours: "Mo-Su 06:00-22:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.3,
      reviewCount: 156,
      bestRating: 5,
      worstRating: 1,
    },
  },
];

// Transform database row to schema.org format
function transformCourse(row) {
  return {
    id: row.id,
    "@type": "GolfCourse",
    name: row.name,
    description: row.description,
    url: row.url,
    image: row.image,
    address: {
      "@type": "PostalAddress",
      streetAddress: row.street_address,
      addressLocality: row.address_locality,
      addressRegion: row.address_region,
      postalCode: row.postal_code,
      addressCountry: row.address_country,
    },
    geo:
      row.latitude && row.longitude
        ? {
            "@type": "GeoCoordinates",
            latitude: parseFloat(row.latitude),
            longitude: parseFloat(row.longitude),
          }
        : undefined,
    telephone: row.telephone,
    priceRange: row.price_range,
    numberOfHoles: row.number_of_holes,
    courseType: row.course_type,
    facilities: row.facilities || [],
    openingHours: row.opening_hours,
    aggregateRating: row.aggregate_rating_value
      ? {
          "@type": "AggregateRating",
          ratingValue: parseFloat(row.aggregate_rating_value),
          reviewCount: row.aggregate_review_count || 0,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined,
  };
}

async function getCourses() {
  if (!supabase) {
    return sampleCourses;
  }

  try {
    const { data, error } = await supabase.from("courses").select("*");

    if (error) {
      console.error("Error fetching courses:", error);
      return sampleCourses; // Fallback to sample data
    }

    return data.map(transformCourse);
  } catch (error) {
    console.error("Error in getCourses:", error);
    return sampleCourses; // Fallback to sample data
  }
}

async function getCourseById(id) {
  if (!supabase) {
    return sampleCourses.find((course) => course.id === id);
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching course:", error);
      return null;
    }

    return data ? transformCourse(data) : null;
  } catch (error) {
    console.error("Error in getCourseById:", error);
    return null;
  }
}

module.exports = {
  getCourses,
  getCourseById,
};
