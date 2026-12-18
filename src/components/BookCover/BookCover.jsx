import "./BookCover.css";

// Paletas de portada: cada libro obtiene siempre la misma según su id.
const palettes = [
  ["#7a2631", "#a8434f", "#f6e8c6"],
  ["#2f5d50", "#4f8a77", "#f3ead3"],
  ["#283e63", "#4a6797", "#f1e6cf"],
  ["#5b3a6b", "#86609a", "#f6eadf"],
  ["#8a5a1f", "#c08a3e", "#fbf1dc"],
  ["#1f2a30", "#43555f", "#e9d8a6"],
  ["#9c3d22", "#cf6a43", "#fdf0e0"],
  ["#3d5a2a", "#6d8f4e", "#f4efd8"],
  ["#4b2e2b", "#7d4f4a", "#f2dfc9"],
  ["#1d4e5f", "#3e8197", "#f0e9d6"],
];
const ornaments = ["❦", "✦", "❧", "✶", "☙", "✺", "❖", "✧"];

/**
 * Portada generada 100 % con CSS a partir de los datos del libro:
 * no requiere imágenes, pesa 0 KB y cada libro tiene un diseño único y estable.
 * El marco es un "container" CSS: el texto escala con el ancho de la portada (unidades cqi).
 */
export default function BookCover({ book, size = "md" }) {
  const [base, light, text] = palettes[book.id % palettes.length];
  const ornament = ornaments[book.id % ornaments.length];
  const pattern = book.id % 3; // tres estilos de composición

  return (
    <div className={`book-cover-frame book-cover-frame--${size}`}>
    <div
      className={`book-cover book-cover--pattern-${pattern}`}
      style={{ "--cover-base": base, "--cover-light": light, "--cover-text": text }}
      role="img"
      aria-label={`Portada de ${book.title}, de ${book.author}`}
    >
      <span className="book-cover__spine" />
      <span className="book-cover__category">{book.category}</span>
      <span className="book-cover__ornament">{ornament}</span>
      <span className="book-cover__title">{book.title}</span>
      <span className="book-cover__author">{book.author}</span>
    </div>
    </div>
  );
}
