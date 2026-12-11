# PYME Frontend

[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/) [![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/) [![License](https://img.shields.io/badge/license-no%20license-red)](#licencia)

Interfaz web para la gestión integral de una PYME: autenticación y perfiles de usuario, ventas, clientes, productos, categorías, empleados, facturas y control de asistencia.

## Características

- Inicio de sesión y registro con JWT y refresh token.
- Renovación automática de sesiones mediante interceptores de Axios.
- Recuperación de la sesión desde `localStorage` al recargar la aplicación.
- Protección de rutas públicas y privadas según autenticación y rol.
- Dashboard principal y navegación mediante React Router.
- Gestión de clientes y detalle individual.
- Gestión de productos, categorías y movimientos.
- Gestión de empleados y perfiles.
- Registro de ventas y consulta de facturas y detalles.
- Control de asistencia y administración de cuenta.
- Manejo centralizado de errores HTTP y mensajes legibles.
- Interfaz adaptable desarrollada con Tailwind CSS 4.

## Roles y permisos

La aplicación controla el acceso a las rutas mediante los roles `ADMIN`, `VENDEDOR` y `BODEGUERO`.

| Rol | Acceso principal |
| --- | --- |
| `ADMIN` | Acceso administrativo completo, incluida la creación de empleados. |
| `VENDEDOR` | Creación de clientes y ventas. |
| `BODEGUERO` | Creación de productos. |

> Estas restricciones son una protección de interfaz. Los servicios backend deben validar también la autorización en el servidor.

## Stack tecnológico

- [React 19](https://react.dev/) — construcción de interfaces.
- [TypeScript 6](https://www.typescriptlang.org/) — tipado estático.
- [Vite 8](https://vite.dev/) — desarrollo y compilación.
- [Tailwind CSS 4](https://tailwindcss.com/) — estilos y diseño adaptable.
- [React Router 7](https://reactrouter.com/) — navegación y rutas protegidas.
- [TanStack React Query 5](https://tanstack.com/query/latest) — gestión de estado servidor y caché.
- [Axios](https://axios-http.com/) — comunicación HTTP.
- [jwt-decode](https://github.com/auth0/jwt-decode) — utilidades para JWT.
- [ESLint](https://eslint.org/) — análisis estático del código.

## Arquitectura

El frontend se organiza por responsabilidad:

- `pages/`: pantallas asociadas a las rutas.
- `components/`: componentes reutilizables.
- `routes/`: configuración, rutas privadas y rutas por rol.
- `context/`: estado global de autenticación.
- `hooks/`: hooks compartidos.
- `api/`: clientes Axios, servicios por dominio e interceptores JWT.
- `types/`: contratos TypeScript de las entidades y respuestas.

Cada servicio externo tiene su propio cliente Axios y endpoint base:

- Autenticación
- Clientes
- Inventario y productos
- Empleados
- Ventas
- Facturas

Los clientes añaden el access token a cada petición. Ante un `401`, intentan renovar el token con el refresh token y repetir la solicitud original una sola vez. Si no puede renovarse la sesión, se limpia el almacenamiento local y se redirige a `/login`.

## Requisitos

- Node.js `^20.19.0` o `>=22.12.0`
- npm incluido con Node.js
- Servicios backend accesibles para las variables descritas abajo

## Instalación

```bash
git clone https://github.com/RafaGGT/pyme-react-ts-tailwind.git
cd pyme-react-ts-tailwind
npm install
```

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto. No incluyas tokens ni credenciales reales en el control de versiones.

```dotenv
VITE_AUTH_API_URL=http://localhost:8080
VITE_CUSTOMER_API_URL=http://localhost:8081
VITE_INVENTORY_API_URL=http://localhost:8082
VITE_EMPLOYEE_API_URL=http://localhost:8083
VITE_SALES_API_URL=http://localhost:8084
VITE_BILLING_API_URL=http://localhost:8085
```

| Variable | Descripción |
| --- | --- |
| `VITE_AUTH_API_URL` | API de autenticación, usuarios y renovación de tokens. |
| `VITE_CUSTOMER_API_URL` | API de clientes. |
| `VITE_INVENTORY_API_URL` | API de productos, categorías y movimientos. |
| `VITE_EMPLOYEE_API_URL` | API de empleados y asistencia. |
| `VITE_SALES_API_URL` | API de ventas. |
| `VITE_BILLING_API_URL` | API de facturas. |

Las variables deben comenzar por `VITE_` para estar disponibles en el código del navegador.

## Uso en desarrollo

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará la URL local en la terminal, normalmente `http://localhost:5173`.

Para ejecutar la comprobación de código:

```bash
npm run lint
```

Para generar una compilación de producción:

```bash
npm run build
```

Los archivos compilados se generan en `dist/`.

Para probar localmente el resultado de producción:

```bash
npm run preview
```

## Rutas principales

| Ruta | Acceso | Propósito |
| --- | --- | --- |
| `/login` | Público | Inicio de sesión. |
| `/registro` | Público | Registro de usuario. |
| `/` | Autenticado | Dashboard principal. |
| `/perfil` | Autenticado | Perfil y administración de cuenta. |
| `/clientes` | Autenticado | Listado de clientes. |
| `/clientes/nuevo` | `ADMIN`, `VENDEDOR` | Creación de clientes. |
| `/clientes/:id` | Autenticado | Detalle de cliente. |
| `/productos` | Autenticado | Listado de productos. |
| `/productos/nuevo` | `ADMIN`, `BODEGUERO` | Creación de productos. |
| `/productos/:id` | Autenticado | Detalle de producto. |
| `/categorias` | Autenticado | Gestión de categorías. |
| `/empleados` | Autenticado | Listado de empleados. |
| `/empleados/nuevo` | `ADMIN` | Creación de empleados. |
| `/empleados/:id` | Autenticado | Detalle de empleado. |
| `/ventas` | Autenticado | Listado de ventas. |
| `/ventas/nueva` | `ADMIN`, `VENDEDOR` | Registro de ventas. |
| `/ventas/:id` | Autenticado | Detalle de venta. |
| `/facturas/:id` | Autenticado | Detalle de factura. |

## Scripts disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con HMR. |
| `npm run build` | Ejecuta TypeScript y genera el build de producción. |
| `npm run lint` | Ejecuta ESLint sobre el proyecto. |
| `npm run preview` | Sirve localmente el build generado. |

## Estructura del proyecto

```text
pyme-react-ts-tailwind/
├── public/
├── src/
│   ├── api/
│   │   ├── asistencia/
│   │   ├── auth/
│   │   ├── categorias/
│   │   ├── clientes/
│   │   ├── empleados/
│   │   ├── facturas/
│   │   ├── movimientos/
│   │   ├── productos/
│   │   └── ventas/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── routes/
│   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Integración con backend

El frontend espera que los servicios backend estén ejecutándose y que permitan las peticiones desde el origen de Vite. En entornos distintos de desarrollo puede ser necesario configurar CORS y reemplazar las URLs de las variables de entorno por los endpoints públicos correspondientes.

El flujo de autenticación utiliza:

- `accessToken`: token de acceso almacenado en `localStorage`.
- `refreshToken`: token para renovar la sesión.
- `username`: nombre de usuario usado para recuperar los detalles al iniciar o recargar.
- Encabezado `Authorization: Bearer <accessToken>` en las solicitudes autenticadas.

## Despliegue

1. Configura las variables `VITE_*` para los servicios productivos.
2. Ejecuta `npm run build`.
3. Publica el contenido de `dist/` en un hosting estático compatible con React Router.
4. Configura el servidor para redirigir las rutas desconocidas al `index.html`.

Ejemplos de configuración:

- Netlify: archivo `_redirects` con `/* /index.html 200`.
- Vercel: rewrites de SPA hacia `/index.html`.
- Apache: una regla de rewrite hacia `/index.html`.

## Solución de problemas

- **La aplicación no conecta con el backend:** revisa las variables `VITE_*`, los puertos y CORS.
- **La sesión se pierde:** confirma que el navegador permite `localStorage` y que el backend entrega un refresh token válido.
- **La ruta redirige al inicio:** el usuario no está autenticado o su rol no está permitido.
- **Un endpoint responde 401:** verifica el access token y el endpoint de renovación de token.
- **Node.js no permite iniciar Vite:** usa una versión compatible, preferiblemente Node.js 22 LTS o superior compatible.

## Contribuir

1. Crea una rama desde `main`.
2. Instala las dependencias con `npm install`.
3. Realiza los cambios y ejecuta `npm run lint` y `npm run build`.
4. Abre un pull request con una descripción clara de los cambios.

Mantén los nombres y patrones existentes, conserva el tipado de TypeScript y separa por dominios las nuevas llamadas a APIs.

## Licencia

Este repositorio no declara una licencia actualmente. Añade un archivo de licencia si deseas definir cómo puede utilizarse, modificarse y redistribuirse el proyecto.

## Autor

[@RafaGGT](https://github.com/RafaGGT)
