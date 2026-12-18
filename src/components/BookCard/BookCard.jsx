import { Link } from "react-router-dom";
import BookCover from "../BookCover/BookCover";
import RatingStars from "../RatingStars/RatingStars";
import { formatPrice } from "../../utils/format";
import "./BookCard.css";

/**
 * Tarjeta de libro del catálogo. Toda la tarjeta es un enlace a la vista de detalle.
 * Importante (requisito): desde aquí NO se puede añadir al carrito.
 */
export default function BookCard({ book, style }) {
  const outOfStock = book.stock === 0;
  return (
    <Link to={`/libros/${book.id}`} className="book-card" style={style}>
      <div className="book-card__cover">
        <BookCover book={book} />
        {outOfStock && <span className="book-card__ribbon">Agotado</span>}
        {!outOfStock && book.stock <= 3 && <span className="book-card__ribbon book-card__ribbon--gold">¡Últimas unidades!</span>}
        <span className="book-card__cta">Ver detalle</span>
      </div>
      <div className="book-card__body">
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">{book.author}</p>
        <div className="book-card__footer">
          <RatingStars rating={book.rating} />
          <span className="book-card__price">{formatPrice(book.price)}</span>
        </div>
      </div>
    </Link>
  );
}
