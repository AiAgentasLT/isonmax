import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
}

export default function SEOHead({ title, description, canonical, ogImage }: SEOHeadProps) {
  const { i18n } = useTranslation();
  const location = useLocation();
  
  const baseUrl = 'https://ison.lt';
  const currentUrl = `${baseUrl}${location.pathname}`;
  
  const defaultTitle = {
    lt: 'ISON LT - Preciziška metalo gamyba | CNC apdirbimas, suvirinimas',
    en: 'ISON LT - Precision metal fabrication | CNC machining, welding',
    ru: 'ISON LT - Точная металлообработка | CNC обработка, сварка'
  };
  
  const defaultDescription = {
    lt: 'ISON LT specializuojasi preciziškoj metalo gamyboj: CNC apdirbimas, lakštinio metalo pjovimas, lenkimas, suvirinimas ir paviršiaus padengimas. Profesionalūs B2B sprendimai Lietuvoje ir ES.',
    en: 'ISON LT specializes in precision metal fabrication: CNC machining, sheet metal cutting, bending, welding and surface finishing. Professional B2B solutions in Lithuania and EU.',
    ru: 'ISON LT специализируется на точной металлообработке: CNC обработка, резка листового металла, гибка, сварка и финишная обработка. Профессиональные B2B решения в Литве и ЕС.'
  };

  const pageTitle = title || defaultTitle[i18n.language as keyof typeof defaultTitle] || defaultTitle.lt;
  const pageDescription = description || defaultDescription[i18n.language as keyof typeof defaultDescription] || defaultDescription.lt;
  const canonicalUrl = canonical || currentUrl;

  // Generate hreflang URLs
  const generateHreflangUrls = () => {
    const currentPath = location.pathname;
    let basePath = currentPath;
    
    // Remove language prefix if exists
    const langPattern = /^\/(lt|en|ru)(\/|$)/;
    if (langPattern.test(currentPath)) {
      basePath = currentPath.replace(langPattern, '/');
    }
    
    return {
      lt: basePath === '/' ? baseUrl : `${baseUrl}${basePath}`,
      en: basePath === '/' ? `${baseUrl}/en` : `${baseUrl}/en${basePath}`,
      ru: basePath === '/' ? `${baseUrl}/ru` : `${baseUrl}/ru${basePath}`
    };
  };

  const hreflangUrls = generateHreflangUrls();

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Hreflang tags */}
      <link rel="alternate" hrefLang="lt" href={hreflangUrls.lt} />
      <link rel="alternate" hrefLang="en" href={hreflangUrls.en} />
      <link rel="alternate" hrefLang="ru" href={hreflangUrls.ru} />
      <link rel="alternate" hrefLang="x-default" href={hreflangUrls.lt} />
      
      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={i18n.language === 'lt' ? 'lt_LT' : i18n.language === 'en' ? 'en_US' : 'ru_RU'} />
      <meta property="og:locale:alternate" content="lt_LT" />
      <meta property="og:locale:alternate" content="en_US" />
      <meta property="og:locale:alternate" content="ru_RU" />
      {ogImage && <meta property="og:image" content={ogImage} />}
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  );
}