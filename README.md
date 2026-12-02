# Proyecto Jordy

Aplicación web para administrar jugadores y equipos de Dota 2, y los usuarios que pueden entrar a verlos. Es el frontend del backend dota-apiFIN.

## Tecnologías

- React y TypeScript
- Vite
- React Router
- Emotion (estilos)

## Requisitos

- Node.js
- El backend dota-apiFIN encendido

## Cómo ejecutarlo

Abre una terminal dentro de la carpeta del proyecto.

Instalar las dependencias (solo la primera vez):

```
npm install
```

Encender el proyecto:

```
npm run dev
```

Se abre en http://localhost:5173

## Variables de entorno

Copia `.env.example` y llámalo `.env`. La variable que usa el proyecto es:

```
VITE_API_URL=/api
```

## Conectarlo con el backend

1. Enciende el backend dota-apiFIN (funciona en http://localhost:3000).
2. En el `.env` del backend añade http://localhost:5173 a `CORS_ORIGINS`.
3. Enciende este proyecto.

Las peticiones a `/api` llegan al backend por el proxy de `vite.config.ts`.

## Usuario de prueba

- Correo: prueba@dota.com
- Contraseña: Prueb@12

Este usuario es normal: solo puede ver las tablas de jugadores y equipos, y solo puede modificar lo que él mismo haya agregado. El administrador puede hacerlo todo.

## Páginas

| Ruta | Qué muestra |
| --- | --- |
| `/login` | Inicio de sesión |
| `/` | Inicio |
| `/perfil` | Perfil del usuario |
| `/jugadores` | Lista de jugadores (crear y editar) |
| `/equipos` | Lista de equipos (crear y editar) |
| `/usuarios` | Lista de usuarios (crear y editar) |
| `*` | Página 404 |

Todas menos `/login` son privadas: si no has iniciado sesión te llevan al login.

## Qué hace

- Iniciar y cerrar sesión (la sesión sigue al recargar la página)
- Ver, crear, editar y eliminar jugadores, equipos y usuarios(segun el rol)
- Buscador creado con debounce

## Carpetas

```
src/
  components/   Layout, Navbar, Sidebar y ruta protegida
  context/      Sesión del usuario
  hooks/        useAuth, useGet, useDebounce, useEnviar
  pages/        Una página por pantalla
  services/     Llamadas a la API
  styles/       Estilos con Emotion
  types/        Tipos de TypeScript
```
