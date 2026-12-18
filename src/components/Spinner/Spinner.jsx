import "./Spinner.css";

/** Indicador de carga con libro animado. */
export default function Spinner({ label = "Cargando..." }) {
  return (
    <div className="spinner" role="status" aria-live="polite">
      <div className="spinner__book">
        <span /><span /><span />
      </div>
      <p>{label}</p>
    </div>
  );
}
