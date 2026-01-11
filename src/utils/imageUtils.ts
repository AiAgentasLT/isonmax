// Nuotraukų utility funkcijos

export const generateImageSrcSet = (basePath: string, sizes: number[] = [400, 800, 1200]) => {
  const extension = basePath.split('.').pop();
  const baseName = basePath.replace(`.${extension}`, '');
  
  return sizes.map(size => {
    const suffix = size <= 400 ? 'small' : size <= 800 ? 'medium' : 'large';
    return `${baseName}-${suffix}.webp ${size}w`;
  }).join(', ');
};

export const getResponsiveSizes = (breakpoints?: string) => {
  return breakpoints || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";
};

export const preloadCriticalImages = (imagePaths: string[]) => {
  imagePaths.forEach(path => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = path;
    document.head.appendChild(link);
  });
};

export const lazyLoadImage = (img: HTMLImageElement, src: string) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });
  
  observer.observe(img);
};

// Nuotraukų optimizavimo patikrinimas
export const validateImageOptimization = (file: File) => {
  const maxSize = 500 * 1024; // 500KB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  
  const errors: string[] = [];
  
  if (file.size > maxSize) {
    errors.push(`Failas per didelis: ${(file.size / 1024).toFixed(0)}KB. Maksimalus dydis: 500KB`);
  }
  
  if (!allowedTypes.includes(file.type)) {
    errors.push(`Netinkamas formatas: ${file.type}. Palaikomi: JPEG, PNG, WebP`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Automatinis nuotraukų optimizavimas (client-side)
export const optimizeImage = (file: File, maxWidth: number = 800, quality: number = 0.8): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const img = new Image();

    img.onload = () => {
      // Apskaičiuoti naują dydį išlaikant proporcijas
      const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;

      // Nupiešti optimizuotą nuotrauką
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Konvertuoti į WebP (jei palaikoma) arba JPEG
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          canvas.toBlob((jpegBlob) => {
            if (jpegBlob) {
              resolve(jpegBlob);
            } else {
              reject(new Error('Failed to convert image'));
            }
          }, 'image/jpeg', quality);
        }
      }, 'image/webp', quality);
    };

    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
};