import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import CartItem from "../CartItem/CartItem";
import EmptyState from "../EmptyState/EmptyState";
import Icon from "../Icon/Icon";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "../../utils/format";
import "./CartDrawer.css";

/**
 * Carrito desplegable lateral (animación slide-in). Solo se monta en StoreLayout,
 * es decir, es visible en la página principal (catálogo) y en la vista de libro.
 */
export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, shipping, total, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  // Efecto condicional: con el carrito abierto, Escape lo cierra y se bloquea el scroll del body
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  const goToCheckout = () => {
    closeCart();
    navigate("/checkout"); // si no hay sesión, PrivateRoute redirige a /login
  };

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <>
      <div className={`cart-overlay ${isOpen ? "cart-overlay--visible" : ""}`} onClick={closeCart} aria-hidden="true" />
      <aside className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`} aria-label="Carrito de la compra" aria-hidden={!isOpen} inert={!isOpen}>
        <header className="cart-drawer__header">
          <div>
            <h2>Tu carrito</h2>
            <span>{totalItems} {totalItems === 1 ? "libro" : "libros"}</span>
          </div>
          <button className="cart-drawer__close" onClick={closeCart} aria-label="Cerrar carrito">
            <Icon name="close" />
          </button>
        </header>

        {items.length === 0 ? (
          <EmptyState icon="cart" title="Tu carrito está vacío" description="Entra en la ficha de cualquier libro para añadirlo a tu carrito." />
        ) : (
          <>
            <div className="cart-drawer__shipping">
              {remainingForFreeShipping > 0 ? (
                <p>Te faltan <strong>{formatPrice(remainingForFreeShipping)}</strong> para el envío gratis</p>
              ) : (
                <p><Icon name="truck" size={16} /> ¡Tienes envío gratis!</p>
              )}
              <div className="cart-drawer__progress"><span style={{ width: `${progress}%` }} /></div>
            </div>

            <ul className="cart-drawer__list">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </ul>

            <footer className="cart-drawer__footer">
              <div className="cart-drawer__row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="cart-drawer__row"><span>Envío</span><span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span></div>
              <div className="cart-drawer__row cart-drawer__row--total"><span>Total</span><span>{formatPrice(total)}</span></div>
              <button className="btn btn--primary btn--block btn--lg" onClick={goToCheckout}>
                Proceder al checkout <Icon name="arrowRight" size={18} />
              </button>
              <button className="btn btn--ghost btn--block" onClick={clearCart}>Vaciar carrito</button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
