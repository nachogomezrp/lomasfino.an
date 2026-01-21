import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";

export type CartItem = {
  product: Product;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addItem: (product: Product) => void;
  remove: (productId: string) => void;
  inc: (productId: string) => void;
  dec: (productId: string) => void;
  clear: () => void;
  totalItems: () => number;
  totalPriceArs: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const idx = state.items.findIndex((i) => i.product.id === product.id);
          if (idx >= 0) {
            const next = [...state.items];
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
            return { items: next };
          }
          return { items: [...state.items, { product, qty: 1 }] };
        }),

      remove: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),

      inc: (productId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, qty: i.qty + 1 } : i
          ),
        })),

      dec: (productId) =>
        set((state) => {
          const next = state.items
            .map((i) =>
              i.product.id === productId ? { ...i, qty: i.qty - 1 } : i
            )
            .filter((i) => i.qty > 0);
          return { items: next };
        }),

      clear: () => set({ items: [] }),

      totalItems: () => get().items.reduce((acc, i) => acc + i.qty, 0),

      totalPriceArs: () =>
        get().items.reduce((acc, i) => acc + i.qty * i.product.priceArs, 0),
    }),
    {
      name: "lomasfino_cart_v1",
    }
  )
);
