import { DISENO } from '../../datos/aviva26';
import type { Estado } from './tipos';

const CLAVE = 'occ-aviva26-v1';

export const PREDETERMINADO: Estado = {
  texto: DISENO.texto,
  cita: DISENO.cita,
  version: DISENO.version,
  colores: {},
  logoSuperior: null,
  logoInferior: null,
  tamano: 'ig-cuadrado',
  formato: 'png',
  resolucion: '1',
};

export function cargarEstado(): Estado {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (guardado) return { ...PREDETERMINADO, ...guardado };
  } catch {
    /* sin almacenamiento */
  }
  return { ...PREDETERMINADO };
}

export function guardarEstado(estado: Estado) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    /* ignorar */
  }
}
