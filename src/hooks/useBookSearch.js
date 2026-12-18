import { useState, useEffect } from "react";
import { getBooks } from "../services/bookService";
import { normalizeText } from "../utils/format";
import { useDebounce } from "./useDebounce";

const PAGE_SIZE = 24;

/**
 * Custom hook principal del catálogo. Encapsula:
 *  1. La carga (simulada) del catálogo desde el "back-end".
 *  2. El filtrado por título con debounce (sin tildes ni mayúsculas).
 *  3. La paginación incremental ("cargar más" / scroll infinito).
 * El componente Home solo se preocupa de pintar; toda la lógica vive aquí.
 */
export function useBookSearch(query) {
  const [allBooks, setAllBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  // La página va ligada a la búsqueda: si cambia el término, se vuelve a la página 1
  const [pagination, setPagination] = useState({ query: debouncedQuery, page: 1 });
  const page = pagination.query === debouncedQuery ? pagination.page : 1;

  // Efecto de montaje: carga inicial del catálogo
  useEffect(() => {
    let cancelled = false;
    getBooks()
      .then((data) => !cancelled && setAllBooks(data))
      .catch(() => !cancelled && setError("No se pudo cargar el catálogo"))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true; // evita actualizar el estado si el componente se desmonta
    };
  }, []);

  const term = normalizeText(debouncedQuery);
  const results = term ? allBooks.filter((book) => normalizeText(book.title).includes(term)) : allBooks;
  const visibleBooks = results.slice(0, page * PAGE_SIZE);
  const hasMore = visibleBooks.length < results.length;

  return {
    books: visibleBooks,
    totalResults: results.length,
    totalCatalog: allBooks.length,
    loading,
    error,
    hasMore,
    isSearching: query !== debouncedQuery, // el usuario aún está escribiendo
    loadMore: () => hasMore && setPagination({ query: debouncedQuery, page: page + 1 }),
  };
}
