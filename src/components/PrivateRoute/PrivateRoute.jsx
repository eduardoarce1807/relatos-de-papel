import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/**
 * Route Guard: se interpone entre el enrutador y las rutas privadas (checkout y perfil).
 * Sin sesión → redirige a /login guardando la ruta de origen en el state (from).
 * Con sesión → <Outlet /> renderiza la ruta hija solicitada.
 */
export default function PrivateRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return <Outlet />;
}
