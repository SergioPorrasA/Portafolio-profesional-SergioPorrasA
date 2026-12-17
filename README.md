# Portafolio profesional

Portafolio web personal para presentar proyectos de desarrollo de software, tecnologías, certificados y formas de contacto. Está construido con React, TypeScript y Vite.

## Contenido

- Página principal con presentación, reconocimiento, carrusel de proyectos, tecnologías, certificados, información personal y contacto.
- Páginas de detalle para VIRALES Jalisco, el sistema de delivery del restaurante Casa Blanca y el sistema de gestión de egresados.
- Galería navegable en cada página de proyecto y vista ampliada de certificados.
- Diseño adaptable a escritorio y dispositivos móviles.

## Tecnologías

- React 19
- TypeScript
- Vite
- Oxlint

## Requisitos

- Node.js y npm

## Instalación y desarrollo

```bash
npm ci
npm run dev
```

Vite mostrará la dirección local en la terminal.

## Comprobaciones

```bash
npm run lint
npm run build
npm run preview
```

## Estructura principal

```text
src/
  App.tsx                  Página principal y navegación
  projects/
    virales.tsx            Proyecto VIRALES Jalisco
    casaBlanca.tsx         Sistema de delivery Casa Blanca
    graduates.tsx          Gestión de egresados
  App.css                  Estilos de la aplicación
  index.css                Estilos globales
```

Las imágenes de los proyectos, certificados y reconocimientos están en las carpetas correspondientes de la raíz del proyecto.

## Despliegue en GitHub Pages

El workflow de GitHub Actions publica automáticamente el sitio al subir cambios a `main`.

1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions** como fuente.
3. Espera a que termine el workflow **Deploy portfolio to GitHub Pages** en la pestaña **Actions**.

El sitio estará disponible en `https://sergioporrasa.github.io/Portafolio-profesional-SergioPorrasA/`.
