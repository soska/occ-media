import datos from './aviva26.json';
import type { Ajuste, Colores, DisenoBase, DisenoResuelto, Estado } from '../lib/aviva26/tipos';
import type { Logo } from '../lib/tipos';
import { RECURSOS } from './recursos';

// aviva26.json se edita a mano; aquí solo le ponemos tipos.
export const DISENO = datos as unknown as DisenoBase;

/** Diseño base + los ajustes del tamaño pedido + el logo inferior elegido en el panel. */
/**
 * Logos propios de Aviva 26: imágenes a todo color (capas: 0), que no se recolorean.
 * Los PNG viven en public/assets/logos/. Su tamaño real se lee al cargar la imagen.
 */
export const LOGOS_AVIVA: Logo[] = [
  { id: 'aviva-blanco', nombre: 'Aviva (blanco)', capas: 0, w: 2000, h: 720, fondoMiniatura: '#20335F' },
  { id: 'aviva-azul', nombre: 'Aviva (azul)', capas: 0, w: 2000, h: 720, fondoMiniatura: '#FFFFFF' },
];

/** Todos los logos que se pueden elegir en Aviva 26 */
export const LOGOS_DISPONIBLES: Logo[] = [...LOGOS_AVIVA, ...RECURSOS.logos];
export const buscarLogo = (id: string) => LOGOS_DISPONIBLES.find((l) => l.id === id);

/** El logo superior es el primero de la lista del JSON y el inferior el segundo. */
export const INDICE_LOGO_SUPERIOR = 0;
export const INDICE_LOGO_INFERIOR = 1;

/** Diseño base + los ajustes del tamaño pedido + los logos elegidos en el panel. */
export function disenoPara(tamanoId: string, estado: Estado): DisenoResuelto {
  const aj: Ajuste = DISENO.ajustes?.[tamanoId] ?? {};
  const elegidos = [estado.logoSuperior, estado.logoInferior];
  return {
    logos: DISENO.logos.map((l, i) => ({ ...l, ...aj.logos?.[i], ...(elegidos[i] ? { id: elegidos[i]! } : {}) })),
    bloqueTexto: { ...DISENO.bloqueTexto, ...aj.bloqueTexto },
    bloqueCita: { ...DISENO.bloqueCita, ...aj.bloqueCita },
  };
}

/** Colores finales: los del JSON, con encima los que la persona haya cambiado. */
export const coloresDe = (estado: Estado): Colores => ({ ...DISENO.colores, ...estado.colores });
