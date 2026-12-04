import { createContext } from "react";

export type CartItem = {
  id: string;
  category: string;
  size: string;
  imageName?: string;
  imagePreview?: string;
  notes?: string;
  quantity: number;
  price: string;
};

export type CartContextType = {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  orderConfirmation: string | null;
  setOrderConfirmation: (orderId: string | null) => void;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);
