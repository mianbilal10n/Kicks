import React, { useMemo, useState } from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import { FilterCategory, Product } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogPageProps {
  products: Product[];
  activeCategory: FilterCategory;
  wishlistOnly: boolean;
  wishlistIds: string[];
  onCategoryChange: (category: FilterCategory) => void;
  onToggleWishlistOnly: () => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onBackHome: () => void;
}

const FILTER_TABS: Array<{ id: FilterCategory; label: string }> = [
  { id: 'all', label: 'All Sneakers' },
  { id: 'new-in', label: 'New In' },
  { id: 'featured', label: 'Featured' },
  { id: 'winter-sale', label: 'Winter Sale' },
  { id: 'mens', label: "Men's" },
  { id: 'womens', label: "Women's" },
];

type SortOption = 'default' | 'price-asc' | 'price-desc';

/**
 * Full product grid page accessed via "View All", "Shop Now", or category nav links.
 */
export const CatalogPage: React.FC<CatalogPageProps> = ({
  products,
  activeCategory,
  wishlistOnly,
  wishlistIds,
  onCategoryChange,
  onToggleWishlistOnly,
  onToggleWishlist,
  onSelectProduct,
  onBackHome,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const filteredProducts = useMemo(() => {
    let list = products.filter((item) => {
      if (wishlistOnly && !wishlistIds.includes(item.id)) return false;
      if (activeCategory === 'all') return true;
      return item.tags.includes(activeCategory);
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, activeCategory, wishlistOnly, wishlistIds, sortBy]);

  const activeTitle = wishlistOnly
    ? 'Saved Wishlist'
    : FILTER_TABS.find((t) => t.id === activeCategory)?.label ?? 'All Sneakers';

  return (
    <section className="w-full py-2 sm:py-4">
      {/* Top Breadcrumb + Heading */}
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#8A8A8A] transition-colors hover:text-[#111111]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </button>

      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[30px] sm:text-[42px] font-extrabold tracking-[-0.03em] text-[#111111]">
            {activeTitle}
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A] tabular-nums">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'pair' : 'pairs'} available
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleWishlistOnly}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              wishlistOnly
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-black/15 bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlistOnly ? 'fill-white' : ''}`} />
            <span>Wishlist ({wishlistIds.length})</span>
          </button>

          <select
            aria-label="Sort sneakers"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="cursor-pointer rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Interactive Category Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {FILTER_TABS.map((tab) => {
          const isActive = !wishlistOnly && activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (wishlistOnly) onToggleWishlistOnly();
                onCategoryChange(tab.id);
              }}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${
                isActive
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F4F4F4] text-[#111111] hover:bg-[#EAEAEA]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[20px] bg-[#F4F4F4] px-6 py-14 text-center">
          <p className="text-lg font-bold text-[#111111]">No sneakers found</p>
          <p className="mt-1.5 text-sm text-[#8A8A8A]">
            {wishlistOnly
              ? 'Tap the heart icon on any sneaker to save it to your wishlist.'
              : 'Try switching categories to browse our full curated rotation.'}
          </p>
          <button
            type="button"
            onClick={() => {
              if (wishlistOnly) onToggleWishlistOnly();
              onCategoryChange('all');
            }}
            className="mt-5 cursor-pointer rounded-full bg-[#111111] px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03]"
          >
            View All Sneakers
          </button>
        </div>
      )}
    </section>
  );
};
