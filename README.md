# Proyecto Jordy

Aplicación web para administrar jugadores, equipos de Dota2 y usuarios registrados con acceso a ver los jugadores o equipos. Está hecha con React, TypeScript y Emotion, y se conecta al backend dota-apiFIN.

## Cómo instalarlo y ejecutarlo

```
npm install
npm run dev
```

Se abre en http://localhost:5173

## Variables de entorno

Copiar el archivo `.env.example` y llamarlo `.env`. Solo tiene una variable:

```
VITE_API_URL=/api
```

## Cómo conectarlo con el backend

1. Encender el backend dota-apiFIN (`npm run dev`), que funciona en http://localhost:3000
2. En el `.env` del backend, añadir http://localhost:5173 a `CORS_ORIGINS`
3. Encender este proyecto con `npm run dev`

Las peticiones a `/api` van al backend por el proxy de `vite.config.ts`.

## Usuario de prueba

Se crea con `npm run seed` en el backend. El correo es admin@dota.com y la contraseña es la de `ADMIN_PASSWORD` en el `.env` del backend.

## Qué hace la aplicación

- Iniciar y cerrar sesión (la sesión sigue al recargar la página)
- Páginas privadas protegidas
- Perfil del usuario
- Jugadores, equipos y usuarios: ver, crear, editar y eliminar
- Buscador con debounce
- Página 404