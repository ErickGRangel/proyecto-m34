# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Getting Started

### Installation

```bash
npm install
```

### Running the App

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

Descripción del Proyecto
Buscador de Países es una aplicación web React que permite explorar, buscar y gestionar países del mundo con funcionalidades de filtrado y favoritos

Tecnologías Utilizadas
Frontend 
React 18.2.0 - Framework principal para la interfaz de usuario package
Vite 5.0.8 - Herramienta de build y desarrollo rápido 
Estado y Navegación
Redux Toolkit 2.0.1 - Manejo de estado global con slices para países y favoritos
React Router 6.20.0 - Navegación entre páginas (Home, Detalles, Favoritos) 
Estilos e Iconos
Sass 1.69.5 - Preprocesador CSS con variables y mixins 
React Icons 5.5.0 - Biblioteca de iconos para la interfaz 
Testing
Jest 29.7.0 - Framework de testing con entorno jsdom 
React Testing Library 14.1.2 - Testing centrado en el usuario 
Utilidades
Axios 1.6.2 - Cliente HTTP para consumir la API REST Countries

Explorar todos los países del mundo con información básica como población, región y capital Home.jsx:15-17
Buscar países específicos por nombre usando el campo de búsqueda Home.jsx:19-26
Filtrar por región (África, América, Asia, Europa, Oceanía)
