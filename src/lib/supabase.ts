import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  slug: string;
  image: string;
  name_lt: string;
  name_en: string;
  name_ru: string;
  excerpt_lt: string;
  excerpt_en: string;
  excerpt_ru: string;
  description_lt: string;
  description_en: string;
  description_ru: string;
  features_lt: string[];
  features_en: string[];
  features_ru: string[];
  specs_table: {
    headers: {
      lt: string[];
      en: string[];
      ru: string[];
    };
    rows: string[][];
  } | null;
  created_at: string;
  updated_at: string;
};
