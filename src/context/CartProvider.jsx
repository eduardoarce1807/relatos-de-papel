import { useState } from "react";
import { CartContext } from "./CartContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { calculateShipping } from "../utils/format";

/**
 * Proveedor global del carrito. Expone los libros añadidos y las operaciones
 * para añadir, actualizar cantidad, eliminar y vaciar. Se persiste en localStorage.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage("rp-cart", []);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (book, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === book.id);
      if (existing) {
        // Inmutabilidad: siempre devolvemos un array nuevo para provocar el re-render
        return current.map((item) =>
          item.id === book.id ? { ...item, quantity: Math.min(item.quantity + quantity, book.stock) } : item
        );
      }
      const { id, title, author, price, stock, category } = book;
      return [...current, { id, title, author, price, stock, category, quantity: Math.min(quantity, stock) }];
    });
  };

  const updateQuantity = (bookId, quantity) =>
    setItems((current) =>
      current.map((item) =>
        item.id === bookId ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item
      )
    );

  const removeFromCart = (bookId) => setItems((current) => current.filter((item) => item.id !== bookId));
  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;
  const shipping = calculateShipping(subtotal);
  const total = Math.round((subtotal + shipping) * 100) / 100;

  const value = {
    items,
    totalItems,
    subtotal,
    shipping,
    total,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    toggleCart: () => setIsOpen((open) => !open),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getQuantityInCart: (bookId) => items.find((item) => item.id === bookId)?.quantity ?? 0,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
