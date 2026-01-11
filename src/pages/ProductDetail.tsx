import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Mail, ChevronDown, ChevronUp, Factory, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Section from '@/components/Section';
import SEOHead from '@/components/SEOHead';
import { CATALOG } from '@/data/catalog';
import { supabase } from '@/lib/supabase';
import { useLocalizedPath } from '@/lib/i18nUtils';

// Map category slug to Products.tsx category ID
const getCategoryIdFromSlug = (slug: string | undefined): string | null => {
  if (!slug) return null;

  const mapping: Record<string, string> = {
    'ekskavatoriams': 'excavator',
    'ratiniams-krautuvams': 'wheel-loader',
    'hook-konteineriai': 'hook-containers',
    'sakiniu-krautuvu-priedai': 'forklift',
    'atv-priedai': 'atv',
    'durpyno-technika': 'peat',
    'mobilios-ir-stacionarios-rampos': 'ramps'
  };

  return mapping[slug] || null;
};

interface ProductDetailProps {
  onOpenQuote: (productName?: string) => void;
}

interface FAQ {
  q: string;
  a: string;
}

function FullScreenImage({
  images,
  currentIndex,
  alt,
  onClose,
  onNext,
  onPrev
}: {
  images: string[];
  currentIndex: number;
  alt: string;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-ring z-10"
        aria-label="Close"
      >
        <X className="h-6 w-6" />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-ring z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-ring z-10"
            aria-label="Next image"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </>
      )}

      <img
        src={images[currentIndex]}
        alt={`${alt} ${currentIndex + 1}`}
        className="max-w-full max-h-full object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
}

function SpecificationsTable({ specsTable, language }: { specsTable: any; language: string }) {
  if (!specsTable || !specsTable.headers || !specsTable.rows) {
    return null;
  }

  let headers: any[];
  if (specsTable.headers.lt || specsTable.headers.en || specsTable.headers.ru) {
    headers = language === 'en' ? specsTable.headers.en :
              language === 'ru' ? specsTable.headers.ru :
              specsTable.headers.lt;
  } else {
    headers = specsTable.headers;
  }

  if (!headers || !Array.isArray(headers)) {
    return null;
  }

  let rows: any[];
  if (specsTable.rows.lt || specsTable.rows.en || specsTable.rows.ru) {
    rows = language === 'en' ? specsTable.rows.en :
           language === 'ru' ? specsTable.rows.ru :
           specsTable.rows.lt;
  } else {
    rows = specsTable.rows;
  }

  if (!rows || !Array.isArray(rows)) {
    return null;
  }

  return (
    <div className="relative overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full text-sm text-left">
        <thead className="text-xs uppercase bg-zinc-900/80 border-b border-white/10">
          <tr>
            {headers.map((header: string, index: number) => (
              <th key={index} scope="col" className="px-6 py-4 text-sky-400 font-semibold whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row: any[], rowIndex: number) => (
            <tr key={rowIndex} className="bg-zinc-900/50 border-b border-white/10 hover:bg-zinc-800/50 transition-colors">
              {row.map((cell: any, cellIndex: number) => (
                <td key={cellIndex} className="px-6 py-4 text-white/90 whitespace-nowrap">
                  {cellIndex === 0 ? (
                    <span className="font-semibold text-sky-400">{cell}</span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FAQSection({ faqs }: { faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (faqs.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {faqs.map((item, index) => (
        <div
          key={index}
          className="relative card border border-white/10 bg-zinc-900/50 overflow-hidden rounded-2xl"
          style={{
            backgroundImage: 'url("/images/honeycomb copy.png")',
            backgroundRepeat: 'repeat',
            backgroundPosition: '0 0',
            backgroundSize: '400px 350px'
          }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="relative z-10 w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors focus-ring rounded-2xl"
          >
            <h4 className="font-semibold text-white pr-4">{item.q}</h4>
            {openIndex === index ? (
              <ChevronUp className="h-5 w-5 text-sky-400 flex-shrink-0" />
            ) : (
              <ChevronDown className="h-5 w-5 text-sky-400 flex-shrink-0" />
            )}
          </button>
          {openIndex === index && (
            <div className="relative z-10 px-6 pb-6">
              <p className="text-white/90 leading-relaxed">{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function RelatedProducts({ currentSlug, currentCategorySlug }: { currentSlug: string; currentCategorySlug: string }) {
  const { t, i18n } = useTranslation();
  const getPath = useLocalizedPath();

  const allProducts = CATALOG.flatMap(category =>
    category.products.map(product => ({
      ...product,
      categorySlug: category.slug,
      categoryTitle: category.titleLt
    }))
  );

  let relatedProducts = allProducts
    .filter(p => p.slug !== currentSlug && p.categorySlug === currentCategorySlug)
    .slice(0, 3);

  if (relatedProducts.length < 3) {
    const additionalProducts = allProducts
      .filter(p => p.slug !== currentSlug && p.categorySlug !== currentCategorySlug)
      .slice(0, 3 - relatedProducts.length);
    relatedProducts = [...relatedProducts, ...additionalProducts];
  }

  if (relatedProducts.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white">{t('sections.relatedProducts')}</h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {relatedProducts.map((product) => {
          const displayName = i18n.language === 'en' ? (product.nameEn || product.nameLt) :
                             i18n.language === 'ru' ? (product.nameRu || product.nameLt) :
                             product.nameLt;
          const displaySummary = i18n.language === 'en' ? (product.summaryEn || product.summary) :
                                i18n.language === 'ru' ? (product.summaryRu || product.summary) :
                                product.summary;

          return (
          <Link key={product.slug} to={getPath(`/produktai/${product.categorySlug}/${product.slug}`)}>
            <Card className="card-premium hover-lift cursor-pointer group h-full">
              <div className="aspect-[3/2] rounded-t-2xl border-b border-white/10 bg-zinc-800/50 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={displayName}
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
                          <div class="text-2xl mb-1">📷</div>
                          <p class="text-xs text-zinc-200">${displayName}</p>
                        </div>
                      `;
                    }
                  }}
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-semibold text-white group-hover:text-sky-300 transition-colors mb-2">
                  {displayName}
                </h4>
                <p className="text-white/90 text-sm leading-relaxed line-clamp-2">
                  {displaySummary}
                </p>
              </CardContent>
            </Card>
          </Link>
          );
        })}
      </div>
    </div>
  );
}

// Sample FAQ data for each product
const FAQ_DATA: Record<string, FAQ[]> = {
  'universalaus-krautuvo-kausas': [
    {
      q: "Ar galima individuali geometrija ir plotis?",
      a: "Taip, gaminame pagal jūsų brėžinius ir išmatavimus."
    },
    {
      q: "Ar darote Hardox versiją?",
      a: "Taip, rekomenduojame intensyviam darbui ar abrazyvinei medžiagai."
    }
  ],
  'ekskavatorius-planiravimo-kausas': [
    {
      q: "Ar galima su hidrauliniu posvyrio mechanizmu?",
      a: "Taip, siūlome ir hidraulinio posvyrio (tilt) versijas."
    },
    {
      q: "Kokie terminai?",
      a: "Standartiškai 2–4 sav., priklausomai nuo komplektacijos."
    }
  ],
  'sakinio-krautuvo-savivarte-talpa': [
    {
      q: "Ar galima nestandartiniai išmatavimai?",
      a: "Taip, prisitaikome prie jūsų darbo zonos ir apkrovų."
    },
    {
      q: "Ar talpa sandari birioms medžiagoms?",
      a: "Taip, darome sandarinimus pagal poreikį."
    }
  ],
  'atv-utv-smelio-barstytuvas': [
    {
      q: "Ar galima guminių ašmenų priedas?",
      a: "Taip, siūlome komplektuojamus priedus pagal poreikį."
    },
    {
      q: "Ar veikia su UTV ir mažais traktoriais?",
      a: "Taip, jungtys ir aukštis pritaikomi."
    }
  ],
  'atv-utv-sniego-plevis': [
    {
      q: "Ar tinka UTV?",
      a: "Taip, komplektuojame reikiamas jungtis ir laikiklius."
    },
    {
      q: "Ar yra guminis ašmuo jautriems paviršiams?",
      a: "Taip, papildomai galime sumontuoti."
    }
  ],
  'hardox-kablio-keltuvo-konteineriai': [
    {
      q: "Ar darote specialios paskirties konteinerius?",
      a: "Taip, nuo granulių iki metalo laužo ar sandarių sprendimų."
    },
    {
      q: "Ar pateikiate brėžinius derinimui?",
      a: "Taip, suderiname brėžinius prieš gamybą."
    }
  ],
  'dvieju-zandu-kausas': [
    {
      q: "Ar gaminate su rotatoriumi?",
      a: "Taip, galime komplektuoti pilną pakabą su rotatoriumi."
    },
    {
      q: "Kokios medžiagos?",
      a: "S355, peiliai iš Hardox; kitos – pagal poreikį."
    }
  ],
  'saugos-kopeteles-su-platforma': [
    {
      q: "Ar galima projektavimas ir montavimas?",
      a: "Taip, pilnas ciklas: projektas, gamyba, montavimas."
    },
    {
      q: "Ar išduodate protokolus?",
      a: "Taip, pateikiame reikiamus dokumentus ir protokolus."
    }
  ],
  'stogo-santvaru-press': [
    {
      q: "Ar galimas automatinis ciklas?",
      a: "Taip, siūlome automatizavimo sprendimus pagal poreikį."
    },
    {
      q: "Kokie terminai?",
      a: "Tipiškai 4–8 sav., priklausomai nuo komplektacijos."
    }
  ],
  'atv-utv-priekaba': [
    {
      q: "Ar tinka mažiems traktoriams?",
      a: "Taip, turime jungčių ir aukščio pritaikymą."
    },
    {
      q: "Ar yra stabdžiai?",
      a: "Pagal poreikį – mechaniniai ar hidrauliniai sprendimai."
    }
  ]
};

export default function ProductDetail({ onOpenQuote }: ProductDetailProps) {
  const { slug, categorySlug } = useParams();
  const { t, i18n } = useTranslation();
  const getPath = useLocalizedPath();
  const [fullScreenIndex, setFullScreenIndex] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Load product from Supabase
  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        // First try to load from Supabase
        const { data: dbProduct, error } = await supabase
          .from('products')
          .select('*')
          .eq('slug', slug)
          .eq('hidden', false)
          .maybeSingle();

        if (!error && dbProduct) {
          // Load product images from product_images table
          const { data: productImages } = await supabase
            .from('product_images')
            .select('url, "order"')
            .eq('product_id', dbProduct.id)
            .order('"order"', { ascending: true });

          const imageUrls = productImages?.map(img => img.url) || [];

          // Use images from product_images table, or fall back to images field, or use single image
          let productImagesList = [];
          if (imageUrls.length > 0) {
            productImagesList = imageUrls;
          } else if (dbProduct.images && Array.isArray(dbProduct.images) && dbProduct.images.length > 0) {
            productImagesList = dbProduct.images;
          } else if (dbProduct.image) {
            productImagesList = [dbProduct.image];
          }

          // Convert specs_table to table format for display
          let specsTableData: any = null;

          if (dbProduct.specs_table && dbProduct.specs_table.headers && dbProduct.specs_table.rows) {
            specsTableData = {
              headers: dbProduct.specs_table.headers,
              rows: dbProduct.specs_table.rows
            };
          }

          const dbProductData = {
            slug: dbProduct.slug,
            nameLt: dbProduct.name_lt,
            nameEn: dbProduct.name_en,
            nameRu: dbProduct.name_ru,
            summary: dbProduct.excerpt_lt,
            summaryEn: dbProduct.excerpt_en,
            summaryRu: dbProduct.excerpt_ru,
            image: dbProduct.image,
            images: productImagesList,
            features: dbProduct.features_lt,
            featuresEn: dbProduct.features_en,
            featuresRu: dbProduct.features_ru,
            specsTable: specsTableData,
            materials: dbProduct.materials || ['S355', 'Hardox 450', 'Hardox 500'],
            displayName: i18n.language === 'en' ? dbProduct.name_en :
                         i18n.language === 'ru' ? dbProduct.name_ru :
                         dbProduct.name_lt,
            displaySummary: i18n.language === 'en' ? dbProduct.excerpt_en :
                            i18n.language === 'ru' ? dbProduct.excerpt_ru :
                            dbProduct.excerpt_lt,
            displayFeatures: i18n.language === 'en' ? dbProduct.features_en :
                             i18n.language === 'ru' ? dbProduct.features_ru :
                             dbProduct.features_lt,
            categorySlug: '',
            categoryTitle: ''
          };

          setProduct(dbProductData);
          setLoading(false);
          return;
        }

        // Fallback to CATALOG if not found in Supabase
        const catalogProduct = CATALOG.flatMap(category =>
          category.products.map(product => {
            // Convert models to specsTable format (only if product doesn't already have specsTable)
            let specsTable = product.specsTable || null;
            if (!specsTable && product.models && product.models.length > 0) {
              const firstModel = product.models[0];
              if (firstModel.specs && firstModel.specs.length > 0) {
                // Filter out 'Modelis' spec if it exists (to avoid duplicate model column)
                const filteredSpecs = firstModel.specs.filter((s: any) =>
                  s.label !== 'Modelis' && s.labelEn !== 'Model' && s.labelRu !== 'Модель'
                );

                const headers = {
                  lt: ['Modelis', ...filteredSpecs.map((s: any) => s.label)],
                  en: ['Model', ...filteredSpecs.map((s: any) => s.labelEn || s.label)],
                  ru: ['Модель', ...filteredSpecs.map((s: any) => s.labelRu || s.label)]
                };
                const rows = product.models.map((model: any) => {
                  const modelFilteredSpecs = model.specs.filter((s: any) =>
                    s.label !== 'Modelis' && s.labelEn !== 'Model' && s.labelRu !== 'Модель'
                  );
                  return [
                    model.model,
                    ...modelFilteredSpecs.map((s: any) => s.value)
                  ];
                });
                specsTable = { headers, rows };
              }
            }

            return {
              ...product,
              categoryTitle: category.titleLt,
              categorySlug: category.slug,
              image: product.image || `/images/products/${product.slug}/cover.webp`,
              images: product.images || (product.image ? [product.image] : []),
              specsTable: specsTable,
              materials: product.materials || ['S355', 'Hardox 450', 'Hardox 500'],
              displayName: i18n.language === 'en' ? (product.nameEn || product.nameLt) :
                           i18n.language === 'ru' ? (product.nameRu || product.nameLt) :
                           product.nameLt,
              displaySummary: i18n.language === 'en' ? (product.summaryEn || product.summary) :
                              i18n.language === 'ru' ? (product.summaryRu || product.summary) :
                              product.summary,
              displayFeatures: i18n.language === 'en' ? (product.featuresEn || product.features) :
                               i18n.language === 'ru' ? (product.featuresRu || product.features) :
                               product.features,
              displayApplications: i18n.language === 'en' ? (product.applicationsEn || product.applications) :
                                   i18n.language === 'ru' ? (product.applicationsRu || product.applications) :
                                   product.applications
            };
          })
        ).find(p => p.slug === slug);

        setProduct(catalogProduct || null);
      } catch (error) {
        console.error('Error loading product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug, i18n.language]);

  useEffect(() => {
    if (fullScreenIndex !== null && product) {
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setFullScreenIndex(null);
        } else if (e.key === 'ArrowRight') {
          const images = product.images || (product.image ? [product.image] : []);
          if (images.length > 1) {
            setFullScreenIndex((prev) => prev !== null ? (prev + 1) % images.length : 0);
          }
        } else if (e.key === 'ArrowLeft') {
          const images = product.images || (product.image ? [product.image] : []);
          if (images.length > 1) {
            setFullScreenIndex((prev) => prev !== null ? (prev - 1 + images.length) % images.length : 0);
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [fullScreenIndex, product]);

  if (loading) {
    return (
      <>
        <SEOHead title="Loading..." />
        <Section className="py-16 md:py-24">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-sky-400 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-white/70">Loading...</p>
          </div>
        </Section>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <SEOHead
          title={t('product.notFound')}
        />
        <Section className="py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">{t('product.notFound')}</h1>
          <Link
            to={getPath('/produktai')}
            className="text-sky-400 hover:underline focus-ring rounded"
          >
            {t('product.backToProducts')}
          </Link>
        </div>
      </Section>
      </>
    );
  }

  const handleSendDrawings = () => {
    onOpenQuote(product.displayName);
  };

  const handleGetQuote = () => {
    onOpenQuote(product.displayName);
  };

  const faqs = FAQ_DATA[product.slug] || [];

  return (
    <>
      <SEOHead
        title={`${product.displayName} | ISON LT`}
        description={product.displaySummary}
      />

      {fullScreenIndex !== null && (product.images || product.image) && (
        <FullScreenImage
          images={product.images || (product.image ? [product.image] : [])}
          currentIndex={fullScreenIndex}
          alt={product.displayName}
          onClose={() => setFullScreenIndex(null)}
          onNext={() => {
            const images = product.images || (product.image ? [product.image] : []);
            setFullScreenIndex((prev) => prev !== null ? (prev + 1) % images.length : 0);
          }}
          onPrev={() => {
            const images = product.images || (product.image ? [product.image] : []);
            setFullScreenIndex((prev) => prev !== null ? (prev - 1 + images.length) % images.length : 0);
          }}
        />
      )}

      {/* Sticky subheader */}
      <div className="sticky top-16 z-40 border-b border-white/10 bg-black/80 backdrop-blur">
        <Section className="py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">{product.displayName}</h1>
            <Link
              to={
                categorySlug
                  ? getPath(`/produktai?category=${getCategoryIdFromSlug(categorySlug)}`)
                  : getPath('/produktai')
              }
              className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 focus-ring rounded"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('cta.backToCatalog')}
            </Link>
          </div>
        </Section>
      </div>

      <div
        className="relative min-h-screen pt-24 pb-12 scroll-mt-nav bg-black"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: 'auto'
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <Section className="relative z-10">
        {/* Hero Image with Gallery */}
        {product.images && product.images.length > 0 ? (
          <div className="space-y-4 mb-8">
            {/* Main Image */}
            <div
              className="relative overflow-hidden card-base rounded-2xl cursor-pointer group"
              onClick={() => setFullScreenIndex(currentImageIndex)}
            >
              <div className="aspect-[3/2] bg-zinc-800/30 flex items-center justify-center overflow-hidden">
                <img
                  src={product.images[currentImageIndex]}
                  alt={`${product.displayName} ${currentImageIndex + 1}`}
                  className={`w-full h-full object-cover ${product.imagePositions?.[currentImageIndex] || 'object-center'} group-hover:scale-105 transition-transform duration-300`}
                  loading="eager"
                  width="1200"
                  height="800"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `
                        <div class="text-center text-white">
                          <div class="text-4xl mb-4">📷</div>
                          <p class="text-lg">${product.displayName}</p>
                        </div>
                      `;
                    }
                  }}
                />
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img: string, index: number) => (
                  <div
                    key={index}
                    className={`relative overflow-hidden rounded-xl cursor-pointer group transition-all ${
                      currentImageIndex === index
                        ? 'ring-2 ring-sky-400'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <div className="aspect-[3/2] bg-zinc-800/30 flex items-center justify-center overflow-hidden">
                      <img
                        src={img}
                        alt={`${product.displayName} ${index + 1}`}
                        className={`w-full h-full object-cover ${product.imagePositions?.[index] || 'object-center'} group-hover:scale-105 transition-transform duration-300`}
                        loading="lazy"
                        width="400"
                        height="267"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : product.image ? (
          <div
            className="relative overflow-hidden card-base rounded-2xl mb-8 cursor-pointer group"
            onClick={() => setFullScreenIndex(0)}
          >
            <div className="aspect-[3/2] bg-zinc-800/30 flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.displayName}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                loading="eager"
                width="1200"
                height="800"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="text-center text-white">
                        <div class="text-4xl mb-4">📷</div>
                        <p class="text-lg">${product.displayName}</p>
                      </div>
                    `;
                  }
                }}
              />
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden card-base rounded-2xl mb-8">
            <div className="aspect-[3/2] bg-zinc-800/30 flex items-center justify-center">
              <div className="text-center text-white">
                <Factory className="h-16 w-16 mx-auto mb-4 text-white/40" />
                <p className="text-lg">{product.displayName}</p>
              </div>
            </div>
          </div>
        )}

        {/* Product Info */}
        <div className="space-y-12">
          {/* Header */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
              {product.displayName}
            </h1>
            <p className="text-lg text-white/90 leading-relaxed max-w-4xl mb-6">
              {product.displaySummary}
            </p>
          </div>

          {/* Specifications */}
          {product.specsTable && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">{t('product.specs')}</h2>
              <SpecificationsTable specsTable={product.specsTable} language={i18n.language} />
            </div>
          )}

          {/* Features */}
          {product.displayFeatures && product.displayFeatures.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">{t('product.features')}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {product.displayFeatures.map((feature: string, index: number) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-3 p-4 card border border-white/10 bg-zinc-900/50 rounded-xl overflow-hidden"
                    style={{
                      backgroundImage: 'url("/images/honeycomb copy.png")',
                      backgroundRepeat: 'repeat',
                      backgroundPosition: '0 0',
                      backgroundSize: '400px 350px'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative z-10 w-2 h-2 bg-sky-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="relative z-10 text-white/90">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Applications */}
          {product.displayApplications && product.displayApplications.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">{t('product.applications')}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {product.displayApplications.map((application: string, index: number) => (
                  <div
                    key={index}
                    className="relative flex items-center gap-3 p-4 card border border-white/10 bg-zinc-900/50 rounded-xl overflow-hidden"
                    style={{
                      backgroundImage: 'url("/images/honeycomb copy.png")',
                      backgroundRepeat: 'repeat',
                      backgroundPosition: '0 0',
                      backgroundSize: '400px 350px'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative z-10 w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                    <span className="relative z-10 text-white/90">{application}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Materials */}
          {product.materials && product.materials.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">{t('product.materials')}</h2>
              <div className="flex flex-wrap gap-3">
                {product.materials.map((material: string, index: number) => {
                  const getMaterialStyle = (mat: string) => {
                    if (mat.includes('S355')) {
                      return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
                    } else if (mat.includes('Hardox 450')) {
                      return 'bg-orange-500/20 text-orange-300 border border-orange-500/30';
                    } else if (mat.includes('Hardox 500')) {
                      return 'bg-red-500/20 text-red-300 border border-red-500/30';
                    }
                    return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
                  };

                  return (
                    <div key={index} className={`px-4 py-2 rounded-xl font-medium ${getMaterialStyle(material)}`}>
                      {material}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={handleGetQuote}
              className="btn-primary rounded-2xl px-8 py-3 hover-lift"
            >
              {t('product.requestQuote')}
            </Button>
            <Button 
              onClick={handleSendDrawings}
              variant="outline"
              className="btn-outline rounded-2xl px-8 py-3 hover-lift"
            >
              <Mail className="h-4 w-4 mr-2" />
              {t('cta.sendDrawings')}
            </Button>
            <Button
              asChild
              variant="outline"
              className="btn-outline rounded-2xl px-8 py-3 hover-lift"
            >
              <Link to={getPath('/kontaktai')}>
                {t('cta.contactUs')}
              </Link>
            </Button>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">{t('sections.faq')}</h2>
            <FAQSection faqs={faqs} />
          </div>

          {/* Related Products */}
          <RelatedProducts currentSlug={product.slug} currentCategorySlug={product.categorySlug} />
        </div>
        </Section>
      </div>
    </>
  );
}