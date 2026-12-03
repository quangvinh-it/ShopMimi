import type { Product } from "../data/products";

export type CartItem = {
  product: Product;
  quantity: number;
};

export function addToCart(cart: CartItem[], product: Product, quantity = 1): CartItem[] {
  const safeQuantity = Number.isFinite(quantity)
    ? Math.min(Math.max(Math.trunc(quantity), 1), product.stock)
    : 1;
  if (safeQuantity <= 0) return cart;

  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    const nextQuantity = Math.min(existing.quantity + safeQuantity, product.stock);
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: nextQuantity }
        : item
    );
  }
  return [...cart, { product, quantity: safeQuantity }];
}

export function removeFromCart(cart: CartItem[], productId: number): CartItem[] {
  return cart.filter((item) => item.product.id !== productId);
}

export function updateQuantity(cart: CartItem[], productId: number, quantity: number): CartItem[] {
  if (quantity <= 0) return removeFromCart(cart, productId);
  return cart.map((item) => {
    if (item.product.id !== productId) return item;
    return {
      ...item,
      quantity: Math.min(Math.max(Math.trunc(quantity), 1), item.product.stock),
    };
  });
}

export function countItems(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function calcTotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}