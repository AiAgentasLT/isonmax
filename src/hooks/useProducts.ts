import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  title: string;
  short: string;
  body: string;
  cover: string;
  badges: string[];
  specs?: ProductSpec[];
  displayName?: string;
  displaySummary?: string;
  features?: string[];
}

export function useProducts() {
  const { i18n } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('hidden', false)
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error loading products from Supabase:', error);
          setProducts([]);
          return;
        }

        const lang = i18n.language;
        const allProducts: Product[] = data.map(p => {
          const name = lang === 'en' ? p.name_en : lang === 'ru' ? p.name_ru : p.name_lt;
          const excerpt = lang === 'en' ? p.excerpt_en : lang === 'ru' ? p.excerpt_ru : p.excerpt_lt;
          const description = lang === 'en' ? p.description_en : lang === 'ru' ? p.description_ru : p.description_lt;
          const features = lang === 'en' ? p.features_en : lang === 'ru' ? p.features_ru : p.features_lt;

          return {
            slug: p.slug,
            title: name,
            short: excerpt,
            body: description,
            cover: p.image,
            badges: [],
            specs: p.specs_table?.rows?.map((row: string[]) => ({
              label: row[0],
              value: row.slice(1).join(' / ')
            })) || [],
            displayName: name,
            displaySummary: excerpt,
            features: features
          };
        });

        setProducts(allProducts);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [i18n.language]);

  return {
    products: products,
    loading
  };
}

export function getProductBySlug(products: Product[], slug: string) {
  const product = products.find(p => p.slug === slug);
  return product || null;
}