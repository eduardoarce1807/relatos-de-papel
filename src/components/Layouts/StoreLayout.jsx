import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import CartDrawer from "../CartDrawer/CartDrawer";

/**
 * Layout de tienda (catálogo y vista de libro): añade la barra de búsqueda superior,
 * el botón del carrito y el carrito desplegable. Así el carrito solo existe en estas vistas.
 */
export default function StoreLayout() {
  return (
    <div className="app-shell">
      <Navbar showSearch showCart />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
