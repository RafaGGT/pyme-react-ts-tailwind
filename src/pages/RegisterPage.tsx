import { useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import type { RegisterDTO } from "../types/auth";

const initialState: RegisterDTO = {
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  direccion: "",
  username: "",
  password: "",
};

export default function RegisterPage() {
  const { registrar } = useAuth();
  const [datos, setDatos] = useState<RegisterDTO>(initialState);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await registrar(datos);
    } catch {
      setError("No se pudo registrar. Revisa los datos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Registro</h1>

      <label htmlFor="nombre">Nombre</label>
      <input id="nombre" name="nombre" value={datos.nombre} onChange={handleChange} required />

      <label htmlFor="apellido">Apellido</label>
      <input id="apellido" name="apellido" value={datos.apellido} onChange={handleChange} required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" value={datos.email} onChange={handleChange} required />

      <label htmlFor="telefono">Teléfono</label>
      <input id="telefono" name="telefono" value={datos.telefono} onChange={handleChange} required />

      <label htmlFor="direccion">Dirección</label>
      <input id="direccion" name="direccion" value={datos.direccion} onChange={handleChange} />

      <label htmlFor="username">Usuario</label>
      <input id="username" name="username" value={datos.username} onChange={handleChange} required />

      <label htmlFor="password">Contraseña</label>
      <input id="password" name="password" type="password" value={datos.password} onChange={handleChange} required />

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Registrando..." : "Registrarme"}
      </button>
    </form>
  );
}