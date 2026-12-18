import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { getFeaturedBooks, getCatalogStats } from "../../services/bookService";
import BookCover from "../../components/BookCover/BookCover";
import BookCard from "../../components/BookCard/BookCard";
import Icon from "../../components/Icon/Icon";
import "./Landing.css";

const features = [
  { icon: "book", title: "+500 títulos", text: "Clásicos, novedades y joyas escondidas elegidas por libreros." },
  { icon: "truck", title: "Envío gratis", text: "En pedidos desde 30 €. Recíbelo en casa en 24/48 h." },
  { icon: "chat", title: "Comunidad lectora", text: "Reseñas reales de lectores para acertar siempre." },
  { icon: "shield", title: "Pago seguro", text: "Tus datos protegidos de principio a fin." },
];

/** Vista de acceso (landing): presentación de la librería y llamada a la acción. */
export default function Landing() {
  useDocumentTitle("La librería online para lectores curiosos");
  const { isAuthenticated, user } = useAuth();
  const featured = getFeaturedBooks(8);
  const stats = getCatalogStats();
  const heroBooks = featured.slice(0, 3);

  return (
    <div className="landing">
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content fade-in">
            <span className="eyebrow">Librería independiente · desde 1987</span>
            <h1 className="hero__title">
              Historias que se <span className="hero__highlight">sienten</span> en papel
            </h1>
            <p className="hero__text">
              Relatos de Papel lleva décadas recomendando libros cara a cara. Ahora te acercamos nuestras estanterías
              estés donde estés: busca, descubre y recibe tu próxima lectura en casa.
            </p>
            <div className="hero__actions">
              <Link to="/libros" className="btn btn--primary btn--lg">Explorar catálogo <Icon name="arrowRight" size={18} /></Link>
              {isAuthenticated ? (
                <Link to="/perfil" className="btn btn--outline btn--lg">Hola, {user.firstName}</Link>
              ) : (
                <Link to="/login" className="btn btn--outline btn--lg">Iniciar sesión</Link>
              )}
            </div>
            <dl className="hero__stats">
              <div><dt>{stats.totalBooks}</dt><dd>libros</dd></div>
              <div><dt>{stats.totalAuthors}</dt><dd>autores</dd></div>
              <div><dt>{stats.categories.length}</dt><dd>géneros</dd></div>
            </dl>
          </div>
          <div className="hero__books" aria-hidden="true">
            {heroBooks.map((book, i) => (
              <div key={book.id} className={`hero__book hero__book--${i + 1}`}><BookCover book={book} size="lg" /></div>
            ))}
            <span className="hero__blob" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container features">
        {features.map((f, i) => (
          <article key={f.title} className="feature card" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="feature__icon"><Icon name={f.icon} size={22} /></span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </section>

      {/* DESTACADOS */}
      <section className="container landing__section">
        <div className="landing__section-head">
          <div>
            <span className="eyebrow">Selección del librero</span>
            <h2>Libros destacados</h2>
          </div>
          <Link to="/libros" className="btn btn--ghost">Ver todo el catálogo <Icon name="arrowRight" size={16} /></Link>
        </div>
        <div className="landing__books">
          {featured.map((book, i) => <BookCard key={book.id} book={book} style={{ animationDelay: `${i * 60}ms` }} />)}
        </div>
      </section>

      {/* GÉNEROS */}
      <section className="container landing__section">
        <span className="eyebrow">Para cada lector</span>
        <h2>Explora por géneros</h2>
        <div className="genres">
          {stats.categories.map((c) => (
            <Link key={c.name} to="/libros" className="genre-chip">{c.name} <span>{c.count}</span></Link>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="container">
        <div className="cta-band">
          <div>
            <h2>Tu próxima lectura te está esperando</h2>
            <p>Más de {stats.totalBooks} títulos con envío gratis desde 30 €.</p>
          </div>
          <Link to="/libros" className="btn btn--gold btn--lg">Empezar a explorar</Link>
        </div>
      </section>
    </div>
  );
}
