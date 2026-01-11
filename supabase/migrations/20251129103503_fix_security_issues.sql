/*
  # Fix Security Issues

  ## Changes
  
  1. Add indexes for foreign keys
    - Index on `product_images.product_id` for better join performance
    - Index on `products.category_id` for better join performance
  
  2. Fix function search path
    - Make `update_updated_at_column` function secure by setting search_path
  
  ## Security Improvements
  
  - Foreign key indexes improve query performance and prevent slow joins
  - Immutable search_path prevents SQL injection vulnerabilities
*/

-- Add index for product_images.product_id foreign key
CREATE INDEX IF NOT EXISTS idx_product_images_product_id 
  ON product_images(product_id);

-- Add index for products.category_id foreign key
CREATE INDEX IF NOT EXISTS idx_products_category_id 
  ON products(category_id);

-- Recreate update_updated_at_column function with secure search_path
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;