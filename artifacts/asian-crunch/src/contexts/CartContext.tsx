import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  CartItem,
  Order,
  PaymentMethod,
  getCart,
  addToCart as addToCartLib,
  removeFromCart as removeFromCartLib,
  updateQuantity as updateQuantityLib,
  placeOrder as placeOrderLib,
  cartTotal,
} from "@/lib/cart";
import { useAuth } from "@/contexts/AuthContext";

interface CartContextType {
  items: CartItem[];
  count: number;
  total: number;
  showCart: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Omit<CartItem, "quantity">) => void;
  removeItem: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  checkout: (method: PaymentMethod, detail: string) => Order | null;
  lastOrder: Order | null;
  clearLastOrder: () => void;
}

const CartContext = createContext<CartContextType>({
  items: [],
  count: 0,
  total: 0,
  showCart: false,
  openCart: () => {},
  closeCart: () => {},
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  checkout: () => null,
  lastOrder: null,
  clearLastOrder: () => {},
});

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, openAuthModal } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    setItems(getCart());
  }, []);

  function refresh() {
    setItems(getCart());
  }

  function addItem(product: Omit<CartItem, "quantity">) {
    if (!user) {
      openAuthModal();
      return;
    }
    addToCartLib(product);
    refresh();
  }

  function removeItem(id: number) {
    removeFromCartLib(id);
    refresh();
  }

  function updateQty(id: number, qty: number) {
    updateQuantityLib(id, qty);
    refresh();
  }

  function checkout(method: PaymentMethod, detail: string): Order | null {
    if (!user || items.length === 0) return null;
    const order = placeOrderLib(user.id, user.name, user.email, items, method, detail);
    setItems([]);
    setLastOrder(order);
    setShowCart(false);
    return order;
  }

  function clearLastOrder() {
    setLastOrder(null);
  }

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = cartTotal(items);

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        total,
        showCart,
        openCart: () => setShowCart(true),
        closeCart: () => setShowCart(false),
        addItem,
        removeItem,
        updateQty,
        checkout,
        lastOrder,
        clearLastOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
