/*
  # Produktų Lentelės Sukūrimas
  
  ## Apžvalga
  Ši migracija sukuria pilną produktų valdymo sistemą su daugiakalbiu palaikymu.
  
  ## 1. Naujos Lentelės
  
  ### `products` lentelė
  Pagrindine produktų lentelė su šiais laukais:
  - `id` (uuid, primary key) - Unikalus produkto identifikatorius
  - `slug` (text, unique) - URL-friendly produkto identifikatorius
  - `image` (text) - Pagrindines produkto nuotraukos kelias
  - `name_lt` (text) - Produkto pavadinimas lietuviškai
  - `name_en` (text) - Produkto pavadinimas angliškai
  - `name_ru` (text) - Produkto pavadinimas rusiškai
  - `excerpt_lt` (text) - Trumpas aprašymas lietuviškai
  - `excerpt_en` (text) - Trumpas aprašymas angliškai
  - `excerpt_ru` (text) - Trumpas aprašymas rusiškai
  - `description_lt` (text) - Pilnas aprašymas lietuviškai
  - `description_en` (text) - Pilnas aprašymas angliškai
  - `description_ru` (text) - Pilnas aprašymas rusiškai
  - `features_lt` (text[]) - Savybių sąrašas lietuviškai
  - `features_en` (text[]) - Savybių sąrašas angliškai
  - `features_ru` (text[]) - Savybių sąrašas rusiškai
  - `specs_table` (jsonb) - Specifikacijų lentelė (nullable)
  - `created_at` (timestamptz) - Sukūrimo data
  - `updated_at` (timestamptz) - Paskutinio atnaujinimo data
  
  ## 2. Saugumas (RLS)
  
  ### Row Level Security
  - RLS įjungtas `products` lentelei
  - Visi gali skaityti produktus (viešas skaitymas)
  - Tik autentifikuoti vartotojai gali kurti/redaguoti/trinti
  
  ### Politikos
  - **"Anyone can view products"** - Vieši produktų skaitymas
  - **"Authenticated users can insert products"** - Tik autentifikuoti gali pridėti
  - **"Authenticated users can update products"** - Tik autentifikuoti gali redaguoti
  - **"Authenticated users can delete products"** - Tik autentifikuoti gali trinti
  
  ## 3. Indeksai
  - Unikalus indeksas ant `slug` lauko greičiam paieškai
  - Indeksas ant `created_at` rūšiavimui
  
  ## 4. Pastabos
  - Visi tekstiniai laukai naudoja `text` tipą neribotam ilgiui
  - `features` laukai yra `text[]` masyvai
  - `specs_table` yra `jsonb` lankstumui
  - Automatinis laiko žymas su `updated_at` trigger'iu
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  image text NOT NULL DEFAULT '',
  
  -- Multilingual names
  name_lt text NOT NULL DEFAULT '',
  name_en text NOT NULL DEFAULT '',
  name_ru text NOT NULL DEFAULT '',
  
  -- Multilingual excerpts
  excerpt_lt text NOT NULL DEFAULT '',
  excerpt_en text NOT NULL DEFAULT '',
  excerpt_ru text NOT NULL DEFAULT '',
  
  -- Multilingual descriptions
  description_lt text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ru text NOT NULL DEFAULT '',
  
  -- Multilingual features (arrays)
  features_lt text[] NOT NULL DEFAULT '{}',
  features_en text[] NOT NULL DEFAULT '{}',
  features_ru text[] NOT NULL DEFAULT '{}',
  
  -- Specifications table (flexible JSON)
  specs_table jsonb,
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index on slug for fast lookups
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at DESC);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view products (public read access)
CREATE POLICY "Anyone can view products"
  ON products
  FOR SELECT
  USING (true);

-- Policy: Authenticated users can insert products
CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update products
CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete products
CREATE POLICY "Authenticated users can delete products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
