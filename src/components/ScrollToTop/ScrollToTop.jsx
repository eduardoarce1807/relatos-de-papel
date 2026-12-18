import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Al cambiar de ruta (pathname) se vuelve al principio de la página, como en una web clásica. */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
