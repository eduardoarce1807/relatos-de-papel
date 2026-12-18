import { useSearchParams, Link } from "react-router-dom";
import { useBookSearch } from "../../hooks/useBookSearch";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { getFeaturedBooks } from "../../services/bookService";
import BookCard from "../../components/BookCard/BookCard";
import BookCover from "../../components/BookCover/BookCover";
import Spinner from "../../components/Spinner/Spinner";
import EmptyState from "../../components/EmptyState/EmptyState";
import "./Home.css";

/**
 * Vista de página principal (catálogo). La búsqueda llega por el query param ?q=
 * desde la barra superior y se filtra únicamente por título.
 */
export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  useDocumentTitle(query ? `Resultados para «${query}»` : "Catálogo");

  const { books, totalResults, totalCatalog, loading, error, hasMore, isSearching, loadMore } = useBookSearch(query);
  const sentinelRef = useInfiniteScroll(loadMore, { enabled: hasMore && !loading });
  const featured = getFeaturedBooks(5);

  if (loading) return <Spinner label="Cargando el catálogo..." />;
  if (error) return <EmptyState icon="book" title="Ups, algo ha fallado" description={error} />;

  return (
    <div className="home container">
      {!query && (
        <section className="home__banner fade-in">
          <div className="home__banner-text">
            <span className="eyebrow">Recomendados esta semana</span>
            <h1>Encuentra tu próxima historia</h1>
            <p>Usa la barra de búsqueda superior para filtrar por título entre nuestros {totalCatalog} libros, o déjate llevar por la selección del librero.</p>
          </div>
          <div className="home__banner-books">
            {featured.map((book) => (
              <Link key={book.id} to={`/libros/${book.id}`} className="home__banner-book" title={book.title}>
                <BookCover book={book} size="md" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="home__toolbar">
        <h2>{query ? <>Resultados para «{query}»</> : "Todo el catálogo"}</h2>
        <span className={`home__count ${isSearching ? "home__count--searching" : ""}`}>
          {isSearching ? "Buscando..." : `Mostrando ${books.length} de ${totalResults} libros`}
        </span>
      </div>

      {totalResults === 0 ? (
        <EmptyState icon="search" title="No hemos encontrado ningún libro" description={`Ningún título contiene «${query}». Prueba con otra palabra.`}>
          <button className="btn btn--outline" onClick={() => setSearchParams({})}>Ver todo el catálogo</button>
        </EmptyState>
      ) : (
        <>
          <div className={`home__grid ${isSearching ? "home__grid--dimmed" : ""}`}>
            {books.map((book, i) => <BookCard key={book.id} book={book} style={{ animationDelay: `${(i % 24) * 30}ms` }} />)}
          </div>
          {hasMore && (
            <div ref={sentinelRef} className="home__more">
              <button className="btn btn--outline" onClick={loadMore}>Cargar más libros</button>
            </div>
          )}
          {!hasMore && totalResults > 24 && <p className="home__end">Has llegado al final de la estantería 📚</p>}
        </>
      )}
    </div>
  );
}
