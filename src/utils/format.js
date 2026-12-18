// Utilidades de formato reutilizadas en toda la aplicación.
const priceFormatter = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const dateFormatter = new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "long", year: "numeric" });

export const formatPrice = (value) => priceFormatter.format(value);
export const formatDate = (isoDate) => dateFormatter.format(new Date(isoDate));

// Normaliza un texto para comparar sin mayúsculas ni tildes ("Café" === "cafe").
export const normalizeText = (text = "") =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// Reglas de negocio del carrito (envío gratis a partir de 30 €).
export const FREE_SHIPPING_THRESHOLD = 30;
export const SHIPPING_COST = 2.99;
export const calculateShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
