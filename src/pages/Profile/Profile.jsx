import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useOrderHistory } from "../../hooks/useOrderHistory";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import OrderCard from "../../components/OrderCard/OrderCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import Icon from "../../components/Icon/Icon";
import { formatDate, formatPrice } from "../../utils/format";
import "./Profile.css";

/** Vista de perfil (PROTEGIDA): datos del usuario y sus últimos cinco pedidos. */
export default function Profile() {
  useDocumentTitle("Mi perfil");
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { orders, lastOrders, totalSpent, booksBought } = useOrderHistory(user);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const profileData = [
    ["Nombre", `${user.firstName} ${user.lastName}`],
    ["Usuario", `@${user.username}`],
    ["Correo electrónico", user.email],
    ["Teléfono", user.phone],
    ["Dirección de envío", user.address],
    ["Cliente desde", formatDate(user.memberSince)],
  ];

  return (
    <div className="profile container fade-in">
      {totalItems > 0 && (
        <div className="profile__cart-banner">
          <Icon name="cart" size={20} />
          <span>Tienes <strong>{totalItems} {totalItems === 1 ? "libro" : "libros"}</strong> esperando en tu carrito.</span>
          <Link to="/checkout" className="btn btn--gold">Finalizar compra <Icon name="arrowRight" size={16} /></Link>
        </div>
      )}

      <section className="profile__hero">
        <div className="profile__avatar">{user.firstName[0]}{user.lastName[0]}</div>
        <div className="profile__identity">
          <span className="eyebrow">{user.plan}</span>
          <h1>Hola, {user.firstName}</h1>
          <p>Gracias por formar parte de Relatos de Papel desde {new Date(user.memberSince).getFullYear()}.</p>
        </div>
        <button className="btn btn--outline" onClick={handleLogout}><Icon name="logout" size={16} /> Cerrar sesión</button>
      </section>

      <section className="profile__stats">
        <div className="stat card"><span className="stat__value">{orders.length}</span><span className="stat__label">Pedidos</span></div>
        <div className="stat card"><span className="stat__value">{booksBought}</span><span className="stat__label">Libros comprados</span></div>
        <div className="stat card"><span className="stat__value">{formatPrice(totalSpent)}</span><span className="stat__label">Invertido en lectura</span></div>
      </section>

      <div className="profile__grid">
        <section className="profile__data card">
          <h2>Mis datos</h2>
          <dl>
            {profileData.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <h3>Géneros favoritos</h3>
          <div className="profile__genres">
            {user.favoriteGenres.map((g) => <span key={g} className="badge">{g}</span>)}
          </div>
        </section>

        <section className="profile__orders">
          <div className="profile__orders-head">
            <h2>Últimos pedidos</h2>
            <span>{lastOrders.length} de {orders.length}</span>
          </div>
          {lastOrders.length === 0 ? (
            <EmptyState icon="package" title="Aún no has hecho ningún pedido" description="Cuando compres tu primer libro aparecerá aquí.">
              <Link to="/libros" className="btn btn--primary">Explorar catálogo</Link>
            </EmptyState>
          ) : (
            <div className="profile__orders-list">
              {lastOrders.map((order) => <OrderCard key={order.id} order={order} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
