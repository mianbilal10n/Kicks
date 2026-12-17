import React, { useEffect } from 'react';
import { X, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { FilterCategory } from '../types';

interface SideMenuProps {
  isOpen: boolean;
  wishlistCount: number;
  cartCount: number;
  onClose: () => void;
  onNavigateHome: () => void;
  onSelectCategory: (category: FilterCategory) => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onContactClick: () => void;
}

const MENU_ITEMS: Array<{
  label: string;
  action: 'home' | 'contact' | FilterCategory;
}> = [
  { label: 'Home', action: 'home' },
  { label: 'New In', action: 'new-in' },
  { label: 'Featured', action: 'featured' },
  { label: 'Contact', action: 'contact' },
];

/**
 * Slide-in monochrome drawer navigation triggered from the header hamburger icon.
 */
export const SideMenu: React.FC<SideMenuProps> = ({
  isOpen,
  wishlistCount,
  cartCount,
  onClose,
  onNavigateHome,
  onSelectCategory,
  onOpenWishlist,
  onOpenCart,
  onContactClick,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (action: 'home' | 'contact' | FilterCategory) => {
    onClose();
    if (action === 'home') {
      onNavigateHome();
    } else if (action === 'contact') {
      onContactClick();
    } else {
      onSelectCategory(action);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[340px] flex-col justify-between bg-white px-6 py-6 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-black/10 pb-5">
            <BrandLogo variant="dark" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F4F4F4] text-[#111111] transition-transform duration-150 hover:scale-[1.03]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile menu" className="mt-6 flex flex-col">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.action)}
                className="group flex w-full cursor-pointer items-center justify-between border-b border-black/[0.06] py-4 text-left text-[20px] font-bold tracking-[-0.02em] text-[#111111] transition-colors hover:text-[#111111]/70"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-[#8A8A8A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#111111]" />
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Utility Links */}
        <div className="flex flex-col gap-3 border-t border-black/10 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWishlist();
            }}
            className="flex w-full cursor-pointer items-center justify-between rounded-full border border-[#111111]/15 px-5 py-3 text-sm font-semibold text-[#111111] transition-transform duration-150 hover:scale-[1.02]"
          >
            <span className="inline-flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Saved Wishlist
            </span>
            <span className="tabular-nums text-[#8A8A8A]">{wishlistCount}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.02]"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              Shopping Bag
            </span>
            <span className="tabular-nums">{cartCount}</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
