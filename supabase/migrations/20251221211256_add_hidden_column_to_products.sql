/*
  # Add hidden column to products table

  1. Changes
    - Add `hidden` boolean column to `products` table (default false)
    - This allows hiding specific products from the catalog without deleting them
  
  2. Notes
    - Existing products will default to visible (hidden = false)
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'hidden'
  ) THEN
    ALTER TABLE products ADD COLUMN hidden BOOLEAN DEFAULT false;
  END IF;
END $$;
