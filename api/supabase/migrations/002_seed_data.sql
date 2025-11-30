-- Seed data for development/testing
-- This file contains sample data matching the original sample data structure

-- Insert sample courses
INSERT INTO courses (
  id, name, description, url, image, telephone, price_range, number_of_holes,
  course_type, facilities, opening_hours, street_address, address_locality,
  address_region, postal_code, address_country, latitude, longitude,
  aggregate_rating_value, aggregate_review_count
) VALUES
(
  '550e8400-e29b-41d4-a716-446655440001'::uuid,
  'Amsterdam Golf Club',
  'A beautiful 18-hole championship golf course located in the heart of Amsterdam.',
  'https://golfamore.com/courses/amsterdam-golf-club',
  'https://golfamore.com/images/courses/amsterdam-golf-club.jpg',
  '+31 20 123 4567',
  '€€',
  18,
  'Championship',
  ARRAY['Driving Range', 'Putting Green', 'Pro Shop', 'Restaurant', 'Parking'],
  'Mo-Su 07:00-20:00',
  'Golfweg 123',
  'Amsterdam',
  'North Holland',
  '1234 AB',
  'NL',
  52.3676,
  4.9041,
  4.5,
  2
),
(
  '550e8400-e29b-41d4-a716-446655440002'::uuid,
  'Brussels Golf & Country Club',
  'Premier golf destination in Belgium with stunning views and challenging holes.',
  'https://golfamore.com/courses/brussels-golf-country-club',
  'https://golfamore.com/images/courses/brussels-golf.jpg',
  '+32 2 123 4567',
  '€€€',
  18,
  'Championship',
  ARRAY['Driving Range', 'Putting Green', 'Pro Shop', 'Restaurant', 'Spa', 'Parking'],
  'Mo-Su 06:30-21:00',
  'Avenue du Golf 45',
  'Brussels',
  'Brussels-Capital',
  '1000',
  'BE',
  50.8503,
  4.3517,
  4.0,
  1
),
(
  '550e8400-e29b-41d4-a716-446655440003'::uuid,
  'Berlin Golf Resort',
  'Modern golf facility with 27 holes and excellent practice facilities.',
  'https://golfamore.com/courses/berlin-golf-resort',
  'https://golfamore.com/images/courses/berlin-golf-resort.jpg',
  '+49 30 123 4567',
  '€€',
  27,
  'Resort',
  ARRAY['Driving Range', 'Putting Green', 'Pro Shop', 'Restaurant', 'Hotel', 'Parking'],
  'Mo-Su 06:00-22:00',
  'Golfstraße 78',
  'Berlin',
  'Berlin',
  '10115',
  'DE',
  52.52,
  13.405,
  4.0,
  1
)
ON CONFLICT (id) DO NOTHING;

-- Insert sample offers
INSERT INTO offers (
  id, name, description, url, price, price_currency, availability,
  valid_from, valid_through, price_valid_until, course_id, category
) VALUES
(
  '660e8400-e29b-41d4-a716-446655440001'::uuid,
  'Early Bird Special - Amsterdam Golf Club',
  'Book before 10 AM and save 25% on green fees',
  'https://golfamore.com/offers/early-bird-amsterdam',
  45.00,
  'EUR',
  'https://schema.org/InStock',
  '2024-01-01T00:00:00Z'::timestamptz,
  '2024-12-31T23:59:59Z'::timestamptz,
  '2024-12-31',
  '550e8400-e29b-41d4-a716-446655440001'::uuid,
  'Green Fee Discount'
),
(
  '660e8400-e29b-41d4-a716-446655440002'::uuid,
  'Weekend Package - Brussels Golf',
  'Complete weekend package including 2 rounds and accommodation',
  'https://golfamore.com/offers/weekend-brussels',
  299.00,
  'EUR',
  'https://schema.org/InStock',
  '2024-01-15T00:00:00Z'::timestamptz,
  '2024-06-30T23:59:59Z'::timestamptz,
  '2024-06-30',
  '550e8400-e29b-41d4-a716-446655440002'::uuid,
  'Package Deal'
),
(
  '660e8400-e29b-41d4-a716-446655440003'::uuid,
  'Student Discount - Berlin Golf Resort',
  '50% off for students with valid ID',
  'https://golfamore.com/offers/student-berlin',
  30.00,
  'EUR',
  'https://schema.org/InStock',
  '2024-02-01T00:00:00Z'::timestamptz,
  '2024-12-31T23:59:59Z'::timestamptz,
  '2024-12-31',
  '550e8400-e29b-41d4-a716-446655440003'::uuid,
  'Student Discount'
)
ON CONFLICT (id) DO NOTHING;

-- Insert sample reviews
INSERT INTO reviews (
  id, author_name, date_published, review_body, rating_value,
  course_id
) VALUES
(
  '770e8400-e29b-41d4-a716-446655440001'::uuid,
  'John Smith',
  '2024-01-15T10:30:00Z'::timestamptz,
  'Excellent course with well-maintained greens and fairways. The staff was very friendly and helpful. Highly recommend!',
  5,
  '550e8400-e29b-41d4-a716-446655440001'::uuid
),
(
  '770e8400-e29b-41d4-a716-446655440002'::uuid,
  'Maria Garcia',
  '2024-01-20T14:15:00Z'::timestamptz,
  'Beautiful course but quite challenging. The facilities are top-notch, especially the restaurant. Worth the visit!',
  4,
  '550e8400-e29b-41d4-a716-446655440002'::uuid
),
(
  '770e8400-e29b-41d4-a716-446655440003'::uuid,
  'Thomas Müller',
  '2024-02-01T09:00:00Z'::timestamptz,
  'Great value for money. The course is in good condition and the 27-hole layout offers variety. Will come back!',
  4,
  '550e8400-e29b-41d4-a716-446655440003'::uuid
),
(
  '770e8400-e29b-41d4-a716-446655440004'::uuid,
  'Sarah Johnson',
  '2024-02-10T16:45:00Z'::timestamptz,
  'Amazing experience! The course design is fantastic and the views are stunning. Perfect for a weekend getaway.',
  5,
  '550e8400-e29b-41d4-a716-446655440001'::uuid
)
ON CONFLICT (id) DO NOTHING;

