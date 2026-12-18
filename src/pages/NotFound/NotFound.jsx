import { Link } from "react-router-dom";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import "./NotFound.css";

/** Ruta comodín (*): cualquier URL que no coincida con otra ruta. */
export default function NotFound() {
  useDocumentTitle("Página no encontrada");
  return (
    <div className="not-found container fade-in">
      <span className="not-found__code">404</span>
      <h1>Esta página se ha perdido entre las estanterías</h1>
      <p>Puede que el enlace esté roto o que la página haya cambiado de sitio.</p>
      <div className="not-found__actions">
        <Link to="/" className="btn btn--outline">Volver al inicio</Link>
        <Link to="/libros" className="btn btn--primary">Ir al catálogo</Link>
      </div>
    </div>
  );
}
