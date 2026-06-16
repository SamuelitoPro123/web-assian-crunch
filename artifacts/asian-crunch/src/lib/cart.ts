export interface CartItem {
  id: number;
  name: string;
  price: number;
  country: string;
  category: string;
  img: string;
  emoji: string;
  quantity: number;
}

export type PaymentMethod = "card" | "transfer" | "cash";

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  date: string;
  status: string;
  paymentMethod: PaymentMethod;
  paymentDetail: string;
}

export function getCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem("ac_cart") || "[]");
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem("ac_cart", JSON.stringify(items));
}

export function addToCart(product: Omit<CartItem, "quantity">) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
}

export function removeFromCart(productId: number) {
  saveCart(getCart().filter((i) => i.id !== productId));
}

export function updateQuantity(productId: number, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (item) item.quantity = quantity;
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem("ac_cart");
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function getOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem("ac_orders") || "[]");
  } catch {
    return [];
  }
}

export function placeOrder(
  userId: string,
  userName: string,
  userEmail: string,
  items: CartItem[],
  paymentMethod: PaymentMethod,
  paymentDetail: string
): Order {
  const shipping = 80;
  const subtotal = cartTotal(items);
  const order: Order = {
    id: crypto.randomUUID(),
    orderNumber: `AC-${Date.now().toString().slice(-6)}`,
    userId,
    userName,
    userEmail,
    items: [...items],
    subtotal,
    shipping,
    total: subtotal + shipping,
    date: new Date().toISOString(),
    status: "Confirmado",
    paymentMethod,
    paymentDetail,
  };
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem("ac_orders", JSON.stringify(orders));

  const prevRev = parseFloat(localStorage.getItem("ac_stat_revenue") || "0");
  localStorage.setItem("ac_stat_revenue", String(prevRev + order.total));
  const prevOrders = parseInt(localStorage.getItem("ac_stat_orders") || "0");
  localStorage.setItem("ac_stat_orders", String(prevOrders + 1));

  clearCart();
  return order;
}
