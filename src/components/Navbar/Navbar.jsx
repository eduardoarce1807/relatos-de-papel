import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import SearchBar from "../SearchBar/SearchBar";
import CartButton from "./CartButton";
import Icon from "../Icon/Icon";
import "./Navbar.css";

/**
 * Cabecera de la aplicación. En las vistas de tienda (catálogo y libro) muestra además
 * la barra de búsqueda y el botón del carrito (props showSearch / showCart).
 */
export default function Navbar({ showSearch = false, showCart = false }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Efecto de montaje: escuchamos el scroll para añadir sombra a la cabecera
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Relatos de Papel, ir al inicio">
          <span className="navbar__logo"><Icon name="book" size={20} /></span>
          <span className="navbar__brand-text">Relatos <em>de</em> Papel</span>
        </Link>

        {showSearch && <SearchBar />}

        <button className="navbar__toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="Abrir menú" aria-expanded={menuOpen}>
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <nav className={`navbar__nav ${menuOpen ? "navbar__nav--open" : ""}`} onClick={() => setMenuOpen(false)}>
          <NavLink to="/" end className="navbar__link">Inicio</NavLink>
          <NavLink to="/libros" className="navbar__link">Catálogo</NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/perfil" className="navbar__link navbar__user">
                <span className="navbar__avatar">{user.firstName[0]}{user.lastName[0]}</span>
                {user.firstName}
              </NavLink>
              <button className="btn btn--ghost navbar__logout" onClick={handleLogout} title="Cerrar sesión">
                <Icon name="logout" size={18} /> <span className="navbar__logout-text">Salir</span>
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn--outline navbar__login">
              <Icon name="user" size={16} /> Iniciar sesión
            </NavLink>
          )}
        </nav>

        {showCart && <CartButton />}
      </div>
    </header>
  );
}
