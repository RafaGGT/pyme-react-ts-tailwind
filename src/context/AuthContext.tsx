import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { authService } from "../api/auth/authService";
import type { DetallesUsuarioDTO, LoginDTO, RegisterDTO } from "../types/auth";

// Definimos la interfaz AuthContextType que representa el contexto de autenticación, que contiene el usuario autenticado, el estado de autenticación, el estado de carga y las funciones para iniciar sesión, registrar y cerrar sesión.
interface AuthContextType {
  usuario: DetallesUsuarioDTO | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  // Definimos las funciones para iniciar sesión, registrar y cerrar sesión, que devuelven una promesa que se resuelve cuando la operación se completa.
  login: (datos: LoginDTO) => Promise<void>;
  registrar: (datos: RegisterDTO) => Promise<void>;
  logout: () => void;
  // Permite actualizar el usuario en el contexto sin volver a loguearse (ej. tras editar el perfil)
  setUsuario: (usuario: DetallesUsuarioDTO) => void;
}

// Creamos el contexto de autenticación con un valor inicial indefinido.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Definimos el componente AuthProvider que proporciona el contexto de autenticación a los componentes hijos. 
// Este componente maneja el estado del usuario autenticado, el estado de carga y las funciones para iniciar sesión, registrar y cerrar sesión.
export function AuthProvider({ children }: { children: ReactNode }) {
    // Definimos el estado del usuario autenticado y el estado de carga utilizando useState. 
    // El estado del usuario es de tipo DetallesUsuarioDTO o null, y el estado de carga es un booleano que indica si se está cargando la información del usuario.
  const [usuario, setUsuario] = useState<DetallesUsuarioDTO | null>(null);
  // Definimos el estado de carga utilizando useState. El estado de carga es un booleano que indica si se está cargando la información del usuario.
  const [isLoading, setIsLoading] = useState(true);

  // Utilizamos useEffect para cargar la información del usuario autenticado desde el almacenamiento local cuando el componente se monta.
  useEffect(() => {
    // Obtenemos el token de acceso y el nombre de usuario del almacenamiento local.
    const token = localStorage.getItem("accessToken");
    // Obtenemos el nombre de usuario del almacenamiento local.
    const username = localStorage.getItem("username");
    // Si el token de acceso y el nombre de usuario están disponibles 
    // decodificamos el token para obtener la carga útil y verificamos si el token es válido.
    if (token && username) {
      authService
        .obtenerUsuario(username)
        .then(setUsuario)
        .catch(() => localStorage.clear())
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);
  // Definimos la función login que inicia sesión con los datos proporcionados, almacena el token de acceso y el token de actualización en el almacenamiento local, 
  // obtiene los detalles del usuario y actualiza el estado del usuario autenticado.
  async function login(datos: LoginDTO) {
    const { token, refreshToken } = await authService.login(datos);

    // Almacenamos el token de acceso, el token de actualización y el nombre de usuario en el almacenamiento local.
    localStorage.setItem("accessToken", token);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("username", datos.username);
    // Obtenemos los detalles del usuario autenticado y actualizamos el estado del usuario.
    const detalles = await authService.obtenerUsuario(datos.username);
    setUsuario(detalles);
  }
  // Definimos la función registrar que registra un nuevo usuario con los datos proporcionados, inicia sesión automáticamente con el nuevo usuario y actualiza el estado del usuario autenticado.
  async function registrar(datos: RegisterDTO) {
    await authService.registrar(datos);
    await login({ username: datos.username, password: datos.password });
  }
  // Definimos la función logout que cierra sesión, limpia el almacenamiento local y actualiza el estado del usuario autenticado a null.
  function logout() {
    localStorage.clear();
    setUsuario(null);
  }
  // Retornamos el proveedor del contexto de autenticación con el valor del contexto que contiene el usuario autenticado, el estado de autenticación, el estado de carga y las funciones para iniciar sesión, registrar y cerrar sesión.
  return (
    <AuthContext.Provider
      value={{
        usuario,
        isAuthenticated: !!usuario,
        isLoading,
        login,
        registrar,
        logout,
        setUsuario,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
// Definimos el hook useAuth que permite acceder al contexto de autenticación desde cualquier componente hijo del proveedor de autenticación.
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
}