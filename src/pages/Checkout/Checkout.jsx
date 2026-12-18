import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";
import { useOrderHistory } from "../../hooks/useOrderHistory";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import CartItem from "../../components/CartItem/CartItem";
import EmptyState from "../../components/EmptyState/EmptyState";
import Icon from "../../components/Icon/Icon";
import { formatPrice } from "../../utils/format";
import "./Checkout.css";

const paymentMethods = [
  { id: "card", label: "Tarjeta de crédito / débito", hint: "Visa, Mastercard, American Express" },
  { id: "paypal", label: "PayPal", hint: "Serás redirigido a PayPal (simulado)" },
  { id: "bizum", label: "Bizum", hint: "Pago instantáneo desde tu móvil (simulado)" },
];

/**
 * Vista de checkout (PROTEGIDA). Resumen de la compra y pago simulado.
 * Pago satisfactorio = window.alert → vaciar carrito → redirigir a la página principal (en este orden).
 */
export default function Checkout() {
  useDocumentTitle("Checkout");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, subtotal, shipping, total, totalItems, clearCart } = useCart();
  const { placeOrder } = useOrderHistory(user);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [accepted, setAccepted] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container">
        <EmptyState icon="cart" title="No hay nada que pagar todavía" description="Tu carrito está vacío. Añade libros desde su ficha para continuar con la compra.">
          <Link to="/libros" className="btn btn--primary">Ir al catálogo</Link>
        </EmptyState>
      </div>
    );
  }

  const handlePay = () => {
    const order = placeOrder({ items, subtotal, shipping, total, paymentMethod }); // se guarda en el historial del perfil
    window.alert(`¡Pedido ${order.id} realizado con éxito!\n\nTotal pagado: ${formatPrice(total)}\nGracias por comprar en Relatos de Papel, ${user.firstName}.`); // 1. alerta
    clearCart(); // 2. vaciar carrito
    navigate("/libros"); // 3. redirigir a la página principal
  };

  return (
    <div className="checkout container fade-in">
      <header className="page-header">
        <ol className="checkout__steps" aria-label="Progreso de compra">
          <li className="done"><Icon name="check" size={14} /> Carrito</li>
          <li className="current">Resumen y pago</li>
          <li>Confirmación</li>
        </ol>
        <h1>Finalizar compra</h1>
        <p>Revisa tu pedido antes de confirmar el pago.</p>
      </header>

      <div className="checkout__grid">
        <div className="checkout__left">
          <section className="checkout__section card">
            <h2>1. Libros de tu pedido <span>({totalItems})</span></h2>
            <ul className="checkout__items">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </ul>
            <Link to="/libros" className="checkout__continue"><Icon name="arrowLeft" size={14} /> Seguir comprando</Link>
          </section>

          <section className="checkout__section card">
            <h2>2. Dirección de envío</h2>
            <div className="checkout__address">
              <Icon name="truck" size={20} />
              <div>
                <strong>{user.firstName} {user.lastName}</strong>
                <p>{user.address}</p>
                <p>{user.phone} · {user.email}</p>
              </div>
            </div>
          </section>

          <section className="checkout__section card">
            <h2>3. Método de pago</h2>
            <div className="checkout__payments" role="radiogroup">
              {paymentMethods.map((method) => (
                <label key={method.id} className={`payment-option ${paymentMethod === method.id ? "payment-option--selected" : ""}`}>
                  <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={(e) => setPaymentMethod(e.target.value)} />
                  <span className="payment-option__radio" />
                  <span>
                    <strong>{method.label}</strong>
                    <small>{method.hint}</small>
                  </span>
                </label>
              ))}
            </div>
            <p className="checkout__secure"><Icon name="shield" size={14} /> Pago simulado: no se solicita ningún dato bancario.</p>
          </section>
        </div>

        <aside className="checkout__summary card">
          <h2>Resumen</h2>
          <div className="checkout__row"><span>Subtotal ({totalItems} {totalItems === 1 ? "libro" : "libros"})</span><span>{formatPrice(subtotal)}</span></div>
          <div className="checkout__row"><span>Envío</span><span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span></div>
          <div className="checkout__row"><span>IVA (4 % incluido)</span><span>{formatPrice(total - total / 1.04)}</span></div>
          <div className="checkout__row checkout__row--total"><span>Total</span><span>{formatPrice(total)}</span></div>
          <label className="checkout__terms">
            <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
            Acepto las condiciones de compra y la política de devoluciones.
          </label>
          <button className="btn btn--primary btn--block btn--lg" onClick={handlePay} disabled={!accepted}>
            Pagar {formatPrice(total)}
          </button>
          {!accepted && <small className="checkout__hint">Acepta las condiciones para continuar.</small>}
        </aside>
      </div>
    </div>
  );
}
