import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import "./Footer.css";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand"><Icon name="book" size={18} /> Relatos de Papel</p>
          <p className="footer__text">La librería de siempre, ahora a un clic. Más de 500 títulos seleccionados por lectores, para lectores.</p>
        </div>
        <div>
          <h4>Explora</h4>
          <Link to="/">Inicio</Link>
          <Link to="/libros">Catálogo</Link>
          <Link to="/perfil">Mi cuenta</Link>
        </div>
        <div>
          <h4>Ayuda</h4>
          <span>Envíos gratis desde 30 €</span>
          <span>Devoluciones en 30 días</span>
          <span>Pago 100 % seguro</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {year} Relatos de Papel · Proyecto académico — Máster en Ingeniería de Software (UNIR)</span>
        <span>Hecho con React 19 + React Router 7</span>
      </div>
    </footer>
  );
}
