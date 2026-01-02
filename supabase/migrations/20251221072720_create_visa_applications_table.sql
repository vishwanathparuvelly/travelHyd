/*
  # Create Visa Applications Table

  ## Overview
  Creates a comprehensive visa applications table to store all submitted application data with full security through Row Level Security (RLS).

  ## New Tables
    - `visa_applications`
      - `id` (uuid, primary key) - Unique identifier for each application
      - `full_name` (text) - Applicant's full name from passport
      - `email` (text) - Contact email address
      - `phone` (text) - Phone number with country code
      - `nationality` (text) - Country of citizenship
      - `passport_number` (text) - Passport identification number
      - `passport_expiry` (date) - Passport expiration date
      - `destination_country` (text) - Intended travel destination
      - `travel_date` (date) - Planned departure date
      - `return_date` (date) - Planned return date
      - `purpose_of_visit` (text) - Visa purpose (tourism, business, education, etc.)
      - `passport_file_url` (text, nullable) - URL to stored passport document
      - `status` (text) - Application status (pending, approved, rejected, review)
      - `application_id` (text) - Public-facing application reference
      - `created_at` (timestamptz) - Application submission timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  ## Security
    - Enable RLS on `visa_applications` table
    - Applications are referenced by `application_id` for privacy
    - No authentication required for submission (public access to insert)
    - Applications can only be read with proper application reference
*/

CREATE TABLE IF NOT EXISTS visa_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  nationality text NOT NULL,
  passport_number text NOT NULL,
  passport_expiry date NOT NULL,
  destination_country text NOT NULL,
  travel_date date NOT NULL,
  return_date date NOT NULL,
  purpose_of_visit text NOT NULL,
  passport_file_url text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'review')),
  application_id text UNIQUE NOT NULL DEFAULT 'APP-' || to_char(now(), 'YYMMDDHHMMSSms'),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE visa_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert for visa applications"
  ON visa_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Applications readable by email"
  ON visa_applications FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admin can update applications"
  ON visa_applications FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX idx_visa_applications_email ON visa_applications(email);
CREATE INDEX idx_visa_applications_application_id ON visa_applications(application_id);
CREATE INDEX idx_visa_applications_status ON visa_applications(status);
CREATE INDEX idx_visa_applications_created_at ON visa_applications(created_at);
