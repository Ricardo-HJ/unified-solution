-- Golfamore API Database Schema for Supabase
-- This migration creates all necessary tables for courses, offers, and reviews

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  url TEXT,
  image TEXT,
  telephone VARCHAR(50),
  price_range VARCHAR(10),
  number_of_holes INTEGER,
  course_type VARCHAR(50),
  facilities TEXT[], -- Array of facility names
  opening_hours VARCHAR(100),
  -- Address fields
  street_address VARCHAR(255),
  address_locality VARCHAR(100),
  address_region VARCHAR(100),
  postal_code VARCHAR(20),
  address_country VARCHAR(2), -- ISO 3166-1 alpha-2
  -- Geo coordinates
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  -- Aggregate rating (can be calculated from reviews)
  aggregate_rating_value DECIMAL(3, 2),
  aggregate_review_count INTEGER DEFAULT 0,
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Offers table
CREATE TABLE IF NOT EXISTS offers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  url TEXT,
  price DECIMAL(10, 2) NOT NULL,
  price_currency VARCHAR(3) NOT NULL DEFAULT 'EUR',
  availability VARCHAR(50) DEFAULT 'https://schema.org/InStock',
  valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
  valid_through TIMESTAMP WITH TIME ZONE,
  price_valid_until DATE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  category VARCHAR(100),
  seller_name VARCHAR(255) DEFAULT 'Golfamore',
  seller_url TEXT DEFAULT 'https://golfamore.com',
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_name VARCHAR(255) NOT NULL,
  date_published TIMESTAMP WITH TIME ZONE NOT NULL,
  review_body TEXT NOT NULL,
  rating_value INTEGER NOT NULL CHECK (rating_value >= 1 AND rating_value <= 5),
  best_rating INTEGER DEFAULT 5,
  worst_rating INTEGER DEFAULT 1,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_courses_country ON courses(address_country);
CREATE INDEX IF NOT EXISTS idx_courses_locality ON courses(address_locality);
CREATE INDEX IF NOT EXISTS idx_offers_course_id ON offers(course_id);
CREATE INDEX IF NOT EXISTS idx_offers_valid_dates ON offers(valid_from, valid_through);
CREATE INDEX IF NOT EXISTS idx_reviews_course_id ON reviews(course_id);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON reviews(rating_value);
CREATE INDEX IF NOT EXISTS idx_reviews_date_published ON reviews(date_published DESC);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_offers_updated_at BEFORE UPDATE ON offers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update aggregate rating when reviews change
CREATE OR REPLACE FUNCTION update_course_aggregate_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE courses
  SET 
    aggregate_rating_value = (
      SELECT AVG(rating_value::DECIMAL)
      FROM reviews
      WHERE course_id = COALESCE(NEW.course_id, OLD.course_id)
    ),
    aggregate_review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE course_id = COALESCE(NEW.course_id, OLD.course_id)
    )
  WHERE id = COALESCE(NEW.course_id, OLD.course_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

-- Trigger to update aggregate rating on review insert/update/delete
CREATE TRIGGER update_rating_on_review_insert
  AFTER INSERT ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_course_aggregate_rating();

CREATE TRIGGER update_rating_on_review_update
  AFTER UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_course_aggregate_rating();

CREATE TRIGGER update_rating_on_review_delete
  AFTER DELETE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_course_aggregate_rating();

-- Enable Row Level Security (RLS) - Public read access only
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (no authentication required)
CREATE POLICY "Public read access for courses" ON courses
  FOR SELECT USING (true);

CREATE POLICY "Public read access for offers" ON offers
  FOR SELECT USING (true);

CREATE POLICY "Public read access for reviews" ON reviews
  FOR SELECT USING (true);

-- Comments for documentation
COMMENT ON TABLE courses IS 'Golf courses with schema.org GolfCourse structure';
COMMENT ON TABLE offers IS 'Golf course offers and deals with schema.org Offer structure';
COMMENT ON TABLE reviews IS 'Golf course reviews with schema.org Review structure';

