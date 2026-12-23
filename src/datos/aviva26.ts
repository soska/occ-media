import datos from './aviva26.json';
import type { Ajuste, Colores, DisenoBase, DisenoResuelto, Estado } from '../lib/aviva26/tipos';

// aviva26.json se edita a mano; aquí solo le ponemos tipos.
export const DISENO = datos as unknown as DisenoBase;

/** Diseño base + los ajustes del tamaño pedido + el logo inferior elegido en el panel. */
/** El logo inferior es el segundo de la lista de logos del JSON. */
export const INDICE_LOGO_INFERIOR = 1;

export function disenoPara(tamanoId: string, estado: Estado): DisenoResuelto {
  const aj: Ajuste = DISENO.ajustes?.[tamanoId] ?? {};
  return {
    logos: DISENO.logos.map((l, i) => ({ ...l, ...aj.logos?.[i] })).map((l, i) => (i === INDICE_LOGO_INFERIOR && estado.logoInferior ? { ...l, id: estado.logoInferior } : l)),
    bloqueTexto: { ...DISENO.bloqueTexto, ...aj.bloqueTexto },
    bloqueCita: { ...DISENO.bloqueCita, ...aj.bloqueCita },
  };
}

/** Colores finales: los del JSON, con encima los que la persona haya cambiado. */
export const coloresDe = (estado: Estado): Colores => ({ ...DISENO.colores, ...estado.colores });
