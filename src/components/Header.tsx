import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { FilterCategory } from '../types';

interface HeaderProps {
  cartCount: number;
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onNavigateHome: () => void;
  onSelectCategory: (category: FilterCategory) => void;
  onContactClick: () => void;
}

/**
 * Sticky white top navigation bar matching the Thrift Kicks monochrome layout.
 */
export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenMenu,
  onOpenCart,
  onNavigateHome,
  onSelectCategory,
  onContactClick,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-black/[0.04]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={onNavigateHome}
          aria-label="Thrift Kicks Home"
          className="cursor-pointer rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] transition-transform duration-150 hover:scale-[1.02]"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Desktop Primary Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#111111]/75"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('new-in')}
            className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors"
          >
            New In
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('featured')}
            className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors"
          >
            Featured
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('winter-sale')}
            className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors"
          >
            Winter Sale
          </button>
          <button
            type="button"
            onClick={onContactClick}
            className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors"
          >
            Contact
          </button>
        </nav>

        {/* Right Controls: Cart Bag + 3-Line Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#111111] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#F4F4F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <ShoppingBag className="h-[20px] w-[20px]" strokeWidth={1.85} />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#111111] px-1 text-[10px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full transition-colors hover:bg-[#F4F4F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <span className="block h-[2px] w-[22px] rounded-full bg-[#111111]" />
            <span className="block h-[2px] w-[22px] rounded-full bg-[#111111]" />
            <span className="block h-[2px] w-[22px] rounded-full bg-[#111111]" />
          </button>
        </div>
      </div>
    </header>
  );
};
