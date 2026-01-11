// Nuotraukų kategorijų ir kelių konfigūracija

interface ImageCategory {
  path: string;
  products: string[];
}

export const IMAGE_CATEGORIES: Record<string, ImageCategory> = {
  buckets: {
    path: '/images/products/buckets/',
    products: [
      'universalus-kausas',
      'ekskavatoriaus-planiravimo-kausas',
      'hidraulinis-planiravimo-kausas',
      'lengvu-medziagu-kausas',
      'universalus-kausas-su-griebtuvu',
      'lyginimo-kausas',
      'betono-maisymo-kausas',
      'krautuvu-sniego-kausas'
    ]
  },
  grapples: {
    path: '/images/products/grapples/',
    products: [
      'dvieju-zandu-kausas',
      'dvieju-zandu-kausas-cbs',
      'rastu-griebtuvas',
      'universalus-griebtuvai-hardox',
      'akmenu-zvyro-kausas',
      'daugiafunkcis-griebtuvas-hardox'
    ]
  },
  spreaders: {
    path: '/images/products/spreaders/',
    products: [
      'atv-utv-smelio-barstytuvas',
      'stumiamas-smelio-barstytuvas-sp60',
      'betono-maisymo-kausas'
    ]
  },
  blades: {
    path: '/images/products/blades/',
    products: [
      'atv-utv-sniego-peilis',
      'sniego-plugas-krautuvui',
      'zemes-valymo-greblys'
    ]
  },
  trailers: {
    path: '/images/products/trailers/',
    products: [
      'atv-utv-priekabos',
      'mobilios-rampos',
      'stacionarios-rampos',
      'konteinerio-rampa-krautuvams'
    ]
  },
  mounting: {
    path: '/images/products/mounting/',
    products: [
      'tvirtinimo-laikikliai',
      'hardox-kablio-keltuvo-konteineriai',
      'padeklu-sakes',
      'krautuvu-sakes-telehandler'
    ]
  },
  special: {
    path: '/images/products/special/',
    products: [
      'stogo-santvaru-presas',
      'sakinio-krautuvo-savivarte-talpa',
      'saugos-kopeteles-su-platforma',
      'kelmu-rovimo-sakes'
    ]
  }
};

export const getProductImagePath = (productSlug: string, variant: 'main' | 'side' | 'detail' = 'main') => {
  // Rasti kategoriją pagal produkto slug
  for (const [, category] of Object.entries(IMAGE_CATEGORIES)) {
    if (category.products.includes(productSlug)) {
      return `${category.path}${productSlug}-${variant}.webp`;
    }
  }
  
  // Fallback į bendrą katalogą
  return `/images/products/${productSlug}-${variant}.webp`;
};

export const getCategoryHeroImage = (categoryKey: string) => {
  return `/images/categories/${categoryKey}-hero.webp`;
};

// Nuotraukų optimizavimo nustatymai
export const IMAGE_OPTIMIZATION = {
  quality: {
    hero: 85,
    product: 80,
    thumbnail: 75
  },
  sizes: {
    hero: { width: 1920, height: 1080 },
    product: { width: 800, height: 600 },
    thumbnail: { width: 400, height: 300 },
    gallery: { width: 1200, height: 800 }
  },
  formats: ['webp', 'jpeg'] as const,
  maxFileSize: {
    hero: 500, // KB
    product: 200, // KB
    thumbnail: 100 // KB
  }
} as const;