import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import BookCover from "../BookCover/BookCover";
import QuantitySelector from "../QuantitySelector/QuantitySelector";
import Icon from "../Icon/Icon";
import { formatPrice } from "../../utils/format";
import "./CartItem.css";

/** Línea del carrito: portada, datos, cantidad editable y botón de eliminar. */
export default function CartItem({ item, compact = false }) {
  const { updateQuantity, removeFromCart, closeCart } = useCart();
  return (
    <li className={`cart-item ${compact ? "cart-item--compact" : ""}`}>
      <div className="cart-item__cover"><BookCover book={item} size="sm" /></div>
      <div className="cart-item__info">
        <Link to={`/libros/${item.id}`} className="cart-item__title" onClick={closeCart}>{item.title}</Link>
        <span className="cart-item__author">{item.author}</span>
        <div className="cart-item__actions">
          <QuantitySelector size="sm" value={item.quantity} max={item.stock} onChange={(q) => updateQuantity(item.id, q)} />
          <button className="cart-item__remove" onClick={() => removeFromCart(item.id)} aria-label={`Eliminar ${item.title} del carrito`}>
            <Icon name="trash" size={16} />
          </button>
        </div>
      </div>
      <span className="cart-item__price">{formatPrice(item.price * item.quantity)}</span>
    </li>
  );
}
