# Herramientas de diseño · Distrito Occidente

Aplicación web (Vite + React + TypeScript + Tailwind CSS v4) con herramientas para generar piezas gráficas del Distrito Occidente de la Iglesia del Nazareno. No tiene backend: se compila a archivos estáticos (`dist/`) y se publica en Cloudflare Pages o Netlify.

## Cómo trabajar aquí

- **Idioma:** la interfaz, los nombres de variables/funciones y los comentarios están en español. Mantén ese estilo. Responde al usuario en español.
- **El dueño no programa pero quiere entender el código.** Al terminar un cambio, explica en lenguaje sencillo qué archivos tocaste y por qué. Prefiere código claro sobre código ingenioso.
- **Dependencias:** no agregues paquetes de npm sin preguntar. Hoy solo hay React, react-router-dom, Tailwind, Vite y TypeScript.
- **Probar:** `npm run dev` y abre http://localhost:8000. Antes de publicar: `npm run build` (también revisa los tipos con `tsc`).
- Revisa visualmente cualquier cambio al diseño en los 5 tamaños (las miniaturas debajo de la vista previa los muestran todos).

## Estructura

```
index.html                       Entrada de Vite
vite.config.ts                   Configuración (React + Tailwind, puerto 8000)
public/assets/                   Se sirve tal cual en /assets/
  elementos/  logos/             Máscaras PNG blancas recoloreables (GENERADO)
  fuentes/                       DistritoSans-Bold.ttf, Outfit-Variable.ttf
public/_redirects                Hace que /versiculos funcione al recargar en Netlify/Cloudflare
src/main.tsx, App.tsx            Arranque y rutas
src/index.css                    Tailwind + fuentes + colores de marca (bg-azul, text-oro, font-titulo…)
src/paginas/Portada.tsx          Portada: una tarjeta por herramienta
src/paginas/Versiculos.tsx       Página del generador: guarda el estado y junta panel + vista previa
src/componentes/Barra.tsx        Barra superior
src/componentes/Mascara.tsx      Pinta una máscara PNG de un color (para vistas en pantalla)
src/componentes/versiculos/      Panel de controles, selector de color, vista previa y exportación
src/datos/recursos.json          Lista de elementos, patrones y logos (GENERADO)
src/datos/recursos.ts            Le pone tipos a recursos.json
src/datos/tamanos.ts             Tamaños de redes sociales
src/lib/paleta.ts                Paleta oficial
src/lib/zip.ts                   Creador de .zip sin compresión ni dependencias
src/lib/versiculos/              Lógica pura del generador (sin React)
scripts/preparar-recursos.py     Genera los archivos marcados GENERADO desde el branding kit
```

## Cómo funciona el generador de versículos

- `Estado` (`lib/versiculos/tipos.ts`) es un objeto plano con todo el diseño. `Versiculos.tsx` lo guarda con `useState` y lo persiste en `localStorage` (`occ-versiculos-v1`). `PREDETERMINADO` (`estado.ts`) es el diseño inicial, basado en el post de ejemplo del kit.
- `dibujar(estado, canvas, W, H)` (`dibujar.ts`) pinta el diseño completo para cualquier tamaño. Todo se mide relativo a `s = min(W, H)`. Orden: fondo → elementos → patrón → logo → texto. Es una función pura: no usa estado global.
- **Recoloreo:** cada elemento/logo es una máscara blanca; `tenido(ruta, color)` (`imagenes.ts`) la pinta con `destination-in` y la guarda en caché. Elementos de 2 colores (flor, arco, zigzag) y los logos tienen dos capas: `-a` y `-b`.
- **Composición:** `planElementos` reparte los elementos alrededor del borde con un generador aleatorio con semilla (`estado.semilla`). Cada elemento usa su propia sub-semilla, así el diseño es igual en todos los tamaños. "Barajar" solo cambia la semilla.
- **Texto:** `envolver` parte líneas; el tamaño se reduce en pasos del 4% hasta que cabe entre el margen superior y el logo. Los formatos 9:16 respetan zonas seguras.
- **Aleatorio:** `aleatorio.ts`. `coloresAlAzar` cuida el contraste WCAG (texto ≥ 4.5). `todoAlAzar` además cambia elementos, cantidad, semilla y patrón.
- **Tamaños:** `src/datos/tamanos.ts`. Para agregar una red social, añade una entrada.
- **Exportar:** `exportar.ts`. PNG/JPG, 1× o 2×, uno o todos en .zip.

## Agregar una herramienta nueva

1. Crea `src/paginas/NombreHerramienta.tsx` usando `<Barra />`.
2. Agrega su ruta en `src/App.tsx`, su enlace en `componentes/Barra.tsx` y su tarjeta en `paginas/Portada.tsx`.
3. Si comparte lógica de dibujo (recoloreo, texto, logo), extráela a `src/lib/` en lugar de copiarla.

## Recursos de marca

- Colores: `Distrito-Occidente-Branding-Kit/03-Colores/paleta-colores.txt` (Azul Occidente #20335F, Oro #DFAC44, Blanco + 8 familias de 6 tonos; el tono 4 es el "puro").
- Para agregar elementos o logos: edita las listas en `scripts/preparar-recursos.py` y ejecuta
  `python3 scripts/preparar-recursos.py ../Distrito-Occidente-Branding-Kit .` (requiere `pip install pillow numpy`).
