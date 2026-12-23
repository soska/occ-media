import { RECURSOS } from '../../datos/recursos';
import * as paleta from '../paleta';
import type { Estado } from './tipos';
import { azar, barajar, contraste, elegir, igual, luminancia } from '../utiles';

/**
 * Elige fondo y colores cuidando el contraste (WCAG: texto ≥ 4.5).
 * Devuelve los campos nuevos; no modifica el estado recibido.
 */
export function coloresAlAzar(): Partial<Estado> {
  const fondo = elegir(paleta.fondos);
  const oscuro = luminancia(fondo) < 0.3;
  const candTexto = oscuro
    ? ['#FFFFFF', '#FFFFFF', '#F5E5C9']
    : ['#20335F', '#20335F', '#103362', '#582607', '#681E52'];
  const colorTexto = elegir(candTexto.filter((c) => contraste(c, fondo) >= 4.5)) || (oscuro ? '#FFFFFF' : '#20335F');

  const candCita = [
    '#DFAC44', '#ECCB92', '#90E1C4', '#E79ED1', '#90B2E1', '#E2B15C', '#B04C0E', '#CF3CA3', '#2066C3', '#106245', colorTexto,
  ].filter((c) => contraste(c, fondo) >= 3);
  const colorCita = elegir(candCita.length ? candCita : [colorTexto]);

  const vivos = barajar(paleta.elementos.filter((c) => contraste(c, fondo) >= 1.5 && !igual(c, fondo)), azar);
  const n = 4 + Math.floor(azar() * 2);
  const acentos = ['#DFAC44', '#D89726', '#20C38A', '#CF3CA3', '#2066C3', '#E78E8E'].filter((c) => contraste(c, fondo) >= 1.8);

  return {
    fondo,
    colorTexto,
    colorCita,
    logoPrincipal: colorTexto,
    logoAcento: elegir(acentos.length ? acentos : [colorCita]),
    coloresElementos: vivos.slice(0, n),
    patronColor: vivos[0] || colorCita,
    patronColor2: vivos[1] || colorTexto,
  };
}

// Combinaciones de elementos que se ven bien juntos
const GRUPOS: Record<string, string[]> = {
  estrellas: ['estrella8-gruesa', 'estrella8-delgada', 'estrella4-curva', 'estrella4-recta'],
  flores: ['flor', 'flor-4-petalos', 'agave', 'estrella8-gruesa', 'estrella4-curva'],
  formas: ['cruz-curva', 'forma-recortada', 'cuarto-circulo', 'medio-circulo', 'estrella4-curva', 'arco'],
  papel: ['banderin', 'fleco', 'ondas', 'estrella4-recta'],
};

/** Cambia colores, elementos, cantidad, semilla y patrón. */
export function todoAlAzar(): Partial<Estado> {
  const modo = elegir(['estrellas', 'estrellas', 'flores', 'formas', 'mezcla']);
  const elementos =
    modo === 'mezcla'
      ? barajar(RECURSOS.elementos.map((e) => e.id), azar).slice(0, 4 + Math.floor(azar() * 3))
      : GRUPOS[modo].slice();

  const patron = azar() < 0.4 ? elegir([...RECURSOS.patrones.map((p) => p.id), 'banderines']) : 'ninguno';
  const patronPos = patron === 'banderines' || patron === 'guirnalda' ? 'arriba' : elegir(['arriba', 'abajo', 'abajo'] as const);

  return {
    ...coloresAlAzar(),
    elementos,
    semilla: nuevaSemilla(),
    cantidad: 4 + Math.floor(azar() * 4),
    escalaElementos: +(0.75 + azar() * 0.35).toFixed(2),
    giro: +(azar() * 0.6).toFixed(2),
    patron,
    patronPos,
  };
}

export const nuevaSemilla = () => Math.floor(azar() * 100000);
