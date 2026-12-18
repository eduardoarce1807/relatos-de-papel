// Servicio que simula las llamadas al futuro back-end (microservicio de catálogo).
// En la Actividad 2 estas funciones se sustituirán por peticiones HTTP al API Gateway.
import { books } from "../data/books";

const NETWORK_DELAY_MS = 350;
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Simula GET /api/books */
export async function getBooks() {
  await delay(NETWORK_DELAY_MS);
  return books;
}

/** Simula GET /api/books/{id} */
export async function getBookById(id) {
  await delay(NETWORK_DELAY_MS);
  const book = books.find((b) => b.id === Number(id));
  if (!book) throw new Error("Libro no encontrado");
  return book;
}

/** Simula GET /api/books?category={category}&exclude={id}&limit={limit} */
export async function getRelatedBooks(book, limit = 4) {
  await delay(NETWORK_DELAY_MS / 2);
  return books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

/** Libros destacados para la landing y la cabecera del catálogo (síncrono: datos estáticos). */
export const getFeaturedBooks = (limit = 8) =>
  books.filter((b) => b.featured && b.stock > 0).sort((a, b) => b.rating - a.rating).slice(0, limit);

export const getCatalogStats = () => ({
  totalBooks: books.length,
  totalAuthors: new Set(books.map((b) => b.author)).size,
  categories: [...new Set(books.map((b) => b.category))].map((name) => ({
    name,
    count: books.filter((b) => b.category === name).length,
  })),
});
