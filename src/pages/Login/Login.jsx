import { useState } from "react";
import { Navigate, useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useLoginForm } from "../../hooks/useLoginForm";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import Icon from "../../components/Icon/Icon";
import "./Login.css";

const demoUsers = [
  { label: "Eduardo (con historial de pedidos)", username: "eduardo", password: "relatos123" },
  { label: "Lucía", username: "lucia", password: "lucia123" },
];

/**
 * Vista de inicio de sesión. No hay registro: los usuarios ya existen (mock).
 * Tras un login correcto se redirige SIEMPRE a la vista de perfil (requisito).
 */
export default function Login() {
  useDocumentTitle("Iniciar sesión");
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const comesFromCheckout = location.state?.from === "/checkout";

  const { values, errors, serverError, isLoggingIn, handleChange, handleSubmit, fillCredentials } = useLoginForm(() =>
    navigate("/perfil", { replace: true, state: { justLoggedIn: true } })
  );

  // Si ya hay sesión, no tiene sentido mostrar el formulario
  if (isAuthenticated && !isLoggingIn) return <Navigate to="/perfil" replace />;

  return (
    <div className="login container fade-in">
      <section className="login__aside" aria-hidden="true">
        <span className="login__quote-mark">“</span>
        <blockquote>El que lee mucho y anda mucho, ve mucho y sabe mucho.</blockquote>
        <cite>— Miguel de Cervantes, Don Quijote de la Mancha</cite>
      </section>

      <section className="login__panel card">
        <span className="eyebrow">Bienvenido de nuevo</span>
        <h1>Inicia sesión</h1>
        {comesFromCheckout && (
          <p className="login__notice"><Icon name="cart" size={16} /> Inicia sesión para finalizar tu compra. Tu carrito se conserva.</p>
        )}

        <form className="login__form" onSubmit={handleSubmit} noValidate>
          <div className={`field ${errors.username ? "field--error" : ""}`}>
            <label htmlFor="username">Usuario o correo electrónico</label>
            <input id="username" name="username" type="text" autoComplete="username" placeholder="p. ej. eduardo" value={values.username} onChange={handleChange} />
            {errors.username && <span className="field__error">{errors.username}</span>}
          </div>

          <div className={`field ${errors.password ? "field--error" : ""}`}>
            <label htmlFor="password">Contraseña</label>
            <div className="field__password">
              <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="••••••••" value={values.password} onChange={handleChange} />
              <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>
                <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
              </button>
            </div>
            {errors.password && <span className="field__error">{errors.password}</span>}
          </div>

          {serverError && <p className="login__server-error" role="alert">{serverError}</p>}

          <button type="submit" className="btn btn--primary btn--block btn--lg" disabled={isLoggingIn}>
            {isLoggingIn ? <><span className="btn-spinner" /> Comprobando...</> : "Entrar"}
          </button>
        </form>

        <div className="login__demo">
          <p>¿Probando la demo? Usa una cuenta de ejemplo:</p>
          {demoUsers.map((u) => (
            <button key={u.username} type="button" className="login__demo-user" onClick={() => fillCredentials(u.username, u.password)}>
              <strong>{u.username}</strong> / {u.password} <span>{u.label}</span>
            </button>
          ))}
        </div>
        <Link to="/libros" className="login__back"><Icon name="arrowLeft" size={16} /> Seguir explorando sin iniciar sesión</Link>
      </section>
    </div>
  );
}
