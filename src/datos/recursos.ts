import datos from './recursos.json';
import type { Recursos } from '../lib/versiculos/tipos';

// recursos.json lo genera scripts/preparar-recursos.py; aquí solo le ponemos tipos.
export const RECURSOS = datos as Recursos;

/** Carpeta pública donde viven los PNG y las fuentes. */
export const BASE_ASSETS = `${import.meta.env.BASE_URL}assets/`;
