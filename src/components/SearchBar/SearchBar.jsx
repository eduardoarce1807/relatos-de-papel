import { useState } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import Icon from "../Icon/Icon";
import "./SearchBar.css";

/**
 * Barra de búsqueda superior. Sincroniza el texto con el query param ?q= de la URL,
 * de modo que la búsqueda se puede compartir o recargar sin perderse.
 * De momento filtra solo por título (en el futuro: autor, ISBN, código...).
 */
export default function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const urlQuery = searchParams.get("q") ?? "";
  const [text, setText] = useState(urlQuery);
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);

  // Si la URL cambia desde fuera (p. ej. botón atrás), sincronizamos el input durante el render
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setText(urlQuery);
  }

  const isCatalog = location.pathname === "/libros";

  const handleChange = (event) => {
    const value = event.target.value;
    setText(value);
    // En el catálogo filtramos mientras se escribe (el debounce está en useBookSearch)
    if (isCatalog) setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Desde la vista de libro, al pulsar Enter se navega al catálogo con la búsqueda
    navigate(text ? `/libros?q=${encodeURIComponent(text)}` : "/libros");
  };

  const clear = () => {
    setText("");
    if (isCatalog) setSearchParams({}, { replace: true });
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <Icon name="search" size={18} className="search-bar__icon" />
      <label htmlFor="search-input" className="visually-hidden">Buscar libros por título</label>
      <input
        id="search-input"
        type="search"
        placeholder="Busca por título: «El último templario», «Drácula»..."
        value={text}
        onChange={handleChange}
        autoComplete="off"
      />
      {text && (
        <button type="button" className="search-bar__clear" onClick={clear} aria-label="Borrar búsqueda">
          <Icon name="close" size={16} />
        </button>
      )}
    </form>
  );
}
