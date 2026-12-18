import { useState } from "react";
import { formatDate, formatPrice } from "../../utils/format";
import Icon from "../Icon/Icon";
import "./OrderCard.css";

const statusClass = {
  Entregado: "badge--success",
  Enviado: "badge--info",
  "En preparación": "badge--warning",
  Cancelado: "badge--danger",
};

/** Tarjeta de pedido desplegable para el historial del perfil. */
export default function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  const units = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className={`order-card card ${expanded ? "order-card--expanded" : ""}`}>
      <button className="order-card__header" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
        <span className="order-card__icon"><Icon name="package" size={20} /></span>
        <span className="order-card__main">
          <strong>Pedido {order.id}</strong>
          <span>{formatDate(order.date)} · {units} {units === 1 ? "libro" : "libros"}</span>
        </span>
        <span className={`badge ${statusClass[order.status] ?? ""}`}>{order.status}</span>
        <span className="order-card__total">{formatPrice(order.total)}</span>
        <span className="order-card__chevron" aria-hidden="true">⌄</span>
      </button>
      {expanded && (
        <ul className="order-card__items">
          {order.items.map((item) => (
            <li key={item.bookId}>
              <span>{item.quantity} × <em>{item.title}</em> — {item.author}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
          <li className="order-card__summary">
            <span>Envío</span><span>{order.shipping === 0 ? "Gratis" : formatPrice(order.shipping)}</span>
          </li>
        </ul>
      )}
    </article>
  );
}
