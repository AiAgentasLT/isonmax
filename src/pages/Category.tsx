import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Factory, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATALOG } from "@/data/catalog";
import { getSubcategoriesByCategory } from "@/data/subcategories";
import Section from "@/components/Section";

interface CategoryProps {
  onOpenQuote: () => void;
}

type CategoryItem = {
  model: string;
  spec: Record<string, string>;
} | {
  tableTitleLt?: string;
  group?: string;
  rows: Array<{
    model: string;
    spec: Record<string, string>;
  }>;
};

export default function Category({ onOpenQuote }: CategoryProps) {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const category = CATALOG.find(c => c.slug === slug);

  const categoryId = slug === 'ekskavatoriams' ? 'excavator' :
                     slug === 'ratiniams-krautuvams' ? 'wheel-loader' :
                     slug === 'containers' ? 'hook-containers' :
                     slug === 'sakiniams-krautuvams' ? 'forklift' :
                     slug === 'atv-priedai' ? 'atv-accessories' :
                     slug === 'durpyno-technika' ? 'peat' :
                     slug === 'mobilios-ir-stacionarios-rampos' ? 'ramps' :
                     slug === 'buckets' ? 'excavator' :
                     slug === 'blades' ? 'forklift' :
                     slug === 'trailers' ? 'peat' : '';

  const subcategories = categoryId ? getSubcategoriesByCategory(categoryId) : [];

  const getCategoryTitle = (cat: typeof category) => {
    if (!cat) return '';
    return i18n.language === 'en' ? cat.titleEn :
           i18n.language === 'ru' ? cat.titleRu :
           cat.titleLt;
  };

  const getCategoryDescription = (cat: typeof category) => {
    if (!cat) return '';
    return cat.description;
  };

  const getSubcategoryName = (subcat: any) => {
    return i18n.language === 'en' ? subcat.nameEn :
           i18n.language === 'ru' ? subcat.nameRu :
           subcat.nameLt;
  };

  const getProductName = (product: any) => {
    return i18n.language === 'en' ? product.nameEn :
           i18n.language === 'ru' ? product.nameRu :
           product.nameLt;
  };

  if (!category) {
    return (
      <Section className="py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">{t('catalog.notFound')}</h1>
          <Link
            to="/produktai"
            className="text-sky-400 hover:underline focus-ring rounded"
          >
            {t('product.backToProducts')}
          </Link>
        </div>
      </Section>
    );
  }

  const categoryTitle = getCategoryTitle(category);
  const categoryDescription = getCategoryDescription(category);

  return (
    <>
      {/* Sticky subheader */}
      <div className="sticky top-16 z-40 border-b border-white/10 bg-black/80 backdrop-blur">
        <Section className="py-4">
          <div className="flex items-center justify-between">
            <div>
              <nav className="text-sm text-white/70 mb-1">
                <Link
                  to="/produktai"
                  className="hover:text-white focus-ring rounded"
                >
                  {t('nav.products')}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-zinc-50">{categoryTitle}</span>
              </nav>
              <h1 className="text-xl font-bold text-white">{categoryTitle}</h1>
            </div>
            <Link
              to="/produktai"
              className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 focus-ring rounded"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('catalog.backToCategories')}
            </Link>
          </div>
        </Section>
      </div>

      <Section className="py-12 scroll-mt-nav">
        {/* Category header */}
        <div className="relative overflow-hidden card-base rounded-2xl mb-8">
          <div className="w-full h-[240px] md:h-[320px] bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900 flex items-center justify-center">
            <div className="text-center text-white">
              <Factory className="h-16 w-16 mx-auto mb-4 text-zinc-400" />
              <h2 className="text-2xl md:text-3xl font-bold">{categoryTitle}</h2>
            </div>
          </div>
          <div className="p-6">
            <p className="text-white">{categoryDescription}</p>
          </div>
        </div>

        {/* Subcategories Grid */}
        {subcategories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">{t('catalog.productTypes')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subcategories.map((subcategory) => (
                <div
                  key={subcategory.id}
                  className="card-base rounded-2xl p-6 hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-sky-500/10 group-hover:bg-sky-500/20 transition-colors">
                      <Package className="h-6 w-6 text-sky-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1 group-hover:text-sky-400 transition-colors">
                        {getSubcategoryName(subcategory)}
                      </h3>
                      <p className="text-sm text-white/60">{t('cta.learnMore')} →</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product cards */}
        {category.products && category.products.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">{t('nav.products')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.products.map((product) => (
                <Link
                  key={product.id}
                  to={`/produktai/${category.slug}/${product.slug}`}
                  className="card-base rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-zinc-800">
                    <img
                      src={product.image}
                      alt={getProductName(product)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-white mb-2 group-hover:text-sky-400 transition-colors">
                      {getProductName(product)}
                    </h3>
                    <p className="text-sm text-white/70 line-clamp-2">
                      {product.summary}
                    </p>
                    <div className="mt-4 text-sky-400 text-sm font-medium">
                      {t('cta.learnMore')} →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Legacy items support - remove this section if not needed */}
        {(category as any).items && (category as any).items.length > 0 && (
          <div className="space-y-8 mb-8">
            {(category as any).items.map((item: CategoryItem, idx: number) => {
              if ('spec' in item) {
                // Simple product with specs
                const headers = Object.keys(item.spec);
                return (
                  <div
                    key={idx}
                    className="overflow-x-auto card-base rounded-2xl relative"
                    style={{
                      backgroundImage: 'url("/images/honeycomb copy.png")',
                      backgroundRepeat: 'repeat',
                      backgroundPosition: '0 0',
                      backgroundSize: '400px 350px'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
                    <div className="relative z-10">
                      <div className="px-4 py-3 bg-white/3">
                        <h3 className="font-semibold text-white">{item.model}</h3>
                      </div>
                      <table className="w-full text-sm">
                        <thead className="bg-white/5">
                          <tr>
                            <th className="p-3 text-left text-white font-semibold">Model</th>
                            {headers.map(header => (
                              <th key={header} className="p-3 text-left text-white font-semibold">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="even:bg-white/5">
                            <td className="p-3 text-white font-medium">{item.model}</td>
                            {headers.map(header => (
                              <td key={header} className="p-3 text-white">{item.spec[header]}</td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              } else if ('rows' in item) {
                // Table with multiple rows
                const allHeaders = new Set<string>();
                item.rows.forEach((row) => {
                  Object.keys(row.spec).forEach(key => allHeaders.add(key));
                });
                const headers = Array.from(allHeaders);

                return (
                  <div
                    key={idx}
                    className="overflow-x-auto card-base rounded-2xl relative"
                    style={{
                      backgroundImage: 'url("/images/honeycomb copy.png")',
                      backgroundRepeat: 'repeat',
                      backgroundPosition: '0 0',
                      backgroundSize: '400px 350px'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
                    <div className="relative z-10">
                      <div className="px-4 py-3 bg-white/3">
                        <h3 className="font-semibold text-white">
                          {item.tableTitleLt || item.group}
                        </h3>
                      </div>
                      <table className="w-full text-sm">
                        <thead className="bg-white/5 sticky top-0">
                          <tr>
                            <th className="p-3 text-left text-white font-semibold">Model</th>
                            {headers.map(header => (
                              <th key={header} className="p-3 text-left text-white font-semibold">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {item.rows.map((row, rowIdx: number) => (
                            <tr key={rowIdx} className="even:bg-white/5 hover:bg-white/10">
                              <td className="p-3 text-white font-medium">{row.model}</td>
                              {headers.map(header => (
                                <td key={header} className="p-3 text-white">{row.spec[header] || '—'}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onOpenQuote}
            className="btn-primary rounded-2xl px-6 py-2 focus-ring"
          >
            {t('cta.getQuote')}
          </Button>
          <Button
            asChild
            variant="outline"
            className="btn-outline rounded-2xl px-6 py-2 focus-ring"
          >
            <Link to="/produktai">← {t('catalog.backToCategories')}</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}