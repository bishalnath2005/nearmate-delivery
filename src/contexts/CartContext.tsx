import React, { createContext, useContext, useState } from 'react';
import { toast } from "sonner";

type CartItem = {
  id: string;
  title: string;
  price: number;
  category: "food" | "groceries" | "medicines" | "others";
  description: string;
  imageUrl: string;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setItems([...items, { ...item, id: `${item.id}-${Date.now()}` }]);
    toast.success("Added to cart!");
    console.log("Added to cart:", item);
  };

  const removeFromCart = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
    console.log("Removed from cart:", id);
  };

  const clearCart = () => {
    setItems([]);
    console.log("Cart cleared");
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};