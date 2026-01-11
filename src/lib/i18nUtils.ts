import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

/**
 * Get the path with language prefix based on current language
 * @param path - The path without language prefix (e.g., '/produktai')
 * @param language - Optional language code, defaults to current language
 * @returns Path with language prefix if needed
 */
export function getLocalizedPath(path: string, language?: string): string {
  const lang = language;

  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  // Lithuanian is default, no prefix needed
  if (!lang || lang === 'lt') {
    return normalizedPath;
  }

  // For EN and RU, add language prefix
  if (lang === 'en' || lang === 'ru') {
    return `/${lang}${normalizedPath}`;
  }

  return normalizedPath;
}

/**
 * Hook to get language-aware path builder
 */
export function useLocalizedPath() {
  const { i18n } = useTranslation();

  return (path: string) => getLocalizedPath(path, i18n.language);
}

/**
 * Get current language from URL path
 */
export function getLanguageFromPath(pathname: string): string {
  const match = pathname.match(/^\/(en|ru)(\/|$)/);
  return match ? match[1] : 'lt';
}

/**
 * Hook to get current language code
 */
export function useCurrentLanguage(): string {
  const location = useLocation();
  const { i18n } = useTranslation();

  // Try to get from URL first
  const langFromPath = getLanguageFromPath(location.pathname);

  // If URL has language, return it
  if (langFromPath !== 'lt') {
    return langFromPath;
  }

  // Otherwise return from i18n
  return i18n.language || 'lt';
}
