import { useCart } from "../../hooks/useCart";
import Icon from "../Icon/Icon";

/** Botón que abre el carrito desplegable; el contador se anima cada vez que cambia. */
export default function CartButton() {
  const { totalItems, toggleCart } = useCart();
  return (
    <button className="cart-button" onClick={toggleCart} aria-label={`Abrir carrito (${totalItems} artículos)`}>
      <Icon name="cart" size={20} />
      {/* La key cambia con el total: React vuelve a montar el badge y se repite la animación CSS */}
      {totalItems > 0 && <span key={totalItems} className="cart-button__badge">{totalItems}</span>}
    </button>
  );
}
