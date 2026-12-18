import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useBook } from "../../hooks/useBook";
import { useCart } from "../../hooks/useCart";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import BookCover from "../../components/BookCover/BookCover";
import BookCard from "../../components/BookCard/BookCard";
import RatingStars from "../../components/RatingStars/RatingStars";
import QuantitySelector from "../../components/QuantitySelector/QuantitySelector";
import Spinner from "../../components/Spinner/Spinner";
import EmptyState from "../../components/EmptyState/EmptyState";
import Icon from "../../components/Icon/Icon";
import { formatPrice, formatDate } from "../../utils/format";
import "./BookDetail.css";

/**
 * Vista de libro: detalle completo y ÚNICO punto desde el que se puede añadir al carrito.
 * Se usa key={bookId} para que, al navegar a un libro relacionado, el estado local
 * (cantidad, aviso de añadido) se reinicie automáticamente.
 */
export default function BookDetail() {
  const { bookId } = useParams();
  return <BookDetailView key={bookId} bookId={bookId} />;
}

function BookDetailView({ bookId }) {
  const navigate = useNavigate();
  const { book, related, loading, error } = useBook(bookId);
  const { addToCart, openCart, getQuantityInCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  useDocumentTitle(book?.title ?? "Libro");

  if (loading) return <Spinner label="Abriendo el libro..." />;
  if (error || !book) {
    return (
      <EmptyState icon="book" title="Este libro no está en nuestras estanterías" description="Puede que el enlace sea incorrecto o que el libro ya no esté disponible.">
        <Link to="/libros" className="btn btn--primary">Volver al catálogo</Link>
      </EmptyState>
    );
  }

  const inCart = getQuantityInCart(book.id);
  const available = book.stock - inCart; // no permitimos superar el stock
  const outOfStock = book.stock === 0;

  const handleAdd = () => {
    addToCart(book, quantity);
    setAdded(true);
    setQuantity(1);
    openCart(); // feedback inmediato: se despliega el carrito
  };

  const details = [
    ["Código", book.code],
    ["ISBN", book.isbn],
    ["Editorial", book.publisher],
    ["Año", book.year],
    ["Páginas", book.pages],
    ["Idioma", book.language],
    ["Formato", book.format],
    ["Categoría", book.category],
  ];

  return (
    <div className="book-detail container fade-in">
      <nav className="book-detail__breadcrumb" aria-label="Ruta de navegación">
        <button className="btn btn--ghost" onClick={() => navigate(-1)}><Icon name="arrowLeft" size={16} /> Volver</button>
        <span>/</span><Link to="/libros">Catálogo</Link><span>/</span><span>{book.category}</span>
      </nav>

      <section className="book-detail__main">
        <div className="book-detail__cover">
          <BookCover book={book} size="lg" />
        </div>

        <div className="book-detail__info">
          <span className="eyebrow">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="book-detail__author">de <strong>{book.author}</strong></p>
          <RatingStars rating={book.rating} count={book.reviewsCount} size="lg" />

          <p className="book-detail__synopsis">{book.synopsis}</p>

          <div className="book-detail__buy card">
            <div className="book-detail__price-row">
              <span className="book-detail__price">{formatPrice(book.price)}</span>
              {outOfStock ? (
                <span className="badge badge--danger">Agotado</span>
              ) : book.stock <= 3 ? (
                <span className="badge badge--warning">¡Solo quedan {book.stock}!</span>
              ) : (
                <span className="badge badge--success"><Icon name="check" size={12} /> En stock</span>
              )}
            </div>
            <p className="book-detail__shipping"><Icon name="truck" size={16} /> Envío gratis en pedidos desde 30 € · Entrega en 24/48 h</p>

            {!outOfStock && (
              <div className="book-detail__actions">
                <QuantitySelector value={quantity} onChange={setQuantity} max={Math.max(1, available)} />
                <button className="btn btn--primary btn--lg" onClick={handleAdd} disabled={available <= 0}>
                  <Icon name="cart" size={18} /> {available <= 0 ? "Stock máximo en el carrito" : "Añadir al carrito"}
                </button>
              </div>
            )}
            {inCart > 0 && (
              <p className={`book-detail__in-cart ${added ? "book-detail__in-cart--added" : ""}`}>
                <Icon name="check" size={14} /> Tienes {inCart} {inCart === 1 ? "unidad" : "unidades"} en el carrito ·{" "}
                <button onClick={openCart}>Ver carrito</button>
              </p>
            )}
          </div>

          <dl className="book-detail__specs">
            {details.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="book-detail__reviews">
        <h2>Opiniones de lectores</h2>
        <div className="reviews">
          {book.reviews.map((review) => (
            <article key={review.id} className="review card">
              <header>
                <span className="review__avatar">{review.user[0].toUpperCase()}</span>
                <div>
                  <strong>@{review.user}</strong>
                  <span>{formatDate(review.date)}</span>
                </div>
                <RatingStars rating={review.rating} />
              </header>
              <p>{review.comment}</p>
            </article>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="book-detail__related">
          <h2>También te puede gustar</h2>
          <div className="book-detail__related-grid">
            {related.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </section>
      )}
    </div>
  );
}
