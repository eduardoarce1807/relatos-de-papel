import Icon from "../Icon/Icon";
import "./QuantitySelector.css";

/** Selector de cantidad (−/+) con límites mínimo y máximo. */
export default function QuantitySelector({ value, onChange, min = 1, max = 99, size = "md" }) {
  return (
    <div className={`qty qty--${size}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Disminuir cantidad">
        <Icon name="minus" size={14} />
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Aumentar cantidad">
        <Icon name="plus" size={14} />
      </button>
    </div>
  );
}
