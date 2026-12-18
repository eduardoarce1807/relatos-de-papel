import "./RatingStars.css";

/** Valoración en estrellas con relleno parcial mediante un gradiente CSS. */
export default function RatingStars({ rating, count, size = "sm" }) {
  const percentage = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <div className={`rating rating--${size}`} title={`${rating} de 5`}>
      <span className="rating__stars" style={{ "--rating": `${percentage}%` }} aria-hidden="true">
        ★★★★★
      </span>
      <span className="rating__value">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="rating__count">({count.toLocaleString("es-ES")})</span>}
      <span className="visually-hidden">Valoración {rating} de 5</span>
    </div>
  );
}
