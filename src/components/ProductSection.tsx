import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductSectionProps {
  id?: string;
  title: string;
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onViewAll: () => void;
}

/**
 * Reusable 2-column product showcase section ("New Arrivals", "Featured Products").
 */
export const ProductSection: React.FC<ProductSectionProps> = ({
  id,
  title,
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onViewAll,
}) => {
  return (
    <section id={id} className="w-full scroll-mt-20">
      <div className="mb-4 sm:mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-[24px] sm:text-[36px] font-extrabold leading-tight tracking-[-0.03em] text-[#111111]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="group inline-flex cursor-pointer items-center gap-1.5 text-[14px] sm:text-[16px] font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <span>View All</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isWishlisted={wishlistIds.includes(product.id)}
            onToggleWishlist={onToggleWishlist}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};
