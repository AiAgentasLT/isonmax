import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Chrome as Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEOHead from '@/components/SEOHead';
import { useLocalizedPath } from '@/lib/i18nUtils';

export default function NotFound() {
  const { t } = useTranslation();
  const getPath = useLocalizedPath();
  
  return (
    <>
      <SEOHead 
        title={t('notFound.title')}
        description={t('notFound.description')}
      />
      <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <img
            src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/logo/isonlogomain.png"
            alt="ISON LT"
            className="h-16 mx-auto mb-6 opacity-90"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = '<span class="text-2xl font-bold text-white">ISON LT</span>';
              }
            }}
          />
          <h1 className="text-6xl font-bold text-white mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-white mb-4">{t('notFound.title')}</h2>
          <p className="text-white/90 mb-8">
            {t('notFound.description')}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="btn-primary">
            <Link to={getPath('/')}>
              <Home className="h-4 w-4 mr-2" />
              {t('notFound.backHome')}
            </Link>
          </Button>
          <Button asChild variant="outline" className="btn-outline">
            <Link to={getPath('/produktai')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('notFound.viewProducts')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
    </>
  );
}