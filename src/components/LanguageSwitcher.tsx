import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'lt', name: 'LT' },
  { code: 'en', name: 'EN' },
  { code: 'ru', name: 'RU' }
];

interface LanguageSwitcherProps {
  className?: string;
  isMobile?: boolean;
}

export default function LanguageSwitcher({ className = '', isMobile = false }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const changeLanguage = (langCode: string) => {
    try {
      // Save to localStorage
      localStorage.setItem('i18nextLng', langCode);
      
      // Change i18n language
      i18n.changeLanguage(langCode);
      
      // Get current path without language prefix
      const currentPath = location.pathname;
      let basePath = currentPath;
      
      // Remove current language prefix if exists
      const langPattern = /^\/(en|ru)(\/.*)?$/;
      const match = currentPath.match(langPattern);
      if (match) {
        basePath = match[2] || '/';
      }
      
      // Ensure basePath starts with /
      if (!basePath.startsWith('/')) {
        basePath = '/' + basePath;
      }
      
      // Build new path
      let newPath;
      if (langCode === 'lt') {
        // Lithuanian is default, no prefix needed
        newPath = basePath;
      } else {
        // Add language prefix for EN/RU
        newPath = `/${langCode}${basePath === '/' ? '' : basePath}`;
      }
      
      // Navigate to new path
      navigate(newPath, { replace: true });
    } catch (error) {
      console.error('Language switching error:', error);
      // Fallback: just change language without navigation
      localStorage.setItem('i18nextLng', langCode);
      i18n.changeLanguage(langCode);
    }
  };

  if (isMobile) {
    return (
      <div className="pt-4 pb-2">
        <div className="flex items-center justify-center space-x-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                i18n.language === lang.code
                  ? 'bg-sky-500 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      <Globe className="h-4 w-4 text-white/70 mr-2" />
      {languages.map((lang, index) => (
        <React.Fragment key={lang.code}>
          <button
            onClick={() => changeLanguage(lang.code)}
            className={`px-2 py-1 text-sm font-medium transition-colors rounded ${
              i18n.language === lang.code
                ? 'text-sky-400'
                : 'text-white/70 hover:text-white'
            }`}
            aria-label={`Switch to ${lang.name}`}
          >
            {lang.name}
          </button>
          {index < languages.length - 1 && (
            <span className="text-white/30">|</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}