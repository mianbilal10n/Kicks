import React, { useEffect, useState } from 'react';
import { X, Heart } from 'lucide-react';
import { Product } from '../types';
import { SIZES } from '../data/products';
import { buildWhatsAppOrderUrl, formatPKR } from '../utils/commerce';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string) => void;
}

/**
 * Product Detail Modal featuring large studio sneaker photo,
 * US 6–13 size selector, wishlist toggle, and Order Now via WhatsApp action.
 */
export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('US 9');

  useEffect(() => {
    setSelectedSize('US 9');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} product details`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal Surface */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-[780px] overflow-y-auto rounded-t-[24px] sm:rounded-[24px] bg-white p-5 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute right-4 top-4 sm:right-5 sm:top-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F4F4F4] text-[#111111] transition-transform duration-150 hover:scale-[1.03]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center">
          {/* Left Studio Gallery Frame */}
          <div className="relative flex aspect-[4/3] items-center justify-center rounded-[20px] bg-[#F4F4F4] p-5">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="absolute left-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#111111] transition-transform duration-150 hover:scale-105"
            >
              <Heart
                className={`h-[18px] w-[18px] ${
                  isWishlisted ? 'fill-[#111111] text-[#111111]' : 'text-[#111111]'
                }`}
              />
            </button>

            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className={`h-full w-full ${
                product.isStudioCutout !== false
                  ? 'object-contain mix-blend-multiply'
                  : 'object-cover rounded-[14px]'
              }`}
            />
          </div>

          {/* Right Purchase Module */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8A8A8A]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.colorway}</span>
            </div>

            <h2 className="mt-1.5 text-[26px] sm:text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#111111]">
              {product.name}
            </h2>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="text-[22px] font-bold text-[#111111] tabular-nums">
                {formatPKR(product.price)}
              </span>
              {product.oldPrice > product.price && (
                <span className="text-[16px] text-[#8A8A8A] line-through tabular-nums">
                  {formatPKR(product.oldPrice)}
                </span>
              )}
            </div>

            <p className="mt-3 text-[14px] leading-relaxed text-[#4A4A4A]">
              {product.description}
            </p>

            {/* Size Selector US 6–13 */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#111111]">
                <span>Select Size</span>
                <span className="text-[#8A8A8A]">{selectedSize}</span>
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {SIZES.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`cursor-pointer rounded-full py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${
                        active
                          ? 'bg-[#111111] text-white'
                          : 'bg-[#F4F4F4] text-[#111111] hover:bg-[#E7E7E7]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Now Pill CTA -> WhatsApp 03167094848 */}
            <a
              href={buildWhatsAppOrderUrl(product, selectedSize)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Order Now — {formatPKR(product.price)}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
