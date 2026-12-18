import { useState, useEffect } from "react";
import { getBookById, getRelatedBooks } from "../services/bookService";

/** Custom hook: obtiene el detalle de un libro y libros relacionados de su categoría. */
export function useBook(bookId) {
  // Guardamos el id al que pertenece la respuesta: si no coincide con el actual, está cargando
  const [result, setResult] = useState({ id: null, book: null, related: [], error: "" });

  // Efecto condicional: se repite cada vez que cambia el :bookId de la URL
  useEffect(() => {
    let cancelled = false;
    getBookById(bookId)
      .then(async (book) => {
        const related = await getRelatedBooks(book);
        if (!cancelled) setResult({ id: bookId, book, related, error: "" });
      })
      .catch((err) => !cancelled && setResult({ id: bookId, book: null, related: [], error: err.message }));
    return () => {
      cancelled = true; // si el usuario cambia de libro antes de que llegue la respuesta, se descarta
    };
  }, [bookId]);

  const loading = result.id !== bookId;
  return { book: loading ? null : result.book, related: loading ? [] : result.related, loading, error: loading ? "" : result.error };
}
