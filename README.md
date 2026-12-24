# DecoHogar

## Descripción

DecoHogar es un proyecto de tienda online de artículos de decoración para el hogar, desarrollado con React y Vite como parte del curso de Coderhouse.

## Tecnologías utilizadas

- React
- JavaScript
- Vite
- HTML5
- CSS3

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir una terminal en la carpeta raíz del proyecto.
3. Instalar las dependencias:

    npm install

4. Iniciar el servidor de desarrollo:

    npm run dev

5. Abrir en el navegador la dirección local que indique Vite.

## Estructura del proyecto

- src/: código fuente de la aplicación.
- src/components/: carpeta destinada a componentes reutilizables.
  - Navbar.jsx: barra de navegación con el branding de DecoHogar, categorías de productos (Jarrones, Lámparas, Almohadones, Cuadros) y el widget del carrito.
  - CartWidget.jsx: ícono de carrito con contador inicial hardcodeado.
  - ItemListContainer.jsx: contenedor principal que recibe y muestra el mensaje de bienvenida mediante la prop greeting.
- src/App.jsx: composición del layout principal y envío de props hacia los componentes hijos.
- src/App.css y src/index.css: estilos base, diseño con Flexbox y clases de encabezado.

## Estado del proyecto

Segunda pre-entrega de React para Coderhouse (estructura de componentes, layout inicial y comunicación por props).