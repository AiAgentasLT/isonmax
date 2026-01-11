import { X, Factory } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Product } from '@/data/catalog';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (productName: string) => void;
}

export default function ProductModal({ product, isOpen, onClose, onRequestQuote }: ProductModalProps) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl card-premium p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-white">{product.nameLt}</h2>
          <button
            onClick={onClose}
            className="p-1 text-white/70 hover:text-white focus-ring rounded"
            aria-label="Uždaryti"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Product Image */}
          <div className="aspect-square rounded-2xl border border-white/10 bg-zinc-800/50 flex items-center justify-center">
            {product.image ? (
              <img 
                src={product.image} 
                alt={product.nameLt}
                className="w-full h-full object-cover rounded-2xl"
                loading="lazy"
              />
            ) : (
              <Factory className="h-16 w-16 text-white/40" />
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <p className="text-white/90 leading-relaxed">{product.summary}</p>
            
            {product.specs && product.specs.length > 0 && (
              <div>
                <h3 className="font-semibold text-white mb-3">Specifikacijos</h3>
                <div className="space-y-2">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-white/10 last:border-0">
                      <span className="text-white/70">{spec.label}</span>
                      <span className="text-white font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-white/10 mt-6">
          <Button
            onClick={onClose}
            variant="outline"
            className="btn-outline rounded-2xl"
          >
            Uždaryti
          </Button>
          <Button
            onClick={() => {
              onRequestQuote(product.nameLt);
              onClose();
            }}
            className="btn-primary rounded-2xl"
          >
            Gauti pasiūlymą
          </Button>
        </div>
      </div>
    </div>
  );
}