# Herramientas de diseño · Distrito Occidente

Aplicación web (Vite + React + TypeScript + Tailwind) con herramientas para generar piezas gráficas con la identidad del Distrito Occidente. Funciona en el navegador, sin servidor.

## Herramientas

- **Posts de versículos** (`/versiculos/`): versículo + cita y versión, logo en la esquina inferior izquierda, elementos gráficos y patrones del branding kit, colores de la paleta oficial (con opción al azar), vista previa y exportación en PNG/JPG para Instagram, Facebook, Historias/Reels/WhatsApp, X y YouTube. También descarga todos los tamaños en un .zip. El diseño se guarda en el navegador.

## Probar en tu computadora

Necesitas Node.js. Desde esta carpeta, en la Terminal:

```
npm install      # solo la primera vez
npm run dev
```

y abre http://localhost:8000

## Publicar

Primero compila el sitio:

```
npm run build
```

Se crea la carpeta `dist/`, que es la que se publica.

**Netlify (lo más rápido):** entra a https://app.netlify.com/drop y arrastra la carpeta `dist`.

**Cloudflare Pages:** Workers & Pages → Create → Pages → *Upload assets* → arrastra la carpeta `dist`. Si la conectas a un repositorio de GitHub: build command `npm run build` y output directory `dist`.

## Estructura

Ver `CLAUDE.md` para el detalle. Lo esencial: las páginas están en `src/paginas/`, los componentes en `src/componentes/`, la lógica de dibujo en `src/lib/versiculos/` y las imágenes y fuentes en `public/assets/`.
