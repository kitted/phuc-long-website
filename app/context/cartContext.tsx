"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { isMongoObjectId, type ApiProduct, type CartItem } from "@/app/lib/commerce";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (product: ApiProduct | any, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "phuc-long-cart-v2";
const legacyStorageKey = "phuc-long-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((item): item is CartItem => isMongoObjectId(item?.productId)));
        }
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = (product: ApiProduct | any, quantity = 1) => {
    const productId = String(product.id);
    if (!isMongoObjectId(productId)) return;
    setItems((current) => {
      const found = current.find((item) => item.productId === productId);
      if (found) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...current,
        {
          productId,
          name: product.title || product.name,
          slug: product.url,
          image: product.image || "",
          quantity,
          unitPrice: typeof product.price === "number" ? product.price : null,
          priceLabel:
            product.priceLabel ||
            (typeof product.price === "number" ? `${product.price}₫` : "Liên hệ báo giá"),
        },
      ];
    });
    setIsOpen(true);
  };

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      isOpen,
      setIsOpen,
      addItem,
      updateQuantity: (productId, quantity) =>
        setItems((current) =>
          quantity <= 0
            ? current.filter((item) => item.productId !== productId)
            : current.map((item) =>
                item.productId === productId ? { ...item, quantity } : item
              )
        ),
      removeItem: (productId) =>
        setItems((current) => current.filter((item) => item.productId !== productId)),
      clearCart: () => setItems([]),
    }),
    [items, isOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
