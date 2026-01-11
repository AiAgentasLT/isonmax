import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Music2, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './LanguageSwitcher';
import { useLocalizedPath } from '@/lib/i18nUtils';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  const getPath = useLocalizedPath();

  const handleOpenQuote = () => {
    const event = new CustomEvent('openQuote');
    window.dispatchEvent(event);
  };

  const isActive = (path: string) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/en' || location.pathname === '/ru')) return true;
    if (path !== '/' && location.pathname.includes(path.substring(1))) return true;
    return false;
  };

  const navLinks = [
    { path: '/apie', label: t('nav.about') },
    { path: '/produktai', label: t('nav.products') },
    { path: '/kontaktai', label: t('nav.contact') },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-[#0B0F14]/90 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to={getPath('/')}
            className="focus-ring rounded navbar"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="flex items-center">
              <img
                src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/logo/isonlogomain.png"
                alt="ISON LT"
                className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto transition-transform hover:scale-105 site-logo"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<span class="text-white font-bold text-xl">ISON LT</span>';
                  }
                }}
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={getPath(path)}
                className={`text-white font-medium hover:text-sky-300 transition-colors focus-ring rounded px-3 py-2 ${
                  isActive(path) ? 'text-white border-b-2 border-white' : ''
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Social Icons & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Social Icons */}
            <div className="flex items-center space-x-3 h-10">
              <a
                href="https://www.facebook.com/profile.php?id=100086683332928"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="text-[#1877F2] hover:scale-110 transition-transform focus-ring rounded touch-target flex items-center justify-center h-10 w-10"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/ison.lt/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="text-[#E4405F] hover:scale-110 transition-transform focus-ring rounded touch-target flex items-center justify-center h-10 w-10"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@ison.lt?lang=lt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok"
                className="text-[#FE2C55] hover:scale-110 transition-transform focus-ring rounded relative touch-target flex items-center justify-center h-10 w-10"
              >
                <Music2 className="h-5 w-5" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#25F4EE] rounded-full"></div>
              </a>
            </div>

            {/* CTA Button */}
            <Button
              onClick={handleOpenQuote}
              className="btn-primary rounded-full px-6"
            >
              {t('cta.getQuote')}
            </Button>
            
            {/* Language Switcher */}
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white focus-ring rounded"
            aria-label="Atidaryti meniu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={getPath(path)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-white font-medium hover:bg-white/5 rounded transition-colors ${
                    isActive(path) ? 'text-sky-300' : ''
                  }`}
                >
                  {label}
                </Link>
              ))}
              
              {/* Mobile Social Icons */}
              <div className="pt-4 pb-2">
                <div className="flex items-center justify-center space-x-6">
                  <a href="https://www.facebook.com/profile.php?id=100086683332928" target="_blank" rel="noopener noreferrer" className="text-[#1877F2] touch-target" aria-label="Facebook">
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a href="https://www.instagram.com/ison.lt/" target="_blank" rel="noopener noreferrer" className="text-[#E4405F] touch-target" aria-label="Instagram">
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a href="https://www.tiktok.com/@ison.lt?lang=lt" target="_blank" rel="noopener noreferrer" className="text-[#FE2C55] relative touch-target" aria-label="TikTok">
                    <Music2 className="h-6 w-6" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#25F4EE] rounded-full"></div>
                  </a>
                </div>
              </div>
              
              {/* Mobile CTA */}
              <div className="pt-2">
                <Button
                  onClick={() => {
                    handleOpenQuote();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-primary rounded-2xl"
                >
                  {t('cta.getQuote')}
                </Button>
              </div>
              
              {/* Mobile Language Switcher */}
              <LanguageSwitcher isMobile />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}