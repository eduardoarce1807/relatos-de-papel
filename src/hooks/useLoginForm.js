import { useState } from "react";
import { useAuth } from "./useAuth";

/**
 * Custom hook: lógica del formulario de inicio de sesión (campos, validación y envío).
 * Separa la lógica de negocio de la presentación del componente Login.
 */
export function useLoginForm(onSuccess) {
  const { login, isLoggingIn } = useAuth();
  const [values, setValues] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const validate = ({ username, password }) => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Introduce tu usuario o correo";
    if (!password) newErrors.password = "Introduce tu contraseña";
    else if (password.length < 4) newErrors.password = "La contraseña debe tener al menos 4 caracteres";
    return newErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError("");
  };

  const fillCredentials = (username, password) => {
    setValues({ username, password });
    setErrors({});
    setServerError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const result = await login(values.username, values.password);
    if (result.success) onSuccess();
    else setServerError(result.error);
  };

  return { values, errors, serverError, isLoggingIn, handleChange, handleSubmit, fillCredentials };
}
