# MiCompañero

Frontend en React + Vite para la comunidad de la clase: registro de estudiantes y listado de compañeros. Consume una API REST externa.

## Funcionalidades

- **Inicio** (`/`): página de bienvenida.
- **Mis compañeros** (`/#/mis-companeros`): lista los usuarios registrados (`GET /users`) con buscador por nombre, apellido, nombre completo o correo electrónico. Permite seguir compañeros y filtrar la vista a usuarios seguidos; el seguimiento se guarda localmente en el navegador.
- **Mi perfil** (`/#/mi-perfil`): muestra los datos guardados localmente y la lista de compañeros seguidos. La lista de amigos mutuos requiere soporte de seguidores en el backend y muestra un aviso hasta entonces.
- **Registrarme** (`/#/registrarme`): formulario de registro (`POST /auth/register`); al registrarse guarda `token` y `user` en `localStorage`.

## Instalación

```bash
git clone https://github.com/cayocft/mi-clase-react.git
cd mi-clase-react
npm install
```

## Variables de entorno

La aplicación usa por defecto la API documentada. Si necesitas usar otra, crea
un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://backend-react-fcsl.onrender.com/api-backend
```

## Ejecución

```bash
npm run dev       # desarrollo → http://localhost:5173/
npm run build     # build de producción → dist/
npm run preview   # previsualizar el build
npm run deploy    # publicar en GitHub Pages
```

Deploy: https://cayocft.github.io/mi-clase-react/

## Stack

React 19 · React Router (HashRouter) · Tailwind CSS 4 · Vite 8
