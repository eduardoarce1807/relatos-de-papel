import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/** Atajo para consumir AuthContext con validación de uso fuera del Provider. */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return context;
}
