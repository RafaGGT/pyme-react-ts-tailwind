import { useState, useRef, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import { parseLoginError, type AppError } from "../api/auth/errorHandling";

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<AppError | null>(null);
  const [loading, setLoading] = useState(false);
  const isSubmitting = useRef(false); // guard síncrono, no depende del render

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (isSubmitting.current) return; // bloquea inmediatamente, sin esperar re-render
    isSubmitting.current = true;

    setError(null);
    setLoading(true);
    try {
      await login({ username, password });
    } catch (err) {
      setError(parseLoginError(err));
    } finally {
      setLoading(false);
      isSubmitting.current = false;
    }
  }

  return (
    <div className="container mx-auto max-w-md p-4 bg-teal-300 rounded shadow">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h1>Iniciar sesión</h1>

        <label htmlFor="username">Usuario</label>
        <input
          className="p-2 rounded border border-gray-900 bg-gray-100"
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          className="p-2 rounded border border-gray-900 bg-gray-100"
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <div className="text-center bg-red-100 p-2 rounded border border-red-500">
            <p className="text-red-500">{error.message}</p>
            {error.type === "rate_limited" && (
              <p className="text-sm text-red-700">Espera unos minutos antes de volver a intentar.</p>
            )}
            {error.type === "account_disabled" && (
              <p className="text-sm text-red-700">¿Necesitas ayuda? Contacta al administrador.</p>
            )}
            {error.type === "network" && (
              <button
                type="button"
                onClick={handleSubmit}
                className="text-sm underline text-red-700"
              >
                Reintentar
              </button>
            )}
          </div>
        )}

        <button
          className="p-2 bg-cyan-700 text-white rounded hover:bg-cyan-900 mx-20"
          type="submit"
          disabled={loading}
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </div>
  );
}