import { CartItem, Product } from '../types';

export const WHATSAPP_NUMBER = '923167094848';

/**
 * Formats an integer/decimal amount in Pakistani Rupees (PKR).
 */
export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-US')}`;
}

/**
 * Builds a WhatsApp chat URL prefilled with full product details for direct ordering.
 */
export function buildWhatsAppOrderUrl(product: Product, size: string): string {
  const message = [
    'Hello Thrift Kicks, I want to order this pair:',
    `Product: ${product.name}`,
    `Colorway: ${product.colorway}`,
    `Size: ${size}`,
    `Price: ${formatPKR(product.price)}`,
    `Category: ${product.category}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp chat URL prefilled with multiple items from the shopping bag.
 */
export function buildWhatsAppCartOrderUrl(
  items: CartItem[],
  subtotal: number,
  shippingCost: number
): string {
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} (${item.size}) x${item.quantity} — ${formatPKR(
        item.product.price * item.quantity
      )}`
  );

  const message = [
    'Hello Thrift Kicks, I want to place an order:',
    ...itemLines,
    `Shipping: ${shippingCost === 0 ? 'Free' : formatPKR(shippingCost)}`,
    `Total: ${formatPKR(subtotal + shippingCost)}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
