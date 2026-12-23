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
functions/_middleware.ts         Contraseña compartida del sitio (Cloudflare Pages; se cambia con el secreto CLAVE)
public/_redirects                Hace que /versiculos funcione al recargar en Netlify/Cloudflare
src/main.tsx, App.tsx            Arranque y rutas
src/index.css                    Tailwind + fuentes + colores de marca (bg-azul, text-oro, font-titulo…)
src/paginas/Portada.tsx          Portada: una tarjeta por herramienta
src/paginas/Versiculos.tsx       Generador de versículos: guarda el estado y junta panel + vista previa
src/paginas/Aviva26.tsx          Herramienta Aviva 26 (misma idea, posiciones fijas desde un JSON)
src/componentes/                 Compartidos: Barra, Mascara, VistaPrevia (lienzo, tamaños, exportar),
                                 SelectorColor, CampoDeColor, controles (campos, rangos, botones)
src/componentes/versiculos/      Panel de controles de versículos
src/componentes/aviva26/         Panel de controles de Aviva 26
src/datos/recursos.json          Lista de elementos, patrones y logos (GENERADO)
src/datos/recursos.ts            Le pone tipos a recursos.json
src/datos/tamanos.ts             Tamaños de redes sociales
src/datos/aviva26.json           Diseño base de Aviva 26 (EDITABLE A MANO: posiciones de logos y texto)
src/datos/aviva26.ts             Le pone tipos al JSON y aplica los ajustes por tamaño
src/lib/paleta.ts                Paleta oficial
src/lib/zip.ts                   Creador de .zip sin compresión ni dependencias
src/lib/imagenes.ts, texto.ts    Carga de imágenes/fuentes, recoloreo, partir líneas (compartidos)
src/lib/exportar.ts, utiles.ts   Exportar PNG/JPG/.zip y utilidades (compartidos)
src/lib/versiculos/              Lógica pura del generador de versículos (sin React)
src/lib/aviva26/                 Lógica pura de Aviva 26 (sin React)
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

## Aviva 26 (src/lib/aviva26, src/datos/aviva26.json)

- Es determinista: sin azar, sin elementos gráficos. Dos logos (por ahora ambos "occidente") y un bloque de texto.
- **El diseño base está en `src/datos/aviva26.json`**, en porcentajes del lienzo (`x`, `ancho` sobre el ancho; `y`, `alto` sobre el alto) con puntos de ancla (`anclaX`, `anclaY`). El archivo tiene un campo `_ayuda` que explica cada valor. Para mover algo, se edita ese JSON, no el código.
- `ajustes` en el JSON sobrescribe valores solo para un tamaño (por id: `historia`, `horizontal`…). Los logos van en una lista posicional (`{}` = sin cambios).
- El panel solo cambia texto, cita, versión y colores. Los colores que el usuario cambia se guardan como "sobrescrituras" en `localStorage` (`occ-aviva26-v1`); si editas colores o texto del JSON y no ves el cambio, pulsa "Restablecer diseño original".
- Los dos logos se eligen en el panel (`estado.logoSuperior` / `estado.logoInferior`); si no se elige, vale el `id` del JSON (el primero de la lista es el superior, el segundo el inferior).
- Hay logos propios de Aviva (`LOGOS_AVIVA` en `src/datos/aviva26.ts`): `aviva-blanco` y `aviva-azul`, PNG a todo color en `public/assets/logos/` (`capas: 0`, no se recolorean; se dibujan con la proporción real de la imagen). Los demás salen de `recursos.json`.
- Para agregar otro logo de Aviva: copia el PNG a `public/assets/logos/` y añádelo a `LOGOS_AVIVA`.
- `VistaPrevia` y `exportar` son compartidos: reciben una función `dibujar(canvas, W, H, tamanoId)`.

## Agregar una herramienta nueva

1. Crea `src/paginas/NombreHerramienta.tsx` usando `<Barra />`.
2. Reutiliza `componentes/VistaPrevia` pasándole tu función de dibujo. Agrega su ruta en `src/App.tsx`, su enlace en `componentes/Barra.tsx` y su tarjeta en `paginas/Portada.tsx`.
3. Si comparte lógica de dibujo (recoloreo, texto, logo), extráela a `src/lib/` en lugar de copiarla.

## Recursos de marca

- Colores: `Distrito-Occidente-Branding-Kit/03-Colores/paleta-colores.txt` (Azul Occidente #20335F, Oro #DFAC44, Blanco + 8 familias de 6 tonos; el tono 4 es el "puro").
- Para agregar elementos o logos: edita las listas en `scripts/preparar-recursos.py` y ejecuta
  `python3 scripts/preparar-recursos.py ../Distrito-Occidente-Branding-Kit .` (requiere `pip install pillow numpy`).
