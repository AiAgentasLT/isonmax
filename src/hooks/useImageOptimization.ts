import { useState, useEffect } from 'react';

interface ImageOptimizationOptions {
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
  sizes?: number[];
}

export function useImageOptimization() {
  const [isWebPSupported, setIsWebPSupported] = useState<boolean | null>(null);

  useEffect(() => {
    // Check WebP support
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const dataURL = canvas.toDataURL('image/webp');
      setIsWebPSupported(dataURL.indexOf('data:image/webp') === 0);
    };

    checkWebPSupport();
  }, []);

  const getOptimizedImageUrl = (
    originalUrl: string, 
    options: ImageOptimizationOptions = {}
  ) => {
    const { format = 'webp' } = options;
    
    // If WebP is not supported, fallback to original format
    if (isWebPSupported === false && format === 'webp') {
      return originalUrl;
    }

    // Generate optimized URL based on format
    const extension = originalUrl.split('.').pop();
    const baseName = originalUrl.replace(`.${extension}`, '');
    
    if (format === 'webp' && isWebPSupported) {
      return `${baseName}.webp`;
    }
    
    return originalUrl;
  };

  const generateSrcSet = (originalUrl: string, sizes: number[] = [400, 800, 1200]) => {
    const extension = originalUrl.split('.').pop();
    const baseName = originalUrl.replace(`.${extension}`, '');
    
    return sizes.map(size => {
      const suffix = size <= 400 ? 'small' : size <= 800 ? 'medium' : 'large';
      const format = isWebPSupported ? 'webp' : extension;
      return `${baseName}-${suffix}.${format} ${size}w`;
    }).join(', ');
  };

  return {
    isWebPSupported,
    getOptimizedImageUrl,
    generateSrcSet
  };
}