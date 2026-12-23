import type { Estado } from './tipos';

const CLAVE = 'occ-versiculos-v1';

/** Diseño inicial, basado en el post de ejemplo del branding kit. */
export const PREDETERMINADO: Estado = {
  texto:
    'No temáis, porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo; que os ha nacido hoy en la ciudad de David, un Salvador, que es Cristo el Señor.',
  cita: 'Lucas 2:10-11',
  version: 'RVR1960',
  alineacion: 'izquierda',
  escalaTexto: 1,
  posTexto: 0.42,
  sombra: false,
  fondo: '#20335F',
  colorTexto: '#FFFFFF',
  colorCita: '#DFAC44',
  logoPrincipal: '#FFFFFF',
  logoAcento: '#DFAC44',
  elementos: ['estrella8-gruesa', 'estrella8-delgada', 'estrella4-curva', 'estrella4-recta'],
  coloresElementos: ['#D89726', '#20C38A', '#E78E8E', '#2066C3', '#CF3CA3'],
  cantidad: 6,
  escalaElementos: 1,
  adentro: 0,
  opacidad: 1,
  giro: 0.25,
  semilla: 11,
  patron: 'ninguno',
  patronPos: 'abajo',
  altoPatron: 0.08,
  patronColor: '#B04C0E',
  patronColor2: '#2066C3',
  logo: 'occ-horizontal',
  logoVisible: true,
  escalaLogo: 1,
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
