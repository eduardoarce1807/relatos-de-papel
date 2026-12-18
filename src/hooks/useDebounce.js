import { useState, useEffect } from "react";

/**
 * Custom hook: devuelve el valor "retrasado" hasta que el usuario deja de cambiarlo
 * durante `delay` milisegundos. Evita filtrar 500 libros (o, en el futuro, llamar a
 * Elasticsearch) con cada pulsación de tecla.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // Limpieza: si el valor cambia antes de tiempo, se cancela el temporizador anterior
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
