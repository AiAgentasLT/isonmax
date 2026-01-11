import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Music2 } from 'lucide-react';
import { useLocalizedPath } from '@/lib/i18nUtils';

export default function Footer() {
  const { t } = useTranslation();
  const getPath = useLocalizedPath();
  
  return (
    <footer className="border-t border-white/10 bg-[#0B0F14]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo and Description */}
          <div className="space-y-4 md:col-span-1">
            <Link to={getPath('/')} className="focus-ring rounded">
              <img
                src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/logo/isonlogomain.png"
                alt="ISON LT"
                className="h-10 w-auto"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<span class="text-white font-bold text-lg">ISON LT</span>';
                  }
                }}
              />
            </Link>
            <p className="text-white/90 max-w-md text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t('footer.quickLinks')}</h3>
            <nav className="flex flex-col space-y-2">
              <Link to={getPath('/apie')} className="text-white/70 hover:text-white transition-colors focus-ring rounded">
                {t('nav.about')}
              </Link>
              <Link to={getPath('/produktai')} className="text-white/70 hover:text-white transition-colors focus-ring rounded">
                {t('nav.products')}
              </Link>
              <Link to={getPath('/kontaktai')} className="text-white/70 hover:text-white transition-colors focus-ring rounded">
                {t('nav.contact')}
              </Link>
              <Link to={getPath('/privatumo-politika')} className="text-white/70 hover:text-white transition-colors focus-ring rounded">
                {t('footer.privacyPolicy')}
              </Link>
              <button className="text-left text-white/70 hover:text-white transition-colors focus-ring rounded">
                {t('footer.cookieSettings')}
              </button>
            </nav>
          </div>

          {/* Social Links and Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-center">{t('footer.followUs')}</h3>
            <div className="flex items-center justify-center space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=100086683332928"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#1877F2] hover:scale-110 transition-transform focus-ring rounded touch-target"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/ison.lt/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#E4405F] hover:scale-110 transition-transform focus-ring rounded touch-target"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@ison.lt?lang=lt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-[#FE2C55] hover:scale-110 transition-transform focus-ring rounded relative touch-target"
              >
                <Music2 className="h-5 w-5" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#25F4EE] rounded-full"></div>
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/70 text-sm">
              <p>© {new Date().getFullYear()} ISON LT. {t('footer.allRightsReserved')}</p>
              <p className="mt-1">{t('footer.companyInfo')}</p>
            </div>
            <div className="text-white/70 text-sm">
              <button className="hover:text-white transition-colors focus-ring rounded">
                {t('footer.cookieSettings')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}