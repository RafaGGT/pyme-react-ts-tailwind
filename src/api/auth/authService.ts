import authClient from "./authClient";
import type {
  LoginDTO,
  RegisterDTO,
  ModificarUsuarioDTO,
  ModificarCuentaDTO,
  DetallesUsuarioDTO,
  DatosJWTToken,
} from "../../types/auth";

export const authService = {
  login: async (datos: LoginDTO) => {
    const { data } = await authClient.post<DatosJWTToken>("/auth", datos);
    // Se guarda acá, no en cada componente que llame a login() --
    // mismo lugar donde renovarToken() en authClient.ts guarda los suyos.
    localStorage.setItem("accessToken", data.token);
    localStorage.setItem("refreshToken", data.refreshToken);
    return data;
  },

  // Limpia la sesión local. No llama al backend -- este proyecto no tiene
  // un endpoint de "invalidar token" (JWT es stateless), así que cerrar
  // sesión es simplemente dejar de tener el token guardado en el cliente.
  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  },

  registrar: async (datos: RegisterDTO) => {
    const { data } = await authClient.post<DetallesUsuarioDTO>(
      "/usuarios/registro",
      datos
    );
    return data;
  },

  obtenerUsuario: async (username: string) => {
    const { data } = await authClient.get<DetallesUsuarioDTO>(
      `/usuarios/${encodeURIComponent(username)}`
    );
    return data;
  },

  actualizarUsuario: async (username: string, datos: ModificarUsuarioDTO) => {
    const { data } = await authClient.put<DetallesUsuarioDTO>(
      `/usuarios/${encodeURIComponent(username)}`,
      datos
    );
    return data;
  },

  // Solo un ADMIN puede llamar esto exitosamente (el backend lo restringe con
  // @PreAuthorize) -- cambia el rol y/o habilita/deshabilita la cuenta de OTRO
  // usuario. El propio backend rechaza que un admin se modifique a si mismo.
  administrarCuenta: async (username: string, datos: ModificarCuentaDTO) => {
    const { data } = await authClient.patch<DetallesUsuarioDTO>(
      `/usuarios/${encodeURIComponent(username)}/cuenta`,
      datos
    );
    return data;
  },
};