import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Mail, Phone, MapPin, Container, Truck, Layers as BucketIcon, ArrowUpFromLine, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import SEOHead from '@/components/SEOHead';
import { useLocalizedPath } from '@/lib/i18nUtils';

interface HomeProps {
  onOpenQuote: (productName?: string) => void;
}

// Get category title based on current language
const getCategoryTitle = (categoryId: string, language: string) => {
  const titles: Record<string, Record<string, string>> = {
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
    },
    all: {
      lt: 'Kiti nestandartiniai projektai',
      en: 'Other Custom Projects',
      ru: 'Другие нестандартные проекты'
    }
  };

  return titles[categoryId]?.[language] || titles[categoryId]?.['lt'] || categoryId;
};

const getCategorySubtitle = (categoryId: string, language: string) => {
  const subtitles: Record<string, Record<string, string>> = {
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
    },
    all: {
      lt: 'Individualūs sprendimai pagal kliento poreikius',
      en: 'Individual solutions according to customer needs',
      ru: 'Индивидуальные решения в соответствии с потребностями клиента'
    }
  };

  return subtitles[categoryId]?.[language] || subtitles[categoryId]?.['lt'] || categoryId;
};

function Hero({ onOpenQuote }: { onOpenQuote: (productName?: string) => void }) {
  const { t } = useTranslation();
  const getPath = useLocalizedPath();
  
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('kontaktai')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl w-full flex flex-col items-center text-center space-16">
        {/* Logo */}
        <div className="w-full flex items-center justify-center px-6 md:px-10">
          <img
            src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/logo/isonlogomain.png"
            alt="ISON LT"
            className="w-auto h-24 sm:h-32 md:h-36 lg:h-40 xl:h-48 opacity-95"
            loading="eager"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = '<div class="text-center"><h1 class="text-6xl font-bold text-white">ISON LT</h1></div>';
              }
            }}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center space-24 w-full">
          {/* Headline */}
          <h1 className="max-w-4xl text-white font-extrabold tracking-tight leading-tight px-6 md:px-10">
            {t('hero.title')}
          </h1>

          {/* Description */}
          <p className="max-w-3xl text-white/90 leading-relaxed px-6 md:px-10 text-lg">
            {t('hero.subtitle')}
          </p>

          {/* Video Section */}
          <div className="w-full max-w-5xl mt-16 md:px-6 lg:px-10">
            <div className="relative md:rounded-2xl overflow-hidden shadow-2xl bg-zinc-900">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto"
                onError={(e) => {
                  console.error('Video load error:', e);
                  const target = e.target as HTMLVideoElement;
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="aspect-video flex items-center justify-center text-white/70"><p>Video kraunasi...</p></div>';
                  }
                }}
              >
                <source
                  src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/Isonvideo/isonvideo3.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12 px-6 md:px-10">
            <button
              onClick={(e) => { handleScrollToContact(e); onOpenQuote(); }}
              className="btn-primary inline-flex items-center justify-center gap-2 font-semibold touch-target"
            >
              {t('cta.getQuote')}
            </button>
            <Link
              to={getPath('/produktai')}
              className="btn-outline inline-flex items-center justify-center gap-2 font-semibold touch-target"
            >
              {t('cta.viewProjects')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default function Home({ onOpenQuote }: HomeProps) {
  const { t, i18n } = useTranslation();
  const getPath = useLocalizedPath();

  const productCategories = [
    {
      id: 'excavator',
      slug: 'ekskavatoriams',
      icon: BucketIcon,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isoneskavatoriutuscias.jpg?v=3',
    },
    {
      id: 'wheel-loader',
      slug: 'ratiniams-krautuvams',
      icon: Truck,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isonratiniutuscias.jpg?v=3',
    },
    {
      id: 'hook-containers',
      slug: 'containers',
      icon: Container,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isonhooktuscias.jpg?v=3',
    },
    {
      id: 'forklift',
      slug: 'sakiniams-krautuvams',
      icon: ArrowUpFromLine,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isonsakiniutuscias.jpg?v=3',
    },
    {
      id: 'atv',
      slug: 'atv-priedai',
      icon: Truck,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isonatvtuscias.jpg?v=3',
    },
    {
      id: 'peat',
      slug: 'durpyno-technika',
      icon: Container,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isondurpynotuscias.jpg?v=3',
    },
    {
      id: 'ramps',
      slug: 'ramps',
      icon: ArrowUpFromLine,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isonmobiliostuscias.jpg?v=3',
    },
    {
      id: 'all',
      slug: 'kiti-projektai',
      icon: Settings,
      image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/produktumenu/isonkitituscias.jpg?v=3',
    },
  ];
  
  
  return (
    <>
      <SEOHead />
      <main className="relative">
      <Hero onOpenQuote={onOpenQuote} />

      {/* Product Categories Section */}
      <section
        id="produktai"
        className="relative py-16 md:py-24"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: '400px 350px'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-bold text-white tracking-tight">{t('nav.products')}</h2>
          <Button
            asChild
            className="btn-primary rounded-2xl px-6 hover-lift"
          >
            <Link to={getPath('/produktai')}>
              {t('catalog.title')} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productCategories.map((category, index) => {
            const IconComponent = category.icon;
            const gradients = [
              'from-sky-600/30 to-blue-900/30',
              'from-emerald-600/30 to-teal-900/30',
              'from-orange-600/30 to-red-900/30',
              'from-purple-600/30 to-pink-900/30'
            ];

            return (
              <Link
                key={category.id}
                to={`${getPath('/produktai')}?category=${category.id}`}
                className="group"
              >
                <Card className="card-premium hover-lift cursor-pointer overflow-hidden h-full flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden relative bg-gradient-to-br from-zinc-800 to-zinc-900">
                    {category.image ? (
                      <>
                        <img
                          src={category.image}
                          alt={getCategoryTitle(category.id, i18n.language)}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent && !parent.querySelector('.gradient-fallback')) {
                              const gradientDiv = document.createElement('div');
                              gradientDiv.className = `gradient-fallback absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]}`;
                              parent.appendChild(gradientDiv);

                              const iconDiv = document.createElement('div');
                              iconDiv.className = 'absolute inset-0 flex items-center justify-center z-10';
                              iconDiv.innerHTML = `<svg class="h-32 w-32 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`;
                              parent.appendChild(iconDiv);
                            }
                          }}
                        />
                      </>
                    ) : (
                      <>
                        <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]}`} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <IconComponent className="h-32 w-32 text-white/20 group-hover:text-white/30 transition-all group-hover:scale-110 duration-300" />
                        </div>
                      </>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-white group-hover:text-sky-400 transition-colors text-lg md:text-xl mb-1">
                      {getCategoryTitle(category.id, i18n.language)}
                    </h3>
                    <p className="text-white/70 text-xs md:text-sm leading-relaxed line-clamp-2">
                      {getCategorySubtitle(category.id, i18n.language)}
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="apie"
        className="relative py-16 md:py-24"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: '400px 350px'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <h2 className="font-bold text-white mb-12 tracking-tight text-center">{t('sections.about')}</h2>

        <div className="flex justify-center items-center">
          <div className="max-w-3xl text-center">
            <p className="text-white/90 leading-relaxed mb-8">
              {t('about.description')}
            </p>

            <Button
              asChild
              className="btn-primary rounded-2xl px-8 py-3 hover-lift"
            >
              <Link to={getPath('/apie')}>
                {t('cta.learnMore')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="kontaktai"
        className="relative py-16 md:py-24"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: '400px 350px'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <h2 className="font-bold text-white mb-12 tracking-tight">{t('sections.contact')}</h2>
        
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-white/90 mb-8 leading-relaxed">
              Turite projektą? Atsiųskite brėžinius ir gavę informaciją pateiksime pasiūlymą.
            </p>
            
            <div className="space-y-4 mb-8">
              <a
                href="mailto:info@ison.lt"
                className="flex items-center gap-3 text-white/90 hover:text-sky-400 transition-colors focus-ring rounded touch-target"
              >
                <Mail className="h-5 w-5 text-sky-400" />
                info@ison.lt
              </a>
              
              <a 
                href="tel:+37064041452"
                className="flex items-center gap-3 text-white/90 hover:text-sky-400 transition-colors focus-ring rounded touch-target"
              >
                <Phone className="h-5 w-5 text-sky-400" />
                +370 640 41452
              </a>
              
              <a
                href="https://maps.google.com/?q=Liepų+al.+7,+Mažeikiai,+Lithuania"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/90 hover:text-sky-400 transition-colors focus-ring rounded touch-target"
              >
                <MapPin className="h-5 w-5 text-sky-400" />
                Liepų al. 7, Mažeikiai, Lithuania
              </a>
            </div>

            <Button
              asChild
              className="btn-primary rounded-2xl px-8 py-3 hover-lift"
            >
              <Link to={getPath('/kontaktai')}>
                {t('cta.allContacts')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <Card className="card-premium p-8">
            <h3 className="text-xl font-semibold text-white mb-4">{t('contact.quickRequest')}</h3>
            <p className="text-white/90 mb-6">
              {t('contact.quickRequestDesc')}
            </p>
            <Button 
              onClick={() => onOpenQuote()}
              className="w-full btn-primary rounded-2xl py-3 hover-lift"
            >
              {t('cta.getQuote')}
            </Button>
          </Card>
        </div>
        </div>
      </section>
      </main>
    </>
  );
}