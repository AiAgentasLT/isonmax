import { useState, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Construction, Search, ArrowRight, Container, Forklift, CarFront, Mountain, Combine, Factory, Boxes } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { CATALOG } from '@/data/catalog';
import SEOHead from '@/components/SEOHead';
import { useLocalizedPath } from '@/lib/i18nUtils';

interface ProductsProps {
  onOpenQuote: (productName?: string) => void;
}

const PRODUCT_CATEGORIES = [
  {
    id: 'excavator',
    icon: Construction,
    categoryId: 'excavator-attachments'
  },
  {
    id: 'wheel-loader',
    icon: Combine,
    categoryId: 'wheel-loader-attachments'
  },
  {
    id: 'hook-containers',
    icon: Container,
    categoryId: 'hook-containers'
  },
  {
    id: 'forklift',
    icon: Forklift,
    categoryId: 'forklift'
  },
  {
    id: 'atv',
    icon: CarFront,
    categoryId: 'atv-accessories'
  },
  {
    id: 'peat',
    icon: Mountain,
    categoryId: 'peat'
  },
  {
    id: 'ramps',
    icon: Factory,
    categoryId: 'ramps'
  },
  {
    id: 'all',
    icon: Boxes,
    categoryId: null
  }
];

// Get category title based on current language
const getCategoryTitle = (categoryId: string, language: string) => {
  const titles: Record<string, Record<string, string>> = {
    all: {
      lt: 'Kiti nestandartiniai projektai',
      en: 'Other Custom Projects',
      ru: 'Другие нестандартные проекты'
    },
    excavator: {
      lt: 'Ekskavatorių priedai',
      en: 'Excavator Attachments',
      ru: 'Навесное оборудование для экскаваторов'
    },
    'wheel-loader': {
      lt: 'Ratinių krautuvų priedai',
      en: 'Wheel Loader Attachments',
      ru: 'Навесное оборудование для фронтальных погрузчиков'
    },
    'hook-containers': {
      lt: 'Hook tipo užtraukiami konteineriai',
      en: 'Hook Lift Containers',
      ru: 'Крюковые контейнеры'
    },
    forklift: {
      lt: 'Šakinių krautuvų priedai',
      en: 'Forklift Attachments',
      ru: 'Навесное оборудование для вилочных погрузчиков'
    },
    atv: {
      lt: 'ATV priedai',
      en: 'ATV Attachments',
      ru: 'Навесное оборудование для ATV'
    },
    peat: {
      lt: 'Durpyno technika ir priedai',
      en: 'Peat Equipment and Attachments',
      ru: 'Торфяное оборудование и навесное'
    },
    ramps: {
      lt: 'Rampos',
      en: 'Ramps',
      ru: 'Рампы'
    }
  };

  return titles[categoryId]?.[language] || titles[categoryId]?.['lt'] || categoryId;
};

const getCategorySubtitle = (categoryId: string, language: string) => {
  const subtitles: Record<string, Record<string, string>> = {
    all: {
      lt: 'Individualūs sprendimai pagal kliento poreikius',
      en: 'Individual solutions according to customer needs',
      ru: 'Индивидуальные решения в соответствии с потребностями клиента'
    },
    excavator: {
      lt: 'Kaušai, griebiai ir kiti priedai ekskavatoriams',
      en: 'Buckets, grabs and other attachments for excavators',
      ru: 'Ковши, захваты и другое навесное оборудование для экскаваторов'
    },
    'wheel-loader': {
      lt: 'Universalūs kaušai ir įrankiai ratiniams krautuvams',
      en: 'Universal buckets and tools for wheel loaders',
      ru: 'Универсальные ковши и инструменты для фронтальных погрузчиков'
    },
    'hook-containers': {
      lt: 'Hardox konteineriai kablio keltuvo sistemoms',
      en: 'Hardox containers for hooklift systems',
      ru: 'Контейнеры Hardox для систем крюкового подъема'
    },
    forklift: {
      lt: 'Sniego peiliai, kaušai ir kiti priedai šakiniams krautuvams',
      en: 'Snow blades, buckets and other attachments for forklifts',
      ru: 'Снежные ножи, ковши и другое навесное оборудование для вилочных погрузчиков'
    },
    atv: {
      lt: 'Priekabos, barstytuvo ir sniego peiliai ATV/UTV',
      en: 'Trailers, spreaders and snow blades for ATV/UTV',
      ru: 'Прицепы, разбрасыватели и снежные ножи для ATV/UTV'
    },
    peat: {
      lt: 'Specializuotos priekabos durpių ir lengvų medžiagų transportavimui',
      en: 'Specialized trailers for peat and light materials transport',
      ru: 'Специализированные прицепы для транспортировки торфа и легких материалов'
    },
    ramps: {
      lt: 'Rampos sunkiajai technikai',
      en: 'Ramps for heavy equipment',
      ru: 'Рампы для тяжелой техники'
    }
  };

  return subtitles[categoryId]?.[language] || subtitles[categoryId]?.['lt'] || categoryId;
};

export default function Products({ onOpenQuote }: ProductsProps) {
  const { t, i18n } = useTranslation();
  const getPath = useLocalizedPath();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
      setTimeout(() => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [searchParams]);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setTimeout(() => {
      productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Get all products from CATALOG
  const allProductsRaw = CATALOG.flatMap(category =>
    category.products.map(product => ({
      ...product,
      categoryId: category.id,
      categorySlug: category.slug,
      image: product.image || `/images/products/${product.slug}/cover.webp`,
      // Get localized name and summary
      displayName: i18n.language === 'en' ? (product.nameEn || product.nameLt) :
                   i18n.language === 'ru' ? (product.nameRu || product.nameLt) :
                   product.nameLt,
      displaySummary: i18n.language === 'en' ? (product.summaryEn || product.summary) :
                      i18n.language === 'ru' ? (product.summaryRu || product.summary) :
                      product.summary
    }))
  );

  // Remove duplicates when showing "all" products
  const allProducts = selectedCategory === 'all'
    ? allProductsRaw.filter((product, index, self) => {
        // Keep only the first occurrence of each unique product
        return index === self.findIndex(p => {
          // Check for exact name match
          if (p.nameLt === product.nameLt) return true;

          // Check if they share the same main image - if so, they're duplicates
          const sameImage = p.image === product.image;

          // If they have the same image, they're duplicates regardless of name
          return sameImage;
        });
      })
    : allProductsRaw;

  // Filter products based on search and category
  const filteredProducts = allProducts.filter(product => {
    // Category filter
    if (selectedCategory !== 'all') {
      const category = PRODUCT_CATEGORIES.find(cat => cat.id === selectedCategory);
      if (category && category.categoryId && product.categoryId !== category.categoryId) {
        return false;
      }
    }

    // Search filter
    if (!searchTerm) return true;

    const searchLower = searchTerm.toLowerCase();
    return (
      product.displayName.toLowerCase().includes(searchLower) ||
      product.displaySummary.toLowerCase().includes(searchLower)
    );
  });

  return (
    <>
      <SEOHead
        title={t('catalog.title')}
        description="Metalo gamybos produktų katalogas: kaušai, priekabos, konteineriai, CNC gaminiai. Profesionalūs sprendimai verslui."
      />

      {/* Header Section - Black Background */}
      <div className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              {t('catalog.title')}
            </h1>
            <Button
              onClick={() => onOpenQuote()}
              className="btn-primary rounded-2xl px-8 py-4 text-lg hover-lift whitespace-nowrap"
            >
              {t('cta.submitRequest')}
            </Button>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">{t('catalog.categories')}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.id)}
                    className={`p-6 rounded-xl border transition-all duration-200 text-left hover-lift ${
                      isActive
                        ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                        : 'bg-zinc-900/50 border-white/10 text-white hover:bg-zinc-800/60 hover:border-white/15'
                    }`}
                  >
                    <h3 className="font-semibold text-base md:text-lg mb-3">{getCategoryTitle(category.id, i18n.language)}</h3>
                    <p className="text-sm text-white/60">{getCategorySubtitle(category.id, i18n.language)}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-10">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60" />
            <Input
              type="text"
              placeholder={t('catalog.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-4 text-lg bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
            />
          </div>
        </div>
      </div>

      {/* Products Section - Honeycomb Background */}
      <div
        className="relative min-h-screen py-16 md:py-24 bg-black"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: '400px 350px'
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="mx-auto max-w-7xl px-6 md:px-10 relative">
          <div ref={productsRef}>
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-white">
              {searchTerm || selectedCategory !== 'all'
                ? `${t('catalog.found')}: ${filteredProducts.length}`
                : t('catalog.allProducts')
              }
            </h2>
            {!searchTerm && selectedCategory === 'all' && (
              <p className="text-white/70 text-lg mt-2">{t('catalog.allProductsSubtitle')}</p>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden rounded-xl border border-white/10 bg-zinc-900/80 backdrop-blur shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-800/80 hover:border-white/15 hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
              >
                {/* Product Image */}
                <div className="aspect-[3/2] rounded-t-xl border-b border-white/10 bg-zinc-900/50 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.nameLt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    width="400"
                    height="267"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="text-center text-white">
                            <div class="text-3xl mb-2">📷</div>
                            <p class="text-sm text-zinc-200">${product.displayName}</p>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>

                {/* Product Content */}
                <CardContent className="p-8 bg-zinc-900/50">
                  <h3 className="font-semibold text-lg md:text-xl text-white group-hover:text-sky-300 transition-colors mb-3">
                    {product.displayName}
                  </h3>
                  <p className="text-white/90 text-base leading-relaxed mb-6 line-clamp-3">
                    {product.displaySummary}
                  </p>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3">
                    <Button 
                      asChild
                      variant="outline"
                      className="w-full py-3 text-base border-white/20 text-white hover:bg-sky-500/20 hover:border-sky-500/50 hover:text-sky-300"
                    >
                      <Link to={getPath(`/produktai/${product.categorySlug}/${product.slug}`)} className="flex items-center justify-center gap-2">
                        {t('catalog.viewProduct')}
                        <ArrowRight className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button 
                      onClick={() => onOpenQuote(product.displayName)}
                      className="w-full py-3 text-base btn-primary"
                    >
                      {t('catalog.getQuote')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Factory className="h-20 w-20 text-white/40 mx-auto mb-6" />
              <p className="text-white/70 text-xl md:text-2xl mb-2">{t('catalog.noProducts')}</p>
              <p className="text-white/60 text-base">{t('catalog.tryDifferent')}</p>
            </div>
          )}
          </div>
        </div>
      </div>
    </>
  );
}