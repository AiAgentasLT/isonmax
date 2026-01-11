import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEOHead from '@/components/SEOHead';
import { useLocalizedPath } from '@/lib/i18nUtils';

interface AboutProps {
  onOpenQuote: () => void;
}


export default function About({ onOpenQuote }: AboutProps) {
  const { t } = useTranslation();
  const getPath = useLocalizedPath();
  
  return (
    <>
      <SEOHead
        title={t('about.title')}
        description={t('about.description')}
      />
      <div
        className="relative min-h-screen bg-black"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: '400px 350px'
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24">
      {/* Hero */}
      <div className="text-center mb-16">
        <img
          src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/logo/isonlogomain.png"
          alt="ISON LT"
          className="h-28 sm:h-32 md:h-40 lg:h-48 mx-auto mb-8 opacity-95"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = '<h1 class="text-4xl font-bold text-white">ISON LT</h1>';
            }
          }}
        />
        <h1 className="font-bold text-white mb-6 tracking-tight">
          {t('about.title')}
        </h1>
        <p className="text-white/90 max-w-3xl mx-auto leading-relaxed">
          {t('about.description')}
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="text-center mb-12">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onOpenQuote}
            className="btn-primary rounded-2xl px-8 py-3 hover-lift"
          >
            {t('cta.getQuote')}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            asChild
            variant="outline"
            className="btn-outline rounded-2xl px-8 py-3 hover-lift"
          >
            <Link to={getPath('/kontaktai')}>
              {t('cta.contactUs')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
        </div>
      </div>
    </>
  );
}