'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { loadCart, saveCart, type CartItem } from '@/lib/store';

type CartCtx = {
  items: CartItem[];
  count: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx>({
  items: [],
  count: 0,
  add: () => {},
  setQty: () => {},
  remove: () => {},
  clear: () => {},
});

export function useCart() {
  return useContext(Ctx);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(loadCart());
  }, []);

  const update = (next: CartItem[]) => {
    setItems(next);
    saveCart(next);
  };

  const add = (id: string, qty = 1) => {
    const found = items.find((i) => i.id === id);
    if (found) update(items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)));
    else update([...items, { id, qty }]);
  };

  const setQty = (id: string, qty: number) => {
    if (qty <= 0) update(items.filter((i) => i.id !== id));
    else update(items.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const remove = (id: string) => update(items.filter((i) => i.id !== id));
  const clear = () => update([]);

  const count = items.reduce((s, i) => s + i.qty, 0);

  return <Ctx.Provider value={{ items, count, add, setQty, remove, clear }}>{children}</Ctx.Provider>;
}
