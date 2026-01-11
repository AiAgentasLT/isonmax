/*
  # Add images column to products table
  
  1. Changes
    - Add `images` column to store multiple product images as a JSONB array
    - This allows products to have image galleries
  
  2. Notes
    - Existing `image` column remains for backward compatibility
    - New `images` column stores array of image URLs
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'images'
  ) THEN
    ALTER TABLE products ADD COLUMN images JSONB DEFAULT '[]'::jsonb;
  END IF;
END $$;