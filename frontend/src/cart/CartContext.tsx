import { createContext, useContext, useMemo, useState } from "react";

export type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  stock: number;
};

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  open(): void;
  close(): void;
  toggle(): void;
  add(item: Omit<CartItem, "quantity">, quantity?: number): void;
  setQuantity(productId: number, quantity: number): void;
  remove(productId: number): void;
  clear(): void;
  subtotal: number;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const count = items.reduce((sum, i) => sum + i.quantity, 0);

    return {
      items,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((v) => !v),
      add: (item, quantity = 1) => {
        setItems((prev) => {
          const idx = prev.findIndex((p) => p.productId === item.productId);
          if (idx === -1) return [...prev, { ...item, quantity: Math.min(quantity, item.stock) }];
          const next = [...prev];
          const current = next[idx];
          const newQty = Math.min(current.quantity + quantity, current.stock);
          next[idx] = { ...current, ...item, quantity: newQty };
          return next;
        });
        setIsOpen(true);
      },
      setQuantity: (productId, quantity) => {
        setItems((prev) =>
          prev
            .map((i) =>
              i.productId === productId
                ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) }
                : i,
            )
            .filter((i) => i.quantity > 0),
        );
      },
      remove: (productId) => setItems((prev) => prev.filter((i) => i.productId !== productId)),
      clear: () => setItems([]),
      subtotal,
      count,
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

