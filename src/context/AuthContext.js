import { createContext } from "react";

/** Contexto global de autenticación. El valor lo publica <AuthProvider>. */
export const AuthContext = createContext(null);
