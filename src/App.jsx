import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import { CartProvider } from "./context/CartProvider";
import MainLayout from "./components/Layouts/MainLayout";
import StoreLayout from "./components/Layouts/StoreLayout";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Landing from "./pages/Landing/Landing";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";
import BookDetail from "./pages/BookDetail/BookDetail";
import Checkout from "./pages/Checkout/Checkout";
import Profile from "./pages/Profile/Profile";
import NotFound from "./pages/NotFound/NotFound";

/**
 * Componente raíz. Contextos globales (Auth y Cart) envuelven al enrutador para que
 * cualquier vista pueda leerlos con useContext.
 *
 * Mapa de rutas:
 *   /                 → Landing (pública)
 *   /login            → Login (pública)
 *   /libros           → Página principal / catálogo (pública, con carrito)
 *   /libros/:bookId   → Vista de libro (pública, con carrito)
 *   /checkout         → Checkout (🔒 protegida)
 *   /perfil           → Perfil (🔒 protegida)
 *   *                 → 404
 */
export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Vistas de tienda: barra de búsqueda + carrito desplegable */}
            <Route path="/libros" element={<StoreLayout />}>
              <Route index element={<Home />} />
              <Route path=":bookId" element={<BookDetail />} />
            </Route>

            {/* Resto de vistas con el layout general */}
            <Route element={<MainLayout />}>
              <Route index element={<Landing />} />
              <Route path="/login" element={<Login />} />

              {/* Rutas privadas agrupadas bajo el Route Guard */}
              <Route element={<PrivateRoute />}>
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/perfil" element={<Profile />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
