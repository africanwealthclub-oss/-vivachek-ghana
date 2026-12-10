// Demo-only localStorage store: cart, orders, enquiries, inventory.
// Nothing here is real payment or real data — everything is sample.

import { PRODUCTS, SEED_ORDERS, SEED_ENQUIRIES, type Order, type Enquiry } from './data';

export type CartItem = { id: string; qty: number };

const CART_KEY = 'vc-cart';
const ORDERS_KEY = 'vc-orders';
const ENQ_KEY = 'vc-enquiries';
const STOCK_KEY = 'vc-stock';

export function loadCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function loadOrders(): Order[] {
  if (typeof window === 'undefined') return SEED_ORDERS;
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_ORDERS));
      return SEED_ORDERS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_ORDERS;
  }
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function loadEnquiries(): Enquiry[] {
  if (typeof window === 'undefined') return SEED_ENQUIRIES;
  try {
    const raw = localStorage.getItem(ENQ_KEY);
    if (!raw) {
      localStorage.setItem(ENQ_KEY, JSON.stringify(SEED_ENQUIRIES));
      return SEED_ENQUIRIES;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_ENQUIRIES;
  }
}

export function saveEnquiry(e: Enquiry) {
  const list = loadEnquiries();
  list.unshift(e);
  localStorage.setItem(ENQ_KEY, JSON.stringify(list));
}

export function loadStock(): Record<string, number> {
  if (typeof window === 'undefined')
    return Object.fromEntries(PRODUCTS.map((p) => [p.id, p.stock]));
  try {
    const raw = localStorage.getItem(STOCK_KEY);
    if (!raw) {
      const seed = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.stock]));
      localStorage.setItem(STOCK_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return Object.fromEntries(PRODUCTS.map((p) => [p.id, p.stock]));
  }
}

export function saveStock(stock: Record<string, number>) {
  localStorage.setItem(STOCK_KEY, JSON.stringify(stock));
}

export function nextOrderId(orders: Order[]): string {
  const n = orders.length + 1;
  return `VC-2026-${String(n).padStart(4, '0')}`;
}
