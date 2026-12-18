import { useContext } from "react";
import { CartContext } from "../context/CartContext";

/** Atajo para consumir CartContext con validación de uso fuera del Provider. */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return context;
}
