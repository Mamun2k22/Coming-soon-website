import { useCallback, useEffect, useState } from "react";

const GUEST_ID_KEY = "guest_id";
const GUEST_CART_KEY = "guest_cart";
const GUEST_CART_EVENT = "guest_cart_updated";

const getGuestId = () => {
  let id = localStorage.getItem(GUEST_ID_KEY);
  if (!id) {
    id = `guest_${crypto?.randomUUID?.() || Math.random().toString(16).slice(2)}`;
    localStorage.setItem(GUEST_ID_KEY, id);
  }
  return id;
};

const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem(GUEST_CART_KEY) || "[]");
  } catch {
    return [];
  }
};

const writeCart = (items) => {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  // ✅ important: update same tab instantly
  window.dispatchEvent(new CustomEvent(GUEST_CART_EVENT, { detail: items }));
};

export default function useGuestCart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(readCart());
  }, []);

  // ✅ sync between tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === GUEST_CART_KEY) setCart(readCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // ✅ sync same tab (no refresh needed)
  useEffect(() => {
    const onGuestCartUpdated = (e) => {
      if (Array.isArray(e.detail)) setCart(e.detail);
      else setCart(readCart());
    };
    window.addEventListener(GUEST_CART_EVENT, onGuestCartUpdated);
    return () => window.removeEventListener(GUEST_CART_EVENT, onGuestCartUpdated);
  }, []);

  const addItem = useCallback((item) => {
    const guestId = getGuestId();
    const current = readCart();

    const idx = current.findIndex(
      (x) =>
        x.productId === item.productId &&
        x.selectedSize === item.selectedSize &&
        x.selectedWeight === item.selectedWeight &&
        x.selectedColor === item.selectedColor
    );

    if (idx >= 0) {
      current[idx].quantity = (current[idx].quantity || 1) + (item.quantity || 1);
    } else {
      current.push({ ...item, guestId, quantity: item.quantity || 1 });
    }

    writeCart(current);
    setCart(current);
  }, []);

  const removeItem = useCallback((index) => {
    const current = readCart();
    current.splice(index, 1);
    writeCart(current);
    setCart(current);
  }, []);

  const updateQuantity = useCallback((index, quantity) => {
    const current = readCart();
    if (!current[index]) return;

    current[index].quantity = Math.max(1, quantity);
    writeCart(current);
    setCart(current);
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
    setCart([]);
  }, []);

  const totalQuantity = cart.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const totalPrice = cart.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0);

  return { cart, addItem, removeItem, updateQuantity, clearCart, totalQuantity, totalPrice };
}
