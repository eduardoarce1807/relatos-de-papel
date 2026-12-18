import Icon from "../Icon/Icon";
import "./EmptyState.css";

/** Mensaje reutilizable para listas vacías, búsquedas sin resultados o errores. */
export default function EmptyState({ icon = "book", title, description, children }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon"><Icon name={icon} size={30} /></div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  );
}
