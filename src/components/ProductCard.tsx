import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/commerce';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

/**
 * Monochrome #F4F4F4 product card with top-right wishlist heart,
 * centered studio sneaker shot, product name, and current/old prices.
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      onClick={() => onSelectProduct(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProduct(product);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View ${product.name} details`}
      className="group relative flex cursor-pointer flex-col justify-between rounded-[20px] bg-[#F4F4F4] p-3.5 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
    >
      {/* Top-Right Wishlist Heart Toggle */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product.id);
        }}
        aria-label={
          isWishlisted
            ? `Remove ${product.name} from wishlist`
            : `Save ${product.name} to wishlist`
        }
        aria-pressed={isWishlisted}
        className="absolute right-3 top-3 sm:right-4 sm:top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#111111] transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <Heart
          className={`h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] transition-colors ${
            isWishlisted ? 'fill-[#111111] text-[#111111]' : 'text-[#111111]'
          }`}
          strokeWidth={1.75}
        />
      </button>

      {/* Centered Sneaker Visual */}
      <div className="relative mt-4 mb-3 sm:mt-5 sm:mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[14px]">
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.04] ${
              product.isStudioCutout !== false
                ? 'object-contain mix-blend-multiply p-1 sm:p-2'
                : 'object-cover rounded-[14px]'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-[14px] bg-[#EAEAEA] px-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">
              {product.category}
            </span>
            <span className="mt-1 text-sm font-bold text-[#111111]">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Product Name & Price Baseline */}
      <div className="pt-0.5">
        <h3 className="truncate text-[15px] sm:text-[20px] font-medium leading-snug tracking-[-0.015em] text-[#111111]">
          {product.name}
        </h3>
        <div className="mt-0.5 sm:mt-1 flex items-baseline gap-2">
          <span className="text-[14px] sm:text-[17px] font-bold tracking-[-0.01em] text-[#111111] tabular-nums">
            {formatPKR(product.price)}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-[12px] sm:text-[14px] font-normal text-[#8A8A8A] line-through tabular-nums">
              {formatPKR(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
