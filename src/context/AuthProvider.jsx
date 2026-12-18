import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { loginRequest } from "../services/authService";

/**
 * Proveedor global de autenticación.
 * Guarda la sesión en sessionStorage (se pierde al cerrar la pestaña, como vimos en clase).
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage("rp-session", null, "session");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const login = async (username, password) => {
    setIsLoggingIn(true);
    try {
      const result = await loginRequest(username, password);
      setSession(result);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = () => setSession(null);

  const value = {
    user: session?.user ?? null,
    token: session?.token ?? null,
    isAuthenticated: Boolean(session?.user),
    isLoggingIn,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
