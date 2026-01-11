/*
  # Add materials column to products table

  1. Changes
    - Add `materials` column to products table as text array
    - Update all existing products with default materials: S355, Hardox 450, Hardox 500

  2. Notes
    - Materials field will store array of material types used for each product
    - All products will have the standard materials by default
*/

-- Add materials column
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'materials'
  ) THEN
    ALTER TABLE products ADD COLUMN materials text[] DEFAULT ARRAY['S355', 'Hardox 450', 'Hardox 500'];
  END IF;
END $$;

-- Update all existing products to have the standard materials
UPDATE products
SET materials = ARRAY['S355', 'Hardox 450', 'Hardox 500']
WHERE materials IS NULL OR materials = ARRAY[]::text[];