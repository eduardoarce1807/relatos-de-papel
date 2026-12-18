import { useState, useEffect } from "react";

/**
 * Custom hook: estado de React sincronizado con Web Storage.
 * Se usa en el carrito (localStorage) y en la sesión (sessionStorage) para no perder
 * datos al recargar la página.
 * @param {string} key clave de almacenamiento
 * @param {*} initialValue valor inicial si no hay nada guardado
 * @param {"local"|"session"} storageType tipo de almacenamiento
 */
export function useLocalStorage(key, initialValue, storageType = "local") {
  const getStorage = () => (storageType === "session" ? window.sessionStorage : window.localStorage);

  // Inicialización perezosa: solo se lee el storage en el primer render
  const [value, setValue] = useState(() => {
    try {
      const stored = getStorage().getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Efecto condicional: cada vez que cambia el valor (o la clave) se persiste
  useEffect(() => {
    try {
      if (value === null || value === undefined) getStorage().removeItem(key);
      else getStorage().setItem(key, JSON.stringify(value));
    } catch {
      /* almacenamiento no disponible (modo privado, cuota llena...) */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, value]);

  return [value, setValue];
}
