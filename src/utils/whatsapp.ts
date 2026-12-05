import { type GarmentSize, type Product, PRODUCTS } from '../data/products';
import { type CartItem } from '../context/StoreContext';

export const WHATSAPP_DISPLAY = '+91 99236 25142';
export const WHATSAPP_E164 = '919923625142';
export const INSTAGRAM_URL = 'https://www.instagram.com/legavyne/';

export interface OrderCustomerDetails {
  name: string;
  address: string;
  phone: string;
  paymentMethod: string;
  notes?: string;
}

export function buildCartOrderText(
  cart: CartItem[],
  customer: OrderCustomerDetails,
  subtotal: number,
  savings: number,
  shipping: number,
  grandTotal: number,
  orderRef: string
): string {
  const lines = cart
    .map((item, idx) => {
      const p = PRODUCTS.find((prod) => prod.id === item.productId);
      if (!p) return null;
      return `${idx + 1}. *${p.name}* (${p.sku})\n   Shade: ${p.colorName} | Size: *${item.size}* | Qty: ${item.quantity} × ₹${p.price} = *₹${p.price * item.quantity}*`;
    })
    .filter(Boolean)
    .join('\n');

  const sections = [
    `*NEW ORDER — LEGAVYNE ATELIER*`,
    `Order Ref: *${orderRef}*`,
    ``,
    `*ITEMS ORDERED:*`,
    lines,
    ``,
    `*ORDER SUMMARY:*`,
    `Subtotal: ₹${subtotal}`,
    savings > 0 ? `Offer Savings: -₹${savings}` : null,
    `Express Shipping: ${shipping === 0 ? 'FREE' : `₹${shipping}`}`,
    `*Grand Total: ₹${grandTotal}*`,
    ``,
    `*CUSTOMER & DELIVERY DETAILS:*`,
    `Name: ${customer.name}`,
    `Phone: ${customer.phone || 'Not provided'}`,
    `Address / City & PIN: ${customer.address}`,
    `Preferred Payment: ${customer.paymentMethod}`,
    customer.notes?.trim() ? `Notes: ${customer.notes.trim()}` : null,
  ].filter((v) => v !== null);

  return sections.join('\n');
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
}

export function buildSingleProductWhatsAppUrl(product: Product, size: GarmentSize): string {
  const message = [
    `Hello *LEGAVYNE Atelier*, I would like to order:`,
    ``,
    `• *${product.name}* (${product.sku})`,
    `• Shade: ${product.colorName}`,
    `• Size: *${size}*`,
    `• Price: *₹${product.price}*${product.mrp ? ` (MRP ₹${product.mrp})` : ''}`,
    ``,
    `Please share payment & dispatch details.`,
  ].join('\n');
  return buildWhatsAppUrl(message);
}
