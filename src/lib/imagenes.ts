import { RECURSOS, BASE_ASSETS } from '../datos/recursos';
import type { Elemento, Logo, Patron } from './tipos';

// ---------- Rutas de las capas de cada recurso ----------
export function rutasElemento(e: Elemento): string[] {
  return e.capas === 2 ? [`elementos/${e.id}-a.png`, `elementos/${e.id}-b.png`] : [`elementos/${e.id}-a.png`];
}
export function rutasPatron(p: Patron): string[] {
  if (p.capas === 0) return [`elementos/patron-${p.id}.png`];
  if (p.capas === 2) return [`elementos/patron-${p.id}-a.png`, `elementos/patron-${p.id}-b.png`];
  return [`elementos/patron-${p.id}-a.png`];
}
export function rutasLogo(l: Logo): string[] {
  if (l.capas === 0) return [`logos/${l.id}.png`];
  return l.capas === 2 ? [`logos/${l.id}-a.png`, `logos/${l.id}-b.png`] : [`logos/${l.id}-a.png`];
}
export const RUTA_BANDERIN = 'elementos/banderin-a.png';

// ---------- Carga ----------
const imagenes = new Map<string, HTMLImageElement>();
const cargando = new Map<string, Promise<void>>();

export function cargarImagen(ruta: string): Promise<void> {
  const previa = cargando.get(ruta);
  if (previa) return previa;
  const promesa = new Promise<void>((ok) => {
    const img = new Image();
    img.onload = () => { imagenes.set(ruta, img); ok(); };
    img.onerror = () => { console.warn('No se pudo cargar', ruta); ok(); };
    img.src = BASE_ASSETS + ruta;
  });
  cargando.set(ruta, promesa);
  return promesa;
}

/** Imagen ya cargada, o null si todavía no llega. */
export const imagen = (ruta: string): HTMLImageElement | null => imagenes.get(ruta) ?? null;

let todoCargado: Promise<void> | null = null;

/** Carga todas las imágenes y las dos fuentes. Se puede llamar muchas veces: solo trabaja la primera. */
export function cargarRecursos(): Promise<void> {
  if (todoCargado) return todoCargado;
  const rutas = [
    ...RECURSOS.elementos.flatMap(rutasElemento),
    ...RECURSOS.patrones.flatMap(rutasPatron),
    ...RECURSOS.logos.flatMap(rutasLogo),
    RUTA_BANDERIN,
  ];
  const fuentes = [
    new FontFace('Distrito Sans', `url(${BASE_ASSETS}fuentes/DistritoSans-Bold.ttf)`, { weight: '700' }),
    new FontFace('Outfit', `url(${BASE_ASSETS}fuentes/Outfit-Variable.ttf)`, { weight: '100 900' }),
  ];
  todoCargado = Promise.all([
    ...rutas.map(cargarImagen),
    ...fuentes.map((f) => f.load().then((ff) => { document.fonts.add(ff); }).catch(() => undefined)),
  ]).then(() => undefined);
  return todoCargado;
}

// ---------- Recoloreo ----------
// Cada elemento/logo es una máscara blanca; la pintamos del color pedido con "destination-in".
const cacheTinte = new Map<string, HTMLCanvasElement>();

export function tenido(ruta: string, color: string): HTMLCanvasElement | null {
  const clave = `${ruta}|${color}`;
  const guardado = cacheTinte.get(clave);
  if (guardado) return guardado;
  const mascara = imagen(ruta);
  if (!mascara) return null;
  const c = document.createElement('canvas');
  c.width = mascara.naturalWidth;
  c.height = mascara.naturalHeight;
  const x = c.getContext('2d')!;
  x.fillStyle = color;
  x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in';
  x.drawImage(mascara, 0, 0);
  cacheTinte.set(clave, c);
  return c;
}
