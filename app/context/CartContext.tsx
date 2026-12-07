
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  symbol: string;
  color?: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string, color?: string) => void;
  updateQuantity: (id: string, quantity: number, color?: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("sage-cart");

    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch {
        localStorage.removeItem("sage-cart");
      }
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("sage-cart", JSON.stringify(items));
    }
  }, [items, loaded]);

 
function addToCart(product: Omit<CartItem, "quantity">) {
  setItems((currentItems) => {
    const existing = currentItems.find(
      (item) =>
        item.id === product.id &&
        item.color === product.color
    );

    if (existing) {
      return currentItems.map((item) =>
        item.id === product.id &&
        item.color === product.color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...currentItems, { ...product, quantity: 1 }];
  });
}

function removeFromCart(id: string, color?: string) {
  setItems((currentItems) =>
    currentItems.filter(
      (item) => !(item.id === id && item.color === color)
    )
  );
}
  function updateQuantity(id: string, quantity: number, color?: string) {
  if (quantity < 1) return;

  setItems((currentItems) =>
    currentItems.map((item) =>
      item.id === id && item.color === color
        ? { ...item, quantity }
        : item
    )
  );
}

  function clearCart() {
    setItems([]);
  }

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
