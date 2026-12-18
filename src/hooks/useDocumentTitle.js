import { useEffect } from "react";

/** Custom hook: actualiza el título de la pestaña del navegador en cada vista. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Relatos de Papel` : "Relatos de Papel";
  }, [title]);
}
