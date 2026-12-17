import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';
import { buildWhatsAppCartOrderUrl, formatPKR } from '../utils/commerce';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  onBrowseCatalog: () => void;
}

/**
 * Slide-over shopping bag drawer with quantity steppers, subtotal calculation,
 * and instant monochrome order confirmation state.
 */
export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCatalog,
}) => {
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingCost = subtotal >= 42000 ? 0 : 3360;

  const handleOrderNow = () => {
    window.setTimeout(() => {
      const orderNum = `TK-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderConfirmedId(orderNum);
      onClearCart();
    }, 150);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <div className="flex items-baseline gap-2">
            <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#111111]">
              Your Bag
            </h2>
            <span className="text-sm text-[#8A8A8A] tabular-nums">
              ({totalCount})
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setOrderConfirmedId(null);
              onClose();
            }}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F4F4F4] text-[#111111] transition-transform duration-150 hover:scale-[1.03]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderConfirmedId ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#111111]" strokeWidth={1.6} />
              <h3 className="mt-4 text-[22px] font-extrabold tracking-[-0.02em] text-[#111111]">
                Order #{orderConfirmedId} Confirmed
              </h3>
              <p className="mt-2 max-w-[270px] text-sm leading-relaxed text-[#555555]">
                Your sneakers are queued for Thrift Kicks authentication and express dispatch.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmedId(null);
                  onClose();
                }}
                className="mt-6 cursor-pointer rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03]"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F4F4] text-[#111111]">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#111111]">
                Your bag is empty
              </h3>
              <p className="mt-1.5 max-w-[240px] text-sm text-[#8A8A8A]">
                Explore authenticated drops and add your size to get started.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="mt-6 cursor-pointer rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03]"
              >
                Browse Sneakers
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-black/[0.07]">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#F4F4F4] p-2">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full ${
                        item.product.isStudioCutout !== false
                          ? 'object-contain mix-blend-multiply'
                          : 'object-cover rounded-[10px]'
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[15px] font-semibold text-[#111111]">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#8A8A8A]">{item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name}`}
                        className="cursor-pointer p-1 text-[#8A8A8A] transition-colors hover:text-[#111111]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-full bg-[#F4F4F4] p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.size, -1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#111111] hover:bg-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[26px] text-center text-xs font-semibold tabular-nums text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.size, 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#111111] hover:bg-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-[15px] font-bold text-[#111111] tabular-nums">
                        {formatPKR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Subtotal + Order Now via WhatsApp */}
        {items.length > 0 && !orderConfirmedId && (
          <div className="border-t border-black/10 px-6 py-5">
            <div className="flex items-center justify-between text-sm text-[#8A8A8A]">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'Free' : formatPKR(shippingCost)}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-base font-semibold text-[#111111]">
                Subtotal
              </span>
              <span className="text-[20px] font-extrabold text-[#111111] tabular-nums">
                {formatPKR(subtotal)}
              </span>
            </div>

            <a
              href={buildWhatsAppCartOrderUrl(items, subtotal, shippingCost)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOrderNow}
              className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-full bg-[#111111] py-3.5 text-[15px] font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
            >
              Order Now
            </a>
          </div>
        )}
      </aside>
    </div>
  );
};
