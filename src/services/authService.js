// Simula POST /api/auth/login. En la Actividad 3 se usará el token opaco (phantom token pattern).
import { users } from "../data/users";

export async function loginRequest(username, password) {
  await new Promise((resolve) => setTimeout(resolve, 700));
  const found = users.find(
    (u) => (u.username === username.trim().toLowerCase() || u.email === username.trim().toLowerCase()) && u.password === password
  );
  if (!found) throw new Error("Usuario o contraseña incorrectos");
  // eslint-disable-next-line no-unused-vars
  const { password: _omit, ...safeUser } = found; // nunca guardamos la contraseña en el estado
  return { user: safeUser, token: `mock-token-${found.id}-${Date.now()}` };
}
