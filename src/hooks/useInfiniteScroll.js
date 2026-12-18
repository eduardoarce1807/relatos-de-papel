import { useEffect, useRef } from "react";

/**
 * Custom hook: scroll infinito con IntersectionObserver.
 * Devuelve una ref que se coloca en un elemento "centinela" al final de la lista;
 * cuando ese elemento entra en pantalla se ejecuta `onLoadMore`.
 */
export function useInfiniteScroll(onLoadMore, { enabled = true, rootMargin = "300px" } = {}) {
  const sentinelRef = useRef(null);
  const callbackRef = useRef(onLoadMore);

  // Guardamos siempre la última versión del callback sin volver a crear el observer
  useEffect(() => {
    callbackRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!enabled || !node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) callbackRef.current();
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect(); // limpieza al desmontar o al deshabilitar
  }, [enabled, rootMargin]);

  return sentinelRef;
}
