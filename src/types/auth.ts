// Exportamos los tipos de datos que se utilizarán en la autenticación y autorización de usuarios en la aplicación.
export type Role = "ADMIN" | "VENDEDOR" | "BODEGUERO" | "EMPLEADO";

// Definimos la interfaz UserDTO que representa un usuario en la aplicación.
export interface LoginDTO {
  username: string;
  password: string;
}

// Definimos la interfaz RegisterDTO que representa los datos necesarios para registrar un nuevo usuario en la aplicación.
// ? para indicar que la propiedad es opcional, se utiliza el signo de interrogación (?) después del nombre de la propiedad.
export interface RegisterDTO {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion?: string;
  username: string;
  password: string;
}

// Definimos la interfaz ModificarUsuarioDTO que representa los datos que se pueden modificar de un usuario en la aplicación.
export interface ModificarUsuarioDTO {
  nombre?: string;
  apellido?: string;
  email?: string;
  telefono?: string;
  direccion?: string;
}

// Definimos la interfaz ModificarCuentaDTO que representa los datos que un ADMIN puede
// modificar de la CUENTA de otro usuario (rol y habilitado) -- distinto de ModificarUsuarioDTO,
// que es autoservicio de perfil y nunca toca estos dos campos.
export interface ModificarCuentaDTO {
  role?: Role;
  habilitado?: boolean;
}

// Definimos la interfaz DetallesUsuarioDTO que representa los detalles de un usuario en la aplicación.
export interface DetallesUsuarioDTO {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion: string;
  username: string;
  role: Role;
  habilitado: boolean;
}

// Definimos la interfaz DatosJWTToken que representa los datos del token JWT y el token de actualización en la aplicación.
export interface DatosJWTToken {
  token: string;
  refreshToken: string;
}